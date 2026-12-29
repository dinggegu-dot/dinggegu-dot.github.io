/* 运行已生成手册的导出代码。文件读取、离开弹窗与网络失败由内存替身控制，不写下载目录。 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', name));
const html = read('design/library/index.html').toString();
const blocks = Object.fromEntries(Array.from(
  html.matchAll(/<(script|style) id="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g),
  ([outerHTML,,id,textContent]) => [id,{outerHTML,textContent}]
));
const code = id => blocks[id].textContent;
const sources = ['bay','leaf','fish','field'].map(p => '../plates/'+p+'.jpg');
const original = sources.map(name => read('design/library/'+name));
const images = original.map(bytes => 'data:image/jpeg;base64,'+bytes.toString('base64'));
const loader = read('tools/plate-export.js').toString();
assert.ok(code('desk').includes(loader));
const portable = code('desk').match(/function buildPortable\(\)[\s\S]*?(?=function exportPortable)/)[0];
const project = code('studio').match(/^\s*\$\('\[data-do=saveProject\]'\).onclick=e=>\{[\s\S]*?^ \}/m)[0];
const detail = code('main').match(/case 'download':\{[\s\S]*?\n  \}/)[0];

function button(dialog = null) {
  const attrs = new Map();
  return {
    isConnected:true, closest: () => dialog,
    removeAttribute: k => attrs.delete(k),
    setAttribute: (k,v) => attrs.set(k,v), getAttribute: k => attrs.get(k),
    append(child) { this.child = child; }
  };
}

function open() {
  const asset = JSON.parse(code('resources'));
  let network = 'ok';
  const photos = {textContent:code('resources'),get outerHTML() {
    return '<script id="resources" type="application/json">'+this.textContent+'</script>';
  }};
  const files = [], requests = [], notices = [];
  const context = vm.createContext({
    Blob, setTimeout, clearTimeout, asset, book:{}, makeUID:()=>'qa', validateBackup:b=>b,
    esc:String, deep:x=>JSON.parse(JSON.stringify(x)),
    message: msg => notices.push(msg), location: {href:'https://example.org/design/library/'},
    saveAsFile: (body,name) => files.push({body,name}), projectArchive:(config,mode)=>({config,mode}),
    document:{
      createElement:()=>({style:{}}), querySelector:()=>({outerHTML:'<link rel="icon">'}),
      getElementById:id=>id==='resources'?photos:blocks[id]
    },
    $: selector => selector==='[data-do=saveProject]'?context.save : blocks[selector.slice(1)],
    save:button(),
    async fetch(url,opts) {
      assert.equal(opts.mode,'same-origin');
      const id = sources.indexOf(url);
      assert.ok(id>=0);
      requests.push(id);
      const bytes = network==='bad' ? Buffer.from('404') : original[id];
      return {ok:network!=='down',blob:async()=>new Blob([bytes])};
    },
    FileReader:class {
      async readAsDataURL(blob) {
        this.result = 'data:'+blob.type+';base64,'+Buffer.from(await blob.arrayBuffer()).toString('base64');
        this.onload();
      }
    }
  });
  const run = source => vm.runInContext(source,context);
  run(['data','graphics','examples','bridge'].map(code).join('\n')+'\n'+loader+'\n'+portable);
  return {asset, context, requests, files, notices, run, set:v=>network=v};
}

async function verify() {
  const {asset,requests,context,run} = open();
  const dialog = {open:true}, pre = button(dialog), buttons = [button(dialog),button(dialog)];
  const render = () => run("stageSrc(itemById('button'),BASE)");
  const wanted = run("examplePlates(itemById('button'))");
  const stale = context.fillSource(pre,buttons,render,wanted);
  assert.ok(buttons.every(b=>b.disabled));
  await context.fillSource(pre,buttons,()=>':root {}',[]);
  await stale;
  assert.equal(pre.textContent,':root {}');
  await context.fillSource(pre,buttons,render,wanted);
  assert.ok(buttons.every(b=>!b.disabled));
  assert.ok(images.every(src=>pre.textContent.includes(src)));
  assert.deepEqual(asset.photos,images);
  for (const x of run('ITEMS')) {
    const standalone = context.stageSrc(x,run('BASE'));
    assert.ok(!standalone.includes('../plates/'),x.id);
    for (const i of context.examplePlates(x)) assert.ok(standalone.includes(images[i]),x.id);
  }
  const copy = run('buildPortable()');
  const resources = copy.match(/<script id="resources"[^>]*>([\s\S]*?)<\/script>/)[1];
  assert.ok(!resources.includes('<'));
  assert.deepEqual(JSON.parse(resources).photos,images);
  assert.ok(copy.includes('function fillSource'));
  let writes = 0;
  await context.preparePlates(button(),()=>writes++);
  assert.equal(writes,1);
  assert.deepEqual(requests,[0,1,2,3]);

  const partial = open();
  const write = () => writes++;
  const b = button();
  const loading = partial.context.preparePlates(b,write,[0]);
  await partial.context.preparePlates(b,write,[0]);
  await loading;
  assert.equal(writes,2);
  assert.deepEqual(partial.requests,[0]);
  assert.equal(partial.asset.photos[0],images[0]);
  assert.equal(partial.asset.photos[1],sources[1]);
  for (const cause of ['navigate','close','detach']) {
    const t = open(), popup = {open:true}, target = button(popup);
    const pending = t.context.preparePlates(target,write,[1]);
    if (cause==='navigate') t.context.location.href+='#motion';
    if (cause==='close') popup.open=false;
    if (cause==='detach') target.isConnected=false;
    await pending;
    assert.equal(writes,2,cause);
  }
  const retry = open();
  for (const failure of ['down','bad']) {
    retry.set(failure);
    await retry.context.preparePlates(b,write,[2]);
    assert.equal(writes,2);
    assert.ok(!b.getAttribute('aria-busy'));
  }
  retry.set('ok');
  await retry.context.preparePlates(b,write,[2]);
  assert.equal(writes,3);
  assert.equal(retry.notices.length,2);
  const broken = open();
  broken.set('bad');
  await broken.context.fillSource(pre,buttons,render,wanted);
  assert.ok(buttons.every(b=>b.disabled));
  broken.set('ok');
  await pre.child.onclick();
  assert.ok(buttons.every(b=>!b.disabled));

  // 原样运行两个点击处理器。在请求返回前切换方案或修改条目，检查写入值。
  const studio = open();
  studio.run("let side=0,mode=1,pair=[{tone:[2]},{tone:[3]}],cfg=()=>pair[side];\n"+project);
  studio.run('save.onclick({currentTarget:save}); side=1;mode=2;pair[0].tone[0]=0');
  await studio.context.embedPlates();
  assert.deepEqual(studio.files,[{name:'Dinge-UI-A.zip',body:{config:{tone:[2]},mode:1}}]);
  const note = open();
  note.context.b = button();
  note.context.downloadExample = (x,opts)=>note.files.push([x.title,opts.tone[0]]);
  note.run("let used={id:'digits',title:'原件'},local={opts:{tone:[1]}};\nswitch('download'){"+detail+"}\nused.title='新版';local.opts.tone[0]=2");
  await note.context.embedPlates([0]);
  assert.deepEqual(note.files,[['原件',1]]);
  console.log('通过 · 24 项独立页面，整站离线图版原字节，取消、重试、切换代码和两条慢网导出路径。');
}

verify().catch(error => { console.error(error.stack.slice(0,700)); process.exitCode=1; });
