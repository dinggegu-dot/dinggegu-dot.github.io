'use strict';
const find = selector => document.querySelector(selector);
const language = find('#language');
const kits = [...document.querySelectorAll('.kit')];
const qualityButtons = document.querySelectorAll('#quality .choices button');
let english = false;
let copyAttempt = 0;
const text = (zh, en) => english ? en : zh;

// 只模拟同一位编辑在一次会话中的选择。序号在选片时确定，送达时不变。
const river = { seq: 1, photo: '2867', zh: '河谷', en: 'River' };
const mountain = { seq: 2, photo: '3192', zh: '雪山', en: 'Mountain' };
function reopenAlbum(deliveries, checkVersion) {
  let cover;
  for (const choice of deliveries) {
    if (!checkVersion || !cover || choice.seq > cover.seq) cover = choice;
  }
  return cover;
}

function renderCovers() {
  const late = qualityButtons[1].getAttribute('aria-pressed') === 'true';
  const deliveries = late ? [mountain, river] : [river, mountain];
  const label = item => text(item.zh, item.en);
  find('.arrival').textContent = text('送达顺序　', 'Delivery order   ') +
    deliveries.map(item => item.seq + ' · ' + label(item)).join(' → ');
  document.querySelectorAll('.results figure').forEach((figure, index) => {
    const cover = reopenAlbum(deliveries, index === 1);
    const img = figure.querySelector('img');
    const correct = cover === mountain;
    img.src = '../thumbs/DSCF' + cover.photo + '.jpg';
    img.alt = label(cover);
    figure.classList.toggle('wrong', !correct);
    figure.querySelector('output').textContent = label(cover) + (correct
      ? text(' · 符合选择', ' · Correct') : text(' · 旧选择覆盖', ' · Outdated'));
  });
}

document.querySelectorAll('article .lab').forEach(lab => {
  const buttons = lab.querySelectorAll('.choices button');
  buttons.forEach((button, choice) => {
    button.onclick = () => {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === choice)));
      lab.querySelectorAll('.answer > div').forEach((d, i) => d.hidden = i !== choice);
      if (lab.closest('#quality')) renderCovers();
    };
  });
});

function selectedText(kit) {
  return kit.querySelector(text('pre[lang=zh]', 'pre[lang=en]'));
}
function setLanguage(en) {
  english = en;
  document.documentElement.lang = text('zh-CN', 'en');
  document.title = text('为什么我总让 AI「优化 100 倍」？ · 工程手记 · 顾丁阁',
    'Why did I keep asking AI to make it 100× better? · Field Notes · Dingge Gu');
  language.textContent = text('EN', '中');
  language.setAttribute('aria-label', text('Switch to English', '切换至中文'));
  copyAttempt++;
  renderCovers();
  for (const kit of kits) {
    kit.querySelector('[role=status]').textContent = '';
    kit.querySelector('a').href = 'data:text/markdown;charset=utf-8,' +
      encodeURIComponent(selectedText(kit).textContent + '\n');
  }
}
try { english = localStorage.getItem('dg_lang') === 'en'; } catch {}
setLanguage(english);
language.onclick = () => {
  const anchor = [...document.querySelectorAll('.cover,.contents,.intro,article,.lab,.kit,.end')]
    .filter(node => node.getBoundingClientRect().top <= 100).pop();
  const offset = anchor?.getBoundingClientRect().top;
  setLanguage(!english);
  if (anchor) window.scrollBy({top:anchor.getBoundingClientRect().top - offset, behavior:'instant'});
  try { localStorage.setItem('dg_lang', text('zh', 'en')); } catch {}
};

for (const kit of kits) {
  const statusLine = kit.querySelector('[role=status]');
  kit.querySelector('.copy').onclick = async () => {
    const attempt = ++copyAttempt;
    const source = selectedText(kit);
    statusLine.textContent = '';
    try {
      await navigator.clipboard.writeText(source.textContent);
      if (attempt === copyAttempt) statusLine.textContent = text('已复制全文', 'Copied');
    } catch {
      if (attempt !== copyAttempt) return;
      kit.querySelector('details').open = true;
      window.getSelection().selectAllChildren(source);
      statusLine.textContent = text('请手动复制选中文字', 'Copy the selected text');
      source.scrollIntoView({block:'center'});
    }
  };
}
document.querySelectorAll('a, button, summary').forEach(el => {
  el.dataset.feel = el.matches('button') ? 'quiet' : 'line';
});
window.MotionKit?.contact(document.body);
