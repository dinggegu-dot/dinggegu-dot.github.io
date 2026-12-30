'use strict';
const lib=$('library'),plain=$('plain');
const isEN = () => document.documentElement.lang === 'en';
let file=0,copyId=0;
const libHint='完整包含模板、示例、脚本和许可。已有同名文件请先对比再合并。';
function fileSelect(i){
 file=i;copyId++;
 all('button',$('libnav')).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('pathTxt').textContent=bundle.paths[i]+'　·　'+bundle.texts[i].length.toLocaleString('en-US')+' 字符';
 $('explain').textContent=isEN()?(i?'Complete original SKILL.md. Download the ZIP for templates and resources.':'Public AGENTS.md with private project details removed. Threadline is optional.'):i?'SKILL.md 全文含文件头。使用文内配套资源时，请下载完整包。':'AGENTS.md 公开版。私有项目清单已换成填写提示，Threadline 仅供已配置者使用。';
 plain.value=bundle.texts[i];plain.scrollTop=0;
 $('report').textContent=isEN()?'Review README.md and compare existing files before merging.':libHint
}
volumes.forEach(([name],j)=>{
 const el=document.createElement('button');el.textContent=name;el.style.setProperty('--t',tone(j));el.onclick=()=>fileSelect(j);$('libnav').append(el)
});
for(const b of all('button.archive'))b.onclick=()=>{
 cancelHand();if(deskVisible){settleOpen();stopTurn()}
 lib.showModal();document.documentElement.classList.add('inlib');fileSelect(deskVisible?active:0);$('one').focus()
};
lib.onclose=()=>{document.documentElement.classList.remove('inlib');copyId++};
$('exitLib').onclick=()=>lib.close();
lib.onclick=e=>{if(e.target===lib){const r=lib.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lib.close()}};
async function copyText(allFiles){
 const id=++copyId,txt=allFiles?bundle.texts.map((t,j)=>'<!-- '+bundle.paths[j]+' -->\n'+t).join('\n\n'):bundle.texts[file];
 const message=isEN()?(allFiles?'Copied six files with their paths.':'Copied '+bundle.paths[file]):allFiles?'已复制 6 篇，按文件路径分隔。请分别保存到对应文件。':'已复制 '+bundle.paths[file];
 try{await navigator.clipboard.writeText(txt)}
 catch{
  if(id!==copyId)return;
  plain.value=txt;plain.focus();plain.select();plain.setSelectionRange(0,txt.length);
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  if(!ok){$('report').textContent=isEN()?'Text selected. Press ⌘C or Ctrl+C to copy.':'浏览器限制了复制，已选中'+(allFiles?'全部 6 篇':'本篇')+'。请按 ⌘C、Ctrl+C 或长按复制。';return}
 }
 if(id===copyId){plain.value=bundle.texts[file];$('report').textContent=message}
}
$('one').onclick=()=>copyText(false);$('allCopy').onclick=()=>copyText(true);
$('download').onclick=()=>{
 $('report').textContent=isEN()?'Download requested. Read README.md before merging.':'已请求下载。解压后先阅读 README.md，保留原有配置。'
};

