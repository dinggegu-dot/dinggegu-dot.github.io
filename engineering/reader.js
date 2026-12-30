'use strict';
// 阅读状态用单页编号保存，跨越单页 / 跨页布局时也能回到原文。
const desk=$('desk'),book=$('book'),leaves=$('leaves'),stack=$('stack'),rack=[],controls=[],tabs=[];
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
let light=motionPref.matches,active=-1,at=0,count=2,W,H,sc=1,bookmark=Array(6).fill(0),trail=[],last=null,opening=null,turn=null,hand=null,backFocus=null,deskVisible=false;
const lastPage=()=>sections[active].length-count,align=k=>Math.floor(k/count)*count;
function solidMarkup(i){
 const [title,id,c]=volumes[i],n=i?pad(i):'✳';
 return '<div class="solid" style="--cloth:'+c+';--text:'+(i?'#ffdfa2':'#59361e')+'"><div class="lid"><div class="plate"><small>ENGINEERING WITH AI</small>'+art(i)+'<b>'+title+'</b><code>'+id+'</code><small>DG　 /　'+n+'</small></div></div><div class="sides"></div><div class="spine"><em>'+n+'</em><b>'+title+'</b>'+art(i)+'<code>'+id+'</code><span>DG</span></div><div class="block"></div></div>'
}
const heights=[566,534,549,557,538,551],peek=Array(6).fill(0),motions=Array(6).fill(0);
const rest=(i,f=0)=>({x:(180+i*78-160*f)*sc,y:(469-heights[i]*.748-21*f)*sc,s:.74*sc,sy:heights[i]/560*.75*sc});
function pose(i,f){
 const r=rest(i),t=progress(f,0,.9),rake=progress(f,.06,1),yaw=(i===5?82:87)-25*progress(f,.145,1);
 const x=r.x-154*sc*f,y=r.y-sc*(35*rake+18*Math.sin(f*Math.PI));
 return {x,y,s:r.s*(1+t*.14),sy:r.sy*(1+t*.13),yaw,pitch:-4.3-8*t,roll:-3*rake}
}
function asPose({x,y,s,sy,yaw,pitch,roll}){
 return 'translate3d('+x+'px,'+y+'px,0) rotateZ('+roll+'deg) rotateX('+pitch+'deg) rotateY('+yaw+'deg) scale3d('+s+','+sy+','+s+')'
}
function setPull(i,f){
 peek[i]=f;
 const el=rack[i],p=el.parentElement;
 el.style.transform=asPose(pose(i,f));p.style.zIndex=f>.148?18:3+i;
 p.style.setProperty('--away',f);
 el.style.setProperty('--light',f);
 p.classList.toggle("out",f>.08)
}
function restScene(){
 sc=stack.clientWidth/720;
 rack.forEach((el,i)=>{
  const r=rest(i);setPull(i,peek[i]);
  const b=controls[i];
  b.style.cssText='left:'+(r.x-76*sc)+'px;top:'+r.y+'px;width:'+(78*sc)+'px;height:'+(heights[i]*.748*sc)+'px;';
  const slot=el.parentElement;slot.style.setProperty('--sx',r.x-76*sc+'px');slot.style.setProperty('--sy',r.y+'px');slot.style.setProperty('--sw',77*sc+'px')
 });
}
function hover(i,on){
 if(hand||deskVisible)return;
 const a=peek[i],b=on?.115:0,start=performance.now();
 cancelAnimationFrame(motions[i]);
 function tick(now){
  const k=light?1:clamp((now-start)/(on?240:a>.24?455:285));
  setPull(i,mix(a,b,1-Math.pow(1-k,3)));
  if(k<1)motions[i]=requestAnimationFrame(tick)
 }
 if(!light)tick(start+13);else setPull(i,0)
}
volumes.forEach(([title,id],i)=>{
 const slot=document.createElement('div');
 slot.className='slot';slot.style.zIndex=3+i;
 slot.innerHTML=solidMarkup(i);
 const b=document.createElement('button');
 b.className='hit';b.setAttribute('aria-label','抽出'+title+' '+id);b.dataset.pull=i;
 stack.append(slot,b);b.style.zIndex=20+i;
 rack.push(slot.firstElementChild);controls.push(b);
 b.onpointerenter=e=>{if(e.pointerType==='mouse')hover(i,true)};
 b.onpointerleave=()=>hover(i,false);
 b.onfocus=()=>hover(i,b.matches(':focus-visible'));b.onblur=()=>hover(i,false);
 b.onclick=e=>{if(!blocked(e)&&!deskVisible)enter(i,bookmark[i],b,peek[i])};
 const t=document.createElement('button');t.style.setProperty('--c',tone(i));t.dataset.v=i;t.innerHTML='<small>'+(i?pad(i):'✳')+'</small><b>'+title+'</b>';
 t.setAttribute('aria-label','翻到'+title);t.onclick=()=>chooseBook(i);
 tabs.push(t);$('tabs').append(t);
 if(i)$('catalog').insertAdjacentHTML('beforeend','<button data-go="'+i+':0" style="--c:'+tone(i)+'"><div class="sp"></div><b>'+title+'</b><span>'+volumes[i][4]+'</span><i>↗</i></button>');
});
function sizing(){
 fits.clear();
 const a=$('arena').getBoundingClientRect();
 count=innerWidth<775?1:2;
 H=Math.round(Math.min(680,a.height-(innerHeight<=620?29:38)));
 W=Math.round(Math.min(550,(a.width-24)/count,Math.max(H*.88,Math.min(410,(a.width-24)/count))));
 const B=clamp(Math.min(W/27+1.1,H/31.6),14,18);
 Object.entries({'--w':W+'px','--h':H+'px','--body':B+'px','--title':B*1.7+'px','--small':Math.max(11,B*.726)+'px','--gap':clamp(H*.032,10,22)+'px','--pad':clamp(W*.089,19,49)+'px','--top':clamp(H*.045,12,30)+'px','--lead':clamp(H/342,1.53,1.79)}).forEach(([k,v])=>book.style.setProperty(k,v));
 book.style.width=W*count+'px';book.style.height=H+'px';book.dataset.narrow=count===1;
 $('how').textContent=count===1?'左右轻扫翻页　·　点彩色引注跨册阅读':'捏住页角翻动，或按 ← → 翻阅　·　点彩色引注换书　·　Esc 归架';
}
function navState(){
 const i=active,[title,id,c]=volumes[i];
 desk.style.setProperty('--tone',tone(i));desk.style.setProperty('--cloth',c);
 $('label').textContent=title+'　/　'+id;
 tabs.forEach((b,n)=>{b.setAttribute('aria-current',i===n);b.classList.remove('lit')});
 $('trail').hidden=!trail.length;
 if(trail.length)$('trail').textContent='↩ '+volumes[trail[trail.length-1].i][0]+' '+pad(trail[trail.length-1].at+1);
 const n=sections[i].length;
 if($('dots').dataset.total!==String(n/count)){
  $('dots').innerHTML='';
  for(let j=0;j<n;j+=count)$('dots').insertAdjacentHTML('beforeend','<button data-page="'+j+'"></button>');
  $('dots').dataset.total=n/count
 }
 all('button',$('dots')).forEach((b,j)=>{
  b.setAttribute('aria-label','翻到'+sections[i][j*count]);b.title=sections[i][j*count];b.setAttribute('aria-current',j*count===at)
 });
 $('numbers').textContent=pad(at+1)+(count===2?'–'+pad(at+2):'')+' / '+pad(n);
 $('prev').disabled=at===0&&i===0;
 $('prev').querySelector('span').textContent=at===0&&i!==0?'上一册':'上一页';
 $('next').querySelector('span').textContent=at<lastPage()?'下一页':i===5?'合读':'下一册';
 $('live').textContent=title+'，'+sections[i][at]+'，第'+(at+1)+'页';
}
let pendingOrigin=null;
function originLink(){
 const n=document.activeElement?.closest('[data-go]');
 if(n&&leaves.contains(n))return {to:n.dataset.go,k:+n.closest('.page').dataset.k}
}
const positions=new Map();
function savePosition(){all('#leaves .page').forEach(el=>positions.set(active+':'+el.dataset.k,el.querySelector('.copy').scrollTop))}
function position(el){
 const key=active+':'+el.dataset.k,c=el.querySelector('.copy');
 if(!fits.has(key)){
  el.classList.remove('tight','dense','scroll');
  if(c.scrollHeight>c.clientHeight+1)el.classList.add('tight');
  if(c.scrollHeight>c.clientHeight+1)el.classList.add('dense');
  if(c.scrollHeight>c.clientHeight+2)el.classList.add('scroll');
  fits.set(key,['tight','dense','scroll'].filter(x=>el.classList.contains(x)).map(x=>' '+x).join(''));
 }
 if(el.classList.contains('scroll'))c.tabIndex=0;else c.removeAttribute('tabindex');
 c.scrollTop=positions.get(key)||0;
}
function spreadHTML(k){return count===1?pageHTML(active,k,'solo'):pageHTML(active,k,'L')+pageHTML(active,k+1,'R')}
function render(){
 at=align(at);bookmark[active]=at;book.style.setProperty('--weight',at/lastPage());
 leaves.innerHTML=spreadHTML(at);all('.page',leaves).forEach(position);
 navState()
}
function resetRack(){
 motions.forEach(id=>cancelAnimationFrame(id));peek.fill(0);rack.forEach(el=>{el.style.transition='none';el.style.visibility='';el.parentElement.style.transform=''});restScene()
}
const transit=$('transit');
function openParts(){
 const el=book.getBoundingClientRect(),x=el.right-W,y=el.top;
 let ghost=document.createElement('div');ghost.className='ghost';ghost.setAttribute('aria-hidden','true');ghost.inert=true;
 ghost.style.width=W+'px';ghost.style.left=(W*(count-1))+'px';ghost.style.zIndex='8';
 if(count===2)ghost.innerHTML=pageHTML(active,at,'L');
 else ghost.style.background='linear-gradient(110deg,#e3d8c2,#fffaf0)';
 book.append(ghost);if(count===2)position(ghost.firstElementChild);
 transit.innerHTML=solidMarkup(active);
 const s=transit.firstElementChild;
 return {x,y,ghost,s,cover:s.firstElementChild,box:stack.getBoundingClientRect(),tab:tabs[active].getBoundingClientRect(),shelf:rest(active,0)};
}
function clearParts(){
 if(opening)opening.ghost.remove();$('coverShade').style.background='none';
 transit.innerHTML='';book.classList.remove('opening');book.style.opacity='';book.style.clipPath='';
 for(const e of [leaves,$('binding')])e.style.clipPath='';
 for(const el of [$('tools'),$('tabs'),$('bar'),$('how')])el.style.opacity='';
 desk.style.pointerEvents='';$('wash').style.opacity='';rack[active].style.visibility='';
 opening=null
}
function pathPose(){
 const {x,y,ghost,s,cover,box,tab,mode,v}=opening;
 const base=mode==='shelf',lift=progress(v,0,.27),flight=progress(v,base?.242:0,.61),angle=progress(v,.615,1);
 const a=base?pose(active,lift):{x:tab.x+tab.width*.48,y:tab.bottom-10,s:.03,sy:.03,yaw:22,pitch:-12,roll:tab.x<innerWidth/2?-11:11};
 const arc=Math.sin(Math.PI*flight),u=progress(v,base?.26:0,.55);
 const sx=mix(a.s,W/460,flight),sy=mix(a.sy,H/560,flight);
 s.style.transform=asPose({x:mix(a.x+(base?box.x:0),x,flight)-arc*(base?65:25),y:mix(a.y+(base?box.y:0),y,flight)-arc*(base?34:4),s:sx,sy,yaw:a.yaw*(1-u),pitch:a.pitch*(1-u),roll:a.roll*(1-flight)-arc*3.5});
 s.style.opacity=base?'1':progress(v,0,.18);
 s.style.visibility=angle>=.50?'hidden':'';
 for(let j=1;j<=3;j++)s.children[j].style.opacity=1-progress(flight,.72,1);
 const depth=Math.max(2000,W*4.7),rad=angle*Math.PI;
 cover.style.transform='perspective('+(depth/sx)+'px) rotateY('+(-180*angle)+'deg)';
 ghost.style.transform='perspective('+depth+'px) rotateY('+(-180*angle)+'deg) translateX('+W+'px) rotateY(180deg)';
 ghost.style.visibility=angle<.5?'hidden':'';
 ghost.style.filter='brightness('+(1-.16*Math.sin(rad))+')';
 if(base){
  const under=v<.24;
  rack[active].style.visibility=under?'':'hidden';
  if(under){s.style.visibility='hidden';setPull(active,lift)}
  rack.forEach((r,n)=>{if(n!==active)r.parentElement.style.transform='translateX('+(Math.sign(n-active)*Math.max(0,2-Math.abs(n-active))*(3*lift-6*flight)*sc)+'px)'});
  for(const el of [$('tools'),$('tabs'),$('bar'),$('how')])el.style.opacity=progress(v,.37,.7);
 }
 const clip=count===2?'inset(-65px -65px -75px '+(50*(1-progress(angle,.92,1)))+'%)':'';
 leaves.style.clipPath=clip;
 $('binding').style.clipPath=clip;
 book.style.opacity=progress(v,.555,.615);
 $('coverShade').style.background='linear-gradient(90deg,transparent '+(count===2?49.8:0)+'%,rgba(57,35,6,'+(.28*Math.sin(rad))+') '+(count===2?50:0)+'%,transparent '+(count===2?94:85)+'%)';
 $('wash').style.opacity=base?progress(v,.30,.545):1;
}
function startPath(mode,from,to,second){
 book.classList.add('opening');rack[active].style.visibility='hidden';
 opening={...openParts(),mode,v:from,goal:to,next:second,stamp:0,id:0};
 pathPose();playPath()
}
function playPath(){
 const o=opening;
 cancelAnimationFrame(o.id);o.stamp=performance.now();
 function tick(now){
  if(o!==opening)return;
  const dt=clamp(now-o.stamp,0,52);o.stamp=now;
  o.v=light?o.goal:clamp(o.v+(o.goal===1?1:-1)*dt/(o.mode==='shelf'?(o.goal?1480:1150):580));
  pathPose();
  if(o.v===o.goal)finishPath();else o.id=requestAnimationFrame(tick)
 }
 if(light)tick(o.stamp);else o.id=requestAnimationFrame(tick)
}
function finishPath(){
 const {goal,next,mode,id}=opening;cancelAnimationFrame(id);
 clearParts();
 if(goal===1){
  if(mode==='shelf')resetRack();
  if(next){switchTo(next);return}
  if(pendingOrigin){const n=all('[data-go]',leaves).find(b=>b.dataset.go===pendingOrigin.to&&+b.closest('.page').dataset.k===pendingOrigin.k);pendingOrigin=null;n?.focus({preventScroll:true})}
  if(!desk.contains(document.activeElement))$('close').focus({preventScroll:true});
  return
 }
 if(mode==='shelf'){leave();return}
 if(!next){startPath('shelf',.59,0);return}
 resetRack();active=next.i;at=align(next.at);render();startPath('tab',0,1)
}
function enter(i,k,b,pull=0){
 if(deskVisible)return;
 backFocus=b||controls[i];deskVisible=true;
 active=i;pendingOrigin=null;trail=[];resetRack();
 document.documentElement.classList.add('reading');$('home').inert=true;desk.hidden=false;
 restScene();sizing();at=align(k);render();
 const r=stack.getBoundingClientRect();
 if(r.bottom<60||r.top>innerHeight-40){startPath('shelf',.40,1)}
 else startPath('shelf',pull?.27*(.5-Math.sin(Math.asin(1-2*clamp(pull))/3)):0,1);
 $('close').focus({preventScroll:true})
}
function leave(){
 last={i:active,at:bookmark[active]};
 const r=$('resume');r.hidden=false;r.textContent='续读 · '+volumes[last.i][0]+' '+pad(last.at+1);
 deskVisible=false;active=-1;desk.hidden=true;$('home').inert=false;document.documentElement.classList.remove('reading');
 resetRack();backFocus?.focus({preventScroll:true});
}
function closeBook(){
 if(!deskVisible)return;
 hideToc();cancelHand();stopTurn();savePosition();
 if(opening){
  if(opening.mode==='shelf'){opening.next=null;opening.goal=0;playPath();return}
  clearParts();resetRack();
 }
 startPath('shelf',1,0)
}
function switchTo(dest){
 if(!deskVisible)return;
 hideToc();cancelHand();stopTurn();savePosition();
 if(opening){
  if(opening.mode==='tab'&&opening.goal===0){
   if(dest.i===active){opening.next=null;opening.goal=1;playPath()}
   else opening.next=dest;
   return
  }
  if(opening.mode==='shelf'&&opening.v<.6){
   opening.goal=1;opening.next=dest;playPath();return
  }
 }
 if(dest.i===active){settleOpen();goto(dest.at);return}
 const from=opening?clamp((opening.v-.595)/.405)*.405+.595:1;
 clearParts();startPath('tab',from,0,dest)
}
function settleOpen(){
 if(!opening)return;
 opening.next=null;opening.v=opening.goal=1;pathPose();finishPath()
}
function chooseBook(i,k=bookmark[i],save=true){
 if(!deskVisible)return;
 if(save&&i!==active&&(!trail.length||trail.at(-1).i!==active||trail.at(-1).at!==at))trail.push({i:active,at,origin:originLink()});
 switchTo({i,at:k})
}
function goBack(){
 const t=trail.pop();if(t){pendingOrigin=t.origin;chooseBook(t.i,t.at,false)}
}
// 跨页翻动时，底层左右静止页是 lo、hi+1。翻动的同一张纸正反面是 lo+1、hi。
let hintTilt=null;
function makeTurn(dest){
 if(dest===at)return;
 savePosition();
 const lo=Math.min(at,dest),hi=Math.max(at,dest),start=at===lo?0:1;
 const N=innerWidth<720?14:22,w=W/N;
 turn={lo,hi,v:start,tilt:hand?.tilt??hintTilt??.18,origin:start,goal:1-start,id:0,strips:[],w};
 leaves.innerHTML=(count===2?pageHTML(active,lo,'L'):'')+pageHTML(active,count===2?hi+1:(start?lo:hi),count===2?'R':'solo');
 all('.page',leaves).forEach(position);
 for(const [no,side] of (count===2?[[lo+1,'R'],[hi,'L']] :[[start?hi:lo,'solo']])){
  if(fits.has(active+':'+no))continue;
  leaves.insertAdjacentHTML('beforeend',pageHTML(active,no,side));
  position(leaves.lastElementChild);leaves.lastElementChild.remove()
 }
 const front=start?pageHTML(active,hi,count===2?'L':'solo'):pageHTML(active,lo+count-1,count===2?'R':'solo');
 const back=count===2?(start?pageHTML(active,lo+1,'R'):pageHTML(active,hi,'L')):'<div class="page solo" style="background:#f2ecdc"></div>';
 const frag=document.createDocumentFragment();
 for(let n=0;n<N;n++){
  const strip=document.createElement('div');strip.className='strip';strip.style.height=(H+2*Math.ceil(W*.46)+5)+'px';const reverse=n>=N/2;strip.innerHTML=reverse?back:front;
  const a=reverse?null:strip.firstChild,b=reverse?strip.firstChild:null;
  frag.append(strip);turn.strips.push({strip,a,b})
 }
 book.classList.toggle('backward',!!start);$('leaf').append(frag);
 for(const [j,page] of all('.page',$('leaf')).entries()){
  const c=page.querySelector('.copy');if(c)c.scrollTop=positions.get(active+':'+page.dataset.k)||0;
 }
 book.classList.add('turning');leaves.inert=true;drawTurn()
}
// 把纸沿斜向折线展开成平面、圆柱、背面三段。用同一个弧长坐标投影两侧印刷内容。
function drawTurn(){
 const t=turn,p=t.origin?1-t.v:t.v,m=t.strips.length-2,from= W*(count-1),mid=H*.5;
 const swell=Math.sin(Math.PI*p);
 const grip=clamp(Math.abs(t.tilt)/.31),incline=Math.sign(t.tilt)*grip*Math.min(.41,W/H*.58,29/Math.max(1,W*p))*progress(p,0,.064)*(1-progress(p,.3,1));
 const angle=incline,co=Math.cos(angle),si=Math.sin(angle);
 const r=W*.103*swell, span=Math.PI*r;
 const d=W*(1-p)*co+mid*si-span/2+Math.max(0,mid*Math.abs(si)-W*p*.62);
 const margin=Math.ceil(W*.46)+2,far=W+margin;
 const shade=W*.13*swell;
 // 折线中点在纸上移动，卷边下面的投影随纸张高度展开。
 const center=from-W*count*.5+(d-mid*si)/co;
 $('cue').style.opacity=String(clamp(swell*4));
 $('cue').style.setProperty('--slant',angle+'rad');
 $('cue').style.setProperty('--shadow','linear-gradient(90deg,transparent calc(50% + '+(center*co-1.65*shade)+'px),#49310d5c calc(50% + '+(center*co+shade*.55)+'px),#60411b43 calc(50% + '+(center*co+shade*.87)+'px),transparent calc(50% + '+(center*co+shade*1.68+1)+'px))');
 const pos=n=>n<=0?-margin:n>m+1?far:d+span*(n-1)/m;
 const arc=n=>Math.PI*clamp((n-1)/m);
 const x=n=>n===0?-margin:n>m+1?2*d+span-far:d+r*Math.sin(arc(n));
 for(let j=0;j<m+2;j++){
  const {strip,a,b}=t.strips[j],back=j>m/2;
  let u=pos(j),v=pos(j+1);
  const l=back?j+1:j,h=back?j:j+1,dx=x(h)-x(l),dz=r*(Math.cos(arc(l))-Math.cos(arc(h)));
  if(dx<.008||v<=u){strip.style.display='none';continue}
  const z=r*(1-Math.cos(arc(l))),start=x(l),slope=dz/(v-u);
  strip.style.display='';strip.style.width=(v-u+Math.min(3,.72*(v-u)/dx))+'px';
  strip.style.transform='translate('+(from+co*start+si*margin)+'px,'+(si*start-co*margin-z*.13)+'px) matrix('+(co*dx/(v-u))+','+(si*dx/(v-u)-slope*.13)+','+(-si)+','+co+',0,0)';
  const side=back?b:a;
  side.style.transform=back?'translate('+v+'px,'+margin+'px) rotate('+angle+'rad) translateX('+(-W)+'px)':'translate('+(-u)+'px,'+margin+'px) rotate('+(-angle)+'rad)';
  if(t.origin)side.style.transform+=' translateX('+W+'px) scaleX(-1)';
  const k=(j-.5)/m;
  strip.style.setProperty('--gloss',j===0?'transparent':j===m+1?'rgba(120,85,32,'+(.043*swell)+')':k<.38?'rgba(76,46,22,'+(.025+.24*Math.sin(k*3.9))+')':'rgba(255,249,219,'+(.025+.44*Math.pow(Math.sin((1-k)*Math.PI),2))+')');
 }
 const L=(t.lo+t.v*(t.hi-t.lo))/(sections[active].length-count);
 book.style.setProperty('--weight',L);
}
function finishTurn(goal){
 if(!turn)return;
 cancelAnimationFrame(turn.id);
 const dest=goal?turn.hi:turn.lo;
 $('leaf').replaceChildren();$('cue').style.opacity='0';book.classList.remove('turning','backward');
 leaves.inert=false;turn=null;at=dest;render()
}
function stopTurn(){if(turn)finishTurn(turn.v>=.5?1:0)}
function finishMotion(target,speed=0){
 const t=turn;if(!t)return;
 cancelAnimationFrame(t.id);t.goal=target;
 if(light||Math.abs(target-t.v)<.008){finishTurn(target);return}
 const from=t.v,duration=clamp(Math.sqrt(Math.abs(target-from))*815,225,815),start=performance.now();
 navStateForTurn(t);
 function frame(now){
  if(t!==turn)return;
  const k=clamp((now-start)/duration);
  const momentum=clamp(-speed*duration/W/(count===2?1.76:1)/(target-from),0,2.65); t.v=mix(from,target,smooth(k)+momentum*k*(1-k)*(1-k));
  if(k===1)finishTurn(target);else{drawTurn();t.id=requestAnimationFrame(frame)}
 }
 t.id=requestAnimationFrame(frame)
}
function navStateForTurn(t){
 const planned=t.goal?t.hi:t.lo;
 $('prev').disabled=false;
 all('button',$('dots')).forEach((b,j)=>b.setAttribute('aria-current',j*count===planned))
}
function goto(k){
 settleOpen();
 const dest=clamp(align(k),0,lastPage());
 if(turn){
  if(dest===turn.lo||dest===turn.hi){finishMotion(dest===turn.hi?1:0);return}
  stopTurn()
 }
 if(dest===at)return;
 if(light){savePosition();at=dest;render();return}
 makeTurn(dest);finishMotion(turn.goal)
}
function step(d){
 if(!deskVisible)return;
 if(opening?.next){const next=opening.next;settleOpen();chooseBook(next.i,next.at,false)}
 settleOpen();
 if(turn){
  if((turn.goal===1?1:-1)!==d){finishMotion(1-turn.goal);return}
  finishTurn(turn.goal)
 }
 const to=at+d*count;
 if(to<0){if(active>0)chooseBook(active-1,sections[active-1].length-1);return}
 if(to>lastPage()){if(active<5)chooseBook(active+1,0);else chooseBook(0,8);return}
 goto(to)
}
let lastBlocked=-1;
function blocked(e){return e.detail!==0&&performance.now()-lastBlocked<260}
function handStart(e){
 if(lib.open||$('viewer').open||e.button!==0||!e.isPrimary||hand||e.target.closest('a,button:not(.hit,.principle,.cross),input,summary')||opening||!$('directory').hidden)return;
 const target=e.target.closest('.hit'),reading=book.contains(e.target);
 if(!target&&!reading)return;
 const i=target?Number(target.dataset.pull):-1;
 const f=i>=0?peek[i]:0; if(i>=0)cancelAnimationFrame(motions[i]);
 hand={tilt:clamp((e.clientY-book.getBoundingClientRect().top)/H-.5,-.5,.5)*.62,id:e.pointerId,el:target||book,i,x:e.clientX,y:e.clientY,prev:e.clientX,time:e.timeStamp,vx:0,start:f,drag:false};
 if(i>=0)rack[i].style.transition='none'
}
function moveHand(e){
 const h=hand;if(!h||h.id!==e.pointerId)return;
 const dx=e.clientX-h.x,dy=e.clientY-h.y;
 if(!h.drag){
  if(Math.abs(dx)<6&&Math.abs(dy)<7)return;
  if(Math.abs(dy)>Math.abs(dx)*1.18){cancelHand();return}
  h.drag=true;
  try{h.el.setPointerCapture(e.pointerId)}catch{}
  if(h.i<0){
   if(turn){cancelAnimationFrame(turn.id);h.start=turn.v;h.tilt=turn.tilt}
   else{
    const next=at+(dx<0?1:-1)*count;
    if(next>=0&&next<=lastPage()&&!light){makeTurn(next);h.start=turn.v}
   }
  }
 }
 if(e.cancelable)e.preventDefault();
 h.vx=(e.clientX-h.prev)/Math.max(1,e.timeStamp-h.time);h.time=e.timeStamp;h.prev=e.clientX;
 if(h.i>=0){
  h.pull=clamp(h.start-dx/(154*sc));
  if(!light)setPull(h.i,h.pull);
  rack.forEach((r,n)=>{if(n!==h.i&&!light)r.parentElement.style.transform='translateX('+(Math.sign(n-h.i)*Math.max(0,2-Math.abs(n-h.i))*3*h.pull*sc)+'px)'})
 }else if(turn){
  const gripDistance=Math.abs(h.x-book.getBoundingClientRect().left-W)/W;turn.v=clamp(h.start-dx/W/(count===2?clamp(gripDistance*2,1.24,2):1));turn.tilt=clamp(h.tilt-dy/H*.47,-.31,.31);drawTurn()
 }
}
function releaseHand(e,abort=false){
 if(!hand||(e&&hand.id!==e.pointerId))return;
 const h=hand;hand=null;
 if(h.el.hasPointerCapture(h.id))h.el.releasePointerCapture(h.id);
 if(!h.drag){if(h.i>=0)hover(h.i,false);return}
 lastBlocked=performance.now();
 const speed=e&&e.timeStamp-h.time<85?h.vx:0;
 if(h.i>=0){
  if(!abort&&(h.pull>.43||(speed<-.65&&h.pull>.19))){enter(h.i,bookmark[h.i],h.el,h.pull)}
  else{
   rack.forEach(el=>{const p=el.parentElement;if(!light)p.animate([{transform:p.style.transform||'none'},{transform:'translateY(0px)'}],{duration:330,easing:'ease-out'});p.style.transform=''});
   hover(h.i,false)
  }
 }else if(turn){
  const projected=turn.v-clamp(speed*.125,-.24,.24);
  finishMotion(abort?turn.origin:projected>.5?1:0,abort?0:speed)
 }else if(e&&!abort&&Math.abs(e.clientX-h.x)>Math.min(60,W*.17))step(e.clientX<h.x?1:-1)
}
function cancelHand(){releaseHand(null,true)}
document.addEventListener('pointerdown',handStart);
document.addEventListener('pointermove',moveHand,{passive:false});
document.addEventListener('pointerup',e=>releaseHand(e));
document.addEventListener('pointercancel',e=>releaseHand(e,true));
document.addEventListener('lostpointercapture',e=>{if(hand?.drag&&e.target===hand.el&&hand.id===e.pointerId)cancelHand()});
window.addEventListener('blur',cancelHand);
function hideToc(){if($('directory').hidden)return;$('directory').hidden=true;$('tocToggle').setAttribute('aria-expanded','false');$('tocToggle').focus({preventScroll:true})}
function showToc(){
 settleOpen();stopTurn();
 $('directory').hidden=false;$('tocToggle').setAttribute('aria-expanded','true');
 $('list').innerHTML=sections[active].map((title,j)=>'<button data-page="'+j+'" aria-current="'+(align(j)===at)+'"><small>'+pad(j+1)+'</small>'+title+'</button>').join('');
 $('dismiss').focus({preventScroll:true});
}
$('directory').onclick=e=>{if(e.target===$('directory'))hideToc()};
$('dismiss').onclick=hideToc;$('tocToggle').onclick=showToc;
$('trail').onclick=goBack;
$('close').onclick=closeBook;
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('resume').onclick=e=>{if(last)enter(last.i,last.at,e.currentTarget)};
function syncMotion(){
 document.documentElement.classList.toggle('lite',light);$('motion').setAttribute('aria-pressed',light);$('motion').title=light?'恢复完整动效':'减少翻动与位移';
 if(light&&turn)finishTurn(turn.goal);
 if(light&&opening)playPath()
}
$('motion').onclick=()=>{light=!light;syncMotion()};
motionPref.addEventListener('change',()=>{light=motionPref.matches;syncMotion()});
document.addEventListener('click',e=>{
 const go=e.target.closest('[data-go]'),page=e.target.closest('[data-page]'),b=e.target.closest('[data-step]');
 if(go){
  if(leaves.contains(go)&&blocked(e))return;
  const [i,k]=go.dataset.go.split(':').map(Number);
  if(deskVisible){go.focus({preventScroll:true});chooseBook(i,k)}else enter(i,k,go);
 }else if(page){
  hideToc();goto(+page.dataset.page)
 }else if(b&&!turn){
  stages[active]=+b.dataset.step;
  const epage=b.closest('.page');const key=active+':'+epage.dataset.k;positions.set(key,epage.querySelector('.copy').scrollTop);
  fits.delete(key);const el=b.closest('.stages');el.innerHTML=draft(active);position(epage);el.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }else if(deskVisible&&leaves.contains(e.target)&&!e.target.closest('button')&&!blocked(e)&&!opening&&!turn){
  const box=book.getBoundingClientRect();
  hintTilt=clamp((e.clientY-box.top)/H-.5,-.5,.5)*.62;
  if(e.clientX-box.left<.105*W)step(-1);
  if(box.right-e.clientX<.105*W)step(1);hintTilt=null
 }
});
for(const ev of ['pointerover','pointerout','focusin','focusout']){
 leaves.addEventListener(ev,e=>{const b=e.target.closest('.cross,.principle');if(!b||b.contains(e.relatedTarget))return;
 tabs[Number(b.dataset.go.split(':')[0])].classList.toggle('lit',ev==='pointerover'||ev==='focusin')})
}
document.addEventListener('keydown',e=>{
 if(lib.open||$('viewer').open||!deskVisible||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Escape'){
  e.preventDefault();if(hand)cancelHand();else if(!$('directory').hidden)hideToc();else closeBook();return
 }
 if(e.key==='Tab'){
  const scope=$('directory').hidden?desk:$('toc');
  const list=all('button:not(:disabled),[tabindex="0"]',scope).filter(el=>el.offsetWidth&&!el.closest('[inert],[hidden]'));
  const n=list.indexOf(document.activeElement);
  if(n<0||(e.shiftKey?n===0:n===list.length-1)){e.preventDefault();list[e.shiftKey?list.length-1:0]?.focus()}
  return
 }
 if(!$('directory').hidden||hand)return;
 if(['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Backspace'].includes(e.key)){
  e.preventDefault();if(e.key==='Backspace')goBack();else if(e.key==='Home'||e.key==='End')goto(e.key==='Home'?0:lastPage());
  else step(['ArrowLeft','PageUp'].includes(e.key)?-1:1)
 }
});
let resizeId=0;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(resizeId);resizeId=requestAnimationFrame(()=>{
  cancelHand();if(deskVisible){
   if(opening?.mode==='shelf'&&opening.goal===0){clearParts();leave();return}
   if(opening){const dest=opening.next;settleOpen();if(dest){active=dest.i;at=dest.at}}
   stopTurn();savePosition();sizing();at=align(at);render();if(!$('directory').hidden)showToc();
  }
  restScene()
 });
});
restScene();syncMotion();

function resetEdge(){for(const e of all('.page.edge',leaves))e.classList.remove('edge','upper','leftEdge')}
book.addEventListener('pointerleave',resetEdge);
book.addEventListener('pointermove',e=>{
 if(hand||opening||turn||light||e.pointerType!=='mouse')return;
 const b=book.getBoundingClientRect(),x=e.clientX-b.x,y=e.clientY-b.y,left=x<W*.105;
 const pg=e.target.closest('#leaves>.page');
 if(!pg||e.target.closest('button')||(!left&&b.right-e.clientX>=W*.105)||Math.min(y,H-y)>H*.22||(left&&at===0&&active===0)){resetEdge();return}
 pg.classList.add('edge');pg.classList.toggle('upper',y<H/2);pg.classList.toggle('leftEdge',left)
})
