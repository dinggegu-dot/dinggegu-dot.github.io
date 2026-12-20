/* 全程使用同一条片基，只有放片长度和镜头位置在变。
   起点取实际按钮位置，终点用放映窗口的有效边距和照片原比例。 */
window.pickup=function(source){
 if(!source)return null;
 const b=source.getBoundingClientRect(),h=source.querySelector('.acetate').getBoundingClientRect();
 if(!b.width||b.bottom<0||b.top>innerHeight)return null;
 const pouch=source.closest('.boxed')?.querySelector('.pouch').getBoundingClientRect();
 const rim=pouch&&pouch.top+pouch.width*.21;
 // 入盒时片头全收在毡口内。片头右端与出片口相差 124 个画布单位。
 return {source,x:b.x,y:b.y,scale:b.width/400,rim,travel:rim==null?(h.right-b.right)*400/b.width:-124};
};
// 只移动暗盒、机位与片头边界。自第一格露出到最后一格回仓始终用同一块画布。
window.threadFilm=function(dialog,roll,index,from,onReady,onClosed,strip,track){
 const stage=dialog.querySelector('#thread');
 const header=dialog.querySelector('.pinfo'),transport=dialog.querySelector('.transport');
 const duration=1670,unfold=730,rewind=1580,fade=620;
 const reduced=dg.quiet(),clamp=t=>Math.max(0,Math.min(1,t));
 const ease=(t,a,b)=>{const s=clamp((t-a)/(b-a));return s*s*s*(10+s*(6*s-15))};
 const mix=(a,b,t)=>a+(b-a)*t,frameW=288/.958;
 // 只在第一格露出和光晕扩散的中段放慢，起手和落位沿用原速度。
 function phase(ms,base,extra){
   const u=clamp((ms-.12*base)/(.64*base+extra));
   return clamp((ms-extra*u*u*(3-2*u))/base);
 }
 // 取卷快结束时就开始靠近。抵消抽片中段的放慢，避免镜头在末尾突然追赶。
 // 用同一条曲线进退，按比例改变画格大小，让手机和桌面的推近节奏一致。
 function lensProgress(t){
   const u=clamp((t-.35)/.65);
   const p=u+u*(1-u)*(1-.7*u);
   return p*p*(3-2*p);
 }
 // 直接随镜头进度显影，收卷和中途反转沿用当前透明度。
 function revealBar(bar,travel,start,end,active){
   const u=clamp((travel-start)/(end-start));
   bar.style.opacity=u*u*(3-2*u);
   const inert=closing||!active||u<.1;
   if(bar.inert!==inert)bar.inert=inert;
 }
 let elapsed=0,t=0,done=false,closing=false,closed=false,id=0,last=performance.now(),readyAt=last;
 let returnStart,returnFrom,home,rig,skip,stamp,w,h,gripped=false;
 function seat(hide){
   if(!from)return;
   from.source.style.visibility=hide?'hidden':'';
   const b=from.source.closest('.take');
   b?.classList.toggle('unloaded',hide);
   if(!hide)b?.style.removeProperty('--contact');
 }
 function restore(){
   seat(false);stage.hidden=true;
   dialog.classList.remove('threading','grip','armed');
   for(const bar of [header,transport]){
     bar.style.removeProperty('opacity');bar.inert=false;
   }
 }
 function finish(){
   if(done||closing)return;
   done=true;cancelAnimationFrame(id);restore();
   dialog.style.setProperty('--reveal',1);
   // 最后一帧也按指下的画格定位，避免在镜头落位的瞬间重放上一帧的位移。
   strip.scene(null,gripped?()=>track({x:w/2,pitch:strip.pitch}):null);
   onReady();
 }
 function close(){
   if(closed)return;
   closed=true;cancelAnimationFrame(id);restore();onClosed();
 }
 function resize(){
   w=dialog.clientWidth;h=dialog.clientHeight;
   if(closing&&home){
     const next=home();if(next!==from?.source)seat(false);
     from=pickup(next);seat(true);
   }
 }
 function mount(){
   stage.innerHTML='<div class="rig">'+cassette(roll,index)+'</div><div class="footage"><span>FUJICHROME　PROVIA 100F</span><span>ROLL　'+dg.pad(roll.num)+'　/　'+dg.pad(index+1)+'</span></div><button id="advance">跳过抽片　→</button>';
   rig=stage.querySelector('.rig');stamp=stage.querySelector('.footage');
   skip=stage.querySelector('#advance');skip.onclick=finish;
   stage.hidden=false;dialog.classList.add('threading');seat(true);resize();
 }
 function stop(current,locate){
   if(closing||closed)return;
   if(reduced)return close();
   closing=true;home=locate;
   if(done){
     done=false;t=1;index=current;gripped=false;mount();
   }else resize();
   returnFrom=t;returnStart=performance.now();
   skip.textContent='跳过收卷　→';skip.onclick=close;
   dialog.classList.add('rewinding');dialog.classList.remove('grip');
   cancelAnimationFrame(id);pose();id=requestAnimationFrame(tick);
 }
 const control={get active(){return !done},get canGrip(){return !closing&&t>=.584},
   grip(){gripped=true},finish,stop,resize};
 if(reduced){finish();return control}
 function pose(){
   const start=from||{x:w*.5-150*.65,y:h*.5-218*.65,scale:.65,travel:0};
   // 先竖直出槽。卷底越过前沿后才横移，收卷沿同一条曲线回到原槽。
   const boxed=start.rim!=null;
   const lift=boxed?ease(t,0,.156):0;
   const pickup=ease(t,boxed ? .15 : 0,.385),pull=ease(t,boxed ? .186 : .125,.54);
   const raised=start.y-lift*Math.max(0,start.y+415*start.scale-(start.rim??0));
   if(boxed&&lift<1){
     const visible=(start.rim-raised)/start.scale;
     rig.style.clipPath='inset(-50px -50px '+Math.max(0,400-visible)+'px -50px)';
   }else rig.style.clipPath='';
   const s=Math.min(w/1010,h/585),base=mix(start.scale,s,pickup),lens=lensProgress(t);
   const z=base*Math.pow(strip.pitch/frameW/base,lens);
   const y=mix(raised+218*start.scale,strip.centerY,pickup);
   // 先从毡口右侧推出画格，再让暗盒沿同一水平线退场。
   const dock=35+start.travel,center=mix(start.x+dock*start.scale,w/2+(dock-486)*s,pickup);
   const x=center+pull*(486-dock)*s;
   const travel=mix(dock,486,pull);
   const left=x-travel*z-ease(t,.486,.775)*w*.61;
   const tip=x+365*z+ease(t,.432,.584)*w*.43;
   const aperture=ease(t,.434,.584),ui=ease(t,.09,.28);
   rig.style.transform='translate3d('+left+'px,'+(y-218*z)+'px,0) scale('+z+')';
   rig.style.opacity=from?1:ease(t,0,.23);
   rig.style.setProperty('--altitude',ease(t,boxed ? .11 : 0,.17));
   dialog.style.setProperty('--reveal',ease(t,boxed ? .122 : 0,.37));
   const grip=control.canGrip;
   // 等暗盒让出左上角，卷名先显现，片头标记退净后再显现底部控件。
   revealBar(header,lens,.33,.97,true);
   revealBar(transport,lens,.405,1,grip);
   dialog.classList.toggle('grip',grip);
   dialog.classList.toggle('armed',!closing&&t>=.4&&!grip);
   const op=ui*(1-ease(t,.38,.50));
   stamp.style.opacity=op;skip.style.opacity=op;
   skip.style.visibility=op>.01?'':'hidden';
   from?.source.closest('.take')?.style.setProperty('--contact',1-ease(t,.02,.20));
   const camera={pitch:frameW*z,x,y,z,mouth:left+276*z,tip,open:aperture};
   strip.scene(camera,gripped?track:null);
 }
 function tick(now){
   if(closed||done)return;
   const dt=Math.max(0,Math.min(55,now-last));last=now;
   if(closing){
     const full=returnFrom===1;
     const length=full?rewind+fade:270+1080*returnFrom+fade*ease(returnFrom,.14,.74);
     const q=clamp((now-returnStart)/length);
     t=full?phase(length*(1-q),rewind,fade):returnFrom*(1-q*q*(3-2*q));
     if(q===1)return close();
   }else{
     if(t<.24||strip.ready(index)||strip.failed(index)||now-readyAt>2400){
       // 提前按住时从当前画面接手，不让手势等待延长的过场。
       if(gripped)t=Math.min(1,t+dt/duration*(t<.584?2:1));
       else{elapsed+=dt;t=phase(elapsed,duration,unfold)}
     }
     if(t>=1)return finish();
   }
   pose();id=requestAnimationFrame(tick);
 }
 mount();pose();id=requestAnimationFrame(tick);
 return control;
};
