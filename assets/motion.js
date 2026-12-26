/* 交互设计手册 5.0 · 从页面根元素显式启用，无第三方依赖。 */
window.MotionKit = {
 mount(root) {
  const pref=matchMedia('(prefers-reduced-motion: reduce)')
  const out='cubic-bezier(.17,.79,.19,1)', move='cubic-bezier(.28,.68,.22,1)'
  let pace=1, token=0, last=0
  const dropClicks=new WeakSet(),rails=new Set(),runs=new Set(), springs=new Set(), paints=new Set(), contacts=new WeakMap()
  const life=new AbortController(), clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
  const speed=()=>pref.matches||root.dataset.motion==='off'?0:pace
  const setPace=n=>{
    pace=n
    for(const [key,k] of Object.entries({press:80,local:155,shift:280,settle:380}))
      root.style.setProperty('--m-'+key,speed()*k+'ms')
    for(const a of runs) {
      if(!speed())a.finish()
      else a.updatePlaybackRate(1/speed())
    }
    if(!speed()){
      for(const s of [...springs])s.snap()
      flush()
    }
  }
  pref.addEventListener('change',()=>setPace(pace),{signal:life.signal})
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
        if(x===n&&v===0){springs.delete(api);return}
        springs.add(api)
        if(!token){last=performance.now();token=requestAnimationFrame(tick)}
      },
      snap(){v=0;springs.delete(api);write(x=goal,true)},
      stop(){springs.delete(api);v=0},
      step(dt) {
        const a=w*z,b=w*Math.sqrt(Math.max(1e-12,1-z*z)),d=x-goal
        const e=Math.exp(-a*dt),c=Math.cos(b*dt),s=Math.sin(b*dt)/b
        x=goal+e*(d*c+(v+a*d)*s)
        v=e*(v*c-(w*w*d+a*v)*s)
        if(Math.abs(x-goal)<epsilon&&Math.abs(v)<epsilon*17)api.snap()
        else write(x,false)
      }
    }
    return api
  }
  // 按下和松开共用一条轨迹。轻触留一点速度，手指已松开就不再等待。
  function touch(el){
    if(contacts.has(el))return contacts.get(el)
    const listen=(name,handler)=>el.addEventListener(name,handler,{signal:life.signal})
    el.dataset.touch=''
    let held='',amount=0,synthetic=false
    const blocked=()=>el.disabled||el.getAttribute('aria-disabled')==='true'||el.closest('[inert]')
    let place=.5
    const pressure=spring(0,(n,idle)=>{
      // 长键受力较轻。接触点稍偏向手指，文字和反白副本同步。
      const origin=(50+(place-.5)*36)+'% 58%'
      const scale=1-amount*n
      for(const face of el.motionFace?[el,el.motionFace]:[el]){
        if(idle&&!n){
          face.style.removeProperty('scale');face.style.removeProperty('transform-origin')
          face.style.removeProperty('--m-contact');continue
        }
        face.style.transformOrigin=origin;face.style.scale=String(scale)
        if(face===el)face.style.setProperty('--m-contact',String(Math.max(0,n)))
      }
    },52,.94,.001)
    function press(key,e){
      if(life.signal.aborted||held||blocked()||!speed())return
      const width=el.offsetWidth
      if(e&&width){
        const rect=el.getBoundingClientRect()
        place=clamp((e.clientX-rect.left)/Math.max(rect.width,1),0,1)
        el.style.setProperty('--m-where',(place*100)+'%')
      }else place=.5
      amount=el.dataset.squeeze?1-Number(el.dataset.squeeze):Math.min(el.closest('[data-runner]') ? .035 : .045,4.2/Math.max(60,width))
      held=key;el.dataset.held=''
      pressure.to(1,false,Math.max(pressure.velocity,12*(1-pressure.value)),54,.92)
      window.addEventListener('blur',cancel,{once:true})
    }
    function lift(aborted=false){
      if(!held)return
      held='';delete el.dataset.held
      window.removeEventListener('blur',cancel)
      const kick=aborted?0:Math.max(pressure.velocity,43*Math.max(0,1-pressure.value)**1.55)
      pressure.to(0,false,kick,aborted?39:29,aborted ? .98 : .70)
    }
    function cancel(){lift(true)}
    listen('pointerdown',e=>{if(e.button===0&&e.isPrimary)press('pointer',e)})
    listen('pointerup',e=>{if(e.isPrimary&&held==='pointer')lift()})
    listen('pointerleave',()=>{if(held==='pointer')cancel()})
    listen('pointercancel',cancel)
    listen('lostpointercapture',cancel)
    listen('keydown',e=>{
      if(!life.signal.aborted&&e.repeat&&e.key==='Enter'&&el.matches('button:not([data-repeat])')){
        e.preventDefault();return
      }
      if(!e.repeat&&['Enter',' '].includes(e.key))press('key')
    })
    listen('keyup',e=>{
      if(held!=='key'||!['Enter',' '].includes(e.key))return
      if(e.key===' '){synthetic=true;setTimeout(()=>{synthetic=false},0)}
      lift()
    })
    listen('blur',cancel)
    listen('click',e=>{if(!held&&e.detail===0&&!synthetic&&!dropClicks.has(el)){press('virtual');lift()}})
    const api={cancel,press,lift}
    contacts.set(el,api)
    return api
  }
  function wire(scope=root){scope.querySelectorAll('button,summary,[data-press]').forEach(touch)}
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
    const mirrors=[]
    if(ink){
      ink.className='m-ink';ink.ariaHidden='true';ink.inert=true;el.append(ink)
      for(const btn of buttons){
        const face=document.createElement('span')
        face.className='m-face '+btn.className
        for(const child of btn.childNodes)face.append(child.cloneNode(true))
        for(const n of face.querySelectorAll('[id]'))n.removeAttribute('id')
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
            ink.style.clipPath='inset('+y+'px calc(100% - '+(x+sw)+'px) calc(100% - '+(y+sh)+'px) '+x+'px round '+(opts.radius??11)+'px)'
          }
        }
      }
      if(front)redraw=draw
      const axes=vals.map((n,j)=>spring(n,v=>{vals[j]=v;paints.add(draw)},frequency+(j>1?3:0),j>1?.94:.875,.022))
      const tailX=spring(0,v=>{lagX=v;paints.add(draw)},frequency*.76,.94,.03)
      const tailY=spring(0,v=>{lagY=v;paints.add(draw)},frequency*.83,.94,.03)
      const move=(target,snap=false,velocity,tracking=false)=>{
        if(!target)return
        target.forEach((n,j)=>axes[j].to(n,snap,j===0?velocity:undefined))
        tailX.to(target[0],snap&&!tracking,velocity,tracking?56:frequency*.76,.94)
        tailY.to(target[1],snap&&!tracking,undefined,tracking?56:frequency*.83,.94)
        if(snap||!speed()){paints.delete(draw);draw()}
      }
      move.stop=()=>{[...axes,tailX,tailY].forEach(a=>a.stop());paints.delete(draw)}
      move.center=()=>vals[0]+vals[2]*.5
      return move
    }
    const track=follower(thumb,opts.frequency||29),hover=follower(aim,37)
    const force=spring(0,v=>{firmness=v;paints.add(redraw)},46,.9,.001)

    function preview(i){
      buttons.forEach((b,j)=>b.toggleAttribute('data-preview',i===j))
      el.toggleAttribute('data-previewing',i>=0)
    }
    function shade(){aim.style.opacity=hot<0||hot===active||gesture?0:.046}
    function measure(){
      geo=buttons.map(b=>[b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight])
      mirrors.forEach((face,i)=>{
        const [x,y,w,h]=geo[i]
        Object.assign(face.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
      })
    }
    function sync(){
      if(!el.offsetWidth)return
      const old=geo[active];measure()
      if(gesture&&old&&old.some((n,k)=>n!==geo[active][k]))finish(null,true)
      if(!gesture&&(!old||old.some((n,k)=>n!==geo[active][k])))track(geo[active],true)
      if(hot>=0)hover(geo[hot],true)
    }
    function set(i,snap=false){
      if(!buttons[i])return
      active=i
      buttons.forEach((b,k)=>b.setAttribute(b.getAttribute('role')==='tab'?'aria-selected':'aria-pressed',String(k===i)))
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
      const dx=(e.clientX-g.start)*g.scale
      if(!g.moved&&Math.abs(dx)<5)return
      if(!g.moved){
        if(Math.abs(e.clientY-g.y)>Math.abs(dx)*1.3)return finish(e,true)
        g.moved=true;el.dataset.dragging=''
        contacts.get(buttons[g.i])?.cancel()
        try{el.setPointerCapture(g.id)}catch{ /* 兼容系统刚接管滚动时丢失的指针 */ }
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
      if(!draggable){
        on(btn,'pointerup',()=>unhold(i))
        for(const type of ['pointerleave','pointercancel','lostpointercapture'])on(btn,type,()=>unhold(i,true))
      }
      on(btn,'pointerenter',e=>{
        if(e.pointerType==='touch'||gesture)return
        hover(geo[i],hot<0);hot=i;shade()
      })
      on(btn,'pointerdown',e=>{
        if(gesture||e.button!==0||!e.isPrimary||btn.disabled||btn.ariaDisabled==='true')return
        blocked=null
        if(!draggable){
          heldAt=i
          if(i===active)force.to(1,false,undefined,47,.92)
          else{hover(geo[i],true);aim.style.opacity='.095'}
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
        const d=['ArrowLeft','ArrowUp'].includes(e.key)?-1:['ArrowRight','ArrowDown'].includes(e.key)?1:0
        if(!d&&!['Home','End'].includes(e.key))return
        e.preventDefault()
        if(gesture)finish(null,true)
        const k=d?(i+d+buttons.length)%buttons.length:e.key==='Home'?0:buttons.length-1
        const target=buttons[k]
        if(!target.disabled){target.focus({preventScroll:true});target.click()}
      })
    })
    on(el,'pointerleave',()=>{hot=-1;shade()})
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
      on(document,'visibilitychange',()=>{if(document.hidden)finish(null,true)})
      on(window,'keydown',e=>{if(gesture&&e.key==='Escape'){e.preventDefault();finish(null,true)}})
    }
    const obs=new ResizeObserver(sync)
    obs.observe(el);buttons.forEach(b=>obs.observe(b))
    measure();set(selected,true)
    const api={set,sync,thumb,destroy(){
      finish(null,true);ctl.abort();obs.disconnect()
      track.stop();hover.stop();force.stop();ink?.remove()
      for(const b of buttons)delete b.motionFace
      thumb.remove();aim.remove();delete el.dataset.slide;delete el.dataset.runner;rails.delete(api)
    }}
    rails.add(api)
    return api
  }

  // 字符有身份。返回刚刚退场的字符时，把原来的运动拉回中心。
  const slots=new WeakMap()
  function word(el,value,dir=1,opt={}){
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
        node.classList.remove('m-old');node.removeAttribute('aria-hidden')
        if(node!==el.lastElementChild)el.append(node)
        pos.to(0,snap,undefined,opt.frequency??(digit?28:30),.91)
      }else if(snap||item===discard){
        pos.stop();node.remove();slot.items.delete(key)
      }else if(!item.exit){
        item.exit=true
        node.classList.add('m-old');node.setAttribute('aria-hidden','true')
        // 尚未进场的层就近退出，避免突然掉头又穿过字心。
        const target=Math.abs(pos.value)>.39?Math.sign(pos.value):-dir
        if(target===pos.value){pos.stop();node.remove();slot.items.delete(key)}
        else pos.to(target,false,undefined,digit?34:38,.96)
      }
    }
  }
  function digits(el,val,dir=1,snap=false){
    const letters=Array.from(String(val))
    el.classList.add('m-figures')
    while(el.children.length>letters.length)el.firstElementChild.remove()
    while(el.children.length<letters.length)el.prepend(document.createElement('span'))
    letters.forEach((c,j)=>word(el.children[j],c,dir,{digit:true,frequency:Math.max(26,33-j*1.7),snap}))
  }
  function destroy(){
    for(const rail of rails)rail.destroy()
    life.abort()
    for(const a of runs)a.cancel()
    for(const s of springs)s.stop()
    cancelAnimationFrame(token);paints.clear()
  }
  return {paint:fn=>paints.add(fn),wire,play,spring,rail,word,digits,speed,setPace,touch,out,move,destroy}
 }
}
