/* 界面手记 Web 交互库 6.0 — 本机生成，含所选配色、颗粒与手感。 */
;(function(){
 'use strict'
let localMotion
/* 交互设计手册 6.0 · 从页面根元素显式启用，无第三方依赖。 */
localMotion = {
 ...(localMotion?.contact ? {contact:localMotion.contact} : {}),
 mount(root,{rate=.75}={}) {
  // rate 是播放速率。旧的 setPace 仍是相对于默认节奏的时长倍率，只有这里做换算。
  if(!Number.isFinite(rate)||rate<0)rate=.75
  const pref=matchMedia('(prefers-reduced-motion: reduce)')
  const out='cubic-bezier(.17,.79,.19,1)', move='cubic-bezier(.28,.68,.22,1)'
  let pace=1, token=0, last=0
  const dropClicks=new WeakSet(),rails=new Set(),runs=new Set(), springs=new Set(), paints=new Set(), contacts=new WeakMap()
  const heldContacts=new Set(), textAxes=new WeakSet()
  const life=new AbortController(), clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
  const speed=()=>pref.matches||root.dataset.motion==='off'||!rate?0:pace/rate
  const savedTimes=new Map()
  function useClock(){
    if(!savedTimes.size)savedTimes.set('factor',[root.style.getPropertyValue('--m-factor'),root.style.getPropertyPriority('--m-factor')])
  }
  function syncMotion(){
    // 没有主动调速时，时长交给主题和媒体查询，避免关开一次就写死项目的 CSS 变量。
    if(savedTimes.size)root.style.setProperty('--m-factor',String(speed()))
    for(const a of runs) {
      if(!speed())a.finish()
      else a.updatePlaybackRate(1/speed())
    }
    if(!speed()){
      for(const cancel of heldContacts)cancel()
      for(const s of [...springs])s.snap()
      flush()
    }
    for(const refresh of paceListeners)refresh()
  }
  const paceListeners=new Set()
  function onPace(fn){
    if(!life.signal.aborted)paceListeners.add(fn)
    return ()=>paceListeners.delete(fn)
  }
  function setPace(n){
    if(life.signal.aborted||!Number.isFinite(n)||n<0)return
    useClock()
    pace=n
    syncMotion()
  }
  function setRate(n){
    if(life.signal.aborted||!Number.isFinite(n)||n<0)return
    useClock()
    rate=n
    syncMotion()
  }
  if(rate!==.75)setRate(rate)
  pref.addEventListener('change',syncMotion,{signal:life.signal})
  // 用户在过渡途中关掉动效时，正在运动的轴也要一起就位。
  const motionPref=new MutationObserver(syncMotion)
  motionPref.observe(root,{attributes:true,attributeFilter:['data-motion']})
  function play(el,frames,ms=240,delay=0,easing=out,done) {
    if(!el||!speed()||!el.isConnected){done?.();return}
    const a=el.animate(frames,{duration:ms,delay,easing,fill:done?'both':'backwards'})
    a.playbackRate=1/speed()
    runs.add(a)
    a.onfinish=()=>{runs.delete(a);done?.();if(done)a.cancel()}
    a.oncancel=()=>runs.delete(a)
    return a
  }
  // 同一帧先算完所有轴，最后画一次。每个弹簧只保存一个目标。
  function flush(){for(const fn of paints)fn();paints.clear()}
  function tick(t) {
    const dt=clamp(t-last,0,64)/1000/(speed()||1)
    last=Math.max(last,t)
    for(const s of springs)s.step(dt)
    flush()
    token=springs.size?requestAnimationFrame(tick):0
  }
  function spring(x,write,w=25,z=.88,epsilon=.008) {
    let v=0,goal=x
    const api={
      get value(){return x},get velocity(){return v},
      to(n,instant=false,impulse,frequency=w,damping=z){
        goal=n;w=frequency;z=damping
        if(instant||!speed())return api.snap()
        if(impulse!==undefined)v=impulse
        if(x===n&&v===0){api.snap();return}
        springs.add(api)
        if(!token){last=performance.now();token=requestAnimationFrame(tick)}
      },
      snap(delta=0){v=0;springs.delete(api);write(x=goal,true,delta)},
      stop(){springs.delete(api);v=0},
      step(dt) {
        const a=w*z,b=w*Math.sqrt(Math.max(1e-12,1-z*z)),d=x-goal
        const e=Math.exp(-a*dt),c=Math.cos(b*dt),s=Math.sin(b*dt)/b
        x=goal+e*(d*c+(v+a*d)*s)
        v=e*(v*c-(w*w*d+a*v)*s)
        if(Math.abs(x-goal)<epsilon&&Math.abs(v)<epsilon*17)api.snap(dt)
        else write(x,false,dt)
      }
    }
    return api
  }
  // 按下和松开共用一条轨迹。轻触留一点速度，手指已松开就不再等待。
  function touch(el){
    if(contacts.has(el))return contacts.get(el)
    const binding=new AbortController()
    const listen=(name,handler)=>el.addEventListener(name,handler,{signal:binding.signal})
    // 优先缩放内层。保留老项目直接传纯文字按钮的行为，不改写框架持有的 DOM。
    const surface=el.querySelector(':scope > [data-press-face]')||el
    const original={scale:surface.style.scale,transformOrigin:surface.style.transformOrigin}
    const touchAttr=el.getAttribute('data-touch')
    const where=el.style.getPropertyValue('--m-where'),contact=el.style.getPropertyValue('--m-contact')
    el.dataset.touch=''
    let held='',pointerId,amount=0,synthetic=false,resetTimer
    const blocked=()=>el.disabled||el.getAttribute('aria-disabled')==='true'||el.closest('[inert]')
    let place=.5
    const pressure=spring(0,(n,idle)=>{
      // 长键受力较轻。接触点稍偏向手指，文字和反白副本同步。
      const origin=(50+(place-.5)*36)+'% 58%'
      const scale=1-amount*n
      for(const face of el.motionFace?[surface,el.motionFace]:[surface]){
        if(idle&&!n){
          if(face===surface)Object.assign(face.style,original)
          else {face.style.removeProperty('scale');face.style.removeProperty('transform-origin')}
          continue
        }
        face.style.transformOrigin=origin;face.style.scale=String(scale)
      }
      el.style.setProperty('--m-contact',idle&&!n?contact:String(Math.max(0,n)))
    },52,.94,.001)
    function press(key,e){
      if(binding.signal.aborted||life.signal.aborted||held||blocked()||!speed())return
      const width=el.offsetWidth
      if(e&&width){
        const rect=el.getBoundingClientRect()
        place=clamp((e.clientX-rect.left)/Math.max(rect.width,1),0,1)
        el.style.setProperty('--m-where',(place*100)+'%')
      }else place=.5
      amount=el.dataset.squeeze?1-Number(el.dataset.squeeze):Math.min(el.closest('[data-runner]') ? .035 : .045,4.2/Math.max(60,width))
      held=key;pointerId=e?.pointerId;el.dataset.held=''
      heldContacts.add(cancel)
      pressure.to(1,false,Math.max(pressure.velocity,12*(1-pressure.value)),54,.92)
      window.addEventListener('blur',cancel,{once:true})
    }
    function lift(aborted=false){
      if(!held)return
      held='';pointerId=undefined;delete el.dataset.held
      heldContacts.delete(cancel)
      window.removeEventListener('blur',cancel)
      const kick=aborted?0:Math.max(pressure.velocity,43*Math.max(0,1-pressure.value)**1.55)
      pressure.to(0,false,kick,aborted?39:29,aborted ? .98 : .70)
    }
    function cancel(){lift(true)}
    listen('pointerdown',e=>{if(e.button===0&&e.isPrimary)press('pointer',e)})
    // 只有开始这次按压的指针能结束它，副指取消也不应打断键盘按压。
    const owns=e=>held==='pointer'&&e.pointerId===pointerId
    listen('pointerup',e=>{if(owns(e))lift()})
    for(const name of ['pointerleave','pointercancel','lostpointercapture'])
      listen(name,e=>{if(owns(e))cancel()})
    listen('keydown',e=>{
      if(!life.signal.aborted&&e.repeat&&e.key==='Enter'&&el.matches('button:not([data-repeat])')){
        e.preventDefault();return
      }
      if(!e.repeat&&['Enter',' '].includes(e.key))press('key')
    })
    listen('keyup',e=>{
      if(held!=='key'||!['Enter',' '].includes(e.key))return
      if(e.key===' '){synthetic=true;resetTimer=setTimeout(()=>{synthetic=false},0)}
      lift()
    })
    listen('blur',cancel)
    listen('click',e=>{if(!held&&e.detail===0&&!synthetic&&!dropClicks.has(el)){press('virtual');lift()}})
    function destroy(){
      if(binding.signal.aborted)return
      binding.abort()
      life.signal.removeEventListener('abort',destroy)
      if(held)cancel()
      pressure.to(0,true)
      clearTimeout(resetTimer)
      el.style.setProperty('--m-where',where)
      if(touchAttr===null)delete el.dataset.touch
      else el.setAttribute('data-touch',touchAttr)
      contacts.delete(el)
    }
    life.signal.addEventListener('abort',destroy,{once:true})
    const api={cancel,press,lift,destroy}
    contacts.set(el,api)
    return api
  }
  function wire(scope=root){scope.querySelectorAll('button,summary,[data-press]').forEach(el=>{if(!el.matches('[data-feel-root] [data-feel]'))touch(el)})}
  // 底板与按钮分离。按住已选项可以拖动，预览不触发查询，松手只激活一次。
  function rail(el,buttons,selected=0,opts={}){
    const ctl=new AbortController(), on=(node,key,fn,capture=false)=>node.addEventListener(key,fn,{capture,signal:ctl.signal})
    const draggable=!!opts.drag, thumb=document.createElement('i'),aim=document.createElement('i')
    el.dataset.runner=''
    if(draggable)el.dataset.slide=''
    thumb.className='m-thumb';aim.className='m-aim'
    for(const layer of [aim,thumb]){layer.ariaHidden='true';el.prepend(layer)}
    let active=selected,hot=-1,gesture=null,blocked=null,geo=[],heldAt=-1
    const ink=opts.ink?document.createElement('span'):null
    // 反白由底板的真实边缘擦过图文。视觉副本不参与布局、点击或读屏。
    const mirrors=[],styles=new Map()
    const changing='.m-word>span,.flow-cell>span'
    function reflectInk(btn,face){
      styles.get(btn)?.disconnect()
      const source=btn.querySelectorAll(changing)
      if(!source.length){styles.delete(btn);return}
      // 只跟踪滑片内正在换字的字面。触点自身的热度与压力已有单独通道。
      const nodes=face.querySelectorAll(changing),mirror=new WeakMap()
      const sync=new MutationObserver(records=>{
        const dirty=new Set(records.map(e=>e.target))
        for(const node of dirty){
          const copy=mirror.get(node)
          if(!copy)continue
          const value=node.getAttribute('style')
          if(value)copy.setAttribute('style',value)
          else copy.removeAttribute('style')
        }
      })
      source.forEach((node,i)=>{
        mirror.set(node,nodes[i])
        sync.observe(node,{attributes:true,attributeFilter:['style']})
      })
      styles.set(btn,sync)
    }
    // 反白是原选项的视觉副本。业务改名或更新图标时，文字与可访问名称不能出现两个版本。
    function copyFace(btn,face){
      face.className='m-face '+btn.className
      face.classList.toggle('dg-inactive',btn.disabled||btn.ariaDisabled==='true')
      face.replaceChildren(...[...btn.childNodes].map(n=>n.cloneNode(true)))
      for(const n of face.querySelectorAll('[id]'))n.removeAttribute('id')
      reflectInk(btn,face)
    }
    function refreshFaces(records){
      if(!ink)return
      const updated=new Set()
      for(const {target} of records){
        const i=buttons.findIndex(btn=>btn.contains(target))
        if(i>=0)updated.add(i)
      }
      for(const i of updated)copyFace(buttons[i],mirrors[i])
    }
    const activeObserver=new MutationObserver(records=>{refreshFaces(records);shade()})
    if(ink){
      ink.className='m-ink';ink.ariaHidden='true';ink.inert=true;el.append(ink)
      for(const btn of buttons){
        const face=document.createElement('span')
        copyFace(btn,face)
        ink.append(face);mirrors.push(face);btn.motionFace=face
      }
    }
    let firmness=0,redraw=()=>{}
    const follower=(node,frequency)=>{
      const front=node===thumb,vals=[0,0,0,0]
      let sizeW=-1,sizeH=-1,lagX=0,lagY=0
      // 前缘和后缘使用不同的响应速度。长度只受两者的距离影响，停稳后没有形变。
      function draw(){
        let [x,y,w,h]=vals
        const dx=clamp((lagX-x)*.40,-Math.min(16,w*.19),Math.min(16,w*.19))
        const dy=clamp((lagY-y)*.22,-h*.14,h*.14)
        const push=front?firmness:0
        const sw=w+Math.abs(dx)-Math.min(4,w*.041)*push
        const sh=h+Math.abs(dy)-Math.min(3,h*.052)*push-Math.min(1.4,Math.abs(dx)*.09)
        x+=(w-sw)*.5+dx*.28
        y+=(h-sh)*.5+dy*.28
        if(w>0&&h>0){
          if(w!==sizeW)node.style.width=(sizeW=w)+'px'
          if(h!==sizeH)node.style.height=(sizeH=h)+'px'
          node.style.transformOrigin='0 0'
          node.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(sw/w)+','+(sh/h)+')'
          if(ink&&front){
            ink.style.clipPath='inset('+y+'px calc(100% - '+(x+sw)+'px) calc(100% - '+(y+sh)+'px) '+x+'px round var(--dg-rail-radius,'+(opts.radius??11)+'px))'
          }
        }
      }
      if(front)redraw=draw
      const axes=vals.map((n,j)=>spring(n,v=>{vals[j]=v;paints.add(draw)},frequency+(j>1?3:0),j>1?.94:.875,.022))
      const tailX=spring(0,v=>{lagX=v;paints.add(draw)},frequency*.76,.94,.03)
      const tailY=spring(0,v=>{lagY=v;paints.add(draw)},frequency*.83,.94,.03)
      const move=(target,snap=false,velocity,tracking=false)=>{
        if(!target)return
        // 手指抓住时不减速。抬起后底板与内容共用滑动倍率，悬停预览保持独立。
        const mul=front&&!tracking&&opts.slideSpeed?opts.slideSpeed():1
        target.forEach((n,j)=>axes[j].to(n,snap,j===0?velocity:undefined,(frequency+(j>1?3:0))*mul))
        tailX.to(target[0],snap&&!tracking,velocity,tracking?56:frequency*.76*mul,.94)
        tailY.to(target[1],snap&&!tracking,undefined,tracking?56:frequency*.83*mul,.94)
        if(snap||!speed()){paints.delete(draw);draw()}
      }
      move.stop=()=>{[...axes,tailX,tailY].forEach(a=>a.stop());paints.delete(draw)}
      move.center=()=>vals[0]+vals[2]*.5
      return move
    }
    const track=follower(thumb,opts.frequency||29),hover=follower(aim,37)
    const force=spring(0,v=>{
      // 静止模式没有下一帧，不能把选中底板留在按下时的尺寸。
      firmness=speed()?v:0
      if(!speed()){paints.delete(redraw);redraw()}
      else paints.add(redraw)
    },46,.9,.001)

    function preview(i){
      buttons.forEach((b,j)=>b.toggleAttribute('data-preview',i===j))
      el.toggleAttribute('data-previewing',i>=0)
    }
    function shade(){
      const btn=buttons[hot]
      aim.style.opacity=!btn||hot===active||gesture||btn.disabled||btn.ariaDisabled==='true'?0:(opts.wash??.09)
    }
    function measure(){
      geo=buttons.map(b=>[b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight])
      mirrors.forEach((face,i)=>{
        const [x,y,w,h]=geo[i]
        Object.assign(face.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
      })
    }
    function sync(){
      const pending=activeObserver.takeRecords()
      if(pending.length){refreshFaces(pending);shade()}
      if(!el.offsetWidth)return
      const old=geo[active];measure()
      if(gesture&&old&&old.some((n,k)=>n!==geo[active][k]))finish(null,true)
      if(!gesture&&(!old||old.some((n,k)=>n!==geo[active][k])))track(geo[active],true)
      if(hot>=0)hover(geo[hot],true)
    }
    function set(i,snap=false){
      if(!buttons[i])return
      active=i
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
      if(!geo[i]?.[2])measure()
      track(geo[i],snap);shade()
    }
    const center=k=>geo[k][0]+geo[k][2]/2
    function nearest(x){
      let i=0
      for(let k=1;k<geo.length;k++)if(Math.abs(x-center(k))<Math.abs(x-center(i)))i=k
      return i
    }
    function underFinger(g,e){return clamp((e.clientX-g.rect.left)*g.scale,center(0),center(buttons.length-1))}
    function follow(g,offset){
      if(!g.moved||g!==gesture)return
      const i=g.index, [,y,w,h]=geo[i]
      // 吸附强度在槽中心附近渐强；接手时从尚未停止的底板出发。
      const u=g.x-center(i)
      const x=g.x-u*.12*Math.exp(-Math.abs(u)/19)+offset
      track([x-w/2,y,w,h],true,undefined,true)
    }
    function finish(e,cancel=false){
      const g=gesture
      if(!g||e?.pointerId!=null&&g.id!==e.pointerId)return
      if(!cancel&&e){
        g.rect=el.getBoundingClientRect()
        if(!g.rect.width||!g.rect.height)cancel=true
        else g.scale=el.offsetWidth/g.rect.width
        if(!g.moved&&Math.abs(e.clientX-g.start)>5&&Math.abs(e.clientX-g.start)>Math.abs(e.clientY-g.y))g.moved=true
        if(g.moved)g.index=nearest(underFinger(g,e))
      }
      gesture=null
      g.bridge?.stop()
      if(el.hasPointerCapture(g.id))el.releasePointerCapture(g.id)
      const within=e&&e.clientY>=g.rect.top&&e.clientY<=g.rect.bottom&&e.clientX>=g.rect.left&&e.clientX<=g.rect.right
      const commit=g.moved&&!cancel&&within&&!el.closest('[inert]')&&el.isConnected&&!buttons[g.index].disabled&&buttons[g.index].ariaDisabled!=='true'
      if(g.moved||cancel||!within){
        blocked=g.id
        contacts.get(buttons[g.i])?.cancel()
      }
      delete el.dataset.dragging;preview(-1)
      if(cancel||!within||g.type==='touch')hot=-1
      else if(g.moved){hot=g.index;hover(geo[hot],true)}
      const left=commit?center(g.index)-track.center():0
      const cap=Math.min(675,Math.abs(left)*28)
      const v=commit&&performance.now()-g.last<56?clamp(g.v,-cap,cap):0
      if(g.moved)track(geo[commit?g.index:active],false,v)
      else track(geo[active])
      force.to(0,false,cancel?0:Math.max(force.velocity,34*Math.max(0,1-force.value)**2),30,.72)
      if(commit){
        buttons[g.index].focus({preventScroll:true})
        // 拖动已给过受力反馈。复用同一激活入口时，避免落下后再弹一次。
        const target=buttons[g.index]
        dropClicks.add(target)
        try{target.click()}finally{dropClicks.delete(target)}
      }
      shade()
    }
    function moveFinger(e){
      const g=gesture
      if(!g||g.id!==e.pointerId)return
      const r=el.getBoundingClientRect()
      // 允许手指轻微发抖。明确滑出四条边中的任意一条，本次手势随即作废。
      if(!r.width||!r.height||e.clientX<r.left-10||e.clientX>r.right+10||e.clientY<r.top-10||e.clientY>r.bottom+10)return finish(e,true)
      g.rect=r;g.scale=el.offsetWidth/r.width
      const dx=(e.clientX-g.start)*g.scale
      if(!g.moved&&Math.abs(dx)<5)return
      if(!g.moved){
        if(Math.abs(e.clientY-g.y)>Math.abs(dx)*1.3)return finish(e,true)
        g.moved=true;el.dataset.dragging=''
        contacts.get(buttons[g.i])?.cancel()
        el.setPointerCapture(g.id)
        const initial=track.center()-underFinger(g,e)
        g.bridge=spring(initial,n=>follow(g,n),65,.97)
        g.bridge.to(0,!speed(),clamp(-initial*15,-1500,1500))
        force.to(1,false,undefined,45,.94)
        aim.style.opacity=0
        preview(g.index)
      }
      const x=underFinger(g,e),i=nearest(x)
      if(i!==g.index){g.index=i;preview(i)}
      const now=performance.now()
      g.v=.4*g.v+.6*(x-g.x)*1000/Math.max(6,now-g.last);g.x=x;g.last=now
      follow(g,g.bridge.value)
    }
    function unhold(i,cancelled=false){
      if(heldAt!==i||i<0)return
      heldAt=-1;shade()
      if(i===active)force.to(0,false,cancelled?0:Math.max(0,force.velocity,32*Math.max(0,1-force.value)**2),29,.73)
    }
    if(!draggable)on(window,'blur',()=>unhold(heldAt,true))
    buttons.forEach((btn,i)=>{
      {
        on(btn,'pointerup',()=>unhold(i))
        for(const type of ['pointerleave','pointercancel','lostpointercapture'])on(btn,type,()=>unhold(i,true))
      }
      on(btn,'pointerenter',e=>{
        if(e.pointerType==='touch'||gesture||e.isPrimary===false||btn.disabled||btn.ariaDisabled==='true')return
        hover(geo[i],hot<0);hot=i;shade()
      })
      on(btn,'pointerdown',e=>{
        if(gesture||e.button!==0||!e.isPrimary||btn.disabled||btn.ariaDisabled==='true')return
        blocked=null
        if(!draggable||buttons.some(b=>b.offsetTop!==buttons[0].offsetTop)){
          heldAt=i
          if(i===active)force.to(1,false,undefined,47,.92)
          else{hover(geo[i],true);aim.style.opacity=String((opts.wash??.09)*1.5)}
          return
        }
        measure()
        const rect=el.getBoundingClientRect()
        gesture={id:e.pointerId,type:e.pointerType,i,index:i,start:e.clientX,y:e.clientY,
          x:(e.clientX-rect.left)*el.offsetWidth/rect.width,last:performance.now(),v:0,rect,scale:el.offsetWidth/rect.width}
        // 从按下起就可试探另一个选项。松手后由 click 确定真实值。
        track(geo[i]);force.to(1,false,undefined,48,.92)
        aim.style.opacity=0;preview(i)
      })
      on(btn,'keydown',e=>{
        if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
        const d=['ArrowLeft','ArrowUp'].includes(e.key)?-1:['ArrowRight','ArrowDown'].includes(e.key)?1:0
        if(!d&&!['Home','End'].includes(e.key))return
        e.preventDefault()
        if(gesture)finish(null,true)
        let k=d?i:e.key==='Home'?-1:buttons.length
        const delta=d||(e.key==='Home'?1:-1)
        for(let step=0;step<buttons.length;step++){
          k=(k+delta+buttons.length)%buttons.length
          const target=buttons[k]
          if(target.disabled||target.ariaDisabled==='true')continue
          if(k!==i){target.focus({preventScroll:true});target.click()}
          break
        }
      })
    })
    const clearHot=()=>{hot=-1;shade()}
    on(el,'pointerleave',clearHot)
    on(el,'pointercancel',clearHot)
    on(window,'blur',clearHot)
    on(document,'visibilitychange',()=>{if(document.hidden)clearHot()})
    for(const button of buttons)activeObserver.observe(button,{attributes:true,attributeFilter:['disabled','aria-disabled','class','d','viewBox','href','src','points','fill','stroke'],childList:true,characterData:true,subtree:true})
    if(draggable){
      on(el,'click',e=>{
        if(blocked!=null&&e.detail>0&&(e.pointerId===blocked||e.pointerId==null||e.pointerId===-1)){
          e.preventDefault();e.stopImmediatePropagation();blocked=null
        }
      },true)
      on(window,'pointermove',moveFinger,true)
      on(window,'pointerup',e=>finish(e),true)
      on(window,'pointercancel',e=>finish(e,true),true)
      on(el,'lostpointercapture',e=>{if(e.target===el)finish(e,true)})
      on(window,'blur',()=>finish(null,true))
      on(document,'scroll',e=>{if(gesture&&(e.target===document||e.target.contains?.(el)))finish(null,true)},true)
      on(document,'visibilitychange',()=>{if(document.hidden)finish(null,true)})
      on(window,'keydown',e=>{if(e.key==='Escape')finish(null,true)})
    }
    const obs=new ResizeObserver(sync)
    obs.observe(el);buttons.forEach(b=>obs.observe(b))
    measure();set(selected,true)
    const api={set,sync,thumb,destroy(){
      finish(null,true);ctl.abort();obs.disconnect();activeObserver.disconnect()
      styles.forEach(observer=>observer.disconnect());styles.clear()
      track.stop();hover.stop();force.stop();ink?.remove()
      for(const b of buttons)delete b.motionFace
      thumb.remove();aim.remove();delete el.dataset.slide;delete el.dataset.runner;rails.delete(api)
    }}
    rails.add(api)
    return api
  }

  // 字符有身份。返回刚刚退场的字符时，把原来的运动拉回中心。
  const slots=new WeakMap(), figures=new WeakSet()
  function word(el,value,dir=1,opt={}){
    dir=Math.sign(dir)||1
    const txt=String(value)
    let slot=slots.get(el)
    if(slot&&slot.value===txt&&!opt.snap)return
    const digit=!!opt.digit, direct=opt.snap||!speed()
    if(!slot){
      const text=el.textContent
      el.classList.add('m-word');el.replaceChildren()
      slot={value:text,items:new Map()}
      slots.set(el,slot)
      if(text)make(text,0)
    }
    function make(text,x){
      const node=document.createElement('span')
      node.textContent=text;el.append(node)
      const item={node,exit:false}
      function paint(n,rest){
        if(rest&&item.exit){
          node.remove();slot.items.delete(text);return
        }
        if(rest&&n===0){node.removeAttribute('style');return}
        const far=Math.min(1,Math.abs(n))
        node.style.transform='translate3d(0,'+(n*(digit?49:(opt.distance??4)))+(digit?'%':'px')+',0)'
        node.style.opacity=String((1-far)**(item.exit?1.06:.84))
        node.style.filter=far<.03?'none':'blur('+far*(opt.blur??(digit?1.85:1.45))+'px)'
      }
      item.pos=spring(x,paint,opt.frequency??(digit?28:30),.91,.002)
      textAxes.add(item.pos)
      slot.items.set(text,item)
      if(x)paint(x,false)
      return item
    }
    const snap=direct||(!slot.items.size&&!slot.value)
    const cur=slot.items.get(txt)||make(txt,snap?0:dir)
    if(slot.value!==txt||el.dataset.value===undefined){slot.value=txt;el.dataset.value=txt}
    // 只回收最淡的残余层，不能按插入顺序删除仍然清楚的文字。
    const discard=slot.items.size<=3?null:[...slot.items.values()].filter(i=>i!==cur)
       .sort((a,b)=>Math.abs(b.pos.value)-Math.abs(a.pos.value))[0]
    for(const [key,item] of slot.items){
      const {node,pos}=item
      if(item===cur){
        item.exit=false
        if(node.hasAttribute('data-face-copy')){node.textContent=key;node.removeAttribute('data-face-copy')}
        node.classList.remove('m-old');node.removeAttribute('aria-hidden')
        if(node!==el.lastElementChild)el.append(node)
        pos.to(0,snap,undefined,opt.frequency??(digit?28:30),.91)
      }else if(snap||item===discard){
        pos.stop();node.remove();slot.items.delete(key)
      }else if(!item.exit){
        item.exit=true
        node.classList.add('m-old');node.setAttribute('aria-hidden','true')
        // 退场的旧文字保留原节点与位置，不再计入父级的可读文本。
        if(opt.plain){node.dataset.faceCopy=key;node.textContent=''}
        // 尚未进场的层就近退出，避免突然掉头又穿过字心。
        const target=Math.abs(pos.value)>.39?Math.sign(pos.value):-dir
        if(target===pos.value){pos.stop();node.remove();slot.items.delete(key)}
        else pos.to(target,false,undefined,digit?34:Math.min(38,(opt.frequency??30)*1.39),.96)
      }
    }
  }
  function digits(el,val,dir=1,snap=false){
    const letters=Array.from(String(val))
    // 首屏或服务端给出的静态文字不能和新建的字位同时留在容器中。
    if(!figures.has(el)){
      el.replaceChildren()
      figures.add(el)
    }
    el.classList.add('m-figures')
    while(el.children.length>letters.length){
      const child=el.firstElementChild
      slots.get(child)?.items.forEach(item=>item.pos.stop())
      child.remove()
    }
    while(el.children.length<letters.length)el.prepend(document.createElement('span'))
    letters.forEach((c,j)=>word(el.children[j],c,dir,{digit:true,frequency:Math.max(26,33-j*1.7),snap}))
  }
  function destroy(){
    if(life.signal.aborted)return
    motionPref.disconnect()
    paceListeners.clear()
    for(const rail of rails)rail.destroy()
    life.abort()
    for(const [key,[value,priority]] of savedTimes)root.style.setProperty('--m-'+key,value,priority)
    for(const a of runs)a.cancel()
    // 卸载时收掉未完成的文字副本，避免页面留下重字或半透明的数字。
    for(const s of [...springs])textAxes.has(s)?s.snap():s.stop()
    cancelAnimationFrame(token);paints.clear()
  }
  return {paint:fn=>paints.add(fn),wire,play,spring,rail,word,digits,speed,setRate,setPace,onPace,touch,out,move,destroy,signal:life.signal}
 }
}

/* contact.css + contact.js 可独立使用。只管理 [data-feel] 的局部表现，不代替 click、路由或交易。 */
;(function(Kit){
  'use strict'
  const roots=new WeakMap()
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
  const profiles={dense:[1.18,.7],standard:[1,1],editorial:[.91,1]}
  const blocked=':disabled,[disabled],[aria-disabled=true],[hidden],[inert],[aria-hidden=true],[data-flow-leaving],[data-feel=off]'
  const selector='[data-feel],button,summary,a[href],input,textarea,select,[role=button],[contenteditable=true]'
  // 闭式弹簧。目标变动时保留当前位置和速度，直接按秒积分，60 和 120 Hz 使用同一条曲线。
  function advance(axis,dt,w,z=1){
    const d=axis.x-axis.to,v=axis.v,a=w*z,b=w*Math.sqrt(Math.max(0,1-z*z))
    const e=Math.exp(-a*dt),c=Math.cos(b*dt),s=b?Math.sin(b*dt)/b:dt
    axis.x=axis.to+e*(d*c+(v+a*d)*s)
    axis.v=e*(v*c-(w*w*d+a*v)*s)
    if(Math.abs(axis.x-axis.to)<.001 && Math.abs(axis.v)<.045){axis.x=axis.to;axis.v=0;return false}
    return true
  }
  function axis(){return {x:0,v:0,to:0}}
  function contact(root,{profile='standard',speed=()=>1/.75,signal,damping=.78}={}){
    if(!root?.matches||signal?.aborted)throw new TypeError('需要有效的控件容器')
    if(roots.has(root))return roots.get(root)
    const doc=root.ownerDocument,win=doc.defaultView
    // 影子树中的命中测试要与接触入口在同一棵树内，避免触屏松手时只拿到宿主。
    const atPoint=(x,y)=>{
      const surface=root.getRootNode()
      return (surface.elementFromPoint?surface:doc).elementFromPoint(x,y)
    }
    const media=win.matchMedia('(prefers-reduced-motion: reduce)')
    const [rate,depth]=Object.hasOwn(profiles,profile)?profiles[profile]:profiles.standard
    const life=new AbortController(),on=(el,k,fn,cap=false)=>el.addEventListener(k,fn,{signal:life.signal,capture:cap,passive:k==='pointermove'})
    const states=new Map(),watchers=new Set(),mirrors=new WeakMap()
    const old=root.getAttribute('data-feel-root')
    let releaseDamping=.78
    function setDamping(z){
      if(Number.isFinite(z))releaseDamping=clamp(z,.52,1)
    }
    setDamping(damping)
    root.setAttribute('data-feel-root',profile)
    let aim=null,keyboard=null,pointer=null,down=null,lastSample=null,raf=null,watching=false
    let cancelledSpace=null,cancelledPoint=null,started=null
    const pace=()=>media.matches||root.closest('[data-motion=off]')?0:Math.max(0,Number(speed())||0)
    const allow=el=>!!(el?.isConnected&&el.hasAttribute('data-feel')&&root.contains(el)&&el.closest('[data-feel-root]')===root&&!el.closest(blocked))
    // 已收到一次激活时，忙碌只阻止新输入。保留这次释放的余速。
    function finishing(s){
      return !s.p.to&&!s.aborted&&(s.p.v!==0||s.p.x!==0)&&s.el.isConnected&&root.contains(s.el)
        &&s.el.matches('[aria-disabled=true],:disabled')&&!s.el.closest('[inert],[hidden],[aria-hidden=true]')
    }
    function hit(el){
      const b=el?.closest?.(selector)
      return b?.hasAttribute('data-feel')&&allow(b)?b:null
    }
    const props=['--f-over','--f-press','--f-x','--f-y','--f-origin','--f-depth-limit','--f-trace','--f-touch-x','--f-touch-y']
    function state(el){
      if(states.has(el))return states.get(el)
      const s={el,a:axis(),p:axis(),x:axis(),y:axis(),t:axis(),at:win.performance.now(),dirty:true,
        keep:props.map(k=>[k,el.style.getPropertyValue(k),el.style.getPropertyPriority(k)])}
      states.set(el,s)
      if(!watching){
        observing.observe(root,{subtree:true,childList:true,attributes:true,
          attributeFilter:['disabled','aria-disabled','hidden','inert','aria-hidden','data-feel','data-flow-leaving','data-motion','data-intent']})
        watching=true
      }
      return s
    }
    function release(s){
      for(const [k,v,p] of s.keep)if(v)s.el.style.setProperty(k,v,p);else s.el.style.removeProperty(k)
      for(const name of ['data-feel-still','data-feel-hot','data-held'])s.el.removeAttribute(name)
      if(s.el.motionFace) for (const k of props)s.el.motionFace.style.removeProperty(k)
      states.delete(s.el)
      if(!states.size){observing.disconnect();watching=false}
    }
    function draw(s,instant){
      const {el,a,p,x,y,t}=s
      el.toggleAttribute('data-feel-still',instant)
      const nx=instant?0:clamp(x.x,-1,1),ny=instant?0:clamp(y.x,-1,1)
      const values=[clamp(a.x,0,1),clamp(p.x,-.055,1.03),nx*depth,ny*depth]
      for(let j=0;j<4;j++)el.style.setProperty(props[j],values[j].toFixed(4))
      el.style.setProperty('--f-origin',(50+nx*24).toFixed(1)+'%')
      const trace=instant?0:clamp(t.x,0,1)
      if(trace||s.trace)el.style.setProperty('--f-trace',trace.toFixed(4))
      s.trace=trace
      if(s.atPoint){
        el.style.setProperty('--f-touch-x',s.atPoint[0]+'%')
        el.style.setProperty('--f-touch-y',s.atPoint[1]+'%')
        s.atPoint=null
      }
      if(s.cap!==s.applied){
        el.style.setProperty('--f-depth-limit',s.cap.toFixed(5))
        s.applied=s.cap
      }
      if(el.motionFace) for(const k of props)el.motionFace.style.setProperty(k,el.style.getPropertyValue(k))
      s.dirty=false
    }
    function schedule(){
      if(raf===null&&!life.signal.aborted)raf=win.requestAnimationFrame(frame)
    }
    function frame(){
      raf=null
      const now=win.performance.now(),factor=pace()
      // 快速指针事件只保留最新位置。所有布局读取先于逐帧写入。
      // 内收量同时受控件宽度约束。按压一枚全宽按钮时，文字两端不该跟着漂移一大截。
      const cap=b=>Math.min(1,5/Math.max(1,b.width||1))
      for(const s of states.values()){
        if(s.cap===undefined&&s.el!==lastSample?.el)s.cap=cap(s.el.getBoundingClientRect())
      }
      if(lastSample){
        const {el,x,y}=lastSample
        lastSample=null
        const s=states.get(el)
        if(s){
          const b=el.getBoundingClientRect()
          s.cap=cap(b)
          if(el===aim&&factor&&allow(el)&&b.width&&b.height){
            s.x.to=clamp(2*(x-b.left)/b.width-1,-1,1)
            s.y.to=clamp(2*(y-b.top)/b.height-1,-1,1)
            s.dirty=true
          }
        }
      }
      let busy=false
      for(const s of states.values()){
        if(!allow(s.el)&&!finishing(s)){release(s);continue}
        const {a,p,x,y,t}=s
        const dt=clamp((now-s.at)/1000,0,.25)/(factor||1)
        s.at=now
        let moving=false
        if(factor){
          if(advance(a,dt,(a.to?36:28)*rate))moving=true
          if(advance(p,dt,p.to?73:s.aborted?43:34,p.to||s.aborted?1:(s.damping??releaseDamping)))moving=true
          if(advance(x,dt,51))moving=true
          if(advance(y,dt,51))moving=true
          if((t.x||t.v)&&advance(t,dt,21))moving=true
        }else for(const k of [a,p,x,y,t]){k.x=k.to;k.v=0}
        if(!moving&&!a.to&&!p.to){release(s);continue}
        if(s.dirty||moving||s.moving)draw(s,!factor)
        s.moving=moving
        busy=busy||moving
      }
      if(busy)schedule()
    }
    function wake(s){
      if(!s.moving)s.at=win.performance.now()
      s.dirty=true
      schedule()
    }
    function target(el,e){
      if(el&&e)lastSample={el,x:e.clientX,y:e.clientY}
      if(el===aim){
        if(el&&!e&&states.has(el)){
          const s=states.get(el)
          lastSample=null
          if(s.x.to||s.y.to){s.x.to=s.y.to=0;wake(s)}
        }
        if(lastSample&&el){
          const s=states.get(el)
          if(s&&!s.moving&&raf===null)s.at=win.performance.now()
          schedule()
        }
        return
      }
      if(aim&&states.has(aim)){
        const s=states.get(aim)
        aim.removeAttribute('data-feel-hot')
        s.a.to=s.x.to=s.y.to=0
        wake(s)
      }
      aim=el
      if(el){
        const s=state(el)
        el.setAttribute('data-feel-hot','')
        // 只有从静止起步才给初速。移出又移入时延续刚才的动量。
        if(s.a.x===0&&!s.a.v)s.a.v=15*rate
        s.a.to=1
        if(!e){s.x.to=s.y.to=0;lastSample=null}
        wake(s)
      }
    }
    function signalChange(el,via,e){
      target(el,e)
      for(const w of watchers)w.accept(el,via,e)
    }
    // 一个真实命中区可带动几枚非交互试样。只传递力，不派发 click 或更改业务状态。
    function mirror(button,targets){
      if(!root.contains(button)||!targets.length||targets.some(t=>t===button||!button.contains(t)))throw Error('试按面需要位于同一按钮内部')
      mirrors.set(button,targets)
      return ()=>mirrors.delete(button)
    }
    function hold(el,id,key,e){
      if(!el||down)return
      const faces=[el,...(mirrors.get(el)||[]).filter(allow)]
      down={el,id,key,faces}
      // 接触点固定在本次按下的位置。移开指针后，纸面仍从受力处松开。
      const r=key?null:el.getBoundingClientRect()
      const spot=r&&r.width&&r.height?[clamp(100*(e.clientX-r.left)/r.width,3,97),clamp(100*(e.clientY-r.top)/r.height,6,94)]:[50,50]
      for(const face of faces){
        const s=state(face)
        if(face!==el){
          const d=parseFloat(win.getComputedStyle(face).getPropertyValue('--dg-damping'))
          s.damping=Number.isFinite(d)?clamp(d,.52,1):undefined
        }
        s.atPoint=spot
        s.p.to=1;s.aborted=false
        if(s.t.v>0)s.t.v=0
        if(s.p.x===0&&!s.p.v)s.p.v=25
        face.setAttribute('data-held','')
        wake(s)
      }
      signalChange(el,key?'keyboard':'press',e)
    }
    function lift(abort=false){
      if(!down)return
      const {faces}=down
      down=null
      for(const el of faces){
        el.removeAttribute('data-held')
        const s=states.get(el)
        if(!s)continue
        s.p.to=0;s.aborted=abort
        // 只有有效释放才留下瞬时纸纹。只是接触回声，不能被当成业务成功。
        if(abort){s.t.v=0;s.t.x=0}
        else s.t.v=clamp(42*(1-s.t.x)+s.t.v*.17,0,45)
        // 短于一帧的快点也会有一次可见的按压。取消不补冲量，长按不重播。
        if(!abort&&s.p.x<.35)s.p.v=Math.max(s.p.v,40*Math.max(0,1-s.p.x)**1.6)
        wake(s)
      }
    }
    function clear(hard=false){
      lastSample=pointer=keyboard=null
      lift(true);signalChange(null,'clear')
      if(hard){
        if(raf!==null)win.cancelAnimationFrame(raf)
        raf=null
        for(const s of states.values())release(s)
      }
    }
    const observing=new win.MutationObserver(records=>{
      if(down&&!allow(down.el))lift(true)
      if(aim&&!allow(aim)){
        if(pointer===aim)pointer=null
        if(keyboard===aim)keyboard=null
        if(lastSample?.el===aim)lastSample=null
        signalChange(null,'clear')
      }
      for(const s of states.values())if(!allow(s.el)&&!finishing(s))release(s)
      for(const w of watchers)w.validate()
      for(const r of records){
        if(r.attributeName==='data-motion')sync()
        if(r.target===aim&&r.attributeName==='data-intent')for(const w of watchers)w.refresh(true)
      }
    })
    function point(e){
      if(e.isPrimary===false||e.pointerType==='touch'||e.buttons||down)return
      pointer=hit(e.target)
      if(pointer)keyboard=null
      signalChange(pointer||keyboard,pointer?'pointer':keyboard?'keyboard':'clear',pointer?e:null)
    }
    on(root,'pointerover',point)
    on(root,'pointermove',point)
    on(root,'pointerout',e=>{
      if(e.isPrimary===false||e.pointerType==='touch'||down?.key||(down&&down.id!==e.pointerId))return
      const to=hit(e.relatedTarget)
      if(down&&down.id===e.pointerId&&to!==down.el)lift(true)
      if(to===pointer)return
      pointer=e.buttons?null:to
      signalChange(pointer||keyboard,pointer?'pointer':keyboard?'keyboard':'clear',pointer?e:null)
    })
    // 只有 Escape 中断的这一次原生释放需要拦截。新按下立即解除，绝不吞下一次真实点击。
    on(win,'pointerdown',e=>{
      if(e.isPrimary===false||e.button!==0)return
      if(cancelledPoint?.id===e.pointerId)cancelledPoint=null
      if(started?.id===e.pointerId)started=null
    },true)
    on(root,'click',e=>{
      if(!cancelledPoint||e.detail===0)return
      const {id,el}=cancelledPoint
      if(el.contains(e.target)&&(e.pointerId==null||e.pointerId===-1||e.pointerId===id)){
        cancelledPoint=null;e.preventDefault();e.stopImmediatePropagation()
      }
    },true)
    on(root,'pointerdown',e=>{
      if(e.isPrimary===false||e.button!==0||down)return
      keyboard=null
      const el=hit(e.target)
      pointer=e.pointerType==='touch'?null:el
      if(el){started={el,id:e.pointerId};hold(el,e.pointerId,null,e)}
      else clear()
    },true)
    on(win,'pointerup',e=>{
      const location=hit(atPoint(e.clientX,e.clientY))
      if(started?.id===e.pointerId){
        // 触屏有隐式指针捕获。释放时核对真实落点，忽略随后仍发给原按钮的 click。
        // 滑动选择器自行决定提交哪一项。
        if(e.pointerType==='touch'&&location!==started.el&&!started.el.closest('[data-slide]'))cancelledPoint=started
        started=null
      }
      if(!down||down.key||down.id!==e.pointerId)return
      const el=down.el
      const under=e.pointerType==='touch'?null:location
      lift(location!==el)
      pointer=under===el?el:null
      target(pointer,pointer?e:null)
      if(!pointer)for(const w of watchers)w.accept(null,'clear')
    },true)
    for(const type of ['pointercancel','lostpointercapture'])on(win,type,e=>{
      if(started?.id===e.pointerId&&type==='pointercancel')started=null
      if(down&&!down.key&&e.pointerId===down.id)clear()
    },true)
    on(root,'focusin',e=>{
      if(down&&!down.key)return
      keyboard=e.target.matches(':focus-visible')?hit(e.target):null
      if(keyboard){pointer=null;signalChange(keyboard,'keyboard')}
    })
    on(root,'focusout',e=>{
      if(!keyboard||keyboard!==hit(e.target))return
      if(down?.key)lift(true)
      keyboard=null;signalChange(pointer,pointer?'pointer':'clear')
    })
    function escape(){
      if(down?.key===' '&&down.el.matches('button'))cancelledSpace=down.el
      if(started){cancelledPoint=started;started=null}
      clear()
    }
    on(win,'keydown',e=>{if(e.key==='Escape'&&(started||down||aim))escape()},true)
    // 在组件自己的按下回调前记住这次输入。同步取消和按住一半取消使用同一路径。
    on(root,'keydown',e=>{
      if(e.key==='Escape'){escape();return}
      if(e.key===' '&&!e.repeat)cancelledSpace=null
      if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return
      const el=hit(e.target)
      if(!el||el!==root.getRootNode().activeElement)return
      if(e.repeat&&e.key==='Enter'&&el.matches('button:not([data-repeat])'))e.preventDefault()
      if(e.repeat||down)return
      keyboard=el;pointer=null
      if(e.key==='Enter'||(e.key===' '&&!el.matches('a[href]')))hold(el,null,e.key)
      else signalChange(el,'keyboard')
    },true)
    on(win,'keyup',e=>{
      if(e.key===' '&&cancelledSpace){
        if(e.target===cancelledSpace||e.composedPath().includes(cancelledSpace)||cancelledSpace.getRootNode().activeElement===cancelledSpace)e.preventDefault()
        cancelledSpace=null
      }
      if(!down?.key||e.key!==down.key)return
      lift();pointer=null
      signalChange(keyboard,'keyboard')
    },true)
    on(win,'blur',()=>{started=null;clear(true)})
    on(win,'pagehide',()=>clear(true))
    on(doc,'visibilitychange',()=>{if(doc.hidden)clear(true)})
    function sync(){
      for(const s of states.values())s.dirty=true
      if(states.size)schedule()
    }
    on(media,'change',sync)
    // 仅对跨模块的可逆预演判断停留意图。键盘、原生 click 和真正的业务回执不排队。
    function preview(host,paint,{still=68,slop=6}={}){
      if(!root.contains(host)||typeof paint!=='function'||life.signal.aborted)throw new TypeError('需要容器内的预演函数')
      let candidate=null,shown=null,clock=null,origin=null,via=null,dead=false,muted=null,since=0
      function cancel(){win.clearTimeout(clock);clock=null}
      let lastIntent=null
      function show(el,mode,force=false){
        if(!force&&el===shown||dead)return
        if(el!==shown){
          shown?.removeAttribute('data-aimed')
          shown=el;shown?.setAttribute('data-aimed','')
        }
        lastIntent=shown?.getAttribute('data-intent')
        try{paint(el,mode)}catch(error){
          // 一个业务订阅抛错，不阻塞其他组复位。
          if(win.reportError)win.reportError(error)
          else if(win.console)win.console.error(error)
        }
      }
      function accept(el,mode,e){
        if(dead)return
        if(!el||!host.contains(el))el=null
        if(muted&&el===muted)return
        muted=null
        const time=win.performance.now()
        if(el!==candidate){cancel();candidate=el;origin=null;since=time;show(null,'clear')}
        via=mode
        if(!el||shown===el)return
        if(mode==='press'){cancel();return}
        if(mode==='keyboard'||still<=0){cancel();show(el,mode);return}
        if(!e)return
        if(clock!==null&&origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<=slop)return
        cancel();origin={x:e.clientX,y:e.clientY}
        clock=win.setTimeout(()=>{
          clock=null
          if(el!==candidate||aim!==el||!host.contains(el)||!allow(el)||doc.hidden||!el.getClientRects().length)return
          if(hit(atPoint(origin.x,origin.y))!==el)return
          show(el,'pointer')
        },Math.max(0,Math.min(still,still*2.2-(time-since))))
      }
      // 业务结果已占据提示位。鼠标停在同一热区的微颤，不应立刻盖上相反动作的预告。
      function reset(){cancel();muted=host.contains(aim)?aim:null;candidate=origin=null;show(null,'clear')}
      function validate(){if(candidate&&(!allow(candidate)||!host.contains(candidate)))reset()}
      function refresh(changed=false){
        validate()
        if(shown&&(!changed||shown.getAttribute('data-intent')!==lastIntent))show(shown,via,true)
      }
      function destroy(){reset();dead=true;watchers.delete(observer)}
      const observer={accept,clear:reset,refresh,validate,destroy}
      watchers.add(observer)
      return observer
    }
    function destroy(){
      if(life.signal.aborted)return
      life.abort();clear(true);observing.disconnect()
      started=cancelledPoint=cancelledSpace=null
      for(const w of watchers)w.destroy()
      if(old===null)root.removeAttribute('data-feel-root')
      else root.setAttribute('data-feel-root',old)
      roots.delete(root)
    }
    if(signal)on(signal,'abort',destroy)
    const api={preview,mirror,clear:()=>clear(),sync,setDamping,destroy}
    roots.set(root,api)
    return api
  }
  Kit.contact=contact
})(localMotion||(localMotion={}))

/* 交互手记 • 独立的交互层。业务状态只在调用方保存，不以动效结束为提交条件。 */
;(function (Kit) {
  'use strict'
  const clamp = (v,min=0,max=1)=>Math.min(max,Math.max(min,v))
  const box = el=>el.getBoundingClientRect()
  const center = r=>[r.left+r.width/2,r.top+r.height/2]
  const mounted=new WeakMap()
  function mount(root,{rate=.75,press=2.2,damping=.78,digitSpeed=1,slideSpeed=1,density='standard'}={}) {
    if(mounted.has(root))return mounted.get(root)
    const kit=Kit.mount(root,{rate})
    const contact=Kit.contact(root,{speed:kit.speed,signal:kit.signal,damping,profile:density})
    kit.onPace(contact.sync)
    const controllers=new Set(), visits=new Map(), active=new Map()
    const {signal}=kit
    const savedDepth=root.style.getPropertyValue('--flow-depth'),savedMotion=root.getAttribute('data-motion')
    const wasEnabled=root.classList.contains('motion-ui')
    root.classList.add('motion-ui')
    // 只改变下一次视觉交接的节奏。指针、业务回执、真实数值和其余控件的速度保持独立。
    let reelPace=1,panelPace=1
    function tune({press,damping,digitSpeed,slideSpeed}={}){
      if(signal.aborted)return
      if(Number.isFinite(digitSpeed))reelPace=clamp(digitSpeed,.65,1.6)
      if(Number.isFinite(slideSpeed))panelPace=clamp(slideSpeed,.65,1.6)
      if(Number.isFinite(press))root.style.setProperty('--flow-depth',clamp(press,0,4)+'px')
      contact.setDamping(damping)
    }
    tune({press,damping,digitSpeed,slideSpeed})
    let activeRate
    function setRate(n){
      if(!Number.isFinite(n)||n<0||signal.aborted)return
      if(activeRate===n&&root.dataset.motion===(n?'on':'off'))return
      activeRate=n
      root.dataset.motion=n?'on':'off'
      kit.setRate(n)
      if(!n)clearFlights()
    }
    if(!rate)setRate(0)
    const on=(e,type,f,opts={})=>e.addEventListener(type,f,{...opts,signal})
    const role=(el,label)=>{if(label)el.setAttribute('aria-label',label);return el}
    // 同一个热区承接按下与释放。标记层跨过字面时，反白副本使用同一组受力参数。
    function rail(host,initial,choose,{drag=false,frequency=19,radius=8,label,preview}={}){
      const buttons=[...host.querySelectorAll(':scope > button')]
      role(host,label).setAttribute('role','group')
      for (const b of buttons) b.dataset.feel='custom'
      const slider=kit.rail(host,buttons,initial,{drag,ink:true,frequency,radius,wash:.08,slideSpeed:()=>panelPace})
      let current=initial
      const select=(n,instant=false)=>{
        if(signal.aborted||!buttons[n] || n===current&&!instant)return false
        let old=current
        current=n;slider.set(n,instant)
        return old!==n
      }
      buttons.forEach((b,i)=>on(b,'click',()=>{
        if(b.disabled||b.getAttribute('aria-disabled')==='true')return
        const old=current
        if(select(i))choose?.(i,old)
      }))
      if(preview){
        const watch=new MutationObserver(()=>{
          const k=buttons.findIndex(b=>b.hasAttribute('data-preview'))
          preview(k,host.hasAttribute('data-dragging'))
        })
        watch.observe(host,{attributes:true,subtree:true,attributeFilter:['data-preview','data-dragging']})
        signal.addEventListener('abort',()=>watch.disconnect(),{once:true})
      }
      const ctl={select,sync(){if(!signal.aborted)slider.sync()},get value(){return current}}
      controllers.add(ctl)
      return ctl
    }
    // 开关的业务真值只在激活或有效松手时改变。拖动时用触点偏移直接驱动滑片。
    const switches=new WeakMap()
    function switcher(button,initial=false,change){
      if(switches.has(button))return switches.get(button)
      const doc=button.ownerDocument,win=doc.defaultView
      const face=button.querySelector(':scope > [data-press-face]')||button
      const thumb=doc.createElement('i')
      thumb.className='dg-knob';thumb.setAttribute('aria-hidden','true');face.append(thumb)
      const attrs=['role','data-dg-switch','aria-checked','data-switch-drag'].map(k=>[k,button.getAttribute(k)])
      button.setAttribute('role','switch');button.setAttribute('data-dg-switch','')
      let value=!!initial,drag=null,suppress=null
      const disabled=()=>!button.isConnected||button.matches(':disabled,[aria-disabled=true]')||!!button.closest('[inert],[hidden]')
      const axis=kit.spring(+value,v=>thumb.style.setProperty('--dg-switch-pos',String(clamp(v,-.02,1.02))),23,.87,.001)
      function settle(snap=false){
        button.setAttribute('aria-checked',String(value))
        axis.to(+value,snap,undefined,23*panelPace,.87)
      }
      function set(next,snap=false){
        if(signal.aborted)return
        if(drag)cancel()
        value=!!next;settle(snap)
      }
      const commit=next=>{
        if(disabled()||next===value){settle();return}
        const old=value
        set(next);change?.(value,old)
      }
      function detach(){
        const d=drag
        if(!d)return
        drag=null;button.removeAttribute('data-switch-drag')
        if(button.hasPointerCapture?.(d.id))button.releasePointerCapture(d.id)
        return d
      }
      function cancel(){
        const d=detach()
        if(!d)return
        suppress=d.id;settle()
      }
      on(button,'pointerdown',e=>{
        if(e.isPrimary===false||e.button!==0||disabled()||drag)return
        suppress=null
        const r=thumb.getBoundingClientRect()
        // 仅拖动滑片区域。文字也是一个完整的原生点击目标。
        if(e.clientX<r.left-3||e.clientX>r.right+3||e.clientY<r.top-5||e.clientY>r.bottom+5)return
        drag={x:e.clientX,y:e.clientY,id:e.pointerId,start:axis.value,travel:r.width*24/52}
        if(button.hasPointerCapture&&!button.hasPointerCapture(e.pointerId)){
          try{button.setPointerCapture(e.pointerId)}catch{}
        }
      })
      function move(e){
        if(!drag||e.pointerId!==drag.id)return
        if(disabled()){cancel();return}
        const dx=e.clientX-drag.x
        if(!drag.moved&&Math.abs(dx)<3)return
        drag.moved=true
        button.setAttribute('data-switch-drag','')
        axis.to(clamp(drag.start+dx/Math.max(1,drag.travel)),true)
      }
      on(button,'pointermove',move)
      on(button,'pointerup',e=>{
        if(!drag||e.pointerId!==drag.id)return
        move(e)
        const d=detach()
        if(!d)return
        // 容器可在按住期间滚动或重排。松手以当前命中区为准。
        const r=button.getBoundingClientRect(),tree=button.getRootNode()
        const inside=!tree.elementFromPoint||button.contains(tree.elementFromPoint(e.clientX,e.clientY))
        if(!inside||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
          suppress=d.id;settle()
        }else if(d.moved){suppress=d.id;commit(axis.value>=.5)}
      })
      for(const ev of ['pointercancel','lostpointercapture'])on(button,ev,e=>{if(drag?.id===e.pointerId)cancel()})
      on(win,'keydown',e=>{if(e.key==='Escape'&&drag){cancel();e.preventDefault()}},{capture:true})
      on(button,'blur',cancel)
      on(win,'blur',cancel)
      on(button,'click',e=>{
        if(e.detail&&suppress!==null&&(e.pointerId==null||e.pointerId===suppress||e.pointerId===-1)){
          suppress=null;e.stopImmediatePropagation();e.preventDefault();return
        }
        if(!disabled())commit(!value)
      },{capture:true})
      signal.addEventListener('abort',()=>{
        detach();axis.stop();thumb.remove()
        for(const [k,v] of attrs)v===null?button.removeAttribute(k):button.setAttribute(k,v)
      },{once:true})
      settle(true)
      const ctl={set,get value(){return value}}
      switches.set(button,ctl);return ctl
    }
    // 保留原生滑块的键盘、表单、指针和辅助功能行为。视觉层只跟随当前值。
    const sliders=new WeakMap()
    function range(el){
      if(!el?.matches('input[type=range]'))throw TypeError('请选择原生范围输入框')
      if(sliders.has(el))return sliders.get(el)
      const initial=el.style.getPropertyValue('--flow-pct'),had=el.classList.contains('flow-range')
      el.classList.add('flow-range')
      function sync(){
        if(signal.aborted)return
        const min=Number(el.min||0),max=Number(el.max||100)
        const percent=max>min?100*clamp((el.valueAsNumber-min)/(max-min)):0
        el.style.setProperty('--flow-pct',+percent.toFixed(4)+'%')
      }
      function set(v){if(signal.aborted)return;if(!Number.isFinite(v))throw TypeError('数值无效');el.valueAsNumber=v;sync()}
      on(el,'input',sync);on(el,'change',sync)
      if(el.form)on(el.form,'reset',()=>queueMicrotask(()=>{if(!signal.aborted)sync()}))
      // 原生 range 继续负责触屏、键盘、方向与边界。指针拖动实时更新，键盘步进按离散值处理。
      let keyboard=false,grip=null
      const release=e=>{
        if(grip!=null&&(e.pointerId==null||e.pointerId===grip)){grip=null;el.removeAttribute('data-dg-grip')}
      }
      on(el,'keydown',e=>{if(/^(Arrow|Page|Home|End)/.test(e.key))keyboard=true})
      on(el,'keyup',()=>{keyboard=false})
      on(el,'pointerdown',e=>{if(e.button===0&&e.isPrimary!==false&&!el.disabled){keyboard=false;grip=e.pointerId;el.setAttribute('data-dg-grip','')}})
      on(el,'blur',e=>{keyboard=false;release(e)})
      for(const name of ['pointerup','pointercancel','blur'])on(el.ownerDocument.defaultView,name,release,{capture:true})
      const ctl={set,sync,get direct(){return !keyboard},get dragging(){return grip!=null},get value(){return el.valueAsNumber}}
      sliders.set(el,ctl);controllers.add(ctl);sync()
      signal.addEventListener('abort',()=>{
        if(!had)el.classList.remove('flow-range')
        el.style.setProperty('--flow-pct',initial)
        el.removeAttribute('data-dg-grip');sliders.delete(el)
      },{once:true})
      return ctl
    }
    // 书页共用一扇窗。每页拥有可见的份额，所有份额相加恰好填满窗口。
    // 在第三次点击、反向按键或异步到达时不截取屏幕、不等待上一页收完。
    function saveSurface(el,attrs,props,classes=[]){
      const a=attrs.map(k=>[k,el.getAttribute(k)]),s=props.map(k=>[k,el.style.getPropertyValue(k),el.style.getPropertyPriority(k)])
      const add=classes.filter(k=>!el.classList.contains(k))
      el.classList.add(...add)
      return ()=>{
        for(const [k,v] of a)v===null?el.removeAttribute(k):el.setAttribute(k,v)
        for(const [k,v,p] of s)v?el.style.setProperty(k,v,p):el.style.removeProperty(k)
        el.classList.remove(...add)
      }
    }
    function pages(host,{height=true,distance=.22,frequency=15.4,leave,speed,anchor}={}){
      const restore=saveSurface(host,[],['height','--flow-edge','--flow-shade','--flow-fold-top'],['flow-pages'])
      const state=new Map(),lane=[]
      const shift=clamp(distance,0,1)
      const pace=()=>clamp(Number(speed?.()??panelPace)||1,.65,1.6)
      let current,closed=false,art=null,resize=0,quiet=false
      const axis=kit.spring(0,h=>{host.style.height=Math.max(0,h)+'px'},16,.985,.08)
      function measure(snap=false){
        if(closed||!height||!current?.offsetHeight)return
        const h=current.offsetHeight
        axis.to(h,snap||!axis.value,undefined,frequency*pace(),.992)
      }
      const ob=height?new ResizeObserver(()=>{
        if(!resize)resize=requestAnimationFrame(()=>{resize=0;measure()})
      }):null
      // 同一对象在相邻面板的位置相同时，只交接它的工具区。
      // 切换瞬间读取一次位置。逐帧只写位移和裁切，不在写后读尺寸。
      let anchorX=0
      function detach(a){
        if(!a.tool)return
        a.tool.style.translate=a.home
        a.tool=null
      }
      function align(){
        for(const a of lane)detach(a)
        anchorX=0
        host.style.removeProperty('--flow-fold-top')
        if(lane.length<2||!anchor)return
        const all=lane.map(a=>anchor(a.el))
        const first=all[0]
        if(first?.key==null||!all.every(c=>c?.key===first.key&&c.panel?.isConnected&&Math.abs(c.edge-first.edge)<.01&&Math.abs(c.top-first.top)<2))return
        anchorX=clamp(first.edge,0,.92)
        host.style.setProperty('--flow-fold-top',Math.max(0,first.top)+'px')
        lane.forEach((a,i)=>{a.tool=all[i].panel;a.home=a.tool.style.translate})
      }
      function retire(a){
        if(!state.has(a.el))return
        a.spring.stop();detach(a)
        state.delete(a.el);lane.splice(lane.indexOf(a),1)
        a.restore()
        leave?.(a.el)
      }
      function draw(){
        if(closed||!lane.length)return
        const mass=lane.reduce((n,a)=>n+clamp(a.spring.value),0)
        let x=0,cut=0,shade=0
        for(const a of [...lane]){
          const n=a.el,active=n===current
          const size=mass?clamp(a.spring.value)/mass:+active
          if(!active&&size<.0001&&Math.abs(a.spring.velocity)<.06){retire(a);continue}
          const end=clamp(x+size)
          // 工具在切口收尾前先接近稳定点，最后几帧不会拖着触点走。
          // 加权位移连续，途中折返仍由原来的位置和速度接管。
          const progress=x+end-1
          const remaining=Math.abs(progress)
          const offset=shift*progress*(.045+.955*remaining*(1.31-.31*remaining))
          if(active&&size>.99999){
            n.style.removeProperty('clip-path');n.style.removeProperty('transform')
            n.style.removeProperty('will-change')
            if(a.tool)a.tool.style.translate=a.home
          }else{
            const dx=a.tool?0:offset
            const left=Math.max(0,(x?anchorX+x*(1-anchorX):0)-dx),right=Math.max(0,(1-end)*(1-anchorX)+dx)
            n.style.willChange=a.tool?'clip-path':'transform,clip-path'
            n.style.transform=dx?'translate3d('+dx*100+'%,0,0)':'none'
            if(a.tool)a.tool.style.translate=offset*100+'% 0'
            n.style.clipPath='inset(0 max(0px, '+right*100+'% - .45px) 0 max(0px, '+left*100+'% - .45px))'
          }
          const ink=Math.sin(Math.PI*end)
          if(ink>shade){shade=ink;cut=end}
          x=end
        }
        host.style.setProperty('--flow-shade',shade>.002?String(shade):'0')
        host.style.setProperty('--flow-edge',(anchorX+cut*(1-anchorX))*100+'%')
        if(lane.length===1&&lane[0].tool)align()
      }
      function flush(){if(!quiet&&!closed){if(kit.speed())kit.paint(draw);else draw()}}
      function show(node,direction=1,instant=false){
        if(closed||!node||node.parentElement!==host)return false
        if(node===current&&!instant)return false
        const first=!current
        current=node
        const snap=first||instant||!kit.speed()
        let slot=state.get(node)
        if(!slot){
          const prior=saveSurface(node,['inert','hidden'],['transform','clip-path','will-change'],['flow-page','flow-view'])
          slot={el:node,restore:prior,spring:kit.spring(0,flush,frequency,.993,.0015)}
          state.set(node,slot)
          if(direction<0)lane.unshift(slot);else lane.push(slot)
        }
        quiet=true
        for(const a of lane){
          const active=a===slot
          a.el.hidden=false;a.el.inert=!active
          a.spring.to(+active,snap,undefined,frequency*pace(),.993)
        }
        quiet=false
        ob?.disconnect();ob?.observe(node)
        align();measure(snap);draw()
        return true
      }
      function finish(){if(current)show(current,1,true)}
      function destroy(){
        if(closed)return
        closed=true
        signal.removeEventListener('abort',destroy)
        ob?.disconnect();cancelAnimationFrame(resize);axis.stop()
        for(const a of lane){a.spring.stop();detach(a);a.restore()}
        state.clear();lane.length=0;restore();current=null
      }
      signal.addEventListener('abort',destroy,{once:true})
      art={show,finish,destroy,sync:(instant=true)=>measure(instant),get current(){return current}}
      return art
    }
    // 固定的一组面板可选纸页交接。原始节点、隐藏状态和宿主样式在卸载时复原。
    function deck(host,items,initial,{distance=54,frequency=16,height=true,vertical=false,effect='fade',travel=.24,anchor}={}){
      const views=Array.from(items), tracks=[], shown=new Set()
      let current=initial, heightAxis=null
      if(!views[initial])throw new RangeError('初始页不存在')
      if(effect==='paper'){
        const release=views.map(n=>saveSurface(n,['hidden','inert'],[]))
        signal.addEventListener('abort',()=>{turn.destroy();release.forEach(fn=>fn())},{once:true})
        views.forEach(n=>{n.inert=n.hidden=true})
        const turn=pages(host,{height,frequency,distance:travel,anchor,leave:n=>{n.hidden=n.inert=true}})
        turn.show(views[current],1,true)
        return {get value(){return current},sync:turn.sync,select(n,dir=Math.sign(n-current),instant=false){
          if(signal.aborted||!views[n]||n===current)return false
          current=n
          return turn.show(views[n],dir,instant)
        }}
      }
      const undo=[saveSurface(host,[],['height'],['flow-deck']),...views.map(n=>saveSurface(n,['hidden','inert'],['transform','opacity','will-change','z-index'],['flow-view']))]
      signal.addEventListener('abort',()=>undo.forEach(fn=>fn()),{once:true})
      function settleHeight(el,instant=false) {
        if(signal.aborted||!height||!el.offsetHeight)return
        const h=el.offsetHeight
        if(!heightAxis)heightAxis=kit.spring(h,v=>host.style.height=v+'px',18,.98,.15)
        heightAxis.to(h,instant,undefined,18*panelPace,.98)
      }
      let heightFrame=0
      const observer=new ResizeObserver(()=>{
        if(!heightFrame)heightFrame=requestAnimationFrame(()=>{heightFrame=0;settleHeight(views[current])})
      })
      for (let i=0;i<views.length;i++) {
        const el=views[i];el.classList.add('flow-view')
        const draw=(v,done)=>{
          const d=Math.min(1,Math.abs(v))
          el.style.transform=vertical?'translate3d(0,'+v*distance+'px,0)':'translate3d('+v*distance+'px,0,0)'
          // 同一可见进度对应同一透明度，改意不切换曲线。
          el.style.opacity=String(((1-d)*(1-d)*(1+2*d))**1.26)
          if(done && i!==current){
            el.hidden=true;shown.delete(i)
          }
          if(done)el.style.removeProperty('will-change')
        }
        tracks.push(kit.spring(i===current?0:1,draw,frequency,.96,.001))
        el.inert=i!==current;el.hidden=i!==current
        el.style.zIndex=i===current?'2':'1'
        if(i===current){shown.add(i);draw(0,true)}
      }
      if(height){settleHeight(views[current],true);observer.observe(views[current])}
      signal.addEventListener('abort',()=>{observer.disconnect();cancelAnimationFrame(heightFrame)},{once:true})
      function select(n,dir=Math.sign(n-current),instant=false) {
        if(signal.aborted||!views[n]||n===current)return false
        const old=current
        current=n
        if(height)observer.disconnect()
        const coming=views[n],was=shown.has(n)
        coming.hidden=false;coming.inert=false
        coming.style.zIndex='2'
        for(const k of [...shown])if(k!==n){
          const v=views[k];v.inert=true
          if(k===old){
            v.style.zIndex='1';v.style.willChange='transform,opacity'
            tracks[k].to(-dir,instant,undefined,(frequency+1.5)*panelPace,.96)
          }
        }
        if(!was)tracks[n].to(dir,true)
        shown.add(n)
        coming.style.willChange='transform,opacity'
        tracks[n].to(0,instant,undefined,frequency*panelPace,.96)
        if(height){settleHeight(coming,instant);observer.observe(coming)}
        return true
      }
      return {select,get value(){return current},sync:()=>settleHeight(views[current],true)}
    }
    // 主读数之后才出现的短评。只延后视觉副本，真实读数和状态不排队。
    function annotation(el,initial,{lead=115}={}){
      const exact=document.createElement('span'),face=document.createElement('span')
      exact.className='flow-sr'
      face.setAttribute('aria-hidden','true')
      el.replaceChildren(exact,face)
      let pending=0,prior=''
      function set(text,dir=1,instant=false){
        const s=String(text)
        if(!instant&&s===prior)return
        exact.textContent=s;el.dataset.value=prior=s
        if(pending)cancelAnimationFrame(pending)
        pending=0
        let left=instant?0:lead,t=performance.now()
        function step(now){
          if(kit.speed())left-=Math.max(0,now-t)/kit.speed()
          t=now
          if(kit.speed()&&left>0){pending=requestAnimationFrame(step);return}
          pending=0
          kit.word(face,s,dir,{frequency:18,distance:8,blur:.8,snap:instant})
        }
        step(t)
      }
      set(initial,1,true)
      kit.onPace(()=>{if(pending&&!kit.speed())set(prior,1,true)})
      signal.addEventListener('abort',()=>cancelAnimationFrame(pending),{once:true})
      return {set,get value(){return prior}}
    }
    // 折叠固定高度的行。确认收起时立刻摘掉交互，收完再移出布局。
    function fold(el,initial=true,{frequency=19}={}){
      let opened=initial
      el.classList.add('flow-fold')
      const a=kit.spring(+initial,(v,done)=>{
        el.style.setProperty('--flow-open',String(clamp(v)))
        el.toggleAttribute('data-folding',!done)
        if(done)el.hidden=!opened
      },frequency,.98,.002)
      function set(next,instant=false){
        next=!!next
        if(next===opened&&!instant)return false
        opened=next
        el.inert=!opened
        if(opened)el.hidden=false
        a.to(+opened,instant,undefined,frequency*panelPace,.98)
        return true
      }
      set(opened,true)
      return {set,get value(){return opened}}
    }
    const panels=new WeakMap()
    function disclosure(trigger,el,initial=false,onChange){
      if(panels.has(trigger))return panels.get(trigger)
      const inner=el.firstElementChild
      if(!inner||!el.id)throw Error('折叠内容需要唯一 id 和一层内容容器')
      const saved=[[trigger,'aria-controls'],[trigger,'aria-expanded'],[el,'data-folding'],[el,'inert'],[el,'hidden']].map(([e,a])=>[e,a,e.getAttribute(a)])
      const props=['--flow-open','--flow-size'].map(k=>[k,el.style.getPropertyValue(k)])
      const had=el.classList.contains('flow-fold')
      const measure=()=>{if(!signal.aborted&&inner.offsetHeight)el.style.setProperty('--flow-size',inner.offsetHeight+'px')}
      const state=fold(el,initial)
      let resizeFrame=0
      // 下一帧再写父层高度。窄屏换行时避免与宿主 iframe 的尺寸观察互相触发。
      const ob=new ResizeObserver(()=>{
        if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;measure()})
      })
      ob.observe(inner);measure()
      trigger.setAttribute('aria-controls',el.id);trigger.setAttribute('aria-expanded',String(!!initial))
      function set(v,instant=false){
        if(signal.aborted)return
        if(!v&&el.contains(el.getRootNode().activeElement))trigger.focus({preventScroll:true})
        state.set(v,instant);measure();trigger.setAttribute('aria-expanded',String(!!v))
      }
      on(trigger,'click',()=>{
        if(trigger.matches(':disabled,[aria-disabled=true]'))return
        set(!state.value);onChange?.(state.value)
      })
      signal.addEventListener('abort',()=>{
        ob.disconnect();cancelAnimationFrame(resizeFrame)
        for(const [e,a,v] of saved)v===null?e.removeAttribute(a):e.setAttribute(a,v)
        if(!had)el.classList.remove('flow-fold')
        for(const [k,v] of props)el.style.setProperty(k,v)
      },{once:true})
      const ctl={set,get value(){return state.value}}
      panels.set(trigger,ctl);return ctl
    }
    // 每个字位有一个连续角度。同一列始终只显示相邻的两个字形。
    // 已露出的数字保留原角度，尚在窗外的目标可以立即换掉，快速反向不排队。
    function counter(el,initial,{places=1,format,frequency=16.5,lead=0,fractionDigits,locale='en-US',useGrouping=true,inkOnly=false}={}) {
      const doc=el.ownerDocument,slot=doc.createElement('span'),exact=doc.createElement('span')
      const formatter=format??(fractionDigits===undefined?String:new Intl.NumberFormat(locale,{
        minimumFractionDigits:fractionDigits,maximumFractionDigits:fractionDigits,useGrouping
      }).format)
      exact.className='flow-sr';slot.className='flow-reels';slot.setAttribute('aria-hidden','true')
      el.replaceChildren(exact,slot);el.classList.add('flow-number')
      if(inkOnly)el.classList.add('flow-inline')
      let value,visual,scheduled=0
      const cells=[]
      function make(k){
        const cell=doc.createElement('span')
        cell.className='flow-cell';cell.dataset.place=k
        const c={cell,dial:new Map(),char:'',goal:0,active:false}
        const offset=Math.min(k,4)
        function paint(position,rest){
          c.active=!rest
          for(const [index,glyph] of c.dial){
            const d=index-position,t=Math.abs(d)
            if((rest&&index!==c.goal)||(t>=1.00001&&index!==c.goal)){
              glyph.remove();c.dial.delete(index);continue
            }
            if(rest){
              glyph.style.cssText=''
              continue
            }
            const a=clamp(t)
            // 文字在中线最清楚，滚过纸窗的上下缘时压缩。不在价格之间捏造中间数。
            const depth=1-.155*a*a
            glyph.style.transform='translate3d(0,'+(d*100).toFixed(3)+'%,0) perspective(5em) rotateX('+(-d*36).toFixed(2)+'deg) scaleY('+depth.toFixed(4)+')'
            glyph.style.opacity=String(clamp(1.15-.98*a*a))
            glyph.style.visibility=t>=1?'hidden':''
            glyph.style.filter=a>.095&&a<.93?'blur('+(Math.sin(a*Math.PI)*.46).toFixed(2)+'px)':'none'
          }
        }
        const axis=c.axis=kit.spring(0,paint,frequency,.987,.0013)
        c.goto=(next,dir,snap)=>{
          if(c.char===next&&(!snap||!c.active))return
          c.char=next
          const pos=axis.value
          // 退位时留住分隔位的宽度，所有真实数字都从单位一侧向左扩展。
          const separator=next&&/^[,.，．٬  :：٫]$/.test(next)
          if(next)cell.classList.toggle('flow-separator',!!separator)
          let target=snap?0:dir>0?Math.ceil(pos):Math.floor(pos)
          if(snap){
            for(const glyph of c.dial.values())glyph.remove()
            c.dial.clear()
          }else{
            const existing=[...c.dial].find(([k,g])=>g.dataset.glyph===next&&Math.abs(k-pos)<1.001)
            if(existing)target=existing[0]
            else if(Math.abs(target-pos)<.9999)target+=dir
          }
          // 重复点按仅覆盖尚未进入视窗的目标，窗口内的两个字不重建。
          for(const [k,g] of c.dial)if((k===target&&g.dataset.glyph!==next)||k!==target&&Math.abs(k-pos)>=.99999){
            g.remove();c.dial.delete(k)
          }
          if(next&&!c.dial.has(target)){
            const face=doc.createElement('span')
            face.dataset.glyph=next
            if(!inkOnly)face.textContent=next
            else face.className='flow-type'
            c.dial.set(target,face);cell.append(face)
          }
          c.goal=target
          if(!snap)paint(pos,false)
          const boost=1+Math.min(.27,Math.max(0,Math.abs(target-pos)-1)*.31)
          const w=(frequency+offset*.99)*reelPace*boost
          axis.to(target,snap,undefined,w,.985)
        }
        slot.prepend(cell);cells.push(c);slot.style.minWidth=cells.length+'ch'
      }
      function roll(v,text,snap){
        const chars=Array.from(text).reverse(),dir=v<(visual??v)?-1:1
        visual=v
        while(cells.length<Math.max(places,chars.length))make(cells.length)
        for(let k=0;k<cells.length;k++)cells[k].goto(chars[k]||'',dir,snap)
      }
      function set(v,instant=false){
        if(signal.aborted)return
        if(!Number.isFinite(v))throw Error('计数需要有限数值')
        const text=String(formatter(v)),snap=instant||value===undefined||!kit.speed()
        if(value===v&&exact.textContent===text&&!instant)return
        value=v;el.dataset.value=String(v);exact.textContent=text
        // 首次点击开始计时。连续输入只改目的值，不把起动时间一再往后推。
        if(scheduled){
          if(!snap)return
          cancelAnimationFrame(scheduled);scheduled=0
        }
        if(lead&&!snap&&!cells.some(c=>c.active)){
          let left=lead/reelPace,last=performance.now()
          function follow(now){
            if(kit.speed())left-=Math.max(0,now-last)/kit.speed()
            last=now
            if(kit.speed()&&left>0){scheduled=requestAnimationFrame(follow);return}
            scheduled=0;roll(value,exact.textContent,!kit.speed())
          }
          scheduled=requestAnimationFrame(follow)
        }else roll(v,text,snap)
      }
      set(initial,true)
      if(lead){
        kit.onPace(()=>{if(!kit.speed()&&scheduled)set(value,true)})
        signal.addEventListener('abort',()=>cancelAnimationFrame(scheduled),{once:true})
      }
      return {set,get value(){return value},get text(){return exact.textContent}}
    }
    // 同一枚按钮或短标题只替换文字。图标、包裹节点、焦点与命中区继续由调用方持有。
    const captions=new WeakMap()
    function label(el,initial,{frequency=19,distance=6,blur=1}={}){
      if(captions.has(el))return captions.get(el)
      if(el.childElementCount)throw TypeError('选择只含文字的节点，图标留在外层')
      const original=saveSurface(el,['data-value'],[],['m-word'])
      let text=''
      const set=(next,dir=1,snap=false)=>{
        if(signal.aborted)return
        text=String(next)
        kit.word(el,text,Math.sign(dir)||1,{frequency:frequency*panelPace,distance,blur,snap,plain:true})
      }
      const api={set,get text(){return text}}
      captions.set(el,api)
      set(initial??el.textContent,1,true)
      signal.addEventListener('abort',()=>{
        if(el.classList.contains('m-word')&&el.dataset.value===text&&el.firstElementChild)el.textContent=text
        original()
      },{once:true})
      return api
    }
    // 句子里的读数与标点分别保留自己的位置。同一段只留下一个可复制、可朗读的终值。
    function readout(el,parts,opts={}){
      const doc=el.ownerDocument,values=[],words=[]
      let live=[],first=true
      function set(next,snap=false){
        if(signal.aborted)return
        if(!Array.isArray(next)||next.some(v=>typeof v!=='string'&&!Number.isFinite(v)))throw TypeError('读数由文字和有限数值组成')
        const slots=[],text=['']
        for(const part of next){
          if(typeof part==='number'){slots.push(part);text.push('')}
          else text[text.length-1]+=part
        }
        const built=[]
        for(let i=0;i<text.length;i++){
          const label=words[i]??(words[i]=doc.createTextNode(''))
          if(label.data!==text[i])label.data=text[i]
          built.push(label)
          if(i===slots.length)break
          if(!values[i]){
            const node=doc.createElement('span')
            const config=Array.isArray(opts)?opts[i]:opts
            values[i]={node,reel:counter(node,slots[i],{frequency:17.5,...config,inkOnly:true})}
          }else values[i].reel.set(slots[i],snap||first||!values[i].node.isConnected)
          built.push(values[i].node)
        }
        if(first||live.length!==slots.length)el.replaceChildren(...built)
        live=slots;first=false
      }
      set(parts,true)
      return {set,get value(){return live.slice()},get text(){return el.textContent}}
    }
    // 同一节点的位移从当前视图接手。给离开列表的行先安排目标，再让幸存行补位。
    const offsets=new WeakMap()
    function reflow(nodes,change) {
      const before=new Map()
      for(const n of nodes)if(n.getClientRects().length)before.set(n,box(n))
      change()
      const after=[...nodes].map(n=>[n,n.getClientRects().length?box(n):null])
      for (const [n,r] of after) {
        const prior=before.get(n)
        let shift=offsets.get(n)
        if(!r){if(shift)shift.forEach(ax=>ax.to(0,true));continue}
        if(!prior){kit.play(n,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],238);continue}
        if(!shift) {
          let x=0,y=0
          const paint=()=>n.style.translate=x||y?x+'px '+y+'px':''
          shift=[kit.spring(0,v=>{x=v;paint()},17,.94,.07),kit.spring(0,v=>{y=v;paint()},17,.94,.07)]
          offsets.set(n,shift)
        }
        ;[prior.left-r.left,prior.top-r.top].forEach((d,j)=>{
          if(!d)return
          const axis=shift[j],v=axis.velocity
          axis.to(axis.value+d,true);axis.to(0,false,v,17*panelPace,.94)
        })
      }
    }
    function hit(el,size=.05){
      if(!el||!kit.speed())return
      let axis=active.get(el)
      if(!axis){axis=kit.spring(0,(v,done)=>{el.style.scale=done?'':(1+v)+' '+(1-v*.86);if(done)active.delete(el)},23,.64,.001)
        active.set(el,axis)}
      axis.to(0,false,Math.max(axis.velocity,size*56))
    }
    // 记录可见落点；中途撤回时复用在途对象，不制造第二个副本。
    let sampling=0
    function stopFlight(key){
      const f=visits.get(key);if(!f)return
      f.axis.stop();f.node.remove();f.restore();visits.delete(key)
      if(!visits.size&&sampling){cancelAnimationFrame(sampling);sampling=0}
    }
    function clearFlights(){for(const id of [...visits.keys()])stopFlight(id)}
    // 票根补位、面板入场和容器滚动都会改变落点。每帧统一读一次，跟踪正在运动的目标。
    const visible=r=>r?.width&&r.height&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth
    function sample(){
      sampling=0
      const stale=[]
      for(const [key,f] of visits){
        if(!f.to?.nodeType)continue
        if(!f.to.isConnected||f.to.closest('[hidden],[inert]')){stale.push(key);continue}
        const r=box(f.to)
        if(!visible(r)){stale.push(key);continue}
        if(f.goal===0){
          ;[f.x,f.y]=center(r)
          if(f.sizes){f.sizes.w=r.width;f.sizes.h=r.height}
        }else{
          ;[f.u,f.v]=center(r)
          if(f.sizes){f.sizes.width=r.width;f.sizes.height=r.height}
        }
      }
      stale.forEach(stopFlight)
      if(visits.size)sampling=requestAnimationFrame(sample)
    }
    function transfer(key,{from,to,text,reverse=false,hide=false,kind='',receive=true,photo=null}){
      if(signal.aborted)return
      const a=from?.nodeType?box(from):from,b=to?.nodeType?box(to):to
      if(!a||!b)return stopFlight(key)
      if(!kit.speed()||!visible(a)||!visible(b)){stopFlight(key);return}
      const [x,y]=center(a),[u,v]=center(b),d=Math.hypot(x-u,y-v)
      if(d<12){stopFlight(key);return}
      let f=visits.get(key)
      if(!f){
        const node=document.createElement('div')
        node.className='flow-flight '+kind;node.inert=true;node.setAttribute('aria-hidden','true');node.textContent=text
        if(root.hasAttribute('data-dg-ui')){
          node.setAttribute('data-dg-ui','')
          node.style.setProperty('--flow-accent',getComputedStyle(root).getPropertyValue('--flow-accent'))
        }
        node.dataset.flight=String(key)
        const tree=root.getRootNode()
        ;(tree.host?tree:root.ownerDocument.body).append(node)
        f={node,goal:reverse?0:1,restore:()=>{}}
        // 图片只在起飞时复制一次。原件留在相册，两端共用这一张可随时折返的小样。
        if(photo?.tagName==='CANVAS'&&photo.width&&photo.height&&photo.dataset.ready!=='false'){
          const copy=document.createElement('canvas'),start=reverse?b:a,end=reverse?a:b
          copy.width=Math.min(768,photo.width)
          copy.height=Math.max(1,Math.round(copy.width*photo.height/photo.width))
          const {objectPosition,objectFit}=getComputedStyle(photo)
          Object.assign(copy.style,{objectPosition,objectFit})
          const ctx=copy.getContext('2d')
          ctx.imageSmoothingQuality='high';ctx.drawImage(photo,0,0,copy.width,copy.height)
          node.replaceChildren(copy);node.classList.add('flow-print')
          const r=typeof from?.nodeType==='number'?parseFloat(getComputedStyle(from).borderRadius)||0:0
          f.sizes={w:start.width,h:start.height,width:end.width,height:end.height,r}
        }
        const paint=(t,done)=>{
          const {node,goal}=f
          if(done){stopFlight(key);if(f.receive&&f.to?.isConnected)hit(f.to,.038);return}
          const h=Math.sin(clamp(t)*Math.PI)
          const px=f.x+(f.u-f.x)*t,py=f.y+(f.v-f.y)*t-h*f.bow
          const u=clamp(1-Math.abs(goal-t)/.23)
          const arrived=u*u*(3-2*u)
          if(f.sizes){
            // 裁切框随路程收拢，画布按原比例覆盖。折返时几何只取决于当前位置。
            const z=f.sizes,progress=clamp(t+.215*h)
            const width=z.w+(z.width-z.w)*progress,height=z.h+(z.height-z.h)*progress
            node.style.width=width+'px';node.style.height=height+'px'
            node.style.borderRadius=Math.min(z.r,Math.min(width,height)*.25)+'px'
            node.style.padding=(2.8*h)+'px'
            node.style.transform='translate3d('+(px-width/2)+'px,'+(py-height/2)+'px,0) rotate('+(-4.6*h)+'deg)'
            node.style.opacity=String(goal?1-arrived:1-arrived*.93)
          }else{
            node.style.transform='translate3d('+px+'px,'+py+'px,0) translate(-50%,-50%) rotate('+(-6*h)+'deg) scale('+(1+.09*h-arrived*.09)+')'
            node.style.opacity=String(1-arrived)
          }
          if(f.hide)f.to.style.opacity=String(f.to.matches(':focus-visible')?1:.09+.91*arrived)
          if(f.receive&&arrived>.67&&f.to?.isConnected){f.receive=false;hit(f.to,.038)}
        }
        f.axis=kit.spring(reverse?1:0,paint,13.5,.96,.004)
        visits.set(key,f);f.x=reverse?u:x;f.y=reverse?v:y;f.u=reverse?x:u;f.v=reverse?y:v
        f.bow=Math.min(68,d*.19);f.paint=paint
      }
      f.restore();f.goal=reverse?0:1;f.receive=receive;f.to=to;f.hide=!!(hide&&to.style)
      if(reverse){f.x=u;f.y=v}else{f.u=u;f.v=v}
      const opacity=to.style?.opacity
      f.restore=()=>{if(hide&&to.style)to.style.opacity=opacity}
      f.paint(f.axis.value,false)
      if(!sampling)sampling=requestAnimationFrame(sample)
      f.axis.to(f.goal,f.axis.value===f.goal&&f.axis.velocity===0,undefined,clamp(19-d*.009,12.8,18)*panelPace,.97)
    }
    // iframe 初次量高、软键盘或滚动改变视窗时仍然追踪真实节点。旧 DOMRect 没有可重测的目标。
    const prune=()=>{for(const [id,f] of visits)if(!f.to?.nodeType)stopFlight(id)}
    on(window,'resize',prune)
    on(window,'scroll',prune,{passive:true})
    // 对照只揭开同一份内容的两种呈现。两侧暂停输入，退出时原节点和焦点仍可继续使用。
    function compare(host,bottom,overlay,{left='A',right='B',value=50,label='拖动查看两种方案',onClose}={}){
      if(host.querySelector(':scope > .dg-proof-line'))throw Error('当前区域已在对照')
      const wrap=host.ownerDocument,prior=[bottom.inert,overlay.inert],old=host.style.getPropertyValue('--dg-cut')
      const mark=wrap.createElement('div'),input=wrap.createElement('input'),handle=wrap.createElement('i')
      mark.className='dg-proof-line';handle.setAttribute('aria-hidden','true')
      input.type='range';input.min='0';input.max='100';input.value=String(value)
      input.setAttribute('aria-label',label);input.setAttribute('dir','ltr')
      const labs=[left,right].map(text=>{
        const tag=wrap.createElement('span');tag.textContent=text;tag.setAttribute('aria-hidden','true');return tag
      })
      mark.append(...labs,handle,input)
      bottom.inert=overlay.inert=true
      host.setAttribute('data-dg-proof','')
      overlay.setAttribute('data-dg-layer','')
      host.append(mark)
      let disposed=false
      function render(n){
        if(disposed)return
        input.value=String(clamp(n,0,100))
        host.style.setProperty('--dg-cut',input.value+'%')
        input.setAttribute('aria-valuetext',left+' '+input.value+'%，'+right+' '+(100-input.valueAsNumber)+'%')
      }
      input.oninput=()=>render(input.valueAsNumber)
      input.ondblclick=()=>render(50)
      input.onkeydown=e=>{
        if(e.key==='Escape'&&onClose){e.preventDefault();onClose()}
      }
      render(value)
      function end(){
        if(disposed)return
        disposed=true;mark.remove();host.removeAttribute('data-dg-proof')
        overlay.removeAttribute('data-dg-layer')
        host.style.setProperty('--dg-cut',old)
        bottom.inert=prior[0];overlay.inert=prior[1]
        signal.removeEventListener('abort',end)
      }
      signal.addEventListener('abort',end,{once:true})
      return {input, set:render,get value(){return input.valueAsNumber},end}
    }
    // 两个视图共享一个对象。只计算可见的几何与速度，不接管页面、焦点、数据或业务提交。
    // 接受同一坐标系的元素或矩形。重定向时从眼前的位置和速度重新求解。
    function carry(from,draw,{lift=16,tilt=.8,frequency=17.4,speed}={}){
      if(typeof draw!=='function')throw TypeError('需要一个绘制函数')
      if(![lift,tilt,frequency,speed??1].every(Number.isFinite)||frequency<=0)throw RangeError('请给出有效的位移与频率')
      function read(subject){
        const r=subject?.nodeType===1?box(subject):subject
        const {left,top,width,height,angle=0,vx=0,vy=0}=r||{}
        if(![left,top,width,height,angle,vx,vy].every(Number.isFinite)||width<=0||height<=0)throw RangeError('请提供同一坐标系下可见的矩形')
        return {left,top,width,height,angle,vx,vy}
      }
      let current=read(from),axis=null
      const stop=()=>{axis?.stop();axis=null;current={...current,vx:0,vy:0}}
      function to(next,snap=false){
        if(signal.aborted)return
        const a=current,b=read(next)
        const dw=b.width-a.width,dh=b.height-a.height
        const dx=b.left-a.left+dw/2,dy=b.top-a.top+dh/2
        const dist=Math.hypot(dx,dy)
        const bow=Math.min(Math.max(0,lift),dist*.074)
        const swing=(dx<0?-1:1)*tilt*Math.min(1,dist/70)
        // t·exp(−λt) 在起点的导数为 1。让两轴来速分别衰减，改向时避免在转角急停。
        // 最大惯性行程限制为 32px，避免大幅移动后立刻折返时冲出容器。
        const w=frequency*clamp(speed??panelPace,.65,1.6),clock=kit.speed()
        const ix=a.vx*clock,iy=a.vy*clock
        const decay=Math.max(w*1.32,Math.hypot(ix,iy)/(Math.E*32))
        let seconds=0
        axis?.stop()
        function step(t,done,dt){
          if(done){axis=null;current={...b,vx:0,vy:0};draw({...current},true,1);return}
          seconds+=dt
          const rad=Math.PI*clamp(t),arc=Math.sin(rad),v=axis.velocity
          const residual=Math.exp(-decay*seconds),inertia=seconds*residual
          const derivative=(1-seconds*decay)*residual,pace=kit.speed()||1
          const width=a.width+dw*clamp(t),height=a.height+dh*clamp(t)
          const left=a.left+dx*t+(a.width-width)/2+ix*inertia,top=a.top+dy*t+(a.height-height)/2-bow*arc+iy*inertia
          current={left,top,width,height,angle:a.angle+(b.angle-a.angle)*t+swing*arc,
            vx:(v*dx+ix*derivative)/pace,vy:(v*(dy-(t>0&&t<1?bow*Math.PI*Math.cos(rad):0))+iy*derivative)/pace}
          draw({...current},false,clamp(t))
        }
        const direct=snap||!kit.speed()||(dist<.01&&Math.abs(dw)+Math.abs(dh)+Math.abs(b.angle-a.angle)<.01)
        if(direct){step(1,true);return}
        const track=axis=kit.spring(0,step,w,.982,.001)
        track.to(1)
        draw({...current},false,0)
      }
      return {to,stop,get value(){return {...current}},get moving(){return !!axis}}
    }
    // 票叠、书封与路径都可以用这个轴。拖动传 true，脱手才按配方收束。
    function slide(start,draw,frequency=16,damping=.975,epsilon=.001){
      const axis=kit.spring(start,draw,frequency,damping,epsilon)
      return {get value(){return axis.value},get velocity(){return axis.velocity},
        to(n,direct=false,impulse,w=frequency,z=damping){if(!signal.aborted)axis.to(n,direct,impulse,w*panelPace,z)},
        stop:()=>axis.stop()}
    }
    function sync(){controllers.forEach(c=>c.sync())}
    function destroy(){
      if(signal.aborted)return
      setRate(0);clearFlights();controllers.clear();active.clear()
      contact.destroy();kit.destroy()
      if(!wasEnabled)root.classList.remove('motion-ui')
      root.style.setProperty('--flow-depth',savedDepth)
      if(savedMotion===null)root.removeAttribute('data-motion')
      else root.setAttribute('data-motion',savedMotion)
      mounted.delete(root)
    }
    const api={kit,contact,slide,carry,get slideSpeed(){return panelPace},get digitSpeed(){return reelPace},rail,range,switcher,deck,pages,fold,disclosure,compare,counter,readout,label,annotation,reflow,transfer,clearFlights,stopFlight,hit,sync,setRate,tune,destroy}
    mounted.set(root,api)
    return api
  }
  Kit.continuity=mount
})(localMotion)

