/* 余光 · 布展。实体尺寸是厘米，画框中心按墙面中点定位。手势预排和真实提交共用这套计算。 */
(function(root){
  'use strict';
  const gallery=[
    [3192,'Last light on the ridge'],
    [3108,'A cedar cabin'],
    [3780,'Sail under clouds'],
    [2867,'A bend in the river'],
    [3458,'Red lakeside track'],
    [3567,'Globeflowers'],
    [2498,'Deep in the valley'],
    [3080,'Red tractor'],
    [3615,'Swans over the lake']
  ];
  const order=gallery.map(([id])=>id),names=Object.fromEntries(gallery);
  const wall=300,frame=60,gaps=[10,20,30];
  const width=({list,gap})=>list.length*frame+Math.max(list.length-1,0)*gap;
  const equal=(a,b)=>a.gap===b.gap && a.list.length===b.list.length && a.list.every((x,i)=>x===b.list[i]);
  const center=({list,gap},i)=>(i-(list.length-1)/2)*(frame+gap)/wall;
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  function place(state,id,index){
    const list=state.list.filter(x=>x!==id);
    if(index!==null)list.splice(clamp(index,0,list.length),0,id);
    return {list,gap:state.gap};
  }
  function toggle(state,id){return place(state,id,state.list.includes(id)?null:state.list.length)}
  function spacing(state,gap){return {list:state.list,gap}}
  function fits(state){return gaps.includes(state.gap)&&width(state)<=wall}
  // 每次返回一份新状态。筛选和未松手的预排不进入历史。
  function collection(ids,saved){
    const valid=s=>s&&Array.isArray(s.list)&&s.list.every(i=>ids.includes(i))&&
      new Set(s.list).size===s.list.length&&fits(s);
    let state=valid(saved?.state)?saved.state:{list:[ids[0],ids[2]],gap:20};
    const stack=(saved?.stack||[]).filter(valid).slice(-40);
    function commit(next){
      if(!valid(next)||equal(state,next))return false;
      stack.push(state);
      if(stack.length>40)stack.shift();
      state=next;
      return true;
    }
    function undo(){if(!stack.length)return false;state=stack.pop();return true}
    return {get state(){return state},get previous(){return stack.at(-1)},commit,undo,
      snapshot:()=>({state,stack:stack.slice()})};
  }

  // 同一幅相片只持有一个框。三次 Hermite 插值从此刻的位置和切线接手，弧线两端的附加速度均为零。
  const keys=['x','y','size','turn','depth','mat','alpha'];
  function trajectory(a,b,kind,velocity={}){
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    const carry=kind==='hang'||kind==='return';
    const ms=carry?clamp(236+Math.sqrt(d)*7.7,290,455):
      kind==='drop'?clamp(132+Math.sqrt(d)*8.2,147,275):clamp(157+Math.sqrt(d)*9.2,195,345);
    const side=Math.sign(dx)||1;
    const arch=carry?Math.min(d*.113,54,Math.abs(dy)*.36):0;
    const sway=carry&&d>0&&Math.abs(dx)<.45*d?Math.min(39,d*.11)*side:0;
    const start={};
    for(const k of keys){
      const delta=b[k]-a[k];
      const max=Math.min(1.8*Math.abs(delta)+(k==='x'||k==='y'?26:0),k==='x'||k==='y'?d*1.6:Infinity);
      start[k]=clamp((velocity[k]??(delta*(carry ? .31 : .58)/ms))*ms,-max,max);
    }
    return {ms,at(t){
      if(t>=1)return {pose:b,v:{}};
      const p=t*t*(3-2*t),dp=6*t*(1-t),r=t*(1-t)**2,dr=(1-t)*(1-3*t);
      const lift=16*t*t*(1-t)**2,dl=32*t*(1-t)*(1-2*t);
      const offsets={x:sway,y:-arch,size:carry ? .044 : 0,turn:carry?side*4.6:0,depth:carry?-side*12:0};
      const pose={},v={};
      for(const k of keys){
        const extra=offsets[k]||0,delta=b[k]-a[k];
        pose[k]=a[k]+delta*p+start[k]*r+lift*extra;
        v[k]=(delta*dp+start[k]*dr+dl*extra)/ms;
      }
      return {pose,v};
    }};
  }
  const api={order,names,wall,frame,gaps,width,equal,place,center,toggle,spacing,fits,collection,trajectory};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.YuguangWall=api;
})(typeof window!=='undefined'?window:null);
