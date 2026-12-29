// 用内存替身模拟禁止浏览器存储的环境。只检验收藏的业务状态，视觉与手势另在 Chrome 验收。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ids = [3192,3108,2867,3458,3780,3567];
const context = {
  window:{},
  YUGUANG_DATA:{photos:ids.map(id=>({id,title:String(id)})),thumbSrc:String},
  ResizeObserver:class { observe(){} disconnect(){} }
};
Object.defineProperty(context,'sessionStorage',{get(){throw new Error('Storage blocked')}});
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/scenes.js'),'utf8'), context);

function mount(state) {
  const items = new Map();
  const node = name => {
    if (!items.has(name)) items.set(name, {
      style:{}, classList:{toggle(){}}, setAttribute(){}, focus(){},
      querySelector:s=>node(name+' '+s)
    });
    return items.get(name);
  };
  const root = node('root');
  root.querySelector = node;
  root.querySelectorAll = s => s === '.proof-print' || s === '.proof-cell' ? ids.map(id=>node(s+id)) : [];
  const scene = context.window.StudioScenes({
    kit:{spring:()=>({to(){}})}, signal:new AbortController().signal, state,
    two:n=>String(n).padStart(2,'0'), svg:()=>'', control(){},
    on:(target,key,cb)=>{target[key]=cb}
  })[0](root);
  return {node, snapshot:()=>JSON.parse(JSON.stringify(scene.snapshot()))};
}

let scene = mount({});
scene.node('.proof-print3192').click();
scene.node('.proof-print3108').click();
scene.node('.proof-take').click();
const selected = scene.snapshot();
assert.deepEqual(selected.saved,[3192,3108]);
scene = mount(selected);
assert.equal(scene.node('.proof-folder b').textContent,'02');
assert.deepEqual(scene.snapshot().saved,[3192,3108]);
scene.node('.proof-undo').click();
assert.deepEqual(scene.snapshot().saved,[]);
assert.deepEqual(scene.snapshot().draft,[3192,3108]);
console.log('通过 · 禁用会话存储时，重建场景保留选集，撤销恢复草稿。');