function seedRandom(seed=215) {
  return () => (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
}
function paperNoise(signal,inline=false) {
  // 颗粒的像素只生成一次。热区只继承短的本机引用，避免每帧重新解析整块 PNG。
  const cache=paperNoise.cache
  if(cache&&!inline)return take(cache)
  function take(entry){
    if(!signal)entry.pinned=true
    else if(!signal.aborted&&!entry.owners.has(signal)){
      entry.owners.add(signal);entry.count++
      signal.addEventListener('abort',()=>{
        if(!--entry.count&&!entry.pinned&&paperNoise.cache===entry){
          if(entry.url)URL.revokeObjectURL(entry.url)
          delete paperNoise.cache
        }
      },{once:true})
    }
    return entry.image
  }
  const c=document.createElement('canvas'), n=384
  c.width=c.height=n
  const a=c.getContext('2d'),bytes=a.createImageData(n,n),r=seedRandom(714)
  for(let j=0;j<n*n;j++){
    let x=(r()+r()+r()-1.5),i=j*4
    bytes.data[i]=bytes.data[i+1]=bytes.data[i+2]=x>0?255:5
    bytes.data[i+3]=Math.abs(x)*158+5
  }
  a.putImageData(bytes,0,0)
  for(let i=0;i<320;i++){
    a.fillStyle=i%2?'#fff6':'#120c083d'
    a.fillRect(r()*n,r()*n,1+r()*1.45,1+r()*.8)
  }
  const png=c.toDataURL()
  if(inline)return 'url('+png+')'
  let url
  try{
    const raw=atob(png.slice(png.indexOf(',')+1)),bytes=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
    url=URL.createObjectURL(new Blob([bytes],{type:'image/png'}))
  }catch{}
  return take(paperNoise.cache={image:'url('+(url||png)+')',url,count:0,owners:new WeakSet(),pinned:false})
}
function tint(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
}
function roleValues(options){
 const colors=options.colors,accent=colors[options.tone]
 function lum(d){
  return [1,3,5].map((i,j)=>{
   const n=parseInt(d.slice(i,i+2),16)/255
   return (n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4))*[.2126,.7152,.0722][j]
  }).reduce((a,b)=>a+b)
 }
 function dark(col){
  let v=col
  // 让给纸面高光和悬停一段明度，避免白字在亮部丢失笔画。
  for(let i=1;i<=10&&lum(v)>.119;i++)v=tint(col,'#192420',i/10)
  return v
 }
 return {
  blue:colors[0],green:colors[1],red:colors[2],yellow:colors[3],accent,action:dark(accent),
  'on-action':'#ffffff',surface:tint(accent,'#fffefa',.82),ink:'#202d31',
  paper:'#f9f8f3',rule:'#d9dad2',seal:'#ae4733',
  card:'#fffdf7',board:tint(accent,'#f4f2ea',.926),
  'line-ink':tint(accent,'#bcbeb2',.84),'blue-ink':dark(colors[0]),'green-ink':dark(colors[1]),'red-ink':dark(colors[2]),'yellow-ink':dark(colors[3]),
  'key-radius':options.radius+'px','rail-radius':Math.min(18,Math.round(options.radius*.7))+'px',
  'shadow':'#282b261f','folio-ink':'#55605c',
  display:'"Songti SC",STSong,"Hiragino Mincho ProN","Noto Serif CJK SC","Source Han Serif SC",SimSun,serif',
  folio:'"Baskerville","Iowan Old Style",Georgia,serif',
  grain:(options.grain/100).toString(),radius:options.radius+'px',space:options.spacing+'px',
  'text-body':options.type+'px',press:options.press+'px',damping:String(options.damping),'digit-speed':String(options.digitSpeed??1),'slide-speed':String(options.slideSpeed??1),rate:String(options.rate)
 }
}
function surfaceInk(grain){
 if(!grain)return 'none'
 const k=Math.max(1,Math.min(55,Math.round(grain)))
 const tiles=surfaceInk.tiles||(surfaceInk.tiles=new Map())
 if(tiles.has(k))return tiles.get(k)
 const tile=document.createElement('canvas'),n=124
 tile.width=tile.height=n
 const cx=tile.getContext('2d')
 if(!cx)return 'none'
 const pixels=cx.createImageData(n,n),a=pixels.data
 let state=1478
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)>>>8)/16777216
 for(let i=0;i<a.length;i+=4){
   const v=random()+random()+random()-1.5
   a[i]=v>0?255:24;a[i+1]=v>0?254:31;a[i+2]=v>0?246:32
   a[i+3]=Math.abs(v)*k*(v>0?.98:.57)
 }
 cx.putImageData(pixels,0,0)
 const image='url('+tile.toDataURL()+')'
 if(tiles.size>=8)tiles.delete(tiles.keys().next().value)
 tiles.set(k,image)
 return image
}
function applyRoles(el,options){
 const v=roleValues(options)
 Object.keys(v).forEach(k=>el.style.setProperty('--dg-'+k,v[k]))
 const grain=surfaceInk(options.grain)
 if(el._dingeFibre!==grain){
  el.style.setProperty('--dg-tooth',grain)
  el._dingeFibre=grain
 }
}
function paperPreset(i,base){
 if(!Number.isInteger(i)||i<0||i>3)throw RangeError('配方序号为 0 到 3')
 const [grain,press,damping,digitSpeed,slideSpeed,radius,spacing,type]=[
   [23,2.2,.78,1,1,5,16,17],
   [15,1.4,.9,1.35,1.25,4,12,16],
   [31,3.2,.66,.95,1.1,8,17,17],
   [36,2.6,.87,.8,.8,3,21,18]
 ][i]
 return {...base,colors:[...base.colors],tone:i,grain,press,damping,digitSpeed,slideSpeed,radius,spacing,type,rate:.75}
}
function registerDinge(Kit,defaults,styles){
 const active=new WeakMap(),sheets=new WeakMap()
 function mount(root,options={}){
  if(root?.nodeType!==1)throw TypeError('需要一个容器元素')
  if(active.has(root))return active.get(root)
  const cfg={...defaults,...options}
  const doc=root.ownerDocument,tree=root.getRootNode(),host=tree.host?tree:doc
  let entry=sheets.get(host)
  if(!entry){
   const sheet=doc.createElement('style')
   sheet.setAttribute('data-dg-rules','6')
   sheet.textContent=styles
   ;(host.head||host).appendChild(sheet)
   entry={sheet,users:0};sheets.set(host,entry)
  }
  entry.users++
  const prior=root.getAttribute('data-dg-ui'),priorColors=new Map(),track=[]
  const groups=new WeakMap(),decks=new WeakMap(),counters=new WeakMap(),labels=new WeakMap(),prepared=new WeakSet()
  // 只在卸载时撤回本库写入过的标记，保留项目原节点、事件和最新文本。
  function remember(el,attrs,cls){
    const initial=attrs.map(a=>[a,el.getAttribute(a)])
    const remove=cls&&!el.classList.contains(cls)
    track.push(()=>{
      for(const [key,value] of initial)value===null?el.removeAttribute(key):el.setAttribute(key,value)
      if(remove)el.classList.remove(cls)
    })
  }
  const oldNoise=root.style.getPropertyValue('--dg-noise'),oldTooth=root.style.getPropertyValue('--dg-tooth')
  root.setAttribute('data-dg-ui','')
  remember(root,['data-dg-density'])
  root.setAttribute('data-dg-density',cfg.density==='dense'?'dense':'standard')
  for(const k of Object.keys(roleValues(cfg)))priorColors.set('--dg-'+k,root.style.getPropertyValue('--dg-'+k))
  applyRoles(root,cfg)
  const flow=Kit.continuity(root,cfg)
  const target=v=>{const e=typeof v==='string'?root.querySelector(v):v;if(flow.kit.signal.aborted)throw Error('当前实例已卸载');if(!e||!root.contains(e))throw Error('在当前容器内找不到目标');return e}
  function pressFace(b){
   let face=b.querySelector(':scope > [data-press-face]')
   if(!face){
    face=doc.createElement('span');face.dataset.pressFace=''
    face.append(...b.childNodes);b.append(face)
    track.push(()=>{if(face.parentNode===b)face.replaceWith(...face.childNodes)})
   }
   return face
  }
  function prepare(el,kind='quiet',localAction=false){
   const b=target(el)
   if(b.tagName!=='BUTTON')throw Error('请使用原生 button')
   if(!prepared.has(b)){
     prepared.add(b)
     remember(b,['data-feel','data-dg-button'])
   }
   if(localAction&&!b.hasAttribute('type')){remember(b,['type']);b.type='button'}
   b.dataset.feel=kind
   pressFace(b)
   return b
  }
  function button(selector,kind='solid',intent){
   const variant=['solid','quiet','paper','danger','icon','text'].includes(kind)?kind:'quiet'
   const b=prepare(selector,variant==='danger'||variant==='solid'?'solid':'quiet');b.dataset.dgButton=variant
   if(intent&&typeof intent==='string'){
     remember(b,['data-intent'])
     b.dataset.intent=intent
   }
   return b
  }
  function counter(selector,n,opt={}){
   if(!Number.isFinite(n))throw TypeError('读数必须是有限数值')
   const el=target(selector)
   if(counters.has(el)){const old=counters.get(el);old.set(n);return old}
   remember(el,['data-value'],'flow-number')
   const ctl=flow.counter(el,n,{frequency:15.8,lead:22,...opt}),exact=el.firstElementChild
   counters.set(el,ctl)
   track.push(()=>{if(exact.parentNode===el)el.textContent=exact.textContent})
   return ctl
  }
  function readout(selector,parts,opt={}){
   const el=target(selector)
   if(labels.has(el)){const ctl=labels.get(el);ctl.set(parts);return ctl}
   const ctl=flow.readout(el,parts,opt)
   labels.set(el,ctl)
   track.push(()=>{if(el.querySelector('.flow-number'))el.textContent=el.textContent})
   return ctl
  }
  function rail(selector,index,onChange,opt={}){
   const el=target(selector),buttons=Array.from(el.querySelectorAll(':scope > button'))
   if(groups.has(el))return groups.get(el)
   if(!buttons[index])throw RangeError('初始选中项不存在')
   remember(el,['role','aria-label','data-slide','data-runner','data-dragging','data-previewing'],'flow-rail')
   buttons.forEach(b=>remember(b,['aria-pressed','data-preview']))
   buttons.forEach(b=>prepare(b,'custom',true))
   el.classList.add('flow-rail')
   const ctl=flow.rail(el,index,(i,old)=>onChange?.(i,old),{drag:true,radius:Math.min(cfg.radius,16),...opt})
   groups.set(el,ctl);return ctl
  }
  function switcher(selector,initial,onChange){
   const b=prepare(selector,'quiet',true)
   return flow.switcher(b,initial,onChange)
  }
  function choice(selector){
   const el=target(selector)
   if(!el.matches('input[type=checkbox],input[type=radio]'))throw Error('保留原生复选框或单选框')
   if(!el.hasAttribute('data-dg-choice')){remember(el,['data-dg-choice']);el.setAttribute('data-dg-choice','')}
   return el
  }
  function field(selector){
   const el=target(selector)
   if(!el.matches('textarea,select,input:not([type]),input:is([type=text],[type=email],[type=search],[type=tel],[type=url],[type=password],[type=number])'))throw Error('请选择文本输入、数字、文本区或选择框')
   if(!el.hasAttribute('data-dg-field')){remember(el,['data-dg-field']);el.setAttribute('data-dg-field','')}
   return el
  }
  function disclosure(selector,panel,initial=false,onChange){
   const b=prepare(selector,'quiet',true)
   if(!b.hasAttribute('data-intent')){remember(b,['data-intent']);b.dataset.intent='expand'}
   if(!b.hasAttribute('data-dg-button'))b.dataset.dgButton='text'
   return flow.disclosure(b,target(panel),initial,onChange)
  }
  function film(selector){
    const el=target(selector)
    if(!root.style.getPropertyValue('--dg-noise'))root.style.setProperty('--dg-noise',paperNoise(flow.kit.signal,cfg.inlineNoise===true))
    remember(el,['data-dg-film']);el.setAttribute('data-dg-film','')
    return el
  }
  function tune(values){
   if(flow.kit.signal.aborted)return
   const changeRate='rate' in values&&cfg.rate!==values.rate
   Object.assign(cfg,values)
   applyRoles(root,cfg);flow.tune(cfg)
   if(changeRate)flow.setRate(cfg.rate)
  }
  function destroy(){
    if(active.get(root)!==api)return
    flow.destroy();active.delete(root)
    while(track.length)track.pop()()
    if(!--entry.users){entry.sheet.remove();sheets.delete(host)}
    for(const [k,v] of priorColors)root.style.setProperty(k,v)
    root.style.setProperty('--dg-noise',oldNoise)
    root.style.setProperty('--dg-tooth',oldTooth);delete root._dingeFibre
    if(prior===null)root.removeAttribute('data-dg-ui')
    else root.setAttribute('data-dg-ui',prior)
  }
  const api={button,choice,field,disclosure,rail,counter,readout,slide:flow.slide,carry:flow.carry,
    label:(selector,initial,opts={})=>{
      const el=target(selector)
      if(el.matches('button')&&el.childElementCount&&!el.querySelector(':scope > [data-press-face]'))throw TypeError('按钮内有图标时，请选择只含文字的节点')
      return flow.label(el.matches('button')?pressFace(el):el,initial,opts)
    },
    deck:(host,initial=0,opts={})=>{
     const el=target(host)
     if(!decks.has(el))decks.set(el,flow.deck(el,el.children,initial,{effect:'paper',...opts}))
     return decks.get(el)
    },
    compare:(host,a,b,options)=>flow.compare(target(host),target(a),target(b),options),range:selector=>flow.range(target(selector)),switcher,film,tune,destroy,flow}
  active.set(root,api);return api
 }
 return Object.freeze({version:'6.0.0',mount,preset:i=>paperPreset(i,defaults)})
}
window.DingeUI=registerDinge(localMotion, {
  "colors": [
    "#6487a4",
    "#73937a",
    "#c2634e",
    "#d3a447"
  ],
  "tone": 0,
  "grain": 23,
  "press": 2.2,
  "damping": 0.78,
  "digitSpeed": 1,
  "slideSpeed": 1,
  "rate": 0.75,
  "radius": 5,
  "spacing": 16,
  "type": 17
}, "\n:where([data-dg-ui]).motion-ui{\n  --m-press:calc(80ms * var(--m-factor,1.33333333)); --m-local:calc(155ms * var(--m-factor,1.33333333)); --m-shift:calc(280ms * var(--m-factor,1.33333333)); --m-settle:calc(380ms * var(--m-factor,1.33333333));\n  --m-out:cubic-bezier(.2,.78,.22,1); --m-move:cubic-bezier(.22,.85,.25,1);\n  --m-offset:4px; --m-scale:.965;\n}\n:where([data-dg-ui]).motion-ui .m-press{\n  transition:scale var(--m-local) var(--m-out),background-color var(--m-local),color var(--m-local);\n}\n:where([data-dg-ui]).motion-ui [data-press-face]{display:inline-flex;align-items:center;justify-content:center}\n:where([data-dg-ui]).motion-ui .m-press:not([data-touch],[data-feel]) > [data-press-face]{transition:scale var(--m-local) var(--m-out)}\n:where([data-dg-ui]).motion-ui .m-press:not([data-touch],[data-feel]):active:not(:disabled,[aria-disabled=true]):not(:has(> [data-press-face])),:where([data-dg-ui]).motion-ui .m-press:not([data-touch],[data-feel]):active:not(:disabled,[aria-disabled=true]) > [data-press-face]{\n  scale:var(--m-scale);transition-duration:var(--m-press)\n}\n:where([data-dg-ui]).motion-ui .m-track{\n  transform:translateX(calc(var(--index,0)*100%));\n  transition:transform var(--m-shift) var(--m-move);pointer-events:none\n}\n:where([data-dg-ui]).motion-ui .m-enter{animation:dg3-appear var(--m-local) var(--m-out)}\n@keyframes dg3-appear {from{opacity:0;transform:translateY(var(--m-offset))}}\n:where([data-dg-ui]).motion-ui .m-number{font-variant-numeric:tabular-nums}\n:where([data-dg-ui]).motion-ui .m-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--m-shift) var(--m-move)}\n:where([data-dg-ui]).motion-ui .m-panel[data-open=true]{grid-template-rows:1fr}\n:where([data-dg-ui]).motion-ui .m-panel > div{min-height:0;overflow:hidden}\n:where([data-dg-ui]).motion-ui [data-runner]{isolation:isolate;position:relative}\n:where([data-dg-ui]).motion-ui .m-thumb,:where([data-dg-ui]).motion-ui .m-aim{position:absolute;inset:0 auto auto 0;pointer-events:none;z-index:-1;border-radius:10px}\n:where([data-dg-ui]).motion-ui .m-thumb{background:var(--paper,#fff);box-shadow:0 1px 1px #00000008,0 2px 6px #0000000e,0 0 0 .6px #00000008}\n:where([data-dg-ui]).motion-ui .m-aim{background:currentColor;opacity:0;transition:opacity var(--m-local)}\n:where([data-dg-ui]).motion-ui [data-touch]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}\n:where([data-dg-ui]).motion-ui .m-word{display:inline-grid;vertical-align:baseline;position:relative;align-items:center;justify-items:inherit}\n:where([data-dg-ui]).motion-ui .m-word > span{grid-area:1/1;white-space:nowrap}\n:where([data-dg-ui]).motion-ui .m-word > .m-old{position:absolute;pointer-events:none;user-select:none}\n:where([data-dg-ui]).motion-ui .m-figures{display:inline-flex;font-variant-numeric:tabular-nums;letter-spacing:inherit}\n:where([data-dg-ui]).motion-ui .m-figures > .m-word{overflow:clip;overflow-clip-margin:0.055em}\n:where([data-dg-ui]).motion-ui[data-motion=off]{\n  --m-press:0ms!important;--m-local:0ms!important;--m-shift:0ms!important;\n  --m-settle:0ms!important;--m-offset:0px!important;--m-scale:1!important\n}\n@media (prefers-reduced-motion:reduce){\n:where([data-dg-ui]).motion-ui{\n   --m-press:0ms!important;--m-local:0ms!important;--m-shift:0ms!important;\n   --m-settle:0ms!important;--m-offset:0px!important;--m-scale:1!important\n }\n}\n:where([data-dg-ui]).motion-ui [data-slide]{touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}\n:where([data-dg-ui]).motion-ui [data-slide] [data-touch]{touch-action:pan-y pinch-zoom;position:relative}\n:where([data-dg-ui]).motion-ui [data-slide] [data-touch]::after{content:\"\";position:absolute;inset:-1.5px;border-radius:inherit}\n:where([data-dg-ui]).motion-ui [data-slide] [aria-pressed=true]{cursor:grab}\n:where([data-dg-ui]).motion-ui [data-slide][data-dragging],:where([data-dg-ui]).motion-ui [data-slide][data-dragging] button{cursor:grabbing}\n:where([data-dg-ui]).motion-ui [data-runner] .m-thumb{transition:box-shadow var(--m-local)}\n:where([data-dg-ui]).motion-ui [data-slide][data-previewing] .m-thumb{box-shadow:0 1px 2px #0001,0 0 0 .6px #00000008}\n:where([data-dg-ui]).motion-ui [data-runner] .m-thumb,:where([data-dg-ui]).motion-ui [data-runner] .m-aim{will-change:transform}\n:where([data-dg-ui]).motion-ui .m-figures>.m-word{mask-image:linear-gradient(transparent,#000 13%,#000 87%,transparent)}\n:where([data-dg-ui]).motion-ui .m-figures>.m-word>.m-old{align-self:center}\n:where([data-dg-ui]).motion-ui .m-press[data-touch]{transition:background-color var(--m-local),color var(--m-local)}\n:where([data-dg-ui]).motion-ui[data-motion=off] .m-enter{animation:none}\n@media(prefers-reduced-motion:reduce){\n:where([data-dg-ui]).motion-ui .m-enter{animation:none}}\n:where([data-dg-ui]).motion-ui [data-runner] .m-ink{position:absolute;inset:0;z-index:3;pointer-events:none;user-select:none;color:var(--paper,#fff);background:var(--ink,#202427);contain:layout paint}\n:where([data-dg-ui]).motion-ui .m-ink .m-face{position:absolute;display:flex;align-items:center;justify-content:center;white-space:nowrap;color:inherit}\n:where([data-dg-ui]).motion-ui [data-slide] .m-thumb{box-shadow:0 1px 1px #24241d0c,0 3px 7px -2px #24241d18,0 0 0 .5px #24241d06}\n:where([data-dg-ui]).motion-ui [data-slide][data-previewing] .m-thumb{box-shadow:0 1px 2px #24241d10,0 0 0 .5px #24241d0a}\n:where([data-dg-ui]).motion-ui [data-runner] .m-thumb{transition:box-shadow var(--m-local)}\n:where([data-dg-ui]).motion-ui [data-slide] button[data-preview]{cursor:grabbing}\n:where([data-dg-ui]).motion-ui [data-intent]:not([data-feel]) [data-cue]{\n  display:inline-flex;align-items:center;justify-content:center;pointer-events:none;\n  transition:translate var(--m-local) var(--m-out),rotate var(--m-local) var(--m-out),scale var(--m-local) var(--m-out),color var(--m-local)\n}\n:where([data-dg-ui]).motion-ui [data-intent=next]{--cue-x:3px}\n:where([data-dg-ui]).motion-ui [data-intent=back]{--cue-x:-3px}\n:where([data-dg-ui]).motion-ui [data-intent=open]{--cue-y:-3px}\n:where([data-dg-ui]).motion-ui [data-intent=expand]{--cue-y:3px}\n:where([data-dg-ui]).motion-ui [data-intent=close]{--cue-turn:12deg}\n:where([data-dg-ui]).motion-ui [data-intent=sort]{--cue-y:-2px}\n:where([data-dg-ui]).motion-ui [data-intent=add]{--cue-size:1.14}\n:where([data-dg-ui]).motion-ui [data-intent=remove]{--cue-size:.90}\n:where([data-dg-ui]).motion-ui [data-intent=select]{--cue-y:-2px}\n:where([data-dg-ui]).motion-ui [data-intent]:not([data-feel],:disabled,[aria-disabled=true]):is([data-aimed],:focus-visible) [data-cue]{\n  color:var(--cue-color,currentColor)\n}\n@media(hover:hover) and (pointer:fine){\n:where([data-dg-ui]).motion-ui [data-intent]:not([data-feel],:disabled,[aria-disabled=true]):hover [data-cue]{color:var(--cue-color,currentColor)}\n}\n@media(prefers-reduced-motion:no-preference){\n:where([data-dg-ui]).motion-ui:not([data-motion=off]) [data-intent]:not([data-feel],:disabled,[aria-disabled=true],[data-held]):is([data-aimed],:focus-visible) [data-cue]{\n  translate:var(--cue-x,0px) var(--cue-y,0px);rotate:var(--cue-turn,0deg);scale:var(--cue-size,1)\n }\n}\n@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){\n:where([data-dg-ui]).motion-ui:not([data-motion=off]) [data-intent]:not([data-feel],:disabled,[aria-disabled=true],[data-held]):hover [data-cue]{\n  translate:var(--cue-x,0px) var(--cue-y,0px);rotate:var(--cue-turn,0deg);scale:var(--cue-size,1)\n }\n}\n:where([data-dg-ui]) .m-total{position:relative;display:inline-grid;justify-items:end;font-variant-numeric:lining-nums tabular-nums;letter-spacing:normal;white-space:nowrap;line-height:1.22;text-autospace:no-autospace}\n:where([data-dg-ui]) .m-total[data-rolling]>:first-child{opacity:0}\n:where([data-dg-ui]) .m-roller{display:flex;position:absolute;inset:0 0 auto auto;justify-content:flex-end;pointer-events:none;user-select:none;width:max-content}\n:where([data-dg-ui]) .m-roller .m-wheel,:where([data-dg-ui]) .m-roller .m-mark{display:inline-grid;overflow:clip;place-items:center;mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}\n:where([data-dg-ui]) .m-roller .m-wheel .m-wheel,:where([data-dg-ui]) .m-roller .m-mark .m-mark{vertical-align:top}\n:where([data-dg-ui]) .m-roller .m-wheel{width:1ch}\n:where([data-dg-ui]) .m-roller .m-wheel>span,:where([data-dg-ui]) .m-roller .m-mark>span{grid-area:1/1;line-height:inherit}\n:where([data-dg-ui]) .m-roller>span>span:empty{visibility:hidden}\n@media(prefers-reduced-motion:reduce),(update:none){\n:where([data-dg-ui]) .m-roller,:where([data-dg-ui]) .m-flight{display:none!important}\n:where([data-dg-ui]) .m-total[data-rolling]>:first-child{opacity:1!important}}\n:where([data-dg-ui]) [data-m-filter]>[hidden]{display:none!important}\n:where([data-dg-ui]).motion-ui .m-word > .m-old[data-face-copy]::before{content:attr(data-face-copy)}\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=off])){\n  --f-over:0;--f-press:0;--f-x:0;--f-y:0;--f-still:0;--f-trace:0;--f-touch-x:50%;--f-touch-y:50%;\n  --f-lift:1.5px;--f-push:1.2px;--f-depth:.035;--f-bias:.75px;\n  --f-fill:transparent;--f-edge:transparent;--f-wash:currentColor;\n  --f-ink:.085;--f-shadow:rgb(25 30 45 / .15);--f-origin:50%;\n  --f-a:clamp(0,var(--f-over),1);--f-p:clamp(0,var(--f-press),1);\n  --f-t:calc(1 - var(--f-still));\n  --f-open:calc(var(--f-a) * (1 - var(--f-p)) * var(--f-t));\n  --f-width:calc(1 - var(--f-press) * min(var(--f-depth),var(--f-depth-limit,1)) * var(--f-t));\n  --f-dx:calc(var(--f-x) * var(--f-bias) * var(--f-open));\n  --f-dy:calc(((var(--f-y) * var(--f-bias) * .48 - var(--f-lift)) * var(--f-open)) + (var(--f-press) * var(--f-push) * var(--f-t)));\n  --f-tone-time:calc(140ms * var(--m-factor,1.33333333));--f-transition:calc(185ms * var(--m-factor,1.33333333)) cubic-bezier(.2,.76,.22,1);\n  -webkit-tap-highlight-color:transparent\n}\n:where([data-dg-ui]) :where([data-feel=icon]){--f-lift:1px;--f-depth:.065;--f-bias:1.25px}\n:where([data-dg-ui]) :where([data-feel=item]){--f-lift:1px;--f-push:.85px;--f-bias:0px;--f-depth:.018}\n:where([data-dg-ui]) :where([data-feel=solid]){--f-ink:.115;--f-lift:1.9px}\n:where([data-dg-ui]) :where([data-feel=quiet],[data-feel=\"\"]){--f-shadow:transparent;--f-lift:.9px}\n:where([data-dg-ui]) :where([data-feel=solid],[data-feel=quiet],[data-feel=icon],[data-feel=\"\"],[data-feel=line]){position:relative;isolation:isolate}\n:where([data-dg-ui]) :where([data-feel=solid],[data-feel=quiet],[data-feel=icon],[data-feel=\"\"])::before{\n  content:\"\";pointer-events:none;position:absolute;inset:0;z-index:-1;border-radius:inherit;\n  background:radial-gradient(ellipse 83% 165% at calc(50% + 47% * var(--f-x)) calc(50% + 44% * var(--f-y)),\n    color-mix(in srgb,var(--f-wash) calc(100% * (var(--f-ink) * var(--f-a) + .09 * var(--f-p))),transparent),\n    color-mix(in srgb,var(--f-wash) calc(100% * (.32 * var(--f-ink) * var(--f-a) + .06 * var(--f-p))),transparent)) var(--f-fill);\n  box-shadow:inset 0 0 0 1px var(--f-edge),\n    inset 0 0 0 1px color-mix(in srgb,var(--f-wash) calc(16% * var(--f-a)),transparent),\n    0 calc(5px * var(--f-open)) calc(12px * var(--f-open)) -3px color-mix(in srgb,var(--f-shadow) calc(100% * var(--f-open)),transparent);\n  transform:translate3d(var(--f-dx),var(--f-dy),0) scale(var(--f-width),calc(1 - var(--f-press) * .046 * var(--f-t)));\n  transform-origin:var(--f-origin) 55%;\n  transition:transform var(--f-transition),box-shadow var(--f-transition),background-color var(--f-tone-time) ease-out\n}\n:where([data-dg-ui]) :where([data-feel=line])::before{\n  content:\"\";position:absolute;inset:auto 0 -.12em;height:1.5px;pointer-events:none;\n  background:currentColor;opacity:var(--f-a);transform-origin:var(--f-origin) 50%;\n  transform:scaleX(calc(1 - (1 - var(--f-open)) * .9 * var(--f-t)));\n  transition:transform var(--f-transition),opacity var(--f-transition)\n}\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=line],[data-feel=custom],[data-feel=off])) > [data-press-face]{\n  display:inline-flex;align-items:center;justify-content:center;pointer-events:none;\n  transform-origin:var(--f-origin) 55%;\n  translate:0 calc((-1 * var(--f-lift) * var(--f-open)) + (var(--f-press) * var(--f-push) * var(--f-t)));\n  scale:var(--f-width);\n  transition:translate var(--f-transition),scale var(--f-transition)\n}\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=off])):focus-visible{outline:2px solid var(--f-ring,currentColor);outline-offset:3px}\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=off]):not(:disabled,[aria-disabled=true])):focus-visible{--f-over:1}\n@media (any-hover:hover) and (any-pointer:fine){\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=off]):not(:disabled,[aria-disabled=true])):hover{--f-over:1;--f-transition:calc(125ms * var(--m-factor,1.33333333)) cubic-bezier(.2,.77,.22,1)}\n}\n:where([data-dg-ui]) :where([data-feel]:not([data-feel=off]):not(:disabled,[aria-disabled=true])):active{--f-press:1;--f-transition:calc(60ms * var(--m-factor,1.33333333)) ease-out}\n:where([data-dg-ui])[data-feel-root] [data-feel]{--f-over:0;--f-press:0;--f-transition:0ms}\n:where([data-dg-ui]) :where([data-feel][data-intent=next]){--cue-x:3px}\n:where([data-dg-ui]) :where([data-feel][data-intent=back]){--cue-x:-3px}\n:where([data-dg-ui]) :where([data-feel][data-intent=open]){--cue-y:-2px}\n:where([data-dg-ui]) :where([data-feel][data-intent=expand]){--cue-y:2px}\n:where([data-dg-ui]) :where([data-feel][data-intent=close]){--cue-turn:12deg}\n:where([data-dg-ui]) :where([data-feel][data-intent=add]){--cue-size:1.15}\n:where([data-dg-ui]) :where([data-feel][data-intent=remove]){--cue-size:.88}\n:where([data-dg-ui]) :where([data-feel][data-intent=select]){--cue-y:-2px}\n:where([data-dg-ui]):is(.motion-ui,[data-feel-root],html) [data-feel][data-intent]:not([data-feel=off]) [data-cue]{\n  display:inline-flex;align-items:center;justify-content:center;pointer-events:none;\n  translate:calc(var(--cue-x,0px) * var(--f-open)) calc(var(--cue-y,0px) * var(--f-open));\n  rotate:calc(var(--cue-turn,0deg) * var(--f-open));\n  scale:calc(1 + (var(--cue-size,1) - 1) * var(--f-open));\n  transition:translate var(--f-transition),scale var(--f-transition),rotate var(--f-transition)\n}\n:where([data-dg-ui])[data-motion=off] [data-feel],:where([data-dg-ui]) [data-feel][data-feel-still]{--f-still:1;--f-transition:0ms;--f-tone-time:0ms}\n@media (prefers-reduced-motion:reduce){\n:where([data-dg-ui]) [data-feel]{--f-still:1!important;--f-transition:0ms!important;--f-tone-time:0ms!important}}\n:where([data-dg-ui]) :where([data-feel=item][data-feel-still][data-feel-hot]){box-shadow:inset 0 0 0 2px currentColor}\n@media (forced-colors:active){\n:where([data-dg-ui]) [data-feel]:is([data-feel-hot],[data-held],:focus-visible){outline:2px solid Highlight;outline-offset:2px}\n:where([data-dg-ui]) [data-feel=solid]::before,:where([data-dg-ui]) [data-feel=icon]::before{border:1px solid ButtonText}\n}\n:where([data-dg-ui]) :where([data-feel-slot]){display:grid;grid-template-columns:minmax(0,1fr);min-inline-size:0;align-items:center}\n:where([data-dg-ui]) :where([data-feel-slot]) > :where(*){grid-area:1/1;min-inline-size:0;overflow-wrap:anywhere}\n:where([data-dg-ui]) [data-feel-slot] > [data-feel-space]{\n  visibility:hidden!important;pointer-events:none!important;user-select:none;animation:none!important;transition:none!important\n}\n:where([data-dg-ui]) :where([data-feel][data-intent=sort]){--cue-y:-2px}\n:where([data-dg-ui]) :where([data-feel][data-feel-hot]) [data-cue]{color:var(--cue-color,currentColor)}\n:where([data-dg-ui]).motion-ui{--flow-accent:#ae4436;--flow-ink:#262521;--flow-paper:#fff;--flow-soft:#efece6;--flow-depth:2.2px}\n:where([data-dg-ui]).motion-ui [data-feel]{--f-lift:1.8px;--f-push:var(--flow-depth);--f-depth:.045;--f-bias:1.8px;--f-ink:.105}\n:where([data-dg-ui]).motion-ui [data-feel=solid]{--f-lift:2.35px;--f-depth:.055;--f-shadow:#261e1a3b}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]{--f-lift:1px;--f-push:calc(var(--flow-depth) * .75)}\n:where([data-dg-ui]).motion-ui [data-feel=custom] [data-press-face],:where([data-dg-ui]).motion-ui .m-face [data-press-face]{transform-origin:var(--f-origin,50%) 55%;\n transform:translateY(calc(var(--f-press,0) * var(--flow-depth) * .84 - var(--f-over,0) * 1.1px)) scale(calc(1 - var(--f-press,0)*.05))}\n:where([data-dg-ui]).motion-ui [data-feel=solid]::before{box-shadow:inset 0 1px #ffffff1c,inset 0 calc(-2px + 1px * var(--f-p)) #14141415,0 calc(3px + var(--f-open)*4px - var(--f-p)*3px) calc(5px + 9px * var(--f-open)) -3px #241d184a}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]::before{box-shadow:inset 0 0 0 1px var(--f-edge)}\n:where([data-dg-ui]).motion-ui .flow-rail{--flow-radius:8px;display:flex;position:relative;isolation:isolate;background:var(--flow-soft);padding:4px;border-radius:calc(var(--flow-radius) + 4px);align-items:stretch;gap:2px}\n:where([data-dg-ui]).motion-ui .flow-rail .m-thumb,:where([data-dg-ui]).motion-ui .flow-rail .m-aim{border-radius:var(--flow-radius)}\n:where([data-dg-ui]).motion-ui .flow-rail .m-thumb{background:var(--flow-ink);box-shadow:0 2px 5px -2px #281e1b42}\n:where([data-dg-ui]).motion-ui .flow-rail .m-ink{color:var(--flow-paper);background:var(--flow-ink)}\n:where([data-dg-ui]).motion-ui .flow-rail button,:where([data-dg-ui]).motion-ui .m-face{display:flex;align-items:center;justify-content:center;white-space:nowrap;gap:6px;\n position:relative;font:inherit;flex:1;min-width:0;letter-spacing:inherit;box-sizing:border-box;border-radius:var(--flow-radius)}\n:where([data-dg-ui]).motion-ui .flow-rail .m-face{position:absolute;pointer-events:none}\n:where([data-dg-ui]).motion-ui .flow-rail [data-press-face]{gap:6px;line-height:1.25}\n:where([data-dg-ui]).motion-ui .flow-rail button{background:none;border:0;appearance:none;color:inherit}\n:where([data-dg-ui]).motion-ui .flow-rail button:focus-visible{outline:2px solid var(--flow-accent);outline-offset:1px}\n:where([data-dg-ui]) .flow-sr{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important}\n:where([data-dg-ui]).flow-number,:where([data-dg-ui]) .flow-number,:where([data-dg-ui]) .flow-reels,:where([data-dg-ui]) .flow-cell{display:inline-flex;align-items:center;font-variant-numeric:tabular-nums lining-nums;font-feature-settings:'tnum';letter-spacing:normal;line-height:1.16;white-space:nowrap}\n:where([data-dg-ui]).flow-number,:where([data-dg-ui]) .flow-number{position:relative;vertical-align:baseline}\n:where([data-dg-ui]) .flow-cell{position:relative;overflow:clip;justify-content:center;height:1.16em;width:1ch;mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}\n:where([data-dg-ui]) .flow-cell>span{position:absolute;inset:0;display:grid;place-content:center;line-height:1.16}\n:where([data-dg-ui]) .flow-reels{pointer-events:none;user-select:none;justify-content:flex-end}\n:where([data-dg-ui]) .flow-cell.flow-separator{width:.54ch;mask-image:linear-gradient(transparent,#000 8%,#000 95%,transparent)}\n:where([data-dg-ui]).flow-deck,:where([data-dg-ui]) .flow-deck{position:relative;isolation:isolate;overflow:clip}\n:where([data-dg-ui]) .flow-view{position:absolute;inset:0 0 auto;width:100%;min-width:0}\n:where([data-dg-ui]) .flow-view[inert],:where([data-dg-ui]) .flow-view[inert] *{pointer-events:none!important;user-select:none}\n:where([data-dg-ui]).flow-fold,:where([data-dg-ui]) .flow-fold{height:calc(var(--flow-open,1) * var(--flow-size,48px))}\n:where([data-dg-ui]).flow-fold[data-folding],:where([data-dg-ui]) .flow-fold[data-folding]{overflow:clip;min-height:0;opacity:var(--flow-open);transform:translateX(calc((1 - var(--flow-open)) * 13px))}\n:where([data-dg-ui]).flow-flight{position:fixed;left:0;top:0;z-index:2147483500;pointer-events:none;white-space:nowrap;will-change:transform;backface-visibility:hidden;user-select:none;min-width:44px;max-width:75vw;padding:9px 14px;text-align:center;font-size:15px;font-weight:600;background:var(--flow-accent,#a74232);color:white;border-radius:8px;box-shadow:0 8px 18px -6px #170e0b48}\n:where([data-dg-ui]).motion-ui[data-motion=off] *,:where([data-dg-ui]).motion-ui[data-motion=off] *::before,:where([data-dg-ui]).motion-ui[data-motion=off] *::after{transition:none!important;animation:none!important}\n:where([data-dg-ui]).motion-ui[data-motion=off] [data-feel] [data-press-face],:where([data-dg-ui]).motion-ui[data-motion=off] .m-face [data-press-face]{transform:none!important}\n@media(prefers-reduced-motion:reduce){\n:where([data-dg-ui]).motion-ui *,:where([data-dg-ui]).motion-ui *::before,:where([data-dg-ui]).motion-ui *::after{transition:none!important;animation:none!important}\n:where([data-dg-ui]).motion-ui [data-press-face]{transform:none!important}}\n:where([data-dg-ui]) [hidden]{display:none!important}\n\n@media (forced-colors:none){\n:where([data-dg-ui]).motion-ui input[type=range].flow-range{\n  --range-ink:var(--dg-action,var(--flow-ink));--range-line:#dcded9;\n  --range-track:linear-gradient(to right,var(--range-ink) var(--flow-pct),var(--range-line) var(--flow-pct));\n  display:block;appearance:none;margin:0;height:32px;min-width:0;padding:0;border:0;background:transparent;cursor:pointer;touch-action:pan-y;\n  --range-shadow:0 1px 3px #171f2630,0 0 0 1px #1f211c19,0 0 0 0 transparent\n }\n:where([data-dg-ui]).motion-ui input.flow-range:dir(rtl){--range-track:linear-gradient(to left,var(--range-ink) var(--flow-pct),var(--range-line) var(--flow-pct))}\n:where([data-dg-ui]).motion-ui input.flow-range:focus-visible{outline:2px solid var(--range-ink);outline-offset:2px;border-radius:5px}\n:where([data-dg-ui]).motion-ui input.flow-range:hover{--range-shadow:0 2px 4px #171f2626,0 0 0 1px #1f211c19,0 0 0 4px color-mix(in srgb,var(--range-ink) 9%,transparent)}\n:where([data-dg-ui]).motion-ui input.flow-range:active{--range-shadow:0 1px 2px #171f2626,0 0 0 1px #1f211c19,0 0 0 6px color-mix(in srgb,var(--range-ink) 14%,transparent)}\n:where([data-dg-ui]).motion-ui input.flow-range:disabled{opacity:.5;cursor:default}\n:where([data-dg-ui]).motion-ui input.flow-range::-webkit-slider-runnable-track{background:var(--range-track);height:5px;border-radius:5px}\n:where([data-dg-ui]).motion-ui input.flow-range::-moz-range-track{background:var(--range-track);height:5px;border-radius:5px}\n:where([data-dg-ui]).motion-ui input.flow-range::-webkit-slider-thumb{appearance:none;margin-top:-6.5px;box-sizing:border-box;width:18px;height:18px;border:3px solid #fff;border-radius:50%;background:var(--range-ink);box-shadow:var(--range-shadow);transition:box-shadow var(--m-press) var(--m-out)}\n:where([data-dg-ui]).motion-ui input.flow-range::-moz-range-thumb{box-sizing:border-box;width:18px;height:18px;border:3px solid #fff;border-radius:50%;background:var(--range-ink);box-shadow:var(--range-shadow);transition:box-shadow var(--m-press) var(--m-out)}\n}\n:where([data-dg-ui]).flow-flight.flow-print{display:block;contain:strict;box-sizing:border-box;min-width:0;max-width:none;overflow:clip;background:#fcf9ed;box-shadow:0 10px 23px -7px #18272855,0 1px 3px #23282032}\n:where([data-dg-ui]).flow-flight.flow-print>canvas{display:block;object-fit:cover;object-position:50% 53%;width:100%;height:100%}\n:where([data-dg-ui]).flow-pages,:where([data-dg-ui]) .flow-pages{position:relative;isolation:isolate;overflow:clip}\n:where([data-dg-ui]).flow-pages>.flow-page,:where([data-dg-ui]) .flow-pages>.flow-page{position:absolute;inset:0 0 auto;width:100%;min-width:0;box-sizing:border-box}\n:where([data-dg-ui]).flow-pages>.flow-page[inert],:where([data-dg-ui]) .flow-pages>.flow-page[inert],:where([data-dg-ui]).flow-pages>.flow-page[inert] *,:where([data-dg-ui]) .flow-pages>.flow-page[inert] *{pointer-events:none!important;user-select:none}\n:where([data-dg-ui]).flow-pages::after,:where([data-dg-ui]) .flow-pages::after{content:\"\";position:absolute;inset:var(--flow-fold-top,0px) auto 0 var(--flow-edge);width:32px;transform:translateX(-54%);pointer-events:none;z-index:3;opacity:var(--flow-shade,0);background:linear-gradient(90deg,transparent,#2923150b 32%,#281d1233 50%,#fffbe896 53%,#fffaef1e 68%,transparent)}\n:where([data-dg-ui]).flow-number,:where([data-dg-ui]) .flow-number{unicode-bidi:isolate;direction:ltr;font-kerning:none}\n:where([data-dg-ui]) .flow-cell{isolation:isolate;flex:none;mask-image:linear-gradient(transparent,#000 13%,#000 85%,transparent)}\n:where([data-dg-ui]) .flow-reels .flow-cell>span{backface-visibility:hidden;transform-origin:50% 50%;white-space:pre}\n:where([data-dg-ui]) .flow-cell>.flow-type::before{content:attr(data-glyph)}\n:where([data-dg-ui]) .flow-cell.flow-separator{width:.54ch}\n:where([data-dg-ui]).flow-number.flow-inline,:where([data-dg-ui]) .flow-number.flow-inline{vertical-align:-.225em;line-height:1.16}\n:where([data-dg-ui]).motion-ui [data-feel]{\n --f-ring:var(--dg-blue-ink,#3a5668);\n --f-light-x:calc(50% + 45% * var(--f-x));--f-light-y:calc(50% + 44% * var(--f-y));\n --f-fibre:var(--dg-tooth,none);\n --f-kiss:calc(1 - var(--f-p) * var(--f-t));\n --f-halo:radial-gradient(ellipse 88% 188% at var(--f-light-x) var(--f-light-y),\n   color-mix(in srgb,var(--f-wash) calc(var(--f-a) * 7% + var(--f-p) * 7%),transparent),transparent 94%);\n --f-sheen:calc(var(--f-trace,0)*var(--f-t));\n --f-gleam:radial-gradient(ellipse 50% 155% at var(--f-touch-x,50%) var(--f-touch-y,50%),color-mix(in srgb,var(--f-wash) calc(17% * var(--f-sheen)),transparent),transparent 95%);\n --f-slant:calc(var(--f-x) * var(--f-press) * var(--f-t) * min(.31deg,var(--f-depth-limit,1) * 6deg));\n --f-sink:radial-gradient(ellipse 76% 180% at var(--f-touch-x,50%) var(--f-touch-y,50%),\n   rgb(22 22 18 / calc(.235 * var(--f-p))),rgb(16 20 18 / calc(.065 * var(--f-p))) 83%,transparent);\n --f-bias:1.15px;--f-depth:.025;--f-lift:1px;\n}\n:where([data-dg-ui]).motion-ui [data-feel=solid]{\n --f-lift:1.65px;--f-depth:.038;--f-push:var(--flow-depth);\n --f-edge-ink:color-mix(in srgb,var(--f-fill) 67%,#0b1518);\n --f-edge:color-mix(in srgb,var(--f-fill) 75%,#182320);\n --f-side:calc((.45px + var(--flow-depth) * .72) * var(--f-kiss));\n --f-wash:#fff9e9\n}\n:where([data-dg-ui]).motion-ui [data-feel=solid]::before{\n background:\n   var(--f-fibre),var(--f-gleam),var(--f-sink),var(--f-halo),\n   linear-gradient(170deg,#fffff712 0%,#fff0 42%,#0e171615 108%) var(--f-fill);\n box-shadow:inset 0 1px 0 #fffaea40,inset 0 0 0 1px var(--f-edge),\n  inset 0 calc(1px * var(--f-p)) 2px rgb(16 24 20 / calc(.25 * var(--f-p))),\n  calc(-.8px * var(--f-x) * var(--f-open)) var(--f-side) 0 var(--f-edge-ink),\n  calc(-1.8px * var(--f-x) * var(--f-open)) calc(2px + var(--f-side) + var(--f-open)*2.8px) calc(2.5px + 4.5px * var(--f-open)) -1.5px rgb(33 29 21 / calc(.21 * var(--f-kiss)));\n transform:translate3d(var(--f-dx),var(--f-dy),0) skewY(var(--f-slant)) scale(var(--f-width),calc(1 - var(--f-press)*.029*var(--f-t)))\n}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]{\n --f-depth:.023;--f-push:calc(var(--flow-depth) * .68);\n --f-ink:.075;--f-lift:.95px;--f-bias:.9px\n}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]::before{\n background:var(--f-gleam),var(--f-halo),var(--f-fill);\n box-shadow:inset 0 0 0 1px var(--f-edge),inset 0 calc(-1.5px * var(--f-p)) color-mix(in srgb,currentColor calc(33% * var(--f-p)),transparent)\n}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]:is([data-dg-button=quiet],[data-dg-button=paper],[data-dg-button=icon],[data-dg-edge]){\n --f-push:calc(var(--flow-depth) * .77);\n --f-edge:color-mix(in srgb,var(--dg-ink) 21%,transparent);\n --f-wash:var(--dg-action)\n}\n:where([data-dg-ui]).motion-ui [data-feel=quiet]:is([data-dg-button=quiet],[data-dg-button=paper],[data-dg-button=icon],[data-dg-edge])::before{\n background:var(--f-fibre),var(--f-gleam),var(--f-halo),linear-gradient(to bottom,#ffffff3b,#fff0 60%,#44331305) var(--f-fill);\n box-shadow:inset 0 0 0 1px var(--f-edge),inset 0 -1.5px rgb(77 64 37 / calc(.07 * var(--f-kiss))),\n inset 0 calc(1.8px * var(--f-p)) 2.5px rgb(20 28 18 / calc(.14 * var(--f-p))),\n 0 calc(1px * var(--f-kiss)) 0 #fdfbf7,0 calc(var(--f-open) * 3px + var(--f-kiss)*1.4px) calc(1px + var(--f-open) * 4px) -1px #302f2729\n}\n:where([data-dg-ui]).motion-ui [data-feel=quiet][aria-pressed=true]:is([data-dg-button],[data-dg-select]){--f-edge:var(--dg-action);--f-fill:var(--dg-surface);color:var(--dg-action)}\n:where([data-dg-ui]).motion-ui [data-feel]:is(:disabled,[aria-disabled=true]){cursor:default}\n:where([data-dg-ui]).motion-ui [data-feel]:is(:disabled,[aria-disabled=true])::before{box-shadow:inset 0 0 0 1px var(--f-edge)}\n:where([data-dg-ui]).motion-ui [data-feel=solid]:is(:disabled,[aria-disabled=true]){--f-edge-ink:transparent}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=undo]{--cue-x:-2px;--cue-turn:-9deg}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=reset]{--cue-turn:-36deg}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=download]{--cue-y:2.5px}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=search]{--cue-size:1.09;--cue-turn:-6deg}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=play]{--cue-x:2px}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=move]{--cue-x:3px}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=copy]{--cue-x:1px;--cue-y:-1.5px}\n:where([data-dg-ui]).motion-ui [data-feel][data-intent=expand][aria-expanded=true]{--cue-y:-1.5px}\n:where([data-dg-ui]).motion-ui [data-feel=custom] [data-press-face],:where([data-dg-ui]).motion-ui .m-face [data-press-face]{\n transform:translateY(calc(var(--f-press,0) * var(--flow-depth) * .78 - var(--f-over,0) * .85px)) scale(calc(1 - var(--f-press,0)*.038))\n}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner]{\n --flow-radius:var(--dg-rail-radius,4px);border-radius:calc(var(--dg-rail-radius,4px) + 3px);\n box-shadow:inset 0 0 0 1px #282f2719,inset 0 1px 3px #282f2714,0 1px 0 #fff8;\n background-color:var(--flow-soft);background-image:var(--dg-tooth,none)\n}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] :is(.m-thumb,.m-aim){border-radius:var(--dg-rail-radius,4px)}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-thumb{\n box-shadow:0 1.5px 1px #171f2333,0 2px 5px -2px #1c1c142e,0 0 0 .65px #24261c16;\n background:var(--flow-ink)\n}\n:where([data-dg-ui]).motion-ui .flow-rail[data-dragging] .m-thumb{\n box-shadow:0 1px 0 #1e242241,0 3px 6px -3px #2029214a\n}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-ink{\n background:var(--dg-tooth,none),linear-gradient(170deg,#ffffff0e,#fff0 54%,#18190b0c) var(--flow-ink);\n color:var(--flow-paper)\n}\n:where([data-dg-ui]).motion-ui .flow-rail[data-dragging] .m-ink{background-color:color-mix(in srgb,var(--flow-ink) 95%,var(--flow-paper))}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] :is(button,.m-face){letter-spacing:.025em}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-aim{background:var(--dg-blue-ink,currentColor)}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] button:focus-visible{z-index:2;outline:2px solid var(--dg-blue-ink);outline-offset:1px}\n:where([data-dg-ui]).motion-ui [data-dg-switch]{touch-action:pan-y pinch-zoom;--f-depth:.013;--f-bias:.4px;--f-push:calc(var(--flow-depth) * .4);--f-lift:.5px}\n:where([data-dg-ui]).motion-ui [data-dg-switch] .dg-knob{\n position:relative;display:inline-block;flex:none;width:52px;height:28px;color:var(--dg-ink);border-radius:6px;\n background:var(--dg-tooth,none) var(--switch-off,#b7bbaf);\n box-shadow:inset 0 0 0 1px #222b261f,inset 0 1.5px 3px #272b2330,0 1px #fff8;\n transition:background-color var(--m-local) var(--m-out)\n}\n:where([data-dg-ui]).motion-ui [data-dg-switch][aria-checked=true] .dg-knob{background-color:var(--dg-action)}\n:where([data-dg-ui]).motion-ui [data-dg-switch] .dg-knob::after{\n content:'';width:22px;height:22px;inset:3px auto auto 3px;position:absolute;border-radius:4px;\n background:var(--dg-tooth,none),linear-gradient(90deg,transparent 42%,#35393547 42% 48%,#fff9 48% 53%,#35393547 53% 59%,transparent 59%) center/100% 9px no-repeat,var(--dg-card,#fffdf7);\n box-shadow:0 1.5px 1px #1f221e54,inset 0 1px #fffe,0 0 0 1px #131d2014;\n transform:translate3d(calc(24px * var(--dg-switch-pos,0)),0,0) scaleX(calc(1 + var(--f-p) * .085 * var(--f-t)));transition:none\n}\n:where([data-dg-ui]).motion-ui [data-dg-switch] .dg-knob::before{\n content:'';position:absolute;top:10px;left:35px;width:6px;height:6px;border:1px solid #3a5144;border-radius:50%\n}\n:where([data-dg-ui]).motion-ui [data-dg-switch][aria-checked=true] .dg-knob::before{left:13px;top:10px;border:0;width:1.5px;height:8px;border-radius:0;background:#fff}\n:where([data-dg-ui]).motion-ui [data-dg-switch][data-switch-drag] .dg-knob{cursor:grabbing}\n:where([data-dg-ui]).motion-ui [data-dg-field]{\n --dg-field-ink:var(--dg-blue-ink);\n appearance:none;box-sizing:border-box;border-radius:var(--dg-key-radius);min-block-size:44px;min-width:0;\n border:1px solid var(--dg-line-ink);font:inherit;color:var(--dg-ink);\n padding:9px 12px;background-color:var(--dg-card);\n background-image:linear-gradient(var(--dg-field-ink),var(--dg-field-ink));\n background-size:0 2px;background-repeat:no-repeat;background-position:left bottom;\n box-shadow:inset 0 1px 3px #322d1910,0 1px 0 #fff9;\n transition:background-size var(--m-shift) var(--m-out),border-color var(--m-local),box-shadow var(--m-local)\n}\n:where([data-dg-ui]).motion-ui select[data-dg-field]{appearance:auto}\n:where([data-dg-ui]).motion-ui [data-dg-field]:focus{outline:0;border-color:var(--dg-field-ink);background-size:100% 2px;box-shadow:0 0 0 3px color-mix(in srgb,var(--dg-field-ink) 13%,transparent)}\n:where([data-dg-ui]).motion-ui [data-dg-field][aria-invalid=true]{--dg-field-ink:var(--dg-red-ink);border-color:var(--dg-field-ink);background-size:100% 2px}\n:where([data-dg-ui]).motion-ui [data-dg-field]:disabled{cursor:default;color:var(--dg-folio-ink);background-color:var(--dg-board);box-shadow:none}\n:where([data-dg-ui]).motion-ui [data-dg-field]::placeholder{color:#70756e}\n@media (any-hover:hover) and (any-pointer:fine){\n:where([data-dg-ui]).motion-ui [data-dg-field]:not(:disabled,[readonly]):hover{border-color:var(--dg-field-ink)}\n}\n@media (forced-colors:none){\n:where([data-dg-ui]).motion-ui input[type=range].flow-range{\n  --range-line:color-mix(in srgb,var(--range-ink) 21%,var(--dg-paper));\n  --range-chip:linear-gradient(var(--range-ink),var(--range-ink)) center/2px 10px no-repeat,var(--dg-tooth,none) var(--dg-card)\n }\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-webkit-slider-runnable-track{height:4px;border-radius:1px}\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-moz-range-track{height:4px;border-radius:1px}\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-webkit-slider-thumb{width:16px;height:22px;border-radius:4px;box-shadow:var(--range-shadow);border:1px solid var(--range-ink);background:var(--range-chip);margin-top:-9px}\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-moz-range-thumb{width:16px;height:22px;border-radius:4px;box-shadow:var(--range-shadow);border:1px solid var(--range-ink);background:var(--range-chip)}\n}\n@media (forced-colors:active){\n:where([data-dg-ui]).motion-ui [data-dg-field]:focus,:where([data-dg-ui]).motion-ui [data-feel]:focus-visible{outline:2px solid Highlight;outline-offset:2px}\n:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-ink,:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-thumb,:where([data-dg-ui]).motion-ui .flow-rail[data-runner] .m-aim{visibility:hidden}\n:where([data-dg-ui]).motion-ui [data-feel][aria-pressed=true],:where([data-dg-ui]).motion-ui [data-dg-switch][aria-checked=true] .dg-knob{outline:2px solid Highlight;outline-offset:-3px}\n:where([data-dg-ui]).motion-ui [data-dg-switch] .dg-knob::after,:where([data-dg-ui]).motion-ui [data-dg-switch] .dg-knob{border:1px solid ButtonText}\n}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]{margin:0;accent-color:var(--dg-action);vertical-align:middle;cursor:pointer;width:19px;height:19px}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:focus-visible{outline:2px solid var(--dg-blue-ink);outline-offset:3px}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:disabled{opacity:.46;cursor:default}\n@media(forced-colors:none){\n:where([data-dg-ui]).motion-ui input[data-dg-choice]{\n  appearance:none;position:relative;box-sizing:border-box;flex:none;display:inline-grid;place-content:center;\n  background:var(--dg-tooth) var(--dg-card);border:1px solid #828a81;border-radius:3px;\n  box-shadow:inset 0 1px 2px #101e1b18,0 1px #ffff;\n  transition:background-color var(--m-local),border-color var(--m-local),box-shadow var(--m-local)\n }\n:where([data-dg-ui]).motion-ui input[data-dg-choice]::after{content:'';width:5px;height:10px;border:solid white;border-width:0 1.8px 1.8px 0;rotate:45deg;translate:0 -1px;scale:.35;opacity:0;transition:opacity var(--m-press),scale var(--m-local) var(--m-out)}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:not(:disabled):hover{border-color:var(--dg-action);box-shadow:0 0 0 3px color-mix(in srgb,var(--dg-action) 11%,transparent)}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:is(:checked,:indeterminate){background-color:var(--dg-action);border-color:var(--dg-action)}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:is(:checked,:indeterminate)::after{opacity:1;scale:1}\n:where([data-dg-ui]).motion-ui input[type=checkbox][data-dg-choice]:indeterminate::after{width:9px;height:2px;background:white;border:0;translate:none;rotate:none}\n:where([data-dg-ui]).motion-ui input[type=radio][data-dg-choice]{border-radius:50%}\n:where([data-dg-ui]).motion-ui input[type=radio][data-dg-choice]::after{width:7px;height:7px;border-radius:50%;background:white;border:0;translate:none;rotate:none}\n:where([data-dg-ui]).motion-ui input[type=radio][data-dg-choice]:indeterminate:not(:checked){background-color:var(--dg-card);border-color:#828a81}\n:where([data-dg-ui]).motion-ui input[type=radio][data-dg-choice]:indeterminate:not(:checked)::after{opacity:0}\n:where([data-dg-ui]).motion-ui input[data-dg-choice]:active:not(:disabled){box-shadow:inset 0 1px 5px #202b214a}\n}\n:where([data-dg-ui]).motion-ui[data-dg-density=dense] [data-feel]{--f-bias:.6px;--f-depth:.021;--f-lift:.72px;--f-push:calc(var(--flow-depth)*.62)}\n:where([data-dg-ui]).motion-ui[data-dg-density=dense] [data-feel=solid]{--f-side:calc((.4px + var(--flow-depth)*.45)*var(--f-kiss));--f-lift:1px}\n@media (pointer:fine){\n:where([data-dg-ui]).motion-ui[data-dg-density=dense] :is(button[data-dg-button],button[data-dg-switch],.flow-rail button,.flow-rail .m-face,[data-dg-field]){min-height:36px;min-block-size:36px;padding-inline:11px;font-size:14px}\n:where([data-dg-ui]).motion-ui[data-dg-density=dense] button[data-dg-button=icon]{padding-inline:0;min-width:36px}\n:where([data-dg-ui]).motion-ui[data-dg-density=dense] [data-dg-field]{padding-block:6px}\n}\n:where([data-dg-ui]).motion-ui[data-dg-proof],:where([data-dg-ui]) [data-dg-proof]{isolation:isolate;position:relative}\n:where([data-dg-ui]).motion-ui[data-dg-proof]>[data-dg-layer],:where([data-dg-ui]) [data-dg-proof]>[data-dg-layer],:where([data-dg-ui]).motion-ui [data-dg-proof]>[data-dg-layer][data-dg-film]{position:absolute;inset:0;z-index:5;clip-path:inset(0 0 0 var(--dg-cut));pointer-events:none}\n:where([data-dg-ui]) .dg-proof-line{position:absolute;inset:0;z-index:6;overflow:clip;cursor:ew-resize;user-select:none}\n:where([data-dg-ui]) .dg-proof-line:focus-within{box-shadow:inset 0 0 0 2px var(--dg-action)}\n:where([data-dg-ui]) .dg-proof-line input[type=range]{-webkit-appearance:none;appearance:none;position:absolute;top:0;left:-9px;width:calc(100% + 18px);height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y pinch-zoom}\n:where([data-dg-ui]) .dg-proof-line input::-webkit-slider-thumb{appearance:none;width:18px;height:44px}\n:where([data-dg-ui]) .dg-proof-line input::-moz-range-thumb{width:18px;height:44px}\n:where([data-dg-ui]) .dg-proof-line>i{position:absolute;top:0;bottom:0;left:var(--dg-cut);width:2px;translate:-1px 0;background:#fffdf4;box-shadow:0 0 0 1px #232c3054,0 0 8px #171e2252;pointer-events:none}\n:where([data-dg-ui]) .dg-proof-line>i:after{content:'‹  ›';white-space:pre;display:grid;place-content:center;position:absolute;left:1px;top:50%;translate:-50% -50%;padding-bottom:4px;width:39px;height:35px;border-radius:50%;font:500 24px/1 Georgia,serif;background:var(--dg-card);color:var(--dg-ink);box-shadow:0 1px 2px #1b2b2940,0 3px 12px #1b2b2938,0 0 0 1px #25282030}\n:where([data-dg-ui]) .dg-proof-line:active>i:after{box-shadow:0 1px 4px #15272440,inset 0 2px 4px #1b2b2940;background:var(--dg-paper)}\n:where([data-dg-ui]) .dg-proof-line>span{position:absolute;top:9px;left:10px;min-width:3em;box-shadow:0 1px 3px #151f2938;font:540 12px/1.3 -apple-system,sans-serif;text-align:center;color:white;background:#1b2729eb;padding:6px 11px;border-radius:3px;pointer-events:none}\n:where([data-dg-ui]) .dg-proof-line>span+span{left:auto;right:10px}\n\n\n@media (forced-colors:none){\n:where([data-dg-ui]).motion-ui [data-feel=icon]::before{background:var(--f-gleam),var(--f-halo),var(--f-fill)}\n:where([data-dg-ui]).motion-ui [data-feel=solid]>[data-press-face]{translate:calc(var(--f-dx)*.8) calc((-1 * var(--f-lift) * var(--f-open)) + (var(--f-press) * var(--f-push) * var(--f-t)))}\n:where([data-dg-ui]).motion-ui [data-feel=item]{--f-lift:.82px;--f-push:calc(var(--flow-depth)*.51);--f-depth:.011}\n:where([data-dg-ui]).motion-ui [data-feel=line]::before{opacity:max(var(--f-a),var(--f-sheen))}\n:where([data-dg-ui]).motion-ui .flow-rail [data-feel] [data-press-face]{text-shadow:0 .5px 0 rgb(255 255 241 / calc(.35 * var(--f-sheen)))}\n:where([data-dg-ui]).motion-ui input[type=range].flow-range[data-dg-grip]{\n   --range-chip:linear-gradient(var(--dg-card),var(--dg-card)) center/2px 10px no-repeat,var(--dg-tooth,none) var(--range-ink);\n   --range-shadow:inset 0 2px 3px #171f2060,0 0 0 3.5px color-mix(in srgb,var(--range-ink) 14%,transparent)\n }\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-webkit-slider-thumb{transition:box-shadow var(--m-local),background-color var(--m-local)}\n:where([data-dg-ui]).motion-ui input[type=range].flow-range::-moz-range-thumb{transition:box-shadow var(--m-local),background-color var(--m-local)}\n}\n[data-dg-ui]{--flow-ink:var(--dg-action);--flow-accent:var(--dg-action);--flow-paper:var(--dg-on-action);--flow-soft:var(--dg-surface)}\n[data-dg-ui] :is([data-dg-button],[data-dg-switch],.flow-rail>button,.m-face){appearance:none;font:inherit;color:inherit;line-height:1.4;min-height:42px;box-sizing:border-box;cursor:pointer;touch-action:manipulation;padding:0 16px;border:0;background:transparent;border-radius:var(--dg-radius)}\n[data-dg-ui] [data-slide]>button{touch-action:pan-y pinch-zoom}\n[data-dg-ui] .flow-rail{--flow-radius:var(--dg-radius)}\n[data-dg-ui] button[data-dg-button=\"solid\"]{--f-fill:var(--dg-action);--f-wash:white;color:var(--dg-on-action)}\n[data-dg-ui] button[data-dg-button=\"quiet\"]{--f-fill:var(--dg-surface);color:var(--dg-action)}\n[data-dg-ui] :is([data-dg-button],[data-dg-switch],.flow-rail>button):is(:disabled,[aria-disabled=true]){cursor:default}\n[data-dg-ui] [data-dg-button]:is(:disabled,[aria-disabled=true]):not([aria-busy=true]){--f-fill:var(--dg-board);--f-edge:var(--dg-rule);color:var(--dg-folio-ink)}\n[data-dg-ui] :is([data-dg-switch],.flow-rail>button,.flow-rail .m-face):is(:disabled,[aria-disabled=true],.dg-inactive){opacity:.64}\n[data-dg-ui] button[data-dg-button=text][aria-disabled=true]{--f-fill:transparent;--f-edge:transparent}\n[data-dg-ui] [data-press-face]{gap:9px}\n[data-dg-ui] button[data-dg-button=\"paper\"]{--f-fill:var(--dg-card);color:var(--dg-ink)}\n[data-dg-ui] button[data-dg-button=\"danger\"]{--f-fill:var(--dg-red-ink);color:white}\n[data-dg-ui] button[data-dg-button=\"text\"]{padding-inline:6px;color:var(--dg-action)}\n[data-dg-ui] button[data-dg-button=\"icon\"]{padding:0;min-width:42px;--f-fill:var(--dg-card);color:var(--dg-action)}\n[data-dg-ui] button[data-dg-switch]{touch-action:pan-y pinch-zoom;padding-inline:4px}\n[data-dg-ui] button[data-dg-button]{border-radius:var(--dg-key-radius);font-weight:560;letter-spacing:.025em}\n[data-dg-ui] [data-dg-film]{position:relative;overflow:clip;isolation:isolate}\n[data-dg-ui] [data-dg-film]:after{position:absolute;inset:0;background-image:var(--dg-noise);background-size:235px;opacity:var(--dg-grain);pointer-events:none;content:\"\"}\n")
})()
