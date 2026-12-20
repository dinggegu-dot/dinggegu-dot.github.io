/* 图片、片边、进度和卷号来自同一段连续位移。放手才进入吸附。 */
window.screenRoll=function(roll,start,back,indexed=false,nextRoll,continueShow,source,home,auto=false){
 const origin=pickup(source);
 const {icon,esc,pad,quiet,$}=dg,dialog=$('#cinema'),f=roll.frames,N=f.length;
 const reduced=quiet(),wrap=n=>(n%N+N)%N;
 dialog.style.setProperty('--label',['#34635a','#aa502b','#38698a','#905976','#515653'][roll.style]);
 dialog.innerHTML=`<div class="projector"><canvas id="strip" tabindex="-1" aria-label="可以横向拖动的胶片"></canvas><button class="retry" id="retryFrame" hidden>照片载入失败，点此重试</button></div>
 <div id="endmark" hidden><div class="seal">終</div>
 <div class="closing">Nº ${pad(roll.num)}　${esc(roll.title)}　·　${pad(N)} 张</div>
 <div class="again"><button id="replay">${icon('tri')}重新放映</button>${nextRoll?`<button id="nextFilm">下一卷　${esc(nextRoll.title)} ${icon('arr')}</button>`:''}</div></div>
 <div class="pinfo"><div><span class="spool"></span>ROLL ${pad(roll.num)} <b>${esc(roll.title)}</b></div>
 <div class="dragNote">${icon("arr")}左右拉动胶片${icon("arr")}</div><div class="exits">${back||indexed?'<button id="toShelf">收卷归架</button>':''}<button id="leave">${back?'回到印样':indexed?'回底片索引':'收卷归架'} ${icon('cross')}</button></div></div>
 <div class="transport"><div class="meter"><i></i></div><div class="under">
 <div aria-live="polite" class="counter"></div><div class="pctl">
 <button id="prior" aria-label="上一张">${icon('arr')}</button><button id="toggle"></button>
 <button id="after" aria-label="下一张">${icon('arr')}</button></div>
 <button id="flow" aria-pressed="false">${icon('film')}单张观看</button></div></div>
 <div id="thread" hidden></div>`;
 dialog.showModal();
 const canvas=$('#strip'),toggle=$('#toggle'),flow=$('#flow'),meter=$('.meter i');
 dialog.classList.remove('touched','aligning','flowing','rewinding');
 dialog.style.setProperty('--reveal','0');
 let live=true,leaving=false,viaShelf=false,playing=auto&&!reduced&&N>1,ended=false;
 let index=-1,pos=start,target=null,speed=0,zoom=0,desired=N===1?1:0;
 let drag=null,thread,raf=0,previous=0,idle=0,dirty=true,wheelTimer,prepared=false;
 const lighting=photoLight.projector($('.projector'),f,start,()=>!!raf&&(dirty||target!==null||zoom!==desired));
 const strip=makeStrip(canvas,f,()=>{dirty=true;schedule()},lighting.follow);
 canvas.focus({preventScroll:true});
 const retry=$('#retryFrame');
 retry.onclick=()=>{if(!leaving){strip.retry(index);lighting.retry(index);canvas.focus({preventScroll:true})}};
 const count=$('.counter'),hint=$('.dragNote'),finishCard=$('#endmark');
 const ticks=f.map((frame,i)=>{
   const btn=document.createElement('button');
   btn.setAttribute('aria-label','第 '+(i+1)+' 格，'+frame.title);
   btn.onclick=()=>navigate(Math.round(pos)+shortest(i-wrap(Math.round(pos))));
   meter.parentElement.append(btn);return btn;
 });
 function shortest(delta){return delta>N/2?delta-N:delta<-N/2?delta+N:delta}
 function mark(){
   const i=wrap(Math.round(pos));
   if(i===index)return;
   index=i;
   const p=f[i];
   window.frameElement?.filmHost?.mark(roll,i);
   canvas.setAttribute('aria-label',p.title+'，第 '+(i+1)+' 张，共 '+N+' 张');
   count.innerHTML=`<span>${pad(i+1)} / ${pad(N)}</span><b>${esc(p.title)}</b>`;
   ticks.forEach((b,j)=>b.setAttribute('aria-current',j===i));

 }
 function controls(){
   finishCard.hidden=!ended;
   dialog.classList.toggle('paused',!playing);
   toggle.innerHTML=ended?'重映':icon(playing?'bars':'tri');
   toggle.setAttribute('aria-label',ended?'重映':playing?'暂停':'放映');
   flow.innerHTML=icon(desired?'film':'grid')+(desired?'整卷浏览':'单张观看');
   flow.setAttribute('aria-pressed',String(!!desired));
   hint.hidden=auto||N===1||ended;
   if(N===1){$('.pctl').hidden=true;flow.hidden=true}
 }
 function dispose(){
   if(!live)return;
   lighting.stop();live=false;cancelAnimationFrame(raf);resize.disconnect();clearTimeout(wheelTimer);
   document.removeEventListener('visibilitychange',pause);
   dialog.close();dialog.replaceChildren();dialog.classList.remove('aligning','rewinding','threading');
   if(viaShelf)home(true)?.closest('button')?.focus({preventScroll:true});
 }
 function schedule(){
   if(live&&!raf){previous=performance.now();raf=requestAnimationFrame(tick)}
 }
 function render(){
   mark();
   strip.warm(pos);
   retry.hidden=!strip.failed(index);
   if(!retry.hidden&&playing){playing=false;controls()}
   strip.draw(pos,zoom);
   meter.style.transform='scaleX('+((wrap(pos+.5))/N)+')';
   dirty=false;
 }
 function tick(time){
   raf=0;if(!live)return;
   const dt=Math.max(.001,Math.min(.042,(time-previous)/1000));previous=time;
   if(thread?.active&&!thread.canGrip){if(dirty)render();return}
   if(target!==null){
     // 按时间求解临界阻尼。换向沿用手离开时的速度，第二次按下可以直接截停。
     const k=leaving?25:playing?9.5:15.7;
     const d=pos-target,b=speed+k*d,m=Math.exp(-k*dt);
     pos=target+(d+b*dt)*m;speed=(speed-b*k*dt)*m;
     if(reduced||Math.abs(d)<.0008&&Math.abs(speed)<.015){pos=target;target=null;speed=0}
     dirty=true;
   }
   if(zoom!==desired&&(!thread.active||N>1)){
     zoom+=(desired-zoom)*(1-Math.exp(-dt*(leaving?20:9.7)));
     if(reduced||Math.abs(zoom-desired)<.002)zoom=desired;
     dirty=true;
   }
   if(dirty)render();
   if(leaving){
     if(target===null&&zoom===0&&!prepared){prepared=true;thread.stop(index,()=>home(viaShelf));return}
   }else if(playing&&!thread?.active&&!drag&&target===null){
     idle+=dt;
     if(idle>=4.7){
       idle=0;
       if(index===N-1){ended=true;playing=false;controls()}
       else target=Math.round(pos)+1;
     }
   }
   if(target!==null||zoom!==desired||playing||leaving)raf=requestAnimationFrame(tick);
 }
 function interrupt(holding=false){
   if(!holding&&thread?.active&&!thread.canGrip)thread.finish();
   dialog.classList.add('touched');
   playing=false;ended=false;idle=0;clearTimeout(wheelTimer);
   if(!dialog.classList.contains("paused")||!finishCard.hidden)controls();
 }
 function navigate(goal){
   if(leaving||N===1)return;
   interrupt();target=goal;schedule();
 }
 function advance(d){navigate((target??Math.round(pos))+d)}
 function pause(){if(document.hidden&&!leaving){playing=false;controls()}}
 function play(){
   if(leaving||N===1)return;
   if(thread.active&&!thread.canGrip)thread.finish();
   dialog.classList.add('touched');
   if(ended){ended=false;target=Math.round(pos)+1;playing=true}
   else playing=!playing;
   idle=0;controls();schedule();
 }
 function focus(){
   if(leaving||N===1)return;
   interrupt();desired=1-desired;target=Math.round(pos);controls();schedule();
 }
 function leave(shelf=false){
   if(!live||leaving)return;
   leaving=true;viaShelf=shelf;playing=false;drag=null;clearTimeout(wheelTimer);
   dialog.classList.add('aligning');
   if(back&&!viaShelf)back(index);
   if((thread.active&&!thread.canGrip)||reduced){thread.stop(index,()=>home(viaShelf));return}
   target=Math.round(pos);desired=0;
   if(Math.abs(pos-target)<.0001){pos=target;target=null;speed=0}
   const begin=()=>{schedule()};
   if(ended)finishCard.animate([{opacity:1},{opacity:0}],{duration:230,fill:'forwards'}).finished.then(()=>{finishCard.hidden=true;begin()});
   else begin();
 }
 function down(e){
   if(leaving||!e.isPrimary||e.button!==0||N<2)return;
   canvas.setPointerCapture(e.pointerId);
   thread.grip();
   interrupt(true);target=null;speed=0;
   drag={waiting:thread.active&&!thread.canGrip,x:e.clientX,first:e.clientX,max:0,last:e.timeStamp,initial:pos,anchor:strip.hit(e.clientX,e.clientY).s};
 }
 function move(e){
   if(!drag||!e.isPrimary)return;
   const shift=e.clientX-drag.first;
   drag.max=Math.max(drag.max,Math.abs(shift));
   if(drag.waiting){drag.x=e.clientX;drag.last=e.timeStamp;return}
   if(drag.max<6)return;
   if(desired){desired=0;controls()}
   const at=strip.position(drag.anchor,e.clientX);
   const delta=(at-pos)*1000/Math.max(7,e.timeStamp-drag.last);
   speed=.54*speed+.46*delta;
   pos=at;drag.x=e.clientX;drag.last=e.timeStamp;
   dirty=true;schedule();
 }
 function end(e,cancel=false){
   if(!drag||!e.isPrimary)return;
   const d=drag;drag=null;
   if(d.waiting){
     if(d.max>=6&&!cancel)target=Math.round(pos)+Math.sign(d.first-d.x);
     schedule();return;
   }
   if(!cancel&&d.max<6){
     if(thread.active){target=Math.round(pos);schedule();return}
     const hit=strip.hit(e.clientX,e.clientY);
     const slot=Math.round(hit.s);
     if(!zoom&&hit.inside&&slot!==Math.round(pos))navigate(slot);else focus();
     return;
   }
   if(cancel||e.timeStamp-d.last>95||reduced)speed=0;
   // 快拉可越过若干格，慢拉就近就位。全程使用画格单位。
   const fling=Math.sign(speed)*Math.min(Math.abs(speed)*.16,Math.min(3.45,N-1));
   target=Math.round(pos+fling);
   if(!cancel&&target===Math.round(d.initial)&&Math.abs(pos-d.initial)>.16)target+=Math.sign(pos-d.initial);
   speed=Math.max(-10,Math.min(10,speed));controls();schedule();
 }
 canvas.onpointerdown=down;canvas.onpointermove=move;
 canvas.onpointerup=e=>end(e);canvas.onpointercancel=e=>end(e,true);
 canvas.onlostpointercapture=e=>{if(drag)end(e,true)};
 canvas.onwheel=e=>{
   if(leaving||drag||N<2||e.ctrlKey)return;
   e.preventDefault();
   const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
   if(!delta)return;
   const discrete=e.deltaMode!==0 || (!e.deltaX && Number.isInteger(delta) && Math.abs(delta)>=100 && delta%10===0);
   if(discrete){
     desired=0;controls();
     advance(Math.sign(delta));
     return;
   }
   interrupt();if(desired){desired=0;controls()}target=null;speed=0;
   pos+=Math.sign(delta)*Math.min(.8,Math.abs(delta)*(e.deltaMode?24:1)/Math.min(420,strip.pitch*.48));
   dirty=true;schedule();
   wheelTimer=setTimeout(()=>{target=Math.round(pos);controls();schedule()},125);
 };
 $('#leave').onclick=()=>leave();
 if($('#toShelf'))$('#toShelf').onclick=()=>leave(true);
 dialog.oncancel=e=>{e.preventDefault();leave()};
 $('#prior').onclick=()=>advance(-1);$('#after').onclick=()=>advance(1);
 toggle.onclick=play;flow.onclick=focus;$('#replay').onclick=play;
 if(nextRoll)$('#nextFilm').onclick=()=>{if(!leaving){dispose();continueShow()}};
 dialog.onkeydown=e=>{
   if(leaving)return;
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
   if(e.code==='Space'&&!e.repeat&&!e.target.closest('button')){e.preventDefault();play()}
   if(e.key==='Home'||e.key==='End'){e.preventDefault();navigate(Math.round(pos)-index+(e.key==='End'?N-1:0))}
 };
 const resize=new ResizeObserver(()=>{
   if(live){strip.size();if(thread?.active)thread.resize();if(drag){drag.initial=pos;drag.first=drag.x;drag.anchor=strip.hit(drag.x,0).s}dirty=true;schedule()}
 });
 resize.observe(canvas);document.addEventListener('visibilitychange',pause);
 strip.size();render();controls();
 thread=threadFilm(dialog,roll,index,origin,()=>{
   if(document.activeElement===document.body||document.activeElement?.id==='advance')canvas.focus({preventScroll:true});
   dirty=true;schedule()
 },dispose,strip,camera=>{
   // 抓住画格时，以指下那个点为锚，镜头继续推近也不改变它的横坐标。
   if(!drag)return;
   if(drag.waiting){
     if(!thread.canGrip)return;
     drag.waiting=false;
     // 手比片窗先到时，保留已按住的手势，直接从现在的位置开始跟手。
     drag.anchor=pos+(drag.x-camera.x)/camera.pitch;
     drag.first=drag.x;
   }
   if(drag.max<6)return;
   pos=drag.anchor-(drag.x-camera.x)/camera.pitch;
   dirty=true;render();return true;
 });
};
