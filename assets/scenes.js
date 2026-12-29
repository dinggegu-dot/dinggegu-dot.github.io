/* 各场景只在可见时测量。离开页面要结束手势、停止播放，保留已经确认的结果。 */
window.StudioScenes=({kit,control,on,signal,dialog,openWork,svg,arrow,two,state})=>{
const {works,photos,photoSrc,thumbSrc}=YUGUANG_DATA;
const clip=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const fade=t=>clip(t)**2*(3-2*clip(t));
function scene(root){
  const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  return {$,all,bind(){
    for(const b of all('button'))control(b);
  }};
}
function resize(el,fn){
  const ro=new ResizeObserver(()=>{if(el.offsetWidth)fn()});
  ro.observe(el);signal.addEventListener('abort',()=>ro.disconnect());
}
const stamp=(h)=>two(Math.floor(h/60))+':'+two(Math.floor(h%60));
const undoIcon=svg('<path d="m9 4-6 6 6 6M3 10h11a6 6 0 0 1 0 12"/>',16);
return [proofs,sunrise,archive,review];
function proofs(root){
  const ids=[3192,3108,2867,3458,3780,3567];
  const key='dingge.motion.prints',names=ids.map(n=>photos.find(x=>x.id===n).title);
  let saved=[],draft=state.draft||[],history=state.history||[],viewing=!!state.viewing;
  // 切换导览语言会重建场景。优先读当前选集，浏览器禁用存储也能继续操作。
  if(Array.isArray(state.saved))saved=state.saved.filter(n=>ids.includes(n));
  else try{const loaded=JSON.parse(sessionStorage.getItem(key)||'[]');saved=ids.filter(n=>loaded.includes(n))}catch{}
  root.innerHTML=`<div class="proofs">
    <div class="proof-table">
      <div class="proof-sheet">
        <div class="proof-title"><b>雪线与湖岸</b><small>CONTACT PRINTS　 01 — 06</small></div>
        <div class="proof-grid">${ids.map((n,i)=>`<div class="proof-cell"><small>${two(i+1)}　DSCF${n}</small>
          <button class="proof-print" data-physical aria-label="${names[i]}"><img src="${thumbSrc(n)}" alt="" draggable="false">
          <svg viewBox="0 0 150 100" aria-hidden="true"><path pathLength="1" d="M130 2C94-12 13 4 2 46S38 112 95 96 174 25 130 8Q105 -4 63 0"/></svg></button></div>`).join('')}</div>
      </div>
      <div class="proof-pocket"><div class="proof-mouth"></div>
        <button class="proof-folder"><span>底片选集</span><small>SELECTED　/　<b></b></small></button>
      </div>
    </div>
    <div class="proof-actions"><button class="proof-all"><span></span></button><button class="proof-take"><span></span>${arrow}</button><button class="proof-undo">${undoIcon}撤销</button></div>
    <span class="sr" role="status"></span></div>
    `;
  const {$,all,bind}=scene(root),pocket=$('.proof-pocket'),folder=$('.proof-folder'),take=$('.proof-take'),undo=$('.proof-undo'),choose=$('.proof-all');
  const prints=all('.proof-print'),cells=all('.proof-cell');
  const mouth=$('.proof-mouth');
  let frames=[];
  const amount=i=>saved.includes(ids[i]);
  const paint=()=>{
    if(!frames.length)return;
    let raise=0;
    prints.forEach((p,i)=>{
      const {x,y,k,h}=frames[i],a=clip(motions[i].value);
      // 先将相片悬在袋口，越过纸边才改变前后层级。
      const lift=Math.sin(a*Math.PI),u=fade(a/.72),drop=fade((a-.68)/.32);
      const slot=y-h*(1-drop);
      raise=Math.max(lift,raise);
      const degrees=[-8,4,-3,8,-5,2][i];
      p.style.transform=`translate3d(${x*u+lift*(i-2.5)*6}px,${slot*u-lift*16}px,0) rotate(${degrees*(a+lift*.55)}deg) scale(${1+(k-1)*u})`;
      p.style.zIndex=a>.69?'3':String(10+i);
      p.style.opacity=String(1-.93*clip(dim[i].value));

    });
    mouth.style.transform=`translateY(${raise*7}px)`;
    folder.style.transform=`perspective(520px) rotateX(${raise*-13}deg)`;

  };
  const queue=()=>kit.paint(paint);
  const motions=ids.map((_,i)=>kit.spring(+amount(i),queue,11+i*.68,1,.001));
  const dim=ids.map(()=>kit.spring(0,queue,16,1,.002));
  function measure(){
    if(!root.offsetWidth)return;
    const r=pocket.getBoundingClientRect();
    frames=cells.map((c,i)=>{
      const b=c.getBoundingClientRect();
      return {h:r.height*.32,x:r.left+r.width*(.49+.032*(i%3-1))-b.left-b.width/2,y:r.top+r.height*(.27+.025*(i%3))-b.top-b.width/2*2/3,k:Math.min(r.width*.77/b.width,r.height*.85/(b.width*2/3))};
    });
    paint();
  }
  function update(){
    root.classList.toggle('proof-open',viewing);
    const allSelected=draft.length===ids.length-saved.length;
    $('.proof-title b').textContent=viewing?'已选相片':'雪线与湖岸';
    $('.proof-title small').textContent=viewing?'点选单张放回':'CONTACT PRINTS　 01 — 06';
    $('.proof-folder b').textContent=two(saved.length);
    folder.disabled=!saved.length;
    folder.setAttribute('aria-label',(viewing?'返回底片':'打开底片选集')+'，'+saved.length+' 张');
    folder.setAttribute('aria-expanded',String(viewing));
    take.disabled=!viewing&&!draft.length&&!saved.length;
    take.querySelector('span').textContent=viewing?'返回底片':draft.length?`收进选集 · ${draft.length}`:saved.length?'查看选集':'收进选集';
    choose.querySelector('span').textContent=viewing?'全部放回':allSelected?'取消全选':'全选';
    choose.disabled=!viewing&&saved.length===ids.length;
    undo.disabled=!history.length||viewing;
    prints.forEach((p,i)=>{
      const picked=draft.includes(ids[i]);
      p.classList.toggle('marked',picked);
      p.setAttribute('aria-label',(amount(i)?'放回 ':'选择 ')+names[i]);
      motions[i].to(+(amount(i)&&!viewing));
      dim[i].to(+(viewing&&!amount(i)));
      p.tabIndex=amount(i)===viewing?0:-1;
      p.inert=p.tabIndex<0;
      p.style.pointerEvents=p.tabIndex===0?'auto':'none';
      p.setAttribute('aria-pressed',String(picked));
    });

    $('.proofs [role=status]').textContent=`已圈选 ${draft.length} 张，选集 ${saved.length} 张`;
    try{sessionStorage.setItem(key,JSON.stringify(saved))}catch{}
    paint();
  }
  function apply(next){
    history.push({saved,draft});if(history.length>20)history.shift();
    saved=next;draft=[];viewing=false;update();
  }
  prints.forEach((p,i)=>on(p,'click',()=>{
    const n=ids[i];
    if(viewing&&amount(i)){apply(saved.filter(id=>id!==n));take.focus({preventScroll:true});return}
    if(viewing||amount(i))return;
    draft=draft.includes(n)?draft.filter(id=>id!==n):[...draft,n];update();
  }));
  on(choose,'click',()=>{
    if(viewing){apply([]);choose.focus({preventScroll:true});return}
    draft=draft.length===ids.length-saved.length?[]:ids.filter(n=>!saved.includes(n));update();
  });
  function browse(){viewing=!viewing;update();(viewing?prints.find((_,i)=>amount(i)):take)?.focus({preventScroll:true})}
  on(folder,'click',browse);
  on(take,'click',()=>{if(viewing||!draft.length)browse();else apply([...saved,...draft])});
  on(undo,'click',()=>{if(history.length){({saved,draft}=history.pop());update();if(undo.disabled)take.focus({preventScroll:true})}});
  bind();resize($('.proof-table'),measure);update();
  return {show:measure,esc(){if(viewing){browse();return true}},snapshot:()=>({saved:saved.slice(),draft,history,viewing})};
}
function sunrise(root){
  const modes=['步行','骑行','驾车'],cost=[48,19,12],low=15*60,high=21*60;
  const icons=['<circle cx="14" cy="4" r="2"/><path d="m6 13 2-4 5-2 3 5 4 1M13 8l-2 6-6 7m6-7 5 2 1 6"/>','<circle cx="5.5" cy="16" r="4"/><circle cx="18.5" cy="16" r="4"/><path d="m18 16-3-11h-3M9 16l5-7H7l-1-3H4m3 3-2 7h4l-2-7"/>','<path d="m3 12 3-7h12l3 7v6H3Zm0 0h18M5 18v2m14-2v2M6 15h2m8 0h2"/>'];
  let mode=state.mode??1,minutes=state.minutes??1140,grab=null;
  root.innerHTML=`<div class="outing">
    <div class="lake">
      <img src="${photoSrc(3780)}" alt="赛里木湖畔，天色模拟" draggable="false">
      <div class="lake-night"></div><div class="lake-ray"></div>
      <svg class="lake-arc" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d="M 60 90 Q 500 72 940 444"/><path class="sun-trail" pathLength="1" d="M 60 90 Q 500 72 940 444"/></svg>
      <div class="sun-reflection"></div><i class="lake-sun"></i>
      <div class="lake-legend"><span>赛里木湖　/　拍摄计划</span><span>天色模拟</span></div>
      <div class="lake-watch"><div><small>到达湖边</small><strong></strong></div><span></span></div>
      <div class="lake-ticks">${['15','16','17','18','19','20','21'].map(h=>`<span>${h}:00</span>`).join('')}</div>
      <input type="range" class="sun-time" min="${low}" max="${high}" step="1" value="${minutes}" aria-label="计划到达时间">
    </div>
    <div class="itinerary">
      <div class="trip-top"><div><small>从住处出发</small><b></b></div><div class="trip-line"><i></i><em></em></div><div><small>湖边机位</small><b></b></div></div>
      <div class="trip-options" role="group" aria-label="出行方式">${modes.map((m,i)=>`<button>${svg(icons[i],18)}${m}</button>`).join('')}</div>
      <div class="minute" role="group" aria-label="微调到达时间"><button data-add="-1" aria-label="提前一分钟">−</button><span role="status">微调到达时间</span><button data-add="1" aria-label="推迟一分钟">＋</button></div>
      <div class="trip-picks">${[990,1140,1200,1245].map((t,i)=>`<button data-hour="${t}">${['午后','斜阳','日落','蓝调'][i]} <small>${stamp(t)}</small></button>`).join('')}</div>
    </div>
  </div>`;
  const {$,all,bind}=scene(root),lake=$('.lake'),slider=$('.sun-time'),options=$('.trip-options'),buttons=all('.trip-options button'),picks=all('[data-hour]');
  const track=kit.rail(options,buttons,mode,{drag:true,ink:true});
  const path=$('.sun-trail'),sun=$('.lake-sun'),line=$('.trip-line i');
  let previous=minutes-cost[mode];
  const nudges=all('[data-add]');
  const fraction=m=>clip((m-low)/(high-low));
  const wave=kit.spring(fraction(minutes),t=>{
    lake.style.setProperty('--shine',(6+88*t)+'%');
    lake.style.setProperty('--reflection',Math.sin(t*Math.PI)*clip((.885-t)*16)*.84);
  },10.8,1,.0005);
  function color(t){
    const x=6+88*t,y=(90-36*t+390*t*t)/6;
    sun.style.left=x+'%';sun.style.top=y+'%';
    path.style.strokeDashoffset=1-t;
    lake.style.setProperty('--ray-x',x+'%');lake.style.setProperty('--ray-y',y+'%');
    lake.style.setProperty('--gold',fade((t-.29)*2.05)*fade((.98-t)*6.5));
    lake.style.setProperty('--night',fade((t-.68)*3.15));
    lake.style.setProperty('--day',fade((.885-t)*19));
    lake.style.setProperty('--sun-x',x+'%');
  }
  const travel=kit.spring(fraction(minutes),color,12,1,.0003);
  const marker=kit.spring(cost[mode],v=>line.style.transform='scaleX('+v/48+')',13,.86,.01);
  function change(m,now=false){
    minutes=Math.round(clip(m,low,high));slider.value=minutes;
    const time=stamp(minutes);
    nudges[0].setAttribute('aria-disabled',minutes===low);
    nudges[1].setAttribute('aria-disabled',minutes===high);
    $('.minute [role=status]').textContent='到达 '+time+'　± 1 分钟';
    $('.lake-watch strong').textContent=time;
    $('.lake-watch>span').textContent=minutes<1080?'午后':minutes<1170?'斜阳':minutes<=1210?'日落前后':'蓝调';
    const [a,b]=all('.trip-top b');const leave=minutes-cost[mode];
    a.setAttribute('aria-label',stamp(leave));
    kit.digits(a,stamp(leave),leave<previous?-1:1,now);previous=leave;
    b.textContent=time;
    $('.trip-line em').textContent=cost[mode]+' 分钟';
    slider.setAttribute('aria-valuetext',time);
    picks.forEach(p=>p.setAttribute('aria-pressed',+p.dataset.hour===minutes));
    travel.to(fraction(minutes),now);wave.to(fraction(minutes));marker.to(cost[mode]);
  }
  buttons.forEach((b,i)=>on(b,'click',()=>{mode=i;track.set(i);change(minutes)}));
  picks.forEach(p=>on(p,'click',()=>{cancel();change(+p.dataset.hour)}));
  nudges.forEach(b=>on(b,'click',()=>{cancel();change(minutes+Number(b.dataset.add))}));
  function move(e){
    if(grab?.id!==e.pointerId)return;
    const r=lake.getBoundingClientRect();
    change(low+(high-low)*clip(((e.clientX-r.left)/r.width-.06)/.88),true);
  }
  on(slider,'pointerdown',e=>{
    if(e.button||!e.isPrimary)return;
    e.preventDefault();slider.focus({preventScroll:true});slider.setPointerCapture(e.pointerId);
    grab={minutes,id:e.pointerId};move(e);
  });
  on(slider,'pointermove',e=>{if(e.isPrimary)move(e)});
  on(slider,'pointerup',e=>{if(e.pointerId===grab?.id){move(e);grab=null}});
  function cancel(){if(grab!==null){const {minutes:m,id}=grab;grab=null;if(slider.hasPointerCapture(id))slider.releasePointerCapture(id);change(m);return true}}
  on(slider,'pointercancel',cancel);on(slider,'lostpointercapture',cancel);on(window,'blur',cancel);
  on(slider,'input',()=>change(+slider.value,true));
  bind();change(minutes,true);wave.snap();marker.snap();
  return {show(){track.sync()},hide:cancel,esc:()=>cancel()||options.hasAttribute('data-dragging'),snapshot:()=>({minutes:grab?.minutes??minutes,mode})};
}
function archive(root){
  const list=works.slice(0,4),tags=['研报溯源','样本核验','交叉复核','局部换装'];
  root.innerHTML=`<div class="case-table">
    <div class="case-intro"><h2>项目档案</h2>
      <p>抽出一份档案，看看产品最初想解决的那个问题。</p>
      <span>01 — 04　 /　 AI PRODUCTS</span></div>
    <div class="case-drawer">
      ${list.map((w,i)=>`<button class="case-file" data-project="${i}" data-physical aria-expanded="false" style="--n:${i}">
        <span class="case-tab">${two(i+1)}</span><b>${w.shortTitle}</b><small>${tags[i]}</small>
        <span class="case-flap"><em>顾丁阁　 /　产品手稿</em></span>
      </button>`).join('')}
    </div>
    <div class="case-reader" hidden>
      <button class="return-work">${arrow} 放回档案</button>
      <div class="case-leaf">
        <div class="case-insert">
          <small></small><b></b><p></p>
          <button class="open-work u-line">查看项目 ↗</button>
        </div>
        <div class="case-frame"></div>
        <div class="case-grip" aria-hidden="true"><i></i></div>
      </div>
    </div>
  </div>`;
  const {$,all,bind}=scene(root);
  const table=$('.case-table'),drawer=$('.case-drawer'),reader=$('.case-reader'),leaf=$('.case-leaf'),intro=$('.case-intro');
  const plates=list.map(w=>{
    const img=new Image();img.alt=w.shortTitle+' 产品图版';img.src=w.cover;
    return img;
  });
  const files=all('.case-file'),back=$('.return-work'),open=$('.open-work'),copy=$('.case-insert');
  let chosen=null,aim=false,drag=null,coords=null,clickBlock=false,queued=null;
  function measure(){
    if(chosen==null||!table.offsetWidth)return;
    const f=files[chosen],end=$('.case-frame'),r=drawer.getBoundingClientRect(),view=table.getBoundingClientRect();
    const width=end.offsetWidth*.62;
    const x=r.left-view.left+r.width/2-table.clientWidth/2;
    const y=r.top-view.top+f.offsetTop+f.offsetHeight*.4-table.clientHeight/2;
    coords={x,y,scale:Math.min(.73,Math.max(.46,width/leaf.offsetWidth+.28)),distance:Math.max(150,view.height*.53)};
    draw(progress.value);
  }
  function draw(value,done=false){
    if(!coords||chosen==null)return;
    const t=clip(value),u=fade(t/.95),{x,y,scale}=coords;
    for(const [i,el] of files.entries()){
      const me=i===chosen;
      const other=fade((t-.12)/.66);
      el.style.transform=`translateY(${me?-t*23:other*(20+(i-chosen)*19)}px)`;
      el.style.opacity=1-(me?fade((t-.23)/.44):other);
    }
    intro.style.opacity=1-fade(t/.47);
    intro.style.transform=`translateX(${-40*u}px)`;
    leaf.style.transform=`translate3d(${x*(1-u)}px,${y*(1-u)-Math.sin(Math.PI*t)*58}px,0) rotate(${Math.sin(t*Math.PI)*-4}deg) scale(${scale+(1-scale)*t})`;
    leaf.style.clipPath=`inset(0 0 ${60*(1-fade(t/.66))}% 0 round 2px)`;
    leaf.style.opacity=fade(t/.25);
    copy.style.opacity=fade((t-.4)/.55);
    copy.style.transform=`translateY(${(1-t)*18}px)`;
    back.style.opacity=.45+.55*t;
    open.inert=!aim||t<.68;
    if(done&&!aim&&!drag){
      const el=files[chosen];reader.hidden=true;drawer.inert=false;
      files.forEach(f=>{f.style.transform='';f.style.opacity=''});
      chosen=null;coords=null;
      if(queued!=null){
        const next=queued;queued=null;prepare(next);set(true);
      }else if(!root.inert)el.focus({preventScroll:true});
    }
  }
  const progress=kit.spring(0,draw,10.7,1,.0005);
  function prepare(i){
    if(chosen!==null)return;
    chosen=i;reader.hidden=false;
    const w=list[i];
    $('.case-insert small').textContent='NO. '+two(i+1)+'   /   '+tags[i];
    $('.case-insert b').textContent=w.shortTitle;
    $('.case-insert p').textContent=w.lead;
    $('.case-frame').replaceChildren(plates[i]);
    open.dataset.gotoWork=i;measure();
  }
  function set(up,instant=false,velocity){
    if(chosen===null)return;
    aim=up;
    files[chosen].setAttribute('aria-expanded',up);
    drawer.inert=up;
    if(up&&!instant)back.focus({preventScroll:true});
    open.inert=!up||progress.value<.68;
    const goal=+up;
    progress.to(goal,instant||(progress.value===goal&&progress.velocity===0),velocity);
  }
  function begin(e,i){
    if(drag||!e.isPrimary||e.button||e.target.closest('.open-work'))return;
    const inside=i==null;
    clickBlock=false;
    if(!inside&&chosen!==null)return;
    drag={i,y:e.clientY,id:e.pointerId,from:progress.value,inside,moved:false,aim};
    if(inside)progress.stop();
  }
  function move(e){
    if(!drag||drag.id!==e.pointerId)return;
    const dy=drag.y-e.clientY;
    if(!drag.moved){
      if(Math.abs(dy)<5)return;
      drag.moved=true;clickBlock=true;drag.last=e.timeStamp;drag.speed=0;
      if(!drag.inside)prepare(drag.i);
      table.setPointerCapture(e.pointerId);
    }
    const next=clip(drag.from+dy/coords.distance);
    const dt=e.timeStamp-drag.last;
    if(dt>0)drag.speed=clip(.52*drag.speed+.48*(next-progress.value)*1000/dt,-2.6,2.6);
    drag.last=e.timeStamp;
    progress.to(next,true);
  }
  function release(e,cancel=false){
    if(!drag||e&&e.pointerId!==drag.id)return;
    const d=drag;drag=null;
    if(table.hasPointerCapture(d.id))table.releasePointerCapture(d.id);
    if(cancel)clickBlock=true;
    if(d.moved||d.inside)set(cancel||!d.moved?d.aim:progress.value>(d.inside ? .67 : .33),false,!cancel&&e&&e.timeStamp-d.last<65?d.speed:0);
  }
  files.forEach((el,i)=>{
    on(el,'pointerdown',e=>begin(e,i));
    on(el,'click',e=>{
      if(e.detail&&clickBlock)return;
      if(chosen!=null&&chosen!==i){queued=i;return}
      queued=null;prepare(i);set(true);
    });
  });
  on(leaf,'pointerdown',e=>begin(e,null));
  on(window,'pointermove',move);on(window,'pointerup',e=>release(e));
  on(window,'pointercancel',e=>release(e,true));on(window,'blur',()=>release(null,true));
  on(table,'lostpointercapture',e=>{if(e.target===table)release(e,true)});
  on(back,'click',()=>{queued=null;set(false)});on(open,'click',()=>{if(aim&&chosen!=null)openWork(chosen,open)});
  resize(table,measure);bind();
  let restore=state.chosen;
  return {
    show(){if(restore!=null){prepare(restore);set(true,true);restore=null}else if(chosen!==null)measure()},
    hide(){queued=null;release(null,true);set(aim,true)},
    esc(){queued=null;if(chosen==null&&!drag)return false;if(drag)release(null,true);else set(false);return true},
    snapshot:()=>({chosen:aim?chosen:null})
  };
}
function review(root){
  const movie=works[2],ch=movie.chapters;
  const initial=state.loop||[ch[1].t,ch[2].t];
  const precise=t=>stamp(t)+'.'+(Math.floor(t*10+.00001)%10);
  const playIcon=svg('<path class="sc-tri" d="M7 4.5 20 12 7 19.5Z"/><path class="sc-bars" d="M6 5h4v14H6z M14 5h4v14h-4z"/>',20);
  root.innerHTML=`<div class="cutting">
    <div class="cut-main">
      <div class="cut-view">
        <video class="ix-film" poster="${movie.poster}" preload="none" playsinline aria-label="${movie.shortTitle}，${movie.videoKind}"></video>
        <div class="cut-ghost" aria-hidden="true"><span></span></div><div class="cut-msg" role="status"></div>
      </div>
      <div class="cut-cues"><h2>${movie.shortTitle}</h2>
      ${ch.map((c,i)=>`<button data-chapter="${i}" title="${c.label}"><small>${c.code}</small>${['软件直连','多轮复核','共享状态','职责边界'][i]}</button>`).join('')}</div>
    </div>
    <div class="cut-tape">
      <div class="cut-row"><button class="ix-play" aria-label="播放">${playIcon}</button><span class="ix-time" aria-label="已播放时间">00:00</span>
      <span class="cut-end">/　00:48</span>
      <button class="cut-loop">${svg('<path d="M2 12a6 6 0 0 1 6-6h12l-3-3m3 3-3 3M22 12a6 6 0 0 1-6 6H4l3-3m-3 3 3 3"/>',17)}<span>循环片段</span></button></div>
      <div class="cut-line"><div class="cut-frames">${Array.from({length:16},(_,i)=>`<i style="background-position:${i%16*100/15}% ${Math.floor(i/16)*50}%"></i>`).join('')}</div>
        <div class="cut-region"><i></i></div>
        <input class="cut-seek" aria-label="视频进度" type="range" min="0" max="48" step=".05" value="0">
        <div class="cut-head"></div><div class="cut-intent"></div>
        ${['起点','终点'].map((s,i)=>`<button class="cut-knob" data-physical role="slider" aria-label="片段${s}" aria-orientation="horizontal"><i></i><small></small></button>`).join('')}
      </div>
      <div class="trim-tools">
        ${['起点','终点'].map((s,i)=>`<div role="group" aria-label="调整${s}">${[-1,1].map(d=>`<button data-edge="${i}" data-tenths="${d}" aria-label="${s}${d===1?'增加':'减少'}零点一秒">${d===1?'＋':'−'}</button>`).join(`<span>${s} <output></output></span>`)}</div>`).join('')}
      </div>
    </div>
  </div>`;
  const {$,all,bind}=scene(root),v=$('video'),seek=$('.cut-seek'),head=$('.cut-head'),bar=$('.cut-line');
  const knobs=all('.cut-knob'),loop=$('.cut-loop'),buttons=all('[data-chapter]'),play=$('.ix-play'),msg=$('.cut-msg'),ghost=$('.cut-ghost');
  let range=initial.slice(),enabled=!!state.enabled,now=state.time||0,pending=null,drag=null,run=false,duration=48,visible=false,token=0,raf=0,timeout=0;
  let retry=null;
  const times=all(".trim-tools output");
  const pct=x=>100*x/duration+'%';
  function frame(node,n){
    const i=clip(Math.floor(n),0,47);
    node.style.backgroundPosition=(i%16*100/15)+'% '+Math.floor(i/16)*50+'%';
  }
  all('.cut-frames i').forEach((el,i)=>frame(el,i*3+1));
  const edges=range.map((n,i)=>kit.spring(n,x=>{
    knobs[i].style.left=pct(x);
    // 选章时夹子会扫过进度条。途中点时间线仍是定位，接近落点后才接管拖动。
    knobs[i].style.pointerEvents=Math.abs(x-range[i])>.1?'none':'';
    bar.style.setProperty(i?'--out':'--in',pct(x));
  },15,.98,.003));
  function showRange(immediate=false){
    knobs.forEach((b,i)=>{
      b.setAttribute('aria-valuemin',i?range[0]+1:0);
      b.setAttribute('aria-valuemax',i?duration:range[1]-1);
      b.setAttribute('aria-valuenow',range[i]);
      b.setAttribute('aria-valuetext',precise(range[i])+' 秒');times[i].textContent=precise(range[i]);
      b.querySelector('small').textContent=stamp(range[i]);
      edges[i].to(range[i],immediate);
    });
    loop.setAttribute('aria-pressed',enabled);
    $('.cut-loop span').textContent=enabled?'循环中 · '+(range[1]-range[0]).toFixed(1)+'s':'循环片段';
    bar.classList.toggle('is-loop',enabled);
    bar.classList.toggle('near-start',range[0]<duration*.12);
    bar.classList.toggle('near-end',range[1]>duration*.88);
    bar.classList.toggle('tight',range[1]-range[0]<duration*.17);
  }
  function cursor(t){
    seek.value=t;head.style.left=pct(t);
    $('.ix-time').textContent=stamp(t);
    seek.setAttribute('aria-valuetext',stamp(t));
  }
  function feedback(){
    play.setAttribute('aria-label',pending?'取消定位':run?'暂停':'播放');
    play.classList.toggle('running',run||!!pending);
    const n=ch.findLastIndex(c=>now>=c.t-.025);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
  }
  function stop(text=''){
    token++;clearTimeout(timeout);cancelAnimationFrame(raf);pending=null;run=false;
    if(!drag)ghost.classList.remove('on');
    v.pause();msg.textContent=text;cursor(now);feedback();
  }
  function tick(){
    if(!visible||drag||pending||v.seeking||v.readyState<2)return;
    now=v.currentTime;cursor(now);feedback();
    if(enabled&&run&&now>=range[1]-.018){jump(range[0],true);return}
    if(run&&!v.paused)raf=requestAnimationFrame(tick);
  }
  function arrive(){
    if(!pending||!visible||document.hidden||v.seeking||v.readyState<2||Math.abs(v.currentTime-pending.t)>.06)return;
    clearTimeout(timeout);const start=pending.play,id=token;
    pending=null;retry=null;msg.textContent='';run=start;ghost.classList.remove('on');
    if(start)v.play().catch(()=>{if(id===token)stop('点播放继续')});
    tick();
  }
  function locate(){
    if(!pending||!Number.isFinite(v.duration))return;
    if(Math.abs(v.currentTime-pending.t)>.015)v.currentTime=pending.t;
    arrive();
  }
  function jump(t,playing){
    const previewing=ghost.classList.contains('on')&&Math.abs(t-(+seek.value))<.11;stop();if(!visible)return;
    if(previewing)ghost.classList.add('on');
    t=clip(t,0,duration-.025);
    retry=t;pending={t,play:playing};msg.textContent='定位至 '+stamp(t);feedback();
    timeout=setTimeout(()=>{stop('定位超时，点播放重试');v.removeAttribute('src');v.load()},6500);
    // 直到首次操作才加载。网络超时和媒体错误都要能发起新的请求。
    if(!v.hasAttribute('src')||v.error||v.networkState===HTMLMediaElement.NETWORK_NO_SOURCE){
      v.preload='auto';v.src=movie.film;v.load();
    }
    else locate();
  }
  on(v,'loadedmetadata',()=>{
    duration=v.duration;seek.max=duration;$('.cut-end').textContent='/　'+stamp(duration);
    range[1]=Math.min(duration,range[1]);showRange(true);locate();
  });
  on(v,'canplay',arrive);on(v,'seeked',arrive);
  on(v,'waiting',()=>{if(run&&!pending)msg.textContent='正在缓冲…'});
  on(v,'playing',()=>{if(!visible||!run||document.hidden){v.pause();return}msg.textContent='';cancelAnimationFrame(raf);tick()});
  on(v,'ended',()=>{if(run&&enabled)jump(range[0],true);else stop()});
  on(v,'error',()=>{if(visible)stop('暂时无法加载，点播放重试')});
  on(play,'click',()=>{
    if(drag)finish(true);
    if(run||pending){retry=null;stop();return}
    if(retry!=null){jump(retry,true);return}
    jump(enabled&&(now<range[0]||now>=range[1])?range[0]:now>=duration-.04?0:now,true);
  });
  buttons.forEach((b,i)=>on(b,'click',()=>{
    if(drag)finish(true);
    range=[ch[i].t,ch[i+1]?.t??duration];showRange();jump(range[0],true);
  }));
  on(loop,'click',()=>{
    if(drag)finish(true);
    enabled=!enabled;showRange();
    if(enabled)jump(range[0],true);
  });
  function begin(i){
    if(drag)return;
    drag={i,orig:range.slice(),was:run||!!pending?.play,time:now};
    stop();bar.classList.add('editing');
  }
  function preview(t){
    if(!drag)return;
    const i=drag.i;
    t=clip(Math.round(t*10)/10,0,duration);
    if(i>=0){
      range[i]=i?clip(t,range[0]+1,duration):clip(t,0,range[1]-1);
      t=range[i];showRange(true);
    }
    drag.t=t;seek.value=t;seek.setAttribute('aria-valuetext','预览 '+precise(t));
    $('.cut-intent').style.left=pct(t);$('.cut-ghost span').textContent='预览 '+precise(t);
    frame(ghost,t);ghost.classList.add('on');
  }
  function finish(cancel=false){
    if(!drag)return;
    const d=drag;drag=null;bar.classList.remove('editing');
    const target=d.i===-1?seek:knobs[d.i];
    if(d.id!=null&&target.hasPointerCapture(d.id))target.releasePointerCapture(d.id);
    if(cancel||d.t==null){ghost.classList.remove('on');range=d.orig;showRange();cursor(now);if(d.was&&visible)jump(d.time,true);return}
    if(d.i<0&&enabled&&(d.t<range[0]||d.t>=range[1])){enabled=false;showRange()}
    jump(d.i>=0&&enabled?range[0]:d.t,d.was||enabled);
  }
  // 主时间线和两个夹子使用同一个取消入口，Esc 之后不再接受旧指针的移动。
  function seekTo(e){
    if(drag?.id!==e.pointerId||drag.i!==-1)return;
    preview((e.clientX-drag.left)/drag.width*duration);
  }
  on(seek,'pointerdown',e=>{
    if(!e.isPrimary||e.button||drag)return;
    e.preventDefault();seek.focus({preventScroll:true});seek.setPointerCapture(e.pointerId);
    begin(-1);const r=bar.getBoundingClientRect();
    Object.assign(drag,{id:e.pointerId,left:r.left,width:r.width});seekTo(e);
  });
  on(seek,'pointermove',seekTo);
  on(seek,'pointerup',e=>{if(drag?.id===e.pointerId){seekTo(e);finish()}});
  on(seek,'input',()=>{if(!drag){begin(-1);preview(+seek.value);finish()}});
  on(seek,'pointercancel',()=>finish(true));
  on(seek,'lostpointercapture',()=>{if(drag?.i===-1)finish(true)});
  knobs.forEach((b,i)=>{
    on(b,'pointerdown',e=>{
      if(!e.isPrimary||e.button||drag)return;
      b.setPointerCapture(e.pointerId);begin(i);drag.id=e.pointerId;drag.start=e.clientX;drag.width=bar.getBoundingClientRect().width;
    });
    on(b,'pointermove',e=>{
      if(b.hasPointerCapture(e.pointerId)&&drag?.id===e.pointerId)preview(drag.orig[i]+(e.clientX-drag.start)*duration/drag.width);
    });
    on(b,'pointerup',e=>{if(drag?.id===e.pointerId)finish()});on(b,'lostpointercapture',e=>{if(drag?.id===e.pointerId)finish(true)});
    on(b,'keydown',e=>{
      const d={ArrowLeft:-.5,ArrowRight:.5,Home:-duration,End:duration}[e.key];
      if(!d)return;
      e.preventDefault();begin(i);preview(range[i]+d);finish();
    });
  });
  all('[data-edge]').forEach(b=>on(b,'click',()=>{
    if(drag)finish(true);
    const i=Number(b.dataset.edge);
    begin(i);preview(range[i]+Number(b.dataset.tenths)/10);finish();
  }));
  function pause(){if(drag)drag.was=false;finish(true);if(pending)retry=null;stop()}
  function hide(){visible=false;pause()}
  on(document,'visibilitychange',()=>{if(document.hidden&&visible)pause()});
  on(window,'blur',()=>{if(drag){drag.was=false;finish(true)}});
  signal.addEventListener('abort',()=>{hide();v.removeAttribute('src');v.load()});
  bind();showRange(true);cursor(now);feedback();
  return {show(){visible=true;if(now&&!v.hasAttribute('src'))jump(now,false)},hide,pause,
    esc(){if(drag){finish(true);return true}if(pending){retry=null;stop();return true}},snapshot:()=>({loop:(drag?.orig||range).slice(),enabled,time:now})};
}
};
