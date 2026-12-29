/* 「余光」交互设计第 01 件。图像和分卷来自胶卷收藏室，展墙与底片共用同一个照片编号。 */
window.YuguangGallery=(root,{kit,contact,on,signal,dialog,svg,initial,en,onLead})=>{
  const W=YuguangWall,{photos,thumbSrc}=YUGUANG_DATA;
  const L=(zh,english)=>en?english:zh;
  const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  const ids=W.order;
  const selected=W.order.map(id=>{
    const p=photos.find(p=>p.id===id);
    return {id,roll:p.album-3,title:L(p.title,W.names[id]),image:thumbSrc(id)};
  });
  const catalog=W.collection(ids,initial);
  const rolls=en?['All','Snow','Village','Lake']:['全部','雪线','村庄','湖畔'];
  let roll=initial?.roll||0;
  const checkmark=svg('<path d="m5 12 4 4L19 6"/>',16);
  const back=svg('<path d="m8 5-5 5 5 5M3.5 10H14a6 6 0 0 1 0 12h-3" transform="translate(0 -1)"/>',17);
  const add=svg('<path d="M5 12h14m-7-7v14"/>',16);
  const remove=svg('<path d="M5 12h14"/>',16);
  const instruction=L('点底片挂画，拖动画框换位，轻点画框取下。','Pick a print to hang it. Drag frames to reorder, tap to remove.');
  const buttons=(choices,attr)=>choices.map((label,i)=>`<button data-${attr}="${i}" type="button" data-feel="item" aria-pressed="false"><span data-press-face>${label}</span></button>`).join('');
  root.innerHTML=`
    <div class="gl">
      <div class="gl-heading">
        <div class="gl-intro">
          <h2>${L('把新疆挂上墙','Xinjiang in Frames')}</h2>
          <p class="gl-caption"></p>
        </div>
        <div class="gl-readout">
          <span class="gl-count"><b></b> ${L('幅','prints')}</span>
          <span class="gl-dim">${L('展宽','Width')}</span>
          <span class="m-total"><span class="gl-width"></span></span><span class="gl-unit"> / 300 cm</span>
        </div>
      </div>
      <div class="gl-room" role="group" aria-label="${L('展墙，宽 300 厘米','Gallery wall, 300 cm wide')}" aria-describedby="gl-instructions">
        <div class="gl-space" aria-hidden="true">
          <div class="gl-light"></div><div class="gl-skirting"></div><div class="gl-floor"></div>
          <div class="gl-title"><div>山湖之间 <i>顾</i></div><small>Between the Mountains<br>&amp; the Lake</small></div>
          <div class="gl-bench"><span></span><i></i><i></i></div>
        </div>
        <p id="gl-instructions" class="sr">${L('每幅外框宽 60 厘米。聚焦画框后按左右方向键换位，按回车键取下。','Each frame is 60 cm wide. Focus a frame and use the left and right arrow keys to move it or Enter to remove it.')}</p>
        <div class="gl-track">
          <span class="gl-empty" hidden>${L('选一张底片，挂在这里','Choose a print to start')}</span>
          ${selected.map(d=>`<button type="button" data-frame="${d.id}" class="gl-frame" data-feel="item" aria-describedby="gl-instructions" hidden>
            <span class="gl-board" data-press-face><span class="gl-bevel"></span>
              <img src="${d.image}" fetchpriority="${catalog.state.list.includes(d.id)?'high':'auto'}" alt="" draggable="false">
              <span class="gl-glass"></span><i class="gl-tag" aria-hidden="true"></i><span class="gl-minus" aria-hidden="true">${remove}</span>
            </span></button>`).join('')}
        </div>
      </div>
      <div class="gl-tools">
        <div class="gl-rolls" role="group" aria-label="${L('按胶卷选片','Filter by roll')}">${buttons(rolls,'roll')}<i aria-hidden="true"></i></div>
        <div class="gl-spacing">
          <span>${L('间距','Gap')}</span>
          <div class="gl-gaps" role="group" aria-label="${L('相框间隔，单位厘米','Frame gap in centimetres')}">
            ${buttons(W.gaps,'gap')}<i aria-hidden="true"></i>
          </div>
          <span>cm</span>
        </div>
        <button type="button" data-feel="item" class="gl-undo" aria-disabled="true"><span data-press-face>${back} ${L('撤销','Undo')}</span></button>
      </div>
      <div class="gl-pool" role="group" aria-label="${L('新疆底片','Xinjiang prints')}">
        <div class="gl-tray" data-m-filter>${selected.map(d=>`<div class="gl-slot" data-id="${d.id}" data-album="${d.roll}">
          <button type="button" data-print="${d.id}" data-feel="item" aria-pressed="false">
            <span data-press-face class="gl-proof"><img src="${d.image}" alt="" draggable="false"><span class="gl-badge" aria-hidden="true">${checkmark}${add}${remove}</span></span>
            <span class="gl-code" aria-hidden="true">${d.id}</span>
          </button></div>`).join('')}</div>
      </div>
      <span class="sr gl-status" role="status" aria-atomic="true"></span>
    </div>`;
  const room=$('.gl-room'),track=$('.gl-track'),tray=$('.gl-tray'),undo=$('.gl-undo');
  const caption=$('.gl-caption'),amount=$('.gl-width'),announce=$('.gl-status');
  const filters=all('[data-roll]'),gaps=all('[data-gap]');
  const pieces=new Map(selected.map(d=>{
    const tile=$('[data-print="'+d.id+'"]'),frame=$('[data-frame="'+d.id+'"]');
    return [d.id,{...d,frame,tile,img:tile.querySelector('img'),pose:null,v:{},move:null}];
  }));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fx=MotionKit.outcome({speed:kit.speed,signal,onPace(fn){
    reduced.addEventListener('change',fn,{signal});
    return ()=>reduced.removeEventListener('change',fn);
  }});
  const line=(where,start)=>kit.spring(start,x=>{
    where.style.transform='translateX('+x*100+'%)';
  },21,.94,.0005);
  const rollMark=line($('.gl-rolls i'),roll),gapMark=line($('.gl-gaps i'),W.gaps.indexOf(catalog.state.gap));
  let shown=false,drag=null,block=null,raf=0,stamp=0,order=10,measure=null;
  let message='',landed=null;
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  const inside=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
  const title=id=>pieces.get(id).title;
  const readout=s=>L(s.list.length+' 幅，展宽 '+W.width(s)+' 厘米',s.list.length+(s.list.length===1?' print':' prints')+', '+W.width(s)+' cm');
  function limit(s){
    const extra=W.width(s)-W.wall;
    if(extra<=0)return '';
    if(s.list.length===4)return L('超出 '+extra+' cm，四幅之间最多留 20 cm。','Over by '+extra+' cm. Four prints allow gaps up to 20 cm.');
    return L('最多挂四幅。请先取下一幅。','This wall holds four. Take one down to make room.');
  }
  function hint(s='',warn=false){
    const text=s||message||instruction;
    if(caption.textContent!==text)caption.textContent=text;
    caption.toggleAttribute('data-warn',warn||(!s&&!!message));
  }
  on(root,'pointermove',e=>{
    if(landed&&Math.hypot(e.clientX-landed.x,e.clientY-landed.y)>7){
      landed=null;preview.refresh();
    }
  },{capture:true});
  on(root,'pointerdown',()=>{landed=null},{capture:true});
  on(root,'keydown',()=>{landed=null},{capture:true});
  const preview=contact.preview(root,(el,mode)=>{
    if(!el||drag||(landed&&mode==='pointer')){hint();return}
    const id=Number(el.dataset.print||el.dataset.frame);
    const s=catalog.state;
    if(id){
      const held=s.list.includes(id),next=W.toggle(s,id),reason=limit(next);
      if(reason){hint(reason,true);return}
      const text=held?L('取下后','After removal'):L('挂上后','After hanging');
      hint(title(id)+'　·　'+text+' '+W.width(next)+' cm');
    }else if(el.hasAttribute('data-gap')){
      const next=W.spacing(s,W.gaps[Number(el.dataset.gap)]),reason=limit(next);
      hint(reason||(s.list.length<2?L('挂上第二幅，间距才会计入展宽。','Spacing counts from the second print.'):
        L('相框相隔 ','Gap ')+next.gap+' cm　·　'+L('展宽 ','Width ')+W.width(next)+' cm'),!!reason);
    }else if(el===undo&&catalog.previous)hint(L('撤销后　','After undo　')+readout(catalog.previous));
    else hint();
  },{still:79,slop:6});

  // 画框自身在展墙坐标内来回运动。顶层 dialog、页面滚动或转场都不会让它落到遮罩下面。
  function geometry(){
    const r=track.getBoundingClientRect();
    return {x:r.left+r.width*.5,y:r.top+r.height*.5,w:r.width,u:r.width*W.frame/W.wall};
  }
  function scaleFor(s){
    const zoom=s.list.length<=2?1.68:s.list.length===3?1.2:1;
    return 1+(zoom-1)*clamp((705-measure.w)/310,0,1);
  }
  function atWall(s,i){
    const zoom=scaleFor(s);
    return {x:W.center(s,i)*measure.w*zoom,y:0,size:zoom,mat:1,alpha:1,turn:0,depth:0};
  }
  function atHand(p){
    if(p.tile.closest('[hidden],[inert],[data-flow-leaving]'))return null;
    const r=p.img.getBoundingClientRect(),x=r.left+r.width*.5,y=r.top+r.height*.5;
    if(!r.width||!inside(dialog.getBoundingClientRect(),x,y)||y<dialog.querySelector('.bar').getBoundingClientRect().bottom)return null;
    return {x:x-measure.x,y:y-measure.y,size:r.width/measure.u,mat:0,alpha:1,turn:0,depth:0};
  }
  function draw(p,q){
    p.pose=q;
    const style=p.frame.style;
    style.transform='translate3d('+q.x+'px,'+q.y+'px,0) translate(-50%,-50%) perspective(680px) rotate('+q.turn+'deg) rotateY('+q.depth+'deg) scale('+q.size+')';
    style.setProperty('--mat',clamp(q.mat,0,1));
    style.opacity=String(clamp(q.alpha,0,1));
  }
  function rest(p){
    p.move=null;p.v={};
    p.frame.removeAttribute('data-moving');
    p.frame.style.removeProperty('z-index');
    if(!catalog.state.list.includes(p.id)){
      p.frame.hidden=true;p.pose=null;
    }
  }
  function tick(now){
    raf=0;
    const speed=kit.speed();
    const dt=Math.max(0,now-stamp)/(speed||1);
    stamp=Math.max(stamp,now);
    let more=false;
    // 取下时可能恰好在切卷。只读本帧实际可见的接收处，让相片一直跟到移动中的底片。
    const receiving=new Map();
    for(const p of pieces.values())if(p.move?.kind==='return'){
      if(!receiving.size)measure=geometry();
      receiving.set(p,atHand(p));
    }
    for(const p of pieces.values()){
      const m=p.move;
      if(!m)continue;
      const t=!speed?1:Math.min(1,(m.elapsed+=dt)/m.path.ms);
      const sample=m.path.at(t);
      let pose=sample.pose;
      if(m.kind==='return'){
        const hand=receiving.get(p);
        const approach=t*t*(3-2*t);
        pose={...pose};
        if(hand){
          for(const k of ['x','y','size'])pose[k]+=(hand[k]-m.goal[k])*approach;
        }else pose.alpha*=1-approach;
      }
      draw(p,pose);p.v=sample.v;
      if(t===1)rest(p);else more=true;
    }
    if(more)raf=requestAnimationFrame(tick);
  }
  function travel(p,b,kind,snap){
    const a=p.pose;
    if(snap||!a||!kit.speed()||document.hidden){
      draw(p,b);rest(p);return;
    }
    if(p.move&&Object.keys(b).every(k=>p.move.goal[k]===b[k]))return;
    if(!p.move&&Object.keys(b).every(k=>Math.abs(a[k]-b[k])<.0001)){rest(p);return}
    p.move={kind,path:W.trajectory(a,b,kind,p.v),elapsed:0,goal:b};
    p.frame.dataset.moving=kind;
    if(kind!=='slide')p.frame.style.zIndex=String(++order);
    if(!raf){stamp=performance.now();raf=requestAnimationFrame(tick)}
  }
  function arrange(s,{snap=false,dropped=null}={}){
    measure=geometry();
    if(!measure.u)return;
    const destinations=new Map();
    // 一次取完几何量，再写合成属性。明确筛掉或在屏幕外的原件不会让相片飞出视口。
    for(const p of pieces.values()){
      if(drag?.moving&&drag.p===p)continue;
      const i=s.list.indexOf(p.id);
      if(i<0&&!p.pose)continue;
      const hand=i<0||!p.pose?atHand(p):null;
      if(i<0){
        destinations.set(p,{q:hand||{...p.pose,alpha:0,size:p.pose.size*.9},kind:hand?'return':'drop'});
      }else{
        const q=atWall(s,i);
        const outgoing=p.move?.kind==='return'||p.pose?.mat<.98;
        const source=hand||{...q,y:10,alpha:0,size:q.size*.96};
        const kind=dropped===p.id?'drop':!p.pose||outgoing?'hang':'slide';
        destinations.set(p,{q,kind,source});
      }
    }
    for(const [p,{q,kind,source}] of destinations){
      if(!p.pose){p.frame.hidden=false;draw(p,source)}
      travel(p,q,kind,snap);
    }
    $('.gl-empty').hidden=!!s.list.length;
    room.dataset.number=String(s.list.length);
  }
  const pool=$('.gl-pool');
  const compact=matchMedia('(max-width:660px)');
  const spacing=$('.gl-spacing'),strip=$('.gl'),tools=$('.gl-tools');
  function placeSpacing(){
    // 窄屏时这个控件在底片下方，Tab 顺序也一起换过去。
    const parent=compact.matches?strip:tools,before=compact.matches?$('.gl-status'):undo;
    const current=document.activeElement;
    if(spacing.parentElement===parent)return;
    if(parent.moveBefore)parent.moveBefore(spacing,before);
    else parent.insertBefore(spacing,before);
    if(spacing.contains(current)&&current!==document.activeElement)current.focus({preventScroll:true});
  }
  placeSpacing();on(compact,'change',placeSpacing);
  let fold=null;
  function finishFold(){
    fold?.cancel();fold=null;
    delete pool.dataset.folding;
  }
  function foldTo(before){
    const after=tray.getBoundingClientRect().height;
    if(Math.abs(before-after)<.5||!kit.speed())return;
    pool.dataset.folding='';
    const closing=before>after;
    fold=kit.play(pool,[{height:before+'px'},{height:after+'px'}],
      closing?229:204,closing?67:0,closing?'cubic-bezier(.36,.04,.2,1)':'cubic-bezier(.17,.7,.23,1)');
    const playing=fold;
    fold?.addEventListener('finish',()=>{if(fold===playing)finishFold()},{once:true});
  }
  function stop(){
    finishFold();
    cancelAnimationFrame(raf);raf=0;
    for(const p of pieces.values())if(p.move){draw(p,p.move.goal);rest(p)}
    fx.settle();
  }
  function refresh({instant=false,dropped=null}={}){
    const s=catalog.state;
    preview.clear();
    const i=W.gaps.indexOf(s.gap);
    for(const [k,b] of gaps.entries()){
      const next=W.spacing(s,W.gaps[k]);
      b.setAttribute('aria-pressed',k===i);
      b.toggleAttribute('data-over',!W.fits(next));
      b.setAttribute('aria-label',W.gaps[k]+L(' 厘米',' cm')+(W.fits(next)?'':L('，超出展墙',' exceeds wall width')));
    }
    gapMark.to(i,instant);
    undo.setAttribute('aria-disabled',!catalog.previous);
    const n=s.list.length;
    onLead?.(n?title(s.list[0]):'');
    const focused=document.activeElement;
    const previousIndex=Number(focused?.dataset?.position)-1;
    const activePrint=pieces.get(Number(focused?.dataset?.frame));
    let restore=null;
    if(activePrint&&!s.list.includes(activePrint.id)){
      const adjacent=pieces.get(s.list[Math.min(n-1,previousIndex)])?.frame;
      restore=adjacent||(atHand(activePrint)?activePrint.tile:filters[roll]);
    }
    // 把键盘与读屏的遍历顺序也排成墙上从左到右的顺序，不重建控件或丢失拖动中的节点。
    let anchor=$('.gl-empty');
    for(const id of s.list){
      const frame=pieces.get(id).frame;
      if(anchor.nextElementSibling!==frame){
        if(track.moveBefore)track.moveBefore(frame,anchor.nextElementSibling);
        else track.insertBefore(frame,anchor.nextElementSibling);
      }
      anchor=frame;
    }
    $('.gl-count').textContent=L(n+' 幅',n+(n===1?' print':' prints'));
    fx.total(amount,W.width(s),{instant});
    for(const p of pieces.values()){
      const i=s.list.indexOf(p.id),hung=i>=0,can=W.fits(W.toggle(s,p.id));
      p.tile.setAttribute('aria-pressed',hung);
      p.tile.setAttribute('aria-label',p.title+(can?'':L('，展墙放不下',' does not fit')));
      p.tile.dataset.intent=hung?'remove':'add';
      p.tile.toggleAttribute('data-over',!can);
      p.frame.inert=!hung;
      p.frame.tabIndex=hung?0:-1;
      if(hung){
        p.frame.dataset.position=String(i+1);
        p.frame.setAttribute('aria-label',L('取下','Remove ')+p.title+L('，第 ', ', ')+(i+1)+' / '+n);
        p.frame.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
      }else delete p.frame.dataset.position;
    }
    arrange(s,{snap:instant,dropped});
    if(restore){
      const r=restore.getBoundingClientRect();
      restore.focus({preventScroll:r.top>dialog.querySelector('.bar').getBoundingClientRect().bottom&&r.bottom<innerHeight});
    }else if(activePrint&&focused!==document.activeElement)focused.focus({preventScroll:true});
    hint();
  }
  function refuse(reason){
    preview.clear();message=reason;hint();announce.textContent=reason;
    fx.pulse($('.gl-readout'),.22);
  }
  function commit(next,text,dropped=null){
    if(!W.fits(next)){refuse(limit(next));return}
    if(!catalog.commit(next)){
      if(dropped!==null)arrange(catalog.state,{dropped});
      return;
    }
    message='';
    refresh({dropped});
    announce.textContent=text+L('。','. ')+readout(next);
  }
  function toggle(p){
    const next=W.toggle(catalog.state,p.id);
    commit(next,(next.list.includes(p.id)?L('挂上','Hung '):L('取下','Removed '))+p.title);
  }
  function changeRoll(i,snap=false){
    const direction=i-roll;
    roll=i;
    filters.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
    rollMark.to(i,snap);
    preview.clear();message='';hint();
    const match=el=>!roll||Number(el.dataset.album)===roll;
    const before=pool.getBoundingClientRect().height;
    finishFold();
    if(snap){
      fx.finishFilter(tray);
      for(const el of tray.children)el.hidden=!match(el);
    }else{
      const count=fx.filter(tray,match,{direction,focus:filters[i]});
      foldTo(before);
      announce.textContent=rolls[i]+L('，'+count+' 张底片',', '+count+' prints');
      for(const p of pieces.values()){
        if(p.move&&!catalog.state.list.includes(p.id)&&!match(p.tile.parentElement)){
          travel(p,{...p.pose,alpha:0,size:p.pose.size*.97},'drop');
        }
      }
    }
  }
  filters.forEach((b,i)=>on(b,'click',()=>{if(!drag&&i!==roll)changeRoll(i)}));
  gaps.forEach((b,i)=>on(b,'click',()=>{
    if(!drag&&catalog.state.gap===W.gaps[i]){message='';preview.clear();hint();return}
    if(!drag)commit(W.spacing(catalog.state,W.gaps[i]),L('间距 ','Gap ')+W.gaps[i]+' cm');
  }));
  on(undo,'click',()=>{
    if(drag||!catalog.undo())return;
    message='';refresh();
    announce.textContent=L('已撤销。','Undone. ')+readout(catalog.state);
  });

  // 鼠标可直接把底片放到墙上。触屏留出纵向滚动，轻点挂取，横拖已有画框换位。
  function grab(e,p,tile){
    if(!e.isPrimary||e.button!==0||drag)return;
    block=null;
    if(tile&&(e.pointerType==='touch'||catalog.state.list.includes(p.id)))return;
    const button=tile?p.tile:p.frame;
    measure=geometry();
    const start=tile?atHand(p):p.pose;
    if(!start)return;
    // 按住正在滑行的画框时立刻接手，此后等候拖动阈值的时间也不能让画框从指下滑走。
    const caught=!tile&&p.move;
    if(caught){p.move=null;p.v={}}
    drag={p,tile,button,start,caught,id:e.pointerId,x:e.clientX,y:e.clientY,moving:false,slot:-1};
  }
  function follow(e){
    const d=drag;
    if(!d||d.id!==e.pointerId)return;
    const dx=e.clientX-d.x,dy=e.clientY-d.y;
    const {p,start}=d;
    if(!d.moving){
      if(Math.hypot(dx,dy)<5)return;
      d.moving=true;block=d.button;
      if(d.button.hasPointerCapture?.(d.id)===false){
        try{d.button.setPointerCapture(d.id)}catch{finish(null,true);return}
      }
      preview.clear();message='';
      p.move=null;p.v={};p.frame.hidden=false;
      p.frame.style.zIndex=String(++order);
      p.frame.dataset.moving='drag';
      room.dataset.dragging='';
    }
    measure=geometry();
    const r=room.getBoundingClientRect();
    const live=catalog.state;
    const insideWall=inside(r,e.clientX,e.clientY);
    const x=start.x+dx,y=start.y+dy;
    const layout=W.place(live,p.id,live.list.length),n=layout.list.length;
    const k=(W.frame+live.gap)/W.wall*measure.w*scaleFor(layout);
    const slot=clamp(Math.round(x/k+(n-1)*.5),0,n-1);
    const valid=insideWall&&W.fits(layout);
    const candidate=valid?W.place(live,p.id,slot):live;
    if(slot!==d.slot||d.valid!==valid){
      d.slot=slot;d.valid=valid;d.next=candidate;
      arrange(candidate);
      hint(valid?L('松手放在第 '+(slot+1)+' 幅','Release in position '+(slot+1)):
        insideWall?limit(layout):L('移回墙内放置，墙外松手取消。','Release over the wall to place the print.'),insideWall&&!valid);
    }
    const lift=d.tile?clamp(-dy/Math.max(36,d.y-measure.y),0,1):1;
    draw(p,{...start,x,y,turn:clamp(dx/50,-3,3),alpha:1,mat:lift,
      size:start.size+(scaleFor(layout)*1.035-start.size)*lift});
  }
  function finish(e,cancel=false){
    const d=drag;
    if(!d||(e&&d.id!==e.pointerId))return false;
    if(e&&!cancel&&d.moving)follow(e);
    drag=null;
    if(!d.moving){
      if(d.caught)arrange(catalog.state,{dropped:d.p.id});
      if(cancel)block=d.button;
      return !!cancel;
    }
    if(d.button.hasPointerCapture?.(d.id))d.button.releasePointerCapture(d.id);
    delete room.dataset.dragging;
    if(!cancel&&e)landed={x:e.clientX,y:e.clientY};
    const ok=!cancel&&d.valid&&!W.equal(catalog.state,d.next);
    if(ok)commit(d.next,d.p.title+L(' 排在第 '+(d.slot+1)+' 幅',' in position '+(d.slot+1)),d.p.id);
    else{
      arrange(catalog.state,{dropped:d.p.id});
      if(!cancel&&d.tile&&!W.fits(W.toggle(catalog.state,d.p.id)))refuse(limit(W.toggle(catalog.state,d.p.id)));
      else hint();
    }
    return true;
  }
  for(const p of pieces.values()){
    for(const b of [p.frame,p.tile]){
      on(b,'pointerdown',e=>grab(e,p,b===p.tile));
      on(b,'lostpointercapture',e=>finish(e,true));
      on(b,'click',e=>{
        if(e.detail&&block===b){block=null;return}
        if(shown&&!drag&&!b.closest('[inert],[hidden]'))toggle(p);
      });
    }
    on(p.frame,'keydown',e=>{
      if(drag||e.ctrlKey||e.altKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const state=catalog.state;
      const i=clamp(state.list.indexOf(p.id)+(e.key==='ArrowLeft'?-1:1),0,state.list.length-1);
      commit(W.place(state,p.id,i),p.title+L(' 排在第 '+(i+1)+' 幅',' in position '+(i+1)));
    });
  }
  on(window,'pointermove',follow);
  on(window,'pointerup',e=>finish(e));
  on(window,'pointercancel',e=>finish(e,true));
  on(window,'blur',()=>finish(null,true));
  on(document,'visibilitychange',()=>{if(document.hidden){finish(null,true);stop()}});
  on(reduced,'change',()=>{if(reduced.matches)stop()});
  const resize=new ResizeObserver(()=>{
    if(!shown||!track.offsetWidth)return;
    if(measure&&Math.abs(track.getBoundingClientRect().width-measure.w)<.5)return;
    finish(null,true);stop();arrange(catalog.state,{snap:true});
  });
  resize.observe(track);
  signal.addEventListener('abort',()=>{resize.disconnect();cancelAnimationFrame(raf);preview.destroy()},{once:true});
  return {
    show(){shown=true;changeRoll(roll,true);refresh({instant:true})},
    hide(){shown=false;finish(null,true);stop();landed=null;preview.clear()},
    pause(){finish(null,true);stop()},
    esc:()=>finish(null,true),
    firstPrint(){
      const p=pieces.get(catalog.state.list[0]);
      if(!p)return null;
      const r=p.frame.querySelector('img').getBoundingClientRect();
      const y=r.top+r.height/2;
      const seen=r.width>0&&y>dialog.querySelector('.bar').getBoundingClientRect().bottom&&y<innerHeight;
      return {id:p.id,rect:seen?r:null};
    },
    snapshot:()=>({gallery:{...catalog.snapshot(),roll}})
  };
};
