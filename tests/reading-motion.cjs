// 无需浏览器和网络，验证共享手势逻辑、静态依赖和排版入口。
'use strict';
const assert = require('node:assert/strict');
const {readFileSync,statSync} = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => readFileSync(path.join(root,file),'utf8');

for (const name of ['index.html','cabinet-v/index.html']) {
  const html = read(name);
  assert.match(html,/<body[^>]*\but-scope\b/);
  const refs = Array.from(html.matchAll(/<(?:link|script)\b[^>]+(?:href|src)="([^"?#]+\.(?:js|css))(?:\?[^"]+)?"/g), m=>m[1]);
  for (const file of refs) {
    const asset = path.resolve(root,path.dirname(name),file);
    assert.ok(asset.startsWith(root+path.sep) && statSync(asset).isFile(),file);
    if (file.endsWith('.js')) new vm.Script(readFileSync(asset,'utf8'), {filename:file});
  }
  const find = suffix => refs.findIndex(f=>f.endsWith('/'+suffix) || f===suffix);
  assert.ok(find('typography.css')>=0 && find('editorial.css')>find('typography.css'));
  assert.ok(find('continuity.js')>=0 && find(name==='index.html'?'stage.js':'show.js')>find('continuity.js'));
}
const window = new EventTarget(), document = new EventTarget();
const context = {window,document,AbortController,performance};
vm.runInNewContext(read('assets/continuity.js'),context);
const {sampler,track} = window.DinggeGesture;
const s = sampler(0,0);
s.push(24,12); s.push(44,24);
assert.ok(s.velocity(26)>0);
for (const [x,t] of [[43.4,28],[42.8,33],[42,38]]) s.push(x,t);
assert.ok(s.velocity(40)<0,'松手之前的缓慢反转应成为最终方向');
assert.equal(s.velocity(130),0,'停住后速度归零');
s.push(100,150);
assert.equal(s.velocity(150),0,'长时间停止后的首点不继承旧速度');

const control = new EventTarget();
const classes = new Set();
control.classList = {add:k=>classes.add(k), remove:k=>classes.delete(k)};
control.getBoundingClientRect = () => ({left:10,right:110,top:0,bottom:40,width:100});
control.setPointerCapture=()=>{};
control.hasPointerCapture=()=>false;
const terminal=[], preview=[];
const controller=new AbortController();
const instance=track(control,{move:p=>preview.push(p.fraction),end:p=>terminal.push(p?.fraction??null)},controller.signal);
function fire(target,type,x,id=1,other={}) {
  const event=Object.assign(new Event(type,{cancelable:true}),{
    pointerId:id,button:0,isPrimary:true,clientX:x,clientY:10,...other
  });
  target.dispatchEvent(event);
  return event;
}
fire(control,'pointerdown',20);
fire(control,'pointermove',90);
fire(window,'pointerup',100,2);
assert.ok(instance.active && classes.has('gripping'));
assert.deepEqual(preview,[.1,.8]);
assert.deepEqual(terminal,[]);
fire(window,'pointerup',70); fire(window,'pointerup',110);
assert.deepEqual(terminal,[.6]);
assert.ok(!instance.active && !classes.has('gripping'));
assert.equal(fire(control,'click',70,1,{detail:1}).defaultPrevented,true);
assert.equal(fire(control,'click',70,1,{detail:0}).defaultPrevented,false);
for (const [type,x] of [['pointerup',150],['pointercancel',80],['blur',80],['resize',80],['keydown',80]]) {
  fire(control,'pointerdown',10);
  fire(window,type,x,1,{key:'Escape'});
  assert.equal(instance.active,false);
  fire(window,'pointerup',20);
}
assert.deepEqual(terminal,[.6,null,null,null,null,null]);
fire(control,'pointerdown',15);
controller.abort();
assert.equal(instance.active,false);
fire(control,'pointerdown',15);
assert.equal(instance.active,false);
assert.equal(terminal.length,7);
console.log('通过静态资源引用、脚本语法、速度改向、拖动确认、无效指针、撤销和销毁检查。');
