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
  function contact(root,{profile='standard',speed=()=>1/.75,signal}={}){
    if(!root?.matches||signal?.aborted)throw new TypeError('需要有效的控件容器')
    if(roots.has(root))return roots.get(root)
    const doc=root.ownerDocument,win=doc.defaultView
    const media=win.matchMedia('(prefers-reduced-motion: reduce)')
    const [rate,depth]=Object.hasOwn(profiles,profile)?profiles[profile]:profiles.standard
    const life=new AbortController(),on=(el,k,fn,cap=false)=>el.addEventListener(k,fn,{signal:life.signal,capture:cap,passive:k==='pointermove'})
    const states=new Map(),watchers=new Set()
    const old=root.getAttribute('data-feel-root')
    root.setAttribute('data-feel-root',profile)
    let aim=null,keyboard=null,pointer=null,down=null,lastSample=null,raf=null,watching=false
    let cancelledSpace=null,cancelledPoint=null,started=null
    const pace=()=>media.matches||root.closest('[data-motion=off]')?0:Math.max(0,Number(speed())||0)
    const allow=el=>!!(el?.isConnected&&el.hasAttribute('data-feel')&&root.contains(el)&&el.closest('[data-feel-root]')===root&&!el.closest(blocked))
    function hit(el){
      const b=el?.closest?.(selector)
      return b?.hasAttribute('data-feel')&&allow(b)?b:null
    }
    const props=['--f-over','--f-press','--f-x','--f-y','--f-origin','--f-depth-limit']
    function state(el){
      if(states.has(el))return states.get(el)
      const s={el,a:axis(),p:axis(),x:axis(),y:axis(),at:win.performance.now(),dirty:true,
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
      states.delete(s.el)
      if(!states.size){observing.disconnect();watching=false}
    }
    function draw(s,instant){
      const {el,a,p,x,y}=s
      el.toggleAttribute('data-feel-still',instant)
      const nx=instant?0:clamp(x.x,-1,1),ny=instant?0:clamp(y.x,-1,1)
      const values=[clamp(a.x,0,1),clamp(p.x,-.055,1.03),nx*depth,ny*depth]
      for(let j=0;j<4;j++)el.style.setProperty(props[j],values[j].toFixed(4))
      el.style.setProperty('--f-origin',(50+nx*24).toFixed(1)+'%')
      if(s.cap!==s.applied){
        el.style.setProperty('--f-depth-limit',s.cap.toFixed(5))
        s.applied=s.cap
      }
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
        if(!allow(s.el)){release(s);continue}
        const {a,p,x,y}=s
        const dt=clamp((now-s.at)/1000,0,.25)/(factor||1)
        s.at=now
        let moving=false
        if(factor){
          if(advance(a,dt,(a.to?36:28)*rate))moving=true
          if(advance(p,dt,p.to?62:s.aborted?43:34,p.to||s.aborted?1:.78))moving=true
          if(advance(x,dt,51))moving=true
          if(advance(y,dt,51))moving=true
        }else for(const k of [a,p,x,y]){k.x=k.to;k.v=0}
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
    function hold(el,id,key,e){
      if(!el||down)return
      down={el,id,key}
      const s=state(el)
      s.p.to=1;s.aborted=false
      if(s.p.x===0&&!s.p.v)s.p.v=22
      el.setAttribute('data-held','')
      signalChange(el,key?'keyboard':'press',e)
      wake(s)
    }
    function lift(abort=false){
      if(!down)return
      const {el}=down
      down=null
      el.removeAttribute('data-held')
      const s=states.get(el)
      if(!s)return
      s.p.to=0;s.aborted=abort
      // 短于一帧的快点也会有一次可见的按压。取消不补冲量，长按不重播。
      if(!abort&&s.p.x<.35)s.p.v=Math.max(s.p.v,40*Math.max(0,1-s.p.x)**1.6)
      wake(s)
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
      if(aim&&!allow(aim)||down&&!allow(down.el)){clear(true);return}
      for(const s of states.values())if(!allow(s.el))release(s)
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
      if(started?.id===e.pointerId)started=null
      if(!down||down.key||down.id!==e.pointerId)return
      const el=down.el
      const under=e.pointerType==='touch'?null:hit(doc.elementFromPoint(e.clientX,e.clientY))
      lift(e.pointerType!=='touch'&&under!==el)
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
      if(!el||el!==doc.activeElement)return
      if(e.repeat&&e.key==='Enter'&&el.matches('button:not([data-repeat])'))e.preventDefault()
      if(e.repeat||down)return
      keyboard=el;pointer=null
      if(e.key==='Enter'||(e.key===' '&&!el.matches('a[href]')))hold(el,null,e.key)
      else signalChange(el,'keyboard')
    },true)
    on(win,'keyup',e=>{
      if(e.key===' '&&cancelledSpace){
        if(e.target===cancelledSpace)e.preventDefault()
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
          if(hit(doc.elementFromPoint(origin.x,origin.y))!==el)return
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
    const api={preview,clear:()=>clear(),sync,destroy}
    roots.set(root,api)
    return api
  }
  Kit.contact=contact
})(window.MotionKit||(window.MotionKit={}))
