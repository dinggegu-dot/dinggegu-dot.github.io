/* 一张照片始终只对应一个可操作的节点。照片换位、版式、镜头都在桌面坐标内求解。 */
window.PrintDesk=({desk,dialog,kit,control,on,svg,arrow,signal,initial,previewFirst=false})=>{
  const {photos,photoSrc,thumbSrc}=YUGUANG_DATA;
  const en=window.PortfolioI18n?.isEn?.()===true;
  const L=(zh,english)=>en?english:zh;
  const images=(initial?.pictures||[3780,3108,3458,3567,3192]).map(id=>photos.find(p=>p.id===id));
  const label=p=>en?(YuguangWall.names[p.id]||p.title):p.title;
  const order=initial?.order?.slice()||[0,1,2,3,4];
  let layout=initial?.layout??0,last=initial?.last??-1,redo=!!initial?.redo;
  const marks=['<rect x="4" y="6" width="16" height="12" rx="1"/>','<rect x="5" y="5" width="14" height="14" rx="1"/>','<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'];
  desk.innerHTML=`
    <div class="at-tools">
      <div class="at-intro"><h2>${L('给摄影集选一张封面','Choose a cover')}</h2>
        <p>${L('拿起一张相片，放到书上。也可以直接点选。','Drag a print onto the book, or tap to choose.')}</p></div>
      <div class="at-hand">${order.slice(1).map(()=>'<i></i>').join('')}</div>
      <div class="at-options" role="group" aria-label="${L('封面版式','Cover layout')}">${(en?['Wide','Square','Full']:['横幅','方幅','满版']).map((t,i)=>'<button>'+svg(marks[i],17)+t+'</button>').join('')}</div>
      <div class="at-buttons">
        <button class="at-view">${svg('<path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',19)}${L('看原片','View print')}</button>
        <button class="at-undo">${svg('<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12" transform="translate(0 -1)"/>',17)}<span>换回上一张</span></button>
      </div>
    </div>
    <div class="at-book" aria-hidden="true">
      <div class="at-bind"></div>
      <div class="at-imprint"><b>山湖之间</b><i>Between the Mountains &amp; the Lake</i></div>
      <div class="at-folio"><span>DINGGE GU</span><i></i><span class="at-count"></span></div>
      <div class="at-seal">顾</div>
    </div>
    <div class="at-dark"></div>
    ${images.map(p=>`<button class="at-print" draggable="false"><img alt="" src="${previewFirst?thumbSrc(p.id):photoSrc(p.id)}" draggable="false" decoding="async"></button>`).join('')}
    <div class="at-controls"><div><b></b><small></small></div><button class="at-close">${arrow} ${L('收回相片','Back to cover')}</button></div>
    <span class="sr at-status" role="status"></span>`;
  const $=s=>desk.querySelector(s),all=s=>[...desk.querySelectorAll(s)];
  const book=$('.at-book'),slots=all('.at-hand i'),undo=$('.at-undo'),view=$('.at-view');
  const options=$('.at-options'),formats=all('.at-options button'),controls=$('.at-controls'),close=$('.at-close');
  const dark=$('.at-dark'),tools=$('.at-tools'),imprint=$('.at-imprint'),folio=$('.at-folio');
  const layer=document.createElement('div');
  layer.className='at-layer';layer.setAttribute('aria-hidden','true');
  layer.append(...book.children);book.after(layer);
  const nodes=all('.at-print'),limit=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>limit(t)**2*(3-2*limit(t)),angles=[-11,-4,4,12];
  const surround=[dialog.querySelector('.bar'),dialog.querySelector('.ix-head'),dialog.querySelector('.ix-footer')].filter(Boolean);
  const lock=active=>surround.forEach(n=>n.inert=active);
  signal.addEventListener('abort',()=>lock(false));
  let size,rect,anchors,full,focusFrame,drag=null,z=10,shown=false,opening=false,previousFocus;
  const dirty=()=>kit.paint(render);
  const spring=(x,w,d=1)=>kit.spring(x,dirty,w,d,.00045);
  const format=spring(layout,14),zoom=spring(0,7.7),receive=spring(0,19,.86),shade=spring(0,8);
  const rail=kit.rail(options,formats,layout,{drag:true,ink:true,frequency:24});
  const prints=nodes.map((el,i)=>{
    const index=order.indexOf(i);
    return {el,img:el.firstElementChild,slot:index,move:spring(1,10.5),drift:[spring(0,17),spring(0,17)],lift:spring(0,24,.79),origin:null,point:null};
  });
  function relative(el){
    const a=el.getBoundingClientRect();
    return [a.left-size.left+a.width/2,a.top-size.top+a.height/2,a.width,a.height];
  }
  function measure(){
    if(!desk.offsetWidth)return;
    size=desk.getBoundingClientRect();rect=relative(book);anchors=slots.map(relative);
    Object.assign(layer.style,{left:(rect[0]-rect[2]/2)+'px',top:(rect[1]-rect[3]/2)+'px',width:rect[2]+'px',height:rect[3]+'px'});
    full=Math.min(dialog.clientWidth*.94,(dialog.clientHeight-128)*1.5);
    focusFrame=[dialog.clientWidth/2-size.left,(dialog.clientHeight-54)/2-size.top,full,full/1.5,0,0];
    render();
  }
  function framing(){
    const [cx,cy,w,h]=rect,f=limit(format.value),g=limit(format.value-1);
    // 保持纸面的水平线，方幅从左右收边，满版再让照片铺开。
    const width=mix(mix(.84,.66,f),1,g)*w,height=mix(mix(.56,.66,f)*w,h,g);
    return [cx+.015*w*(1-g),cy+mix(mix(.057,.077,f),0,g)*h,width,height,0,0];
  }
  function slotFrame(i){
    if(!i)return framing();
    return [...anchors[i-1],angles[i-1],1];
  }
  function paintPrint(p,i){
    const t=limit(p.move.value),a=p.origin,b=slotFrame(p.slot);
    let pt=a&&t<1?b.map((x,j)=>mix(a[j],x,t)):b;
    const carried=drag?.p===p&&drag.moved&&!drag.projecting;
    // 换位中的两张相片经过别的候选项时，让下一次点选落到桌上的那张。
    // 与书面文字共用抵达判定，手上拖动的相片和放大查看仍由原控件接收。
    p.el.toggleAttribute('data-passing',t<.965&&!carried);
    const lift=p.lift.value;
    if(carried){
      // 指下的点保持跟手，靠近书面时只预展一部分画幅。离开书面就收拢。
      pt=drag.frame.slice();
      const ask=limit(receive.value);
      const ratio=1+ask*.27;
      pt[2]*=ratio;pt[3]*=ratio;pt[4]*=1-ask;
    }
    else if(a&&t<1){
      const arc=Math.sin(Math.PI*t);
      pt[1]+=Math.min(45,rect[2]*.11)*(p.slot?1:-1)*arc;
      pt[4]+=(p.slot?-5:4)*arc;
    }
    if(!carried){
      pt[0]+=p.drift[0].value;pt[1]+=p.drift[1].value;
    }
    if(!p.slot){
      const k=limit(zoom.value);
      pt=pt.map((v,j)=>mix(v,focusFrame[j],k));
    }
    p.point=pt;
    let [x,y,w,h,r,border]=pt;
    const rising=lift;
    y-=rising*9;
    const k=1+rising*.064;
    const iw=Math.max(w,h*1.5),ih=iw/1.5;
    const elem=p.el.style;
    // 避免无变化的相片在每一帧重新计算裁切和阴影。
    const key=[x,y,w,h,r,border,rising].join('/');
    if(p.paintKey===key)return;
    p.paintKey=key;
    // 固定 3:2 的原图，只移动裁切框。图片纹理无需随每帧改变布局大小。
    elem.transform='translate3d('+x+'px,'+y+'px,0) rotate('+(r*(1-.5*rising))+'deg) scale('+k+')';
    const frame=p.img.style;
    frame.transform='translate(-50%,-50%) scale('+iw/600+')';
    frame.clipPath='inset('+Math.max(0,(ih-h)*200/ih)+'px '+Math.max(0,(iw-w)*300/iw)+'px)';
    const backing=p.paper.style,edge=border*5;
    backing.transform='translate(-50%,-50%) scale('+((w+2*edge)/180)+','+((h+2*edge)/120)+')';
    backing.opacity=limit(border*2);
    p.el.style.setProperty('--lift',limit(lift));
    p.hit.style.transform='translate(-50%,-50%) translateY('+(rising*4.5)+'px) scale('+w/180+','+(h+9*rising)/120+')';
  }
  function render(){
    if(!size||!shown)return;
    const f=limit(format.value),g=limit(format.value-1),k=limit(zoom.value);
    const travel=prints[order[0]].move.value;
    layer.style.opacity=1-smooth(k*2);
    layer.style.zIndex=travel<.965||drag&&!drag.projecting?1:90000;
    layer.style.setProperty('--arrival',smooth((travel-.6)/.4));
    dark.style.setProperty('--focus',k);
    dark.style.setProperty('--haze',limit(shade.value));
    imprint.style.transform='translateY('+(-f*rect[3]*.025+g*rect[3]*.015)+'px)';
    layer.style.setProperty('--bleed',g);
    book.style.setProperty('--receive',limit(receive.value));
    folio.style.transform='translateY('+(-g*10)+'px)';
    dark.style.opacity=limit(k*.88+shade.value*.12);
    controls.style.opacity= smooth((k-.38)/.62);
    controls.style.transform='translateY('+((1-k)*15)+'px)';
    prints.forEach(paintPrint);
    if(!opening&&zoom.value===0&&zoom.velocity===0&&desk.hasAttribute('data-view')){
      delete desk.dataset.view;lock(false);controls.inert=true;tools.inert=false;
      prints.forEach(p=>p.el.inert=false);
      if(shown)previousFocus?.focus({preventScroll:true});
    }
  }
  function flush(){if(!kit.speed())render()}
  function update(){
    const image=images[order[0]],num=('0'+(order[0]+1)).slice(-2);
    $('.at-count').textContent='PL. '+num+'   /   05';
    $('.at-controls b').textContent=label(image);
    $('.at-controls small').textContent=en?YUGUANG_DATA.works[image.album].title:image.place;
    $('.at-status').textContent=L('封面 · ','Cover · ')+label(image);
    undo.disabled=last<1;undo.querySelector('span').textContent=redo?L('重新使用','Redo'):L('换回上一张','Previous cover');
    undo.classList.toggle('redo',redo);
    prints.forEach((p,i)=>{
      p.el.setAttribute('aria-label',(p.slot?L('选为封面 · ','Use as cover · '):L('看原片 · ','View print · '))+label(images[i]));
      p.el.classList.toggle('on-book',!p.slot);
    });
  }
  function retarget(p,slot,origin=p.point){
    // 连点换片或撤销时先接住上一段速度，再逐渐转向新位置。
    const dest=slotFrame(p.slot);
    p.drift.forEach((spring,j)=>{
      const speed=p.release?.[j]??(spring.velocity+p.move.velocity*(dest[j]-(p.origin?.[j]??dest[j])));
      spring.to(0,true);
      spring.to(0,false,Math.min(1350,Math.max(-1350,speed)));
    });
    p.release=null;p.origin=origin?.slice();p.slot=slot;
    p.move.to(0,true);p.move.to(1,false,0);p.lift.to(0);
  }
  function swap(i,reverse=false){
    if(opening||drag)return;
    const p=prints[i],s=p.slot;if(!s)return;
    const old=prints[order[0]];
    order[s]=order[0];order[0]=i;
    last=s;redo=reverse?!redo:false;
    old.el.style.zIndex=++z;p.el.style.zIndex=++z;
    retarget(old,s);retarget(p,0);
    receive.to(0);update();flush();
  }
  // 内嵌制册直接接用展墙缩略图。只有主动放大才加载该幅原片。
  function requestOriginal(i,id){
    const p=prints[i],src=photoSrc(id);
    if(p.img.getAttribute('src')===src||p.pending===id)return;
    const high=new Image();
    p.pending=id;
    high.onload=()=>{
      if(!signal.aborted&&images[i].id===id)p.img.src=src;
      if(p.pending===id)p.pending=null;
    };
    high.onerror=()=>{if(p.pending===id)p.pending=null};
    high.src=src;
  }
  // 只接受访客明确带来的首幅。普通切页不改封面，换下的那一幅仍能撤回。
  function usePrint({id,rect:source}){
    const shot=photos.find(p=>p.id===id);
    if(!shot||!size||!shown)return false;
    let i=images.findIndex(p=>p.id===id);
    if(i<0){
      // 手记里的雪脊始终可以在三件作品间对照。新相片使用靠后的其他候选位。
      i=order.slice(1).reverse().find(j=>images[j].id!==3192);
      images[i]=shot;
    }
    const p=prints[i],slot=p.slot;
    if(slot){
      const previous=prints[order[0]];
      order[slot]=order[0];order[0]=i;
      last=slot;redo=false;
      previous.slot=slot;p.slot=0;
    }
    for(const q of prints){
      q.move.to(1,true);q.lift.to(0,true);q.drift.forEach(s=>s.to(0,true));
      q.origin=null;q.release=null;
    }
    // 先沿用墙上的同一张缩略图。大图解码完成时重新核对槽位，避免迟到的照片覆盖新选择。
    const fullSrc=photoSrc(id);
    if(p.img.getAttribute('src')!==fullSrc||!p.img.naturalWidth){
      p.img.src=thumbSrc(id);
      if(!previewFirst)requestOriginal(i,id);
    }
    p.el.style.zIndex=++z;
    update();
    const travel=source&&kit.speed()>0;
    if(travel){
      retarget(p,0,[source.left-size.left+source.width/2,source.top-size.top+source.height/2,
        source.width,source.height,0,0]);
      p.move.to(1,false,1.2,12.2,1);
    }
    render();
    return !!travel;
  }
  function viewPhoto(flag,instant=false){
    if(drag||!shown)return;
    if(flag&&!opening){
      if(previewFirst)requestOriginal(order[0],images[order[0]].id);
      previousFocus=document.activeElement;
      opening=true;desk.dataset.view='';lock(true);measure();controls.inert=false;tools.inert=true;
      prints.forEach(p=>p.el.inert=!!p.slot);
      close.focus({preventScroll:true});
    }
    opening=flag;
    zoom.to(flag?1:0,instant);shade.to(flag?1:0,instant);
    render();
  }
  function cancel(){
    if(drag){end(null,true);return true}
    if(opening||desk.hasAttribute('data-view')){viewPhoto(false);return true}
    return false;
  }
  function chooseFormat(i){
    layout=i;rail.set(i);format.to(i);flush();
  }
  formats.forEach((b,i)=>{
    kit.touch(b);on(b,'click',()=>chooseFormat(i));
  });
  // 与滑块共用真实横坐标。松手仍由轨道决定提交或撤销。
  on(window,'pointermove',e=>{
    if(!shown||!options.hasAttribute('data-dragging'))return;
    const box=options.getBoundingClientRect();
    format.to(limit(((e.clientX-box.left)/box.width*3-.5)/2)*2,true);render();
  },{capture:true});
  for(const event of ['pointerup','pointercancel','blur','keydown'])on(window,event,e=>{
    if(shown&&(event!=='keydown'||e.key==='Escape'))format.to(layout);
  });
  on(view,'click',()=>viewPhoto(true));on(close,'click',()=>viewPhoto(false));
  on(undo,'click',()=>{if(last>0)swap(order[last],true)});
  on(dark,'click',()=>viewPhoto(false));
  for(const el of [undo,close,view])control(el);

  function start(e,p,i){
    p.handled=false;
    if(!e.isPrimary||e.button!==0||drag||(!opening&&desk.hasAttribute('data-view')))return;
    measure();
    const projecting=opening;
    if(!p.slot&&!projecting)return;
    if(!projecting){
      p.drift.forEach(s=>s.stop());
    }
    p.handled=true;
    const first=p.point.slice();
    drag={p,i,id:e.pointerId,startX:e.clientX,startY:e.clientY,first,projecting,
      initial:zoom.value,moved:false,inside:false,frame:first,x:e.clientX,y:e.clientY,time:e.timeStamp,velocity:[0,0]};
    if(projecting){zoom.stop();shade.stop()}
    else{p.el.style.zIndex=++z;p.lift.to(1);p.move.stop()}
    p.el.setPointerCapture(e.pointerId);
    flush();
  }
  function move(e){
    const d=drag;if(!d||d.id!==e.pointerId)return;
    const dx=e.clientX-d.startX,dy=e.clientY-d.startY;
    if(!d.moved&&Math.hypot(dx,dy)<4)return;
    d.moved=true;
    if(d.projecting){
      const n=limit(d.initial-dy/(size.height*.65));
      zoom.to(n,true);shade.to(n);render();return;
    }
    const [x,y,w,h,r,b]=d.first;
    const dt=e.timeStamp-d.time;
    if(dt>0){
      d.velocity=d.velocity.map((v,j)=>v*.48+.52*1000*(j?e.clientY-d.y:e.clientX-d.x)/Math.max(dt,8));
      d.time=e.timeStamp;d.x=e.clientX;d.y=e.clientY;
    }
    d.inside=Math.abs(e.clientX-size.left-rect[0])<=rect[2]/2&&Math.abs(e.clientY-size.top-rect[1])<=rect[3]/2;
    d.frame=[x+dx,y+dy,w,h,r,b];
    receive.to(d.inside?1:0);
    paintPrint(d.p,d.i);flush();
  }
  function end(e,cancelled=false){
    const d=drag;if(!d||e&&d.id!==e.pointerId)return;
    if(e&&!cancelled)move(e);
    drag=null;
    if(d.p.el.hasPointerCapture(d.id))d.p.el.releasePointerCapture(d.id);
    if(d.projecting){
      viewPhoto(cancelled||d.moved&&zoom.value>.65);return;
    }
    d.p.lift.to(0);receive.to(0);
    if(d.moved&&!cancelled)d.p.release=d.velocity;
    if(!cancelled&&(!d.moved||d.inside))swap(d.i);
    else retarget(d.p,d.p.slot);
    flush();
  }
  prints.forEach((p,i)=>{
    const hit=document.createElement('i'),paper=document.createElement('span');
    hit.className='at-hit';paper.className='at-paper';p.el.prepend(paper);p.el.append(hit);
    p.paper=paper;p.hit=hit;p.el.style.zIndex=p.slot?5-p.slot:++z;
    on(p.el,'pointerenter',e=>{
      if(drag||!p.slot||p.move.value<.98||e.pointerType==='touch')return;
      p.el.style.zIndex=++z;p.lift.to(1);flush();
    });
    on(p.el,'pointerleave',()=>{
      if(drag?.p!==p){p.lift.to(0);flush()}
    });
    on(p.el,'pointerdown',e=>start(e,p,i));
    on(p.el,'lostpointercapture',e=>end(e,true));
    on(p.el,'click',e=>{
      if(e.detail&&p.handled){p.handled=false;return}
      if(p.slot)swap(i);
      else viewPhoto(!opening);
    });

  });
  on(window,'pointermove',move);on(window,'pointerup',e=>end(e));
  on(window,'pointercancel',e=>end(e,true));on(window,'blur',()=>end(null,true));
  on(document,'visibilitychange',()=>{if(document.hidden)end(null,true)});
  on(window,'keydown',e=>{
    if(shown&&e.key==='Escape'&&(cancel()||options.hasAttribute('data-dragging')))e.preventDefault();
  },{capture:true});
  const observer=new ResizeObserver(()=>{if(shown){end(null,true);measure()}});
  observer.observe(desk);observer.observe(book);
  on(window,'resize',()=>{if(shown)measure()});
  signal.addEventListener('abort',()=>observer.disconnect());
  update();controls.inert=true;
  return {
    show(value){
      if(!value&&shown){end(null,true);if(desk.hasAttribute('data-view'))viewPhoto(false,true)}
      shown=value;
      if(value){rail.sync();measure()}
    },
    usePrint,
    snapshot:()=>({order:order.slice(),pictures:images.map(p=>p.id),layout,last,redo})
  };
};
