/* 图片、片边、进度和卷号来自同一段连续位移。放手才进入吸附。 */
window.screenRoll=function(roll,start,back,indexed=false,nextRoll,continueShow,source,home,auto=false){
 const origin=pickup(source);
 const {icon,esc,pad,quiet,$}=dg,dialog=$('#cinema'),f=roll.frames,N=f.length;
 let reduced=quiet();
 const wrap=n=>(n%N+N)%N;
 dialog.style.setProperty('--label',['#34635a','#aa502b','#38698a','#905976','#515653'][roll.style]);
 dialog.innerHTML=`<div class="projector"><canvas id="strip" tabindex="-1" aria-label="可以横向拖动的胶片"></canvas><button class="retry" id="retryFrame" hidden>照片载入失败，点此重试</button></div>
 <div id="endmark" hidden><div class="seal">終</div>
 <div class="closing">Nº ${pad(roll.num)}　${esc(roll.title)}　·　${pad(N)} 张</div>
 <div class="again"><button id="replay">${icon('tri')}重新放映</button>${nextRoll?`<button id="nextFilm">下一卷　${esc(nextRoll.title)} ${icon('arr')}</button>`:''}</div></div>
 <div class="pinfo"><div><span class="spool"></span>ROLL ${pad(roll.num)} <b>${esc(roll.title)}</b></div>
 <div class="dragNote">${icon("arr")}左右拉动胶片${icon("arr")}</div><div class="exits">${back||indexed?'<button id="toShelf">收卷归架</button>':''}<button id="leave">${back?'回到印样':indexed?'回底片索引':'收卷归架'} ${icon('cross')}</button></div></div>
 <div class="transport"><div class="frame-caption" aria-hidden="true"><b></b><small></small></div><div class="meter" role="group" aria-label="按住刻度预览，松开选片">
 <i></i><span class="meter-pin" aria-hidden="true"></span>
 <div class="film-peek" aria-hidden="true"><div class="proof-card">
   <img alt=""><div><em></em><div><strong></strong><small></small></div></div>
 </div></div></div><div class="under">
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
 const transport=meter.parentElement;
 const caption=$('.frame-caption');
 let captionRun;
 const detail=p=>[p.place,p.mm?p.mm+' mm':''].filter(Boolean).join('  ·  ');
 const life=new AbortController();
 const loupe=$('.film-peek'), proof=$('.film-peek img'), folio=$('.film-peek em');
 const name=$('.film-peek strong'), place=$('.film-peek small'), pin=$('.meter-pin');
 let shown=-1,held=null,lastMarked=-1,peekWidth=0;
 // 两个入口用同一个撤销点。触控板停顿期的半格也有确定的归位目标。
 function remember(){
   return {playing,target:target??Math.round(pos),speed,idle,ended,view:desired};
 }
 function restore(saved,moved=false){
   if(!live||leaving)return;
   playing=saved.playing&&!document.hidden&&!reduced;
   speed=reduced||moved?0:saved.speed;
   target=saved.target;desired=saved.view;idle=saved.idle;ended=saved.ended;
   controls();schedule();
 }
 const ticks=f.map((frame,i)=>{
   const btn=document.createElement('button');
   btn.setAttribute('aria-label','第 '+(i+1)+' 格，'+frame.title);
   btn.onclick=()=>{hidePeek();goToFrame(i)};
   btn.onfocus=()=>{
     if(btn.matches(':focus-visible')){
       const width=transport.clientWidth;
       peek({x:(i+.5)*width/N,width,fraction:(i+.5)/N,inside:true});
     }
   };
   btn.onblur=()=>{if(!held)hidePeek()};
   transport.append(btn);return btn;
 });
 const at=p=>Math.min(N-1, Math.floor(p.fraction*N));
 function goToFrame(i) {
   const near=Math.round(pos);
   navigate(near+shortest(i-wrap(near)));
 }
 function hidePeek(){
   if(shown>=0) ticks[shown].classList.remove('is-pointed');
   shown=-1;
   transport.classList.remove('has-peek');
 }
 function peek(p){
   if(!p.inside || N<2)return hidePeek();
   const i=at(p);
   if(i!==shown){
     if(shown>=0)ticks[shown].classList.remove('is-pointed');
     shown=i;
     ticks[i].classList.add('is-pointed');
     const photo=f[i];
     proof.hidden=false;
     proof.onerror=()=>{if(shown===i)proof.hidden=true};
     proof.src=photo.thumb;
     folio.textContent=pad(i+1);
     name.textContent=photo.title;
     place.textContent=detail(photo);
   }
   const w=peekWidth||(peekWidth=loupe.offsetWidth), left=Math.min(Math.max(0,p.x-w/2),Math.max(0,p.width-w));
   loupe.style.transform='translate3d('+left+'px,0,0)';
   pin.style.transform='translate3d('+p.x+'px,0,0)';
   transport.classList.add('has-peek');
 }
 const scrubbing=DinggeGesture.track(transport,{
   blocked:()=>leaving||!!drag||N<2||(thread?.active&&!thread.canGrip),
   start(){
     held=remember();
     interrupt();
     target=null;speed=0;
   },
   move:peek,hide:hidePeek,
   end(p){
     const saved=held;
     held=null;hidePeek();
     if(!live||!saved||leaving)return;
     if(p)goToFrame(at(p));
     else {
       // 取消预选后按原方向继续，预选阶段不写 URL 与当前帧号。
       restore(saved);
     }
   }
 },life.signal);
 function shortest(delta){return delta>N/2?delta-N:delta<-N/2?delta+N:delta}
 function mark(){
   const i=wrap(Math.round(pos));
   if(!drag && !held && !wheelTimer && target===null && lastMarked!==i){
     const was=lastMarked;
     lastMarked=i;
     caption.querySelector('b').textContent=f[i].title;
     caption.querySelector('small').textContent=detail(f[i]);
     captionRun?.cancel();
     if(was>=0&&!reduced&&caption.offsetWidth){
       captionRun=caption.animate([{opacity:.3,translate:'0 4px'},{opacity:1,translate:'none'}],
         {duration:220,easing:'cubic-bezier(.17,.79,.3,1)'});
     }
     window.frameElement?.filmHost?.mark(roll,i);
   }
   caption.classList.toggle('in-transit',i!==lastMarked);
   if(i===index)return;
   index=i;
   const p=f[i];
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
   live=false;life.abort();lighting.stop();cancelAnimationFrame(raf);resize.disconnect();clearTimeout(wheelTimer);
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
     if(drag&&!drag.waiting&&drag.max>=6)pos=strip.position(drag.anchor,drag.x,zoom);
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
   playing=false;ended=false;idle=0;clearTimeout(wheelTimer);wheelTimer=null;
   if(!dialog.classList.contains("paused")||!finishCard.hidden)controls();
 }
 function navigate(goal){
   if(leaving||N===1||drag||held)return;
   interrupt();target=goal;schedule();
 }
 function advance(d){navigate((target??Math.round(pos))+d)}
 function pause(){if(document.hidden&&!leaving){cancelGesture();playing=false;controls()}}
 function play(){
   if(leaving||N===1||drag||held)return;
   if(thread.active&&!thread.canGrip)thread.finish();
   dialog.classList.add('touched');
   if(ended){ended=false;target=Math.round(pos)+1;playing=true}
   else playing=!playing;
   idle=0;controls();schedule();
 }
 function focus(){
   if(leaving||N===1||drag||held)return;
   interrupt();desired=1-desired;target=Math.round(pos);controls();schedule();
 }
 function leave(shelf=false){
   if(!live||leaving)return;
   cancelGesture();hidePeek();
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
   if(leaving||drag||held||!e.isPrimary||e.button!==0||N<2)return;
   hidePeek();
   try{canvas.setPointerCapture(e.pointerId)}catch{}
   thread.grip();
   const saved=remember();
   interrupt(true);target=null;speed=0;
   drag={id:e.pointerId,waiting:thread.active&&!thread.canGrip,x:e.clientX,first:e.clientX,
     max:0,initial:pos,saved,sample:DinggeGesture.sampler(e.clientX,e.timeStamp),
     anchor:strip.hit(e.clientX,e.clientY).s};
 }
 function move(e){
   if(!drag||e.pointerId!==drag.id)return;
   const shift=e.clientX-drag.first;
   drag.max=Math.max(drag.max,Math.abs(shift));drag.x=e.clientX;
   if(drag.waiting)return;
   drag.sample.push(e.clientX,e.timeStamp);
   if(drag.max<6)return;
   if(desired){desired=0;controls()}
   pos=strip.position(drag.anchor,drag.x,zoom);
   dirty=true;schedule();
 }
 function end(e,cancel=false){
   if(!drag||(e&&e.pointerId!==drag.id))return;
   if(!cancel&&e&&e.clientX!==drag.x)move(e);
   const d=drag;drag=null;
   if(canvas.hasPointerCapture(d.id))canvas.releasePointerCapture(d.id);
   if(cancel){
     restore(d.saved,d.max>=6);return;
   }
   if(d.waiting){
     if(d.max>=6)target=Math.round(pos)+Math.sign(d.first-d.x);
     else target=d.saved.target;
     schedule();return;
   }
   if(d.max<6){
     if(thread.active){target=Math.round(pos);schedule();return}
     const hit=strip.hit(e.clientX,e.clientY);
     const slot=Math.round(hit.s);
     if(!zoom&&hit.inside&&slot!==Math.round(pos))navigate(slot);else focus();
     return;
   }
   // 手指状态是像素，放映状态是画格。只在松手时换算一次。
   speed=reduced?0:-d.sample.velocity(e.timeStamp)/Math.max(1,strip.visiblePitch);
   speed=Math.max(-10,Math.min(10,speed));
   const fling=Math.sign(speed)*Math.min(Math.abs(speed)*.15,Math.min(2.45,N-1));
   target=Math.round(pos+fling);
   const delta=pos-d.initial;
   if(target===Math.round(d.initial)&&Math.abs(delta)>.19&&delta*speed>=0)target+=Math.sign(delta);
   controls();schedule();
 }
 function cancelGesture(){
   scrubbing.cancel();
   if(drag)end(null,true);
   hidePeek();
 }
 window.addEventListener('blur',cancelGesture,{signal:life.signal});
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',()=>{
   reduced=quiet();
   if(reduced){
     for(const point of [held,drag?.saved])if(point){point.playing=false;point.speed=0}
     captionRun?.cancel();
     playing=false;speed=0;controls();schedule();
   }
 },{signal:life.signal});
 canvas.onpointerdown=down;canvas.onpointermove=move;
 canvas.onpointerup=e=>end(e);canvas.onpointercancel=e=>end(e,true);
 canvas.onlostpointercapture=e=>{if(drag)end(e,true)};
 canvas.onwheel=e=>{
   if(leaving||drag||held||N<2||e.ctrlKey)return;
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
   wheelTimer=setTimeout(()=>{wheelTimer=null;target=Math.round(pos);controls();schedule()},125);
 };
 $('#leave').onclick=()=>leave();
 if($('#toShelf'))$('#toShelf').onclick=()=>leave(true);
 dialog.oncancel=e=>{e.preventDefault();if(drag||held)cancelGesture();else leave()};
 $('#prior').onclick=()=>advance(-1);$('#after').onclick=()=>advance(1);
 toggle.onclick=play;flow.onclick=focus;$('#replay').onclick=play;
 if(nextRoll)$('#nextFilm').onclick=()=>{if(!leaving){dispose();continueShow()}};
 dialog.onkeydown=e=>{
   if(leaving)return;
   if(drag||held){if(e.key==='Escape'){e.preventDefault();cancelGesture()}return}
   if(e.key==='Escape'&&shown!==-1){e.preventDefault();hidePeek();return}
   if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key))hidePeek();
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
   if(e.code==='Space'&&!e.repeat&&!e.target.closest('button')){e.preventDefault();play()}
   if(e.key==='Home'||e.key==='End'){e.preventDefault();navigate(Math.round(pos)-index+(e.key==='End'?N-1:0))}
 };
 const resize=new ResizeObserver(()=>{
   if(live){peekWidth=0;strip.size();if(thread?.active)thread.resize();if(drag)end(null,true);hidePeek();dirty=true;schedule()}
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
     drag.sample=DinggeGesture.sampler(drag.x);
   }
   if(drag.max<6)return;
   pos=drag.anchor-(drag.x-camera.x)/camera.pitch;
   dirty=true;render();return true;
 });
};
