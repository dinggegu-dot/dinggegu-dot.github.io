// 运行 node tests/gallery.cjs。静态文件与纯状态回归，不启动浏览器和媒体。
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const path=require('node:path');
const vm=require('node:vm');
const W=require('../assets/wall.js');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const env={window:{}};
vm.runInNewContext(read('assets/data.js'),env);
const {photos,photoSrc,thumbSrc}=env.window.YUGUANG_DATA;
const want=[3192,3780];
assert.equal(W.order.length,9);
assert.equal(new Set(W.order).size,9);
for(const id of W.order){
  const photo=photos.find(p=>p.id===id);
  assert.ok(photo&&W.names[id]);
  for(const src of [photoSrc(id),thumbSrc(id)])assert.ok(fs.statSync(path.join(root,src)).size>0,src);
}
for(const n of [4,5,6])assert.equal(photos.filter(p=>p.album===n&&W.order.includes(p.id)).length,3);
const catalog=W.collection(W.order);
assert.deepEqual(catalog.state.list,want);
assert.equal(W.width(catalog.state),140);
assert.equal(catalog.commit(W.toggle(catalog.state,3108)),true);
assert.equal(W.width(catalog.state),220);
const snap=catalog.snapshot();
assert.equal(catalog.commit(W.toggle(catalog.state,3458)),true);
assert.equal(W.width(catalog.state),300);
assert.equal(catalog.commit(W.spacing(catalog.state,30)),false);
assert.equal(catalog.commit(W.toggle(catalog.state,3615)),false);
assert.equal(catalog.undo(),true);
assert.deepEqual(catalog.state,snap.state);
assert.equal(catalog.commit(W.spacing(catalog.state,30)),true);
assert.equal(W.width(catalog.state),240);
assert.equal(catalog.commit(W.toggle(catalog.state,3458)),false);
assert.equal(catalog.commit(W.place(catalog.state,3108,0)),true);
assert.deepEqual(catalog.state.list,[3108,3192,3780]);
assert.equal(W.width(catalog.state),240);
assert.equal(W.collection(W.order,snap).state.gap,20);
assert.equal(catalog.commit({list:[1],gap:10}),false);
assert.equal(catalog.commit({list:[3192,3192],gap:20}),false);
assert.equal(catalog.commit({list:[3108],gap:23}),false);
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,`${x} ≠ ${y}`);
let states=0,checks=0;
function visit(list){
  for(const gap of W.gaps){
    const s={list,gap};
    if(!W.fits(s))continue;
    states++;
    const cm=Math.max(0,list.length*(60+gap)-gap);
    assert.equal(W.width(s),cm);
    if(list.length){
      close(W.center(s,0)+W.center(s,list.length-1),0);
      close(300*(W.center(s,list.length-1)-W.center(s,0))+60,cm);
    }
    for(const id of W.order){
      const c=W.collection(W.order,{state:s});
      const next=W.toggle(c.state,id);
      const n=list.length+(list.includes(id)?-1:1);
      const ok=Math.max(0,n*(60+gap)-gap)<=300;
      assert.equal(c.commit(next),ok);
      if(ok){
        assert.equal(c.state.list.length,n);
        assert.equal(c.undo(),true);
      }else assert.equal(c.undo(),false);
      assert.deepEqual(c.state,s);
      checks++;
    }
  }
  if(list.length<4)for(const id of W.order)if(!list.includes(id))visit([...list,id]);
}
visit([]);
// 取样的是连续曲线，不能替代浏览器绘制检查。
const a={x:-302,y:318,size:.58,turn:0,depth:0,mat:0,alpha:1};
const b={x:280,y:0,size:1,turn:0,depth:0,mat:1,alpha:1};
const pathIn=W.trajectory(a,b,'hang');
assert.ok(pathIn.ms/.75>=400&&pathIn.ms/.75<610);
assert.equal(pathIn.at(1).pose,b);
assert.ok(pathIn.at(.5).pose.y<.5*a.y);
for(const t of [.06,.15,.33,.48,.5,.62,.81,.97]){
  const {pose,v}=pathIn.at(t);
  const out=W.trajectory(pose,a,'return',v);
  assert.deepEqual(out.at(0).pose,pose);
  assert.deepEqual(out.at(1).pose,a);
  for(let i=0;i<=100;i++){
    const q=out.at(i/100).pose;
    assert.ok(Object.values(q).every(Number.isFinite));
    assert.ok(q.size>.1&&q.size<1.3);
  }
}
const sheet=read('assets/editions.js');
for(const src of ['skill/dingge-motion.zip','skill/ui-ux-standard.zip','skill/ui-ux-standard/SKILL.md']){
  assert.ok(sheet.includes(src)&&fs.statSync(path.join(root,src)).isFile(),src);
}
assert.ok(read('skill/ui-ux-standard/SKILL.md').includes('0.75×'));
console.log(`通过 ${states} 种布展、${checks} 次挂取及撤销判定、九张照片与八次轨迹折返。`);
