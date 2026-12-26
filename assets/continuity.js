/* 一份输入时间线供封面、胶片和章节共用。松手之前不提交跳转。 */
window.DinggeGesture = (() => {
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  // Motion Atlas 的短窗速度估计，缓慢反向也从最后一个极值重算。
  function sampler(first,time=performance.now()){
    let path=[[first,time]],sign=0,extreme=path[0]
    function push(x,t=performance.now()){
      const then=path.at(-1)[1]
      if(!Number.isFinite(x)||!Number.isFinite(t)||t<=then)return
      const point=[x,t]
      const dx=x-extreme[0],dir=Math.sign(dx)
      if(t-then>90){
        path=[];sign=0;extreme=point
      }else if(sign&&sign*dx>=0){
        extreme=point
      }else if(Math.abs(dx)>1.5){
        // 反向常由多个亚像素步长组成。累计到转折阈值后，从极值点重算速度。
        if(sign&&sign!==dir){
          const i=path.indexOf(extreme)
          if(i>=0)path=path.slice(i)
        }
        sign=dir;extreme=point
      }
      path.push(point)
      while(path.length>2&&(path.length>14||path[0][1]<t-78))path.shift()
    }
    function velocity(t=performance.now()){
      const last=path.at(-1)[1]
      if(t-last>82||path.length<2)return 0
      let sum=0,xt=0,xx=0,tt=0,tx=0
      for(const [x,stamp] of path){
        const dt=stamp-last,w=Math.exp(dt/43)
        sum+=w;xt+=dt*w;xx+=x*w;tt+=dt*dt*w;tx+=dt*x*w
      }
      const d=tt*sum-xt*xt
      return d<1?0:1000*(sum*tx-xt*xx)/d*clamp((82-t+last)/53,0,1)
    }
    return {push,velocity}
  }

  function track(root, handlers, signal) {
    let press = null, blockClick = false;
    const point = (e, box) => ({
      x: clamp(e.clientX - box.left, 0, box.width),
      fraction: clamp((e.clientX - box.left) / Math.max(1, box.width), 0, 1),
      inside: e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom,
      width: box.width
    });
    function finish(e, confirm = false) {
      const g = press;
      if (!g || (e?.pointerId != null && e.pointerId !== g.id)) return false;
      press = null;
      g.life.abort();
      root.classList.remove('gripping');
      if (root.hasPointerCapture(g.id)) root.releasePointerCapture(g.id);
      const p = confirm ? point(e, root.getBoundingClientRect()) : null;
      handlers.end(p?.inside ? p : null);
      return true;
    }
    function down(e) {
      if (press || !e.isPrimary || e.button !== 0 || handlers.blocked?.()) return;
      const box = root.getBoundingClientRect();
      if (!box.width) return;
      const life = new AbortController();
      const opts = { capture: true, signal: life.signal };
      press = { id: e.pointerId, life, box };
      blockClick = true;
      try { root.setPointerCapture(e.pointerId); } catch { /* 合成输入没有指针捕获 */ }
      root.classList.add('gripping');
      handlers.start?.(point(e, box), e);
      handlers.move(point(e, box), true);
      window.addEventListener('blur', () => finish(), { signal: life.signal });
      window.addEventListener('resize', () => finish(), opts);
      document.addEventListener('visibilitychange', () => { if (document.hidden) finish(); }, opts);
      window.addEventListener('pointerup', up => finish(up, true), opts);
      window.addEventListener('pointercancel', ev => finish(ev), opts);
      window.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); finish(); }
      }, opts);
    }
    const o = { signal };
    root.addEventListener('pointerdown', down, o);
    root.addEventListener('pointermove', e => {
      if (press) {
        if (e.pointerId === press.id) handlers.move(point(e, press.box), true);
      } else if (e.pointerType === 'mouse' && !e.buttons && !handlers.blocked?.()) {
        handlers.move(point(e, root.getBoundingClientRect()), false);
      }
    }, o);
    root.addEventListener('pointerleave', () => { if (!press) handlers.hide?.(); }, o);
    root.addEventListener('lostpointercapture', e => { if (e.target === root) finish(e); }, o);
    root.addEventListener('click', e => {
      if (blockClick && e.detail > 0) { e.preventDefault(); e.stopImmediatePropagation(); blockClick = false; }
    }, { capture:true, signal });
    signal?.addEventListener('abort', () => finish(), { once:true });
    return { cancel: () => finish(), get active() { return !!press; } };
  }

  return { sampler, track };
})();
