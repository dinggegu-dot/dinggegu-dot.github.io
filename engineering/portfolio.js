'use strict';

// 导览跟随个人站语言。书页、可复制的原文和实验答卷保持第五版原样。
const labels = {
  'title': 'Engineering judgment for AI · Field notes · Dingge Gu',
  'nav [data-go="0:2"]': 'Principles',
  'nav [href="#index"]': 'Skills',
  'nav [data-go="0:8"]': 'Case study',
  'nav [href="#study"]': 'Results',
  'nav [href="#essays"]': 'Photo lab',
  '#language': '中',
  '.intro .eyebrow': 'ENGINEERING WITH AI　 /　FIELD NOTES',
  'h1': 'Engineering<br>judgment for <em>AI</em>',
  '.intro p': 'How can AI notice the questions I don’t yet know to ask?',
  '.intro p + p': 'Explore eight principles, one AGENTS.md and five skills through a mobile photo exhibition. The six books and original responses are in Chinese. Both photo essays are available in English.',
  '.intro .primary span': 'Read in Chinese',
  '#source': 'Source files <i>↗</i>',
  'figcaption span': 'Tap a spine or drag it left',
  '#index .eyebrow': 'CONTENTS　 /　01–05',
  '#index h2': 'One brief,<br> five skills.',
  '#index p': 'Each volume follows a design decision back to the instructions behind it. Follow the cross-references to see where the next skill helps.',
  '#study .eyebrow': 'FIELD NOTES　 /　EXPERIMENT',
  '#study h2': 'One brief,<br> four approaches.',
  '#study > div > p': 'We shortened the six core files by 42.4%. All four groups passed the same automated checks twice. Compare their choices and the work involved.',
  '#study .primary': 'Compare answers <i>↗</i>',
  '#study .archiveLink': 'Read the chapter →',
  '#stats summary': 'Method and limits',
  '#stats details p': 'We used gpt-6.3-astra at medium reasoning effort on one machine, offline, without subagents, search or memory. We excluded two baseline runs that picked up old skills. A isolated personal settings. B and C used the previous and revised instructions. D asked B to improve the result 100× in the same session.',
  '#stats details p:nth-of-type(2)': 'Each bar averages two runs including startup and tools. D includes the first run in elapsed time and uses the resumed session’s final token report. Input counts repeated context. File sizes reflect the local originals. We checked text, files, 49,153 Python calls and 151 Node trials per submission.',
  '#stats details p:nth-of-type(3)': 'Run order, machine load and caching may influence these small samples. The written plans were reviewed without blinding. The experiment did not assess production systems, visual quality or maintenance over time.',
  '#essays .eyebrow': 'PHOTO LAB　 /　TWO ESSAYS',
  '#essays h2': 'One photo,<br> two decisions.',
  '#essays p': 'Choose how a friend will see the pictures, then change the cover twice. Which photo will they find when they return?',
  '#essays a:first-child small': '01　/　THINKING',
  '#essays a:first-child b': 'Design for viewing or for choosing?',
  '#essays a:last-child small': '02　/　QUALITY',
  '#essays a:last-child b': 'Does the last cover choice survive?',
  'footer a:first-child': '← Portfolio',
  'footer a:last-child': 'Bookshelf ↑',
  '#libtitle': 'Source files',
  '#one': 'Copy file',
  '#allCopy': 'Copy all six',
  '#download': 'Full ZIP ↓',
  '#readSource': 'Sources',
  '#tocToggle': 'Contents',
  '#motion': 'Less motion',
  '#compTitle': 'Compare original responses',
  '#foot5': 'Light marks highlight phrases in the original answers. The time covers the full task, including the first pass for D. All passed automated checks. The text review was unblinded.'
};
const volumeNames = ['Global rules','Goals','Evidence','Design','Code quality','Interaction'];
const questions = ['Which wait matters?', 'What evidence would change our minds?', 'Who owns this behavior?', 'How do we test “resume where I left off”?', 'Will a visitor recognize where they are?'];
const translations = Object.entries(labels).map(([selector,en]) => {
  const node = document.querySelector(selector);
  return [node, node.innerHTML, en];
});
function languageMode(en) {
  const anchor = [...document.querySelectorAll('main > section')].filter(s => s.getBoundingClientRect().top <= 100).pop();
  const offset = anchor?.getBoundingClientRect().top;
  document.documentElement.lang = en ? 'en' : 'zh-CN';
  for (const [node,zh,english] of translations) node.innerHTML = en ? english : zh;
  $('language').setAttribute('aria-label', en ? '切换至中文' : 'Switch to English');
  all('#catalog button').forEach((b,i)=>{
    b.querySelector('b').textContent = en ? volumeNames[i+1] : volumes[i+1][0];
    b.querySelector('span').textContent = en ? questions[i] : volumes[i+1][4];
  });
  const controls = [
    ['metrics', ['耗时','累计输入','未缓存输入','输出'], ['Time','Input','Uncached','Output']],
    ['round', ['第一轮','第二轮'], ['Run 1','Run 2']],
    ['topic', ['六册设计','研读方案'], ['Bookshelf','Research']],
    ['comparegroups', ['原生 vs 新版','旧版 vs 新版','追加 vs 新版'], ['A vs C','B vs C','D vs C']],
    ['libnav', volumes.map(v=>v[0]), volumeNames]
  ];
  for(const [id,zh,english] of controls) all('button',$(id)).forEach((b,i)=>b.textContent=(en?english:zh)[i]);
  all('.measure span').forEach((node,i)=>node.textContent='ABCD'[i]+'　'+(en?['Baseline','Previous','Revised','Extra pass'][i]:groups[i]));
  showData(all('button',$('metrics')).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  restScene();
  if(anchor) window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'});
}
let useEnglish=false;
try {useEnglish=localStorage.getItem('dg_lang')==='en'} catch {}
languageMode(useEnglish);
$('language').onclick=()=>{
  useEnglish=!useEnglish;
  languageMode(useEnglish);
  try {localStorage.setItem('dg_lang',useEnglish?'en':'zh')} catch {}
};
