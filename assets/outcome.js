/* 业务结果的可选视觉层。调用前先完成状态提交，移除本文件不会改变一次判价或提交。
   只使用同文档的真实落点、由调用方提供的纯展示图和稳定的列表子项。 */
;(function(Kit){
  'use strict'
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
  const smooth=t=>(t=clamp(t),t*t*(3-2*t))
  const mix=(a,b,t)=>a+(b-a)*t
  const resolve=x=>typeof x==='function'?x():x
  function box(el){
    if(!el?.isConnected||el.closest('[hidden],[inert],[data-flow-leaving]'))return null
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility!=='visible')return null
    const x=r.left+r.width*.5,y=r.top+r.height*.5
    return x<0||x>innerWidth||y<0||y>innerHeight?null:{x,y,w:r.width,h:r.height}
  }
  function save(el,props){
    const state=props.map(k=>[k,el.style.getPropertyValue(k),el.style.getPropertyPriority(k)])
    return ()=>{for(const [k,v,p] of state)el.style.setProperty(k,v,p)}
  }
  function layer(label,tag='span'){
    const el=document.createElement(tag)
    el.setAttribute('aria-hidden','true')
    el.inert=true
    el.className=label
    return el
  }
  Kit.outcome=function outcome(kit,{onError=e=>console.error(e)}={}){
    if(!kit?.onPace||kit.signal.aborted)throw new TypeError('需要有效的 MotionKit 实例')
    const scope=new AbortController(),{signal}=scope
    const jobs=new Map(),flights=new Map(),numbers=new WeakMap(),lists=new Set(),pulses=new Map()
    let raf=0
    const enabled=()=>!signal.aborted&&kit.speed()>0&&!document.hidden
    function report(e){try{onError(e)}catch(err){console.error(err)}}
    // 所有工作共享同一帧与速率。切速只影响后续时间，不重放已看过的部分。
    function stop(id){
      const j=jobs.get(id)
      if(!j)return
      jobs.delete(id)
      try{j.end()}catch(e){report(e)}
      if(!jobs.size){cancelAnimationFrame(raf);raf=0}
    }
    function step(now){
      raf=0
      const factor=kit.speed()
      for(const [id,j] of [...jobs]){
        if(j!==jobs.get(id))continue
        j.elapsed+=Math.max(0,now-j.last)/(factor||1)
        j.last=Math.max(j.last,now)
        try{
          if(!factor||j.draw(clamp(j.elapsed/j.ms))===false||j.elapsed>=j.ms)stop(id)
        }catch(e){stop(id);report(e)}
      }
      if(!raf&&jobs.size)raf=requestAnimationFrame(step)
    }
    function run(id,ms,draw,end){
      stop(id)
      jobs.set(id,{elapsed:0,last:performance.now(),ms,draw,end})
      try{
        if(!enabled()||ms<=0||draw(0)===false){stop(id);return}
      }catch(e){stop(id);report(e);return}
      if(!raf)raf=requestAnimationFrame(step)
    }
    function settle(){for(const id of [...jobs.keys()])stop(id)}
    const off=kit.onPace(()=>{if(!enabled())settle()})
    function destroy(){
      if(signal.aborted)return
      scope.abort();off();settle()
    }
    kit.signal.addEventListener('abort',destroy,{signal,once:true})
    document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()},{signal})
    window.addEventListener('pagehide',settle,{signal})
    window.addEventListener('resize',()=>{for(const el of lists)stop(el)},{signal})
    // 承接处只压下和回弹一次。命中面本身不移动。
    function pulse(el,amount=1){
      if(!enabled()||!el?.isConnected)return
      const start=pulses.get(el)||0
      stop(el)
      const restore=save(el,['scale','translate'])
      run(el,210,t=>{
        if(!el.isConnected)return false
        const q=start*(1-smooth(t*2.8))+amount*Math.sin(t*Math.PI*2.22)*(1-t)**1.85
        pulses.set(el,q)
        el.style.scale=(1+q*.155)+' '+(1-q*.135)
        el.style.translate='0 '+(q*3.7)+'px'
      },()=>{pulses.delete(el);restore()})
    }
    function cancel(key){
      for(const [id,entry] of flights)if(key===undefined||entry.key===key)stop(id)
    }
    // 原件仍保留，移动的只是同一对象的一个副本。没有可见目的地时不猜坐标。
    function flight(options){
      try{return send(options)}catch(e){report(e)}
    }
    function send({key,from,to,art,fallback,valid=()=>true}){
      if(!enabled()||!valid())return
      const source=box(resolve(from)),a=source||box(resolve(fallback)),target=resolve(to),b=box(target)
      if(!a||!b)return
      const d=Math.hypot(b.x-a.x,b.y-a.y)
      if(d<54){pulse(target);return}
      const graphic=resolve(art)
      if(!graphic||graphic.isConnected||!graphic.matches('svg,img')||
         graphic.matches('[id]')||graphic.querySelector('[id],script,foreignObject,a,video,audio'))return
      if(flights.size>=3)stop(flights.keys().next().value)
      const el=layer('m-flight','div')
      el.dataset.transfer=String(key??'')
      const vb=graphic.viewBox?.baseVal
      const aspect=vb?.width&&vb.height?vb.height/vb.width:
        graphic.naturalWidth?graphic.naturalHeight/graphic.naturalWidth:
        graphic.width&&graphic.height?graphic.height/graphic.width:source?a.h/a.w:1
      if(!Number.isFinite(aspect)||aspect<=0)return
      const width=source?Math.min(a.w,a.h/aspect):clamp(a.w*.64,36,68)
      const height=width*aspect
      Object.assign(el.style,{position:'fixed',left:'0',top:'0',width:width+'px',height:height+'px',
        pointerEvents:'none',zIndex:'2147483000',userSelect:'none',transformOrigin:'center',
        willChange:'transform,opacity',overflow:'hidden',borderRadius:'3% 5% 5% 3%',
        boxShadow:'0 14px 24px -7px rgb(24 27 25 / .29),0 2px 5px #0002'})
      Object.assign(graphic.style,{display:'block',width:'100%',height:'100%'})
      el.append(graphic)
      document.body.append(el)
      flights.set(el,{key,valid})
      const dir=Math.sign(b.x-a.x)||1
      const lift=clamp(Math.min(a.y,b.y)-14,0,Math.min(112,d*.24))
      const sway=Math.abs(b.x-a.x)<d*.56?(a.x>innerWidth/2?-1:1)*Math.min(62,d*.21):0
      const ms=clamp(232+7.45*Math.sqrt(d),300,454)
      let dest=target,hit=false
      run(el,ms,t=>{
        if(!valid()||!el.isConnected)return false
        dest=resolve(to)
        const z=box(dest)
        if(!z)return false
        const p=.12*t+.88*smooth(t)
        const arch=4*p*(1-p),lean=Math.sin(Math.PI*t)
        const x=mix(a.x,z.x,p)+sway*arch
        const y=mix(a.y,z.y,p)-lift*arch
        const end=clamp(.58*Math.min(z.w,z.h)/width,.012,.54)
        // 首帧贴合真实图幅，大幅图先收成缩略图，近处与远处都在抵达时才隐去。
        const pickup=1-.72*Math.min(1,184/width)
        const scale=mix(1,end,pickup*smooth(t/.35)+(1-pickup)*smooth(t))
        const tilt=dir*lean*(17-24*t)
        el.style.transform='translate3d('+(x-width/2)+'px,'+(y-height/2)+'px,0) perspective(620px) rotate('+tilt+'deg) rotateY('+(-dir*lean*22)+'deg) scale('+scale+')'
        el.style.opacity=String((source?1:smooth(t/.14))*(1-smooth((t-.87)/.13)))
        if(!hit&&t>=.89){hit=true;pulse(dest)}
      },()=>{flights.delete(el);el.remove()})
      return ()=>stop(el)
    }
    function reconcile(){
      for(const [el,f] of flights){
        try{if(!f.valid())stop(el)}catch(e){stop(el);report(e)}
      }
    }

    // 所有中间刻度都在两个已知整数之间。保留两端的真实尾数，不用每一位独立抽签。
    function marks(a,b){
      if(a===b)return [a]
      const size=Math.abs(b-a),dir=Math.sign(b-a),raw=size/5
      const pow=10**Math.floor(Math.log10(raw))
      const step=Math.max(1,[1,2,2.5,5,10].map(n=>Math.round(n*pow)).find(n=>n>=raw)||Math.ceil(raw))
      const out=[a]
      for(let i=1;i<=5&&i*step<size-step*.28;i++)out.push(a+dir*i*step)
      return [...out,b]
    }
    function column(){
      const cell=document.createElement('span'),a=document.createElement('span'),b=document.createElement('span')
      cell.append(a,b)
      return {cell,a,b}
    }
    // 真实文本、复制、读屏、业务计算都在当前事务内就位。滚轮是旁边一个不可读的表现层。
    function total(el,value,{format=String,instant=false}={}){
      if(!Number.isSafeInteger(value))throw new TypeError('以最小单位传入安全整数，例如分')
      const text=String(format(value)),prev=numbers.get(el),host=el.parentElement
      if(el.textContent!==text)el.textContent=text
      if(prev?.value===value&&prev.text===text&&!instant)return
      const cur=prev?.frame
      const lastReels=prev?.cols
      stop(el)
      const state={value,text}
      numbers.set(el,state)
      if(!prev||prev.text===text||instant||!enabled()||!host?.classList.contains('m-total')||!box(el))return
      const start=cur?mix(cur.a,cur.b,cur.t):prev.value
      const sign=Math.sign(value-start)
      if(!sign)return
      // 快速连点或反向，保留屏幕上两个数字及中间的相位。绝不回到上次设定的终点。
      let list,phase=0,cut=false
      if(cur&&cur.a!==cur.b&&cur.t>0&&cur.t<1){
        const same=sign===Math.sign(cur.b-cur.a)
        const a=same?cur.a:cur.b,b=same?cur.b:cur.a
        if(sign*(value-b)>=0){
          phase=same?cur.t:1-cur.t
          list=[a,...marks(b,value)]
        }else{
          // 新目标就在眼前两刻度之间。以可见位置截短余程，绝不越过新目标再倒滚。
          cut=true
          list=marks(Math.round(start),value)
        }
      }else list=marks(Math.round(start),value)
      if(list.length<2)return
      const labels=list.map(n=>String(format(n)).match(/^([^0-9]*)([0-9][0-9., ]*)([^0-9]*)$/))
      if(labels.some(x=>!x||x[1]!==labels[0][1]||x[3]!==labels[0][3]))return
      const overlay=layer('m-roller'),prefix=document.createElement('span'),suffix=document.createElement('span')
      prefix.textContent=labels[0][1]
      suffix.textContent=labels[0][3]
      const max=Math.max(cut?lastReels.length:0,...labels.map(l=>l[2].length))
      const cols=Array.from({length:max},column)
      state.cols=cols
      overlay.append(prefix,...cols.map(c=>c.cell),suffix)
      host.append(overlay)
      host.setAttribute('data-rolling',sign===1?'up':'down')
      let pair=-1
      const ms=clamp(268+31*(list.length-1-phase)-(cur?57:0),176,406)
      run(el,ms,p=>{
        if(!el.isConnected||!overlay.isConnected||el.parentElement!==host||el.textContent!==text)return false
        const u=cur?1-(1-p)**1.9:.14*p+.86*smooth(p)
        const distance=mix(phase,list.length-1,u),idx=Math.min(list.length-2,Math.floor(distance))
        const t=distance-idx,dir=Math.sign(list[idx+1]-list[idx])
        const left=labels[idx][2],right=labels[idx+1][2]
        const visibleWidth=mix(cut&&!idx?cur.width:left.length,right.length,t)
        state.frame={a:list[idx],b:list[idx+1],t,width:visibleWidth}
        if(pair!==idx){
          pair=idx
          for(let k=0;k<max;k++){
            const c=cols[k],a=left[k+left.length-max]||'',b=right[k+right.length-max]||''
            const prevCol=cut&&!idx&&lastReels[k+lastReels.length-max]
            // 新落点正好夹在两格之间时，接走眼前已裁好的字形，不先拼一行临时金额。
            const carry=prevCol&&(prevCol.change||prevCol.a.textContent!==a)&&!prevCol.a.childElementCount
            if(carry){
              c.a.replaceChildren(prevCol.cell)
              prevCol.cell.style.maskImage='none'
            }else c.a.textContent=a
            c.change=!!carry||a!==b
            c.b.textContent=c.change?b:''
            c.cell.className=/[0-9]/.test(a+b)||!a&&!b?'m-wheel':'m-mark'
          }
        }
        prefix.style.transform='translate3d('+(max-visibleWidth)+'ch,0,0)'
        for(const c of cols){
          c.a.style.transform=c.change?'translate3d(0,'+(-dir*t*100)+'%,0)':'none'
          c.b.style.transform=c.change?'translate3d(0,'+(dir*(1-t)*100)+'%,0)':'none'
        }
      },()=>{
        delete state.frame
        delete state.cols
        overlay.remove()
        host.removeAttribute('data-rolling')
      })
    }

    // 对稳定的网格/列表子项筛选。一个对象只算一次位移，不对父卡片和封面重复做 FLIP。
    // 组件负责这些直接子项的 hidden。业务层负责筛选条件、焦点去处与空态。
    function filter(host,match,{direction=1,focus,limit=64}={}){
      const items=Array.from(host.children)
      const keep=new Set(items.filter(match))
      const before=new Map()
      const animate=enabled()&&items.length<=limit&&host.isConnected
      const near=r=>r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth
      const focused=items.find(el=>!keep.has(el)&&el.contains(document.activeElement))
      if(animate){
        for(const el of items){
          if(el.hidden)continue
          const r=el.getBoundingClientRect()
          if(near(r))before.set(el,{r,opacity:Number(getComputedStyle(el).opacity)})
        }
      }
      const reversing=lists.has(host)
      stop(host)
      for(const el of items)el.hidden=!keep.has(el)
      if(focused)resolve(focus)?.focus({preventScroll:true})
      if(!animate)return keep.size
      const h=host.getBoundingClientRect(),rows=[]
      const sign=Math.sign(direction)||1
      for(const el of items){
        const prev=before.get(el),exit=!keep.has(el)
        const r=exit?prev?.r:el.getBoundingClientRect()
        if(!r||!r.width||!r.height||(!near(r)&&!prev))continue
        const enter=!prev
        const margin=sign>0?document.documentElement.clientWidth-r.right:r.left
        const dx=enter?sign*Math.min(18,r.width*.08,Math.max(0,margin-1)):prev.r.left-r.left
        const dy=enter?10:prev.r.top-r.top
        const opacity=prev?.opacity??0,d=Math.hypot(dx,dy)
        if(!exit&&d<.1&&opacity>=.999)continue
        const ms=(exit?158:enter?273:clamp(185+Math.sqrt(d)*8.8,226,386))*(reversing ? .82 : 1)
        rows.push({el,exit,r,dx,dy,opacity,ms,enter,originalInert:el.inert,
          restore:save(el,['position','top','left','width','height','margin','translate','opacity','z-index','scale','pointer-events'])})
      }
      if(!rows.length)return keep.size
      const restoreHost=save(host,['position'])
      if(getComputedStyle(host).position==='static')host.style.position='relative'
      const ox=h.left+host.clientLeft-host.scrollLeft,oy=h.top+host.clientTop-host.scrollTop
      const totalMs=Math.max(...rows.map(o=>o.ms))
      lists.add(host)
      for(const {el,exit,enter,r} of rows){
        if(exit){
          // 用原本的只读残影让位，不复制带 id 的控件或媒体。退出即停止命中和读屏。
          el.inert=true
          el.dataset.flowLeaving=''
          Object.assign(el.style,{position:'absolute',left:(r.left-ox)+'px',top:(r.top-oy)+'px',
            width:r.width+'px',height:r.height+'px',margin:'0',pointerEvents:'none'})
          el.hidden=false
        }
        // 实体始终压在刚出现的半透明卡上，防止新旧标题相互透印。
        el.dataset.reflow=exit?'out':enter?'in':'move'
        el.style.zIndex=exit?'0':enter?'1':'2'
      }
      function finish(o){
        if(o.done)return
        o.done=true
        if(o.exit){
          o.el.hidden=true
          o.el.inert=o.originalInert
          delete o.el.dataset.flowLeaving
        }
        delete o.el.dataset.reflow
        o.restore()
      }
      run(host,totalMs,p=>{
        if(!host.isConnected)return false
        for(const o of rows){
          if(o.done)continue
          const {el,exit,enter,opacity,dx,dy}=o
          const t=clamp(p*totalMs/o.ms)
          if(t===1||el.parentElement!==host){finish(o);continue}
          if(exit){
            const q=smooth(t)
            el.style.opacity=String(opacity*(1-q))
            el.style.translate='0 '+(-q*8)+'px'
            el.style.scale=String(1-q*.026)
          }else{
            // 在行程中段读出方向，最后四分之一自然收住。短移动和折返不再等完整一轮。
            const q=(1-t)**2*(1+1.65*t)
            el.style.translate=(dx*q)+'px '+(dy*q)+'px'
            if(opacity<1)el.style.opacity=String(mix(opacity,1,smooth(t*(enter?1:1.6))))
          }
        }
      },()=>{for(const o of rows)finish(o);restoreHost();lists.delete(host)})
      return keep.size
    }
    return {flight,cancel,reconcile,total,filter,finishFilter:host=>{if(lists.has(host))stop(host)},pulse,settle,destroy}
  }
})(window.MotionKit)