const viewer=$('viewer'),groups=['原生','旧版','新版','旧版追加优化'],keys5=['sec','input','uncached','output'];
let vs=1,rd=0,task5='experience';
function buttons5(id,labels,fn){
 labels.forEach((s,i)=>{const el=document.createElement('button');el.textContent=s;el.onclick=()=>fn(i);$(id).append(el)})
}
function press(id,idx){all('button',$(id)).forEach((b,i)=>b.setAttribute('aria-pressed',idx===i))}
buttons5('metrics',['耗时','累计输入','未缓存输入','输出'],showData)
groups.forEach((s,i)=>{
 const e=document.createElement('div');e.className='measure';e.innerHTML='<span>'+('ABCD'[i])+'　'+s+'</span><div><i></i></div><b></b>';$('chart').append(e)
})
function showData(j){
 press('metrics',j);
 const avg=groups.map((_,i)=>(bundle.records[i*2][keys5[j]]+bundle.records[i*2+1][keys5[j]])/2)
 all('.measure').forEach((e,i)=>{
 e.querySelector('i').style.width=(100*avg[i]/Math.max(...avg))+'%';
 e.querySelector('b').textContent=avg[i].toLocaleString('en-US',{maximumFractionDigits:1})+(j?'':isEN()?' s':' 秒')
 })
 $('reading').textContent=isEN()?[
 'The revised runs averaged 3.6 seconds less than the previous ones. The baseline was fastest. Two runs cannot establish a consistent advantage.',
 'Average input tokens fell about 12.5% from B to C. This includes repeated context.',
 'Uncached input rose about 0.7% from B to C. These figures do not measure subscription usage.',
 'Average output tokens per run. D includes the first round. Length alone tells us little about quality.'
 ][j]:['新版比旧版平均少约 3.6 秒。原生组用时最短，两轮不足以判断稳定优势。','平均每轮累计输入 Token，新版比旧版少约 12.5%。其中包含重复上下文。','平均每轮未缓存输入 Token，新版比旧版多约 0.7%，基本持平。无法据此推算订阅额度。','平均每轮输出 Token。追加组包含前一轮工作，篇幅本身无法衡量质量。'][j]
}
showData(0)
buttons5('round',['第一轮','第二轮'],i=>{rd=i;refresh5()})
buttons5('topic',['六册设计','研读方案'],i=>{task5=i?'plan':'experience';refresh5()})
buttons5('comparegroups',['原生 vs 新版','旧版 vs 新版','追加 vs 新版'],i=>{vs=[0,1,3][i];refresh5()})
function refresh5(){
 press('round',rd);press('topic',+(task5==='plan'));press('comparegroups',[0,1,3].indexOf(vs))
 $('prompt5').textContent=isEN()?(task5==='plan'?'One new document a day, a thousand older ones, 60 seconds to a verifiable finding. Would three researchers help when units have already been truncated?':'How can a visitor understand the books on a first visit and take home Markdown and templates?'):task5==='plan'?'题意　每天新增一份资料，旧库千份，首条可核实结论等 60 秒。已有单位截断，是否值得拆成三位研究员？限定使用已有订阅，资料留本机。':'题意　怎样让同行初次到访就能读懂六册工程手记，并带走可复用的 Markdown 和模板？'
 $('answers').replaceChildren()
 for(const i of [vs,2]){
 const r=bundle.records[i*2+rd],e=document.createElement('article')
 e.innerHTML='<h3>'+('ABCD'[i])+'　'+(isEN()?['Baseline','Previous','Revised','Extra pass'][i]:groups[i])+'<small>'+r.sec.toFixed(2)+(isEN()?' s':' 秒')+'</small></h3><p></p>'
 const txt=r[task5],body=e.querySelector('p');
 const match=task5==='experience'?/恢复位置和焦点|失败原地重试|可随时改选|直达链接|失败可重试|不抢焦点|恢复焦点|失败保留|原地重试|键盘聚焦/g:/重算受影响资料|重算受影响[^，。]{0,8}|新增或变化|反证|独立复核|串行模型|重算旧[^，。]{0,8}/g;
 let start=0;for(const m of txt.matchAll(match)){body.append(txt.slice(start,m.index));const tag=document.createElement('mark');tag.textContent=m[0];body.append(tag);start=m.index+m[0].length}body.append(txt.slice(start));$('answers').append(e)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-compare],[data-quote]');if(!b)return;
 if(deskVisible){cancelHand();settleOpen();stopTurn()}
 b.focus({preventScroll:true});
 document.documentElement.classList.add('inlib');
 if(b.dataset.quote!=null){
 const t=quotes[+b.dataset.quote],f=bundle.texts.findIndex(d=>d.includes(t));
 lib.showModal();fileSelect(f);let pos=plain.value.indexOf(t)
 const probe=plain.cloneNode(false);probe.removeAttribute('id');probe.className='probe';probe.setAttribute('aria-hidden','true')
 probe.style.cssText='position:absolute;visibility:hidden;height:0;min-height:0;flex:none;width:'+plain.offsetWidth+'px;'
 for(let k of ['font','lineHeight','padding','border','letterSpacing','whiteSpace','overflowWrap','wordBreak'])probe.style[k]=getComputedStyle(plain)[k];
 lib.append(probe);probe.value=plain.value.slice(0,pos+t.length);let y=probe.scrollHeight;probe.remove();
 plain.focus({preventScroll:true});plain.setSelectionRange(pos,pos+t.length);
 plain.scrollTop=Math.max(0,y-plain.clientHeight*.68);
 $('report').textContent=isEN()?'Quote selected. Press ⌘C or Ctrl+C for the quote, or Copy file for the whole document.':'已选中书中引文。按 ⌘C 或 Ctrl+C 只复制选段，点「复制本篇」带走全文。'
 }else{
 task5=b.dataset.compare;rd=+(b.dataset.round||0);vs=+(b.dataset.group||1);
 refresh5();viewer.showModal();viewer.scrollTop=0;$('exitView').focus({preventScroll:true})
 }
})
$('exitView').onclick=()=>viewer.close()
viewer.onclose=()=>document.documentElement.classList.remove('inlib')
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}}
