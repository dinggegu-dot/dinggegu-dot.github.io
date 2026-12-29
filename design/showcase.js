/* 同一页串联两个产品原型和原站六件作品。只在首次选中时装入对应场景。 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const i18n = window.PortfolioI18n;
  const text = pair => pair[Number(i18n.isEn())];
  const labels = {
    home:['个人主页','Portfolio'], system:['设计系统','System'], count:['24 项','24 notes'],
    title:['界面手记','Interface Notes'], edition:['八件交互作品','Eight live studies'],
    work:['顾丁阁 · UI 设计与前端实现','UI design & development by Dingge Gu'],
    next:['下一件','Next'], choice:['设计取舍','Design decision'], library:['设计系统','Design system'],
    more:['24 项设计手记，可调参数、看代码。','24 interactive notes with controls and code, in Chinese.'],
    basics:['设计基础','Foundations'], components:['组件','Components'], motion:['动效','Motion'],
    patterns:['交互案例','Patterns'], original:['原版摄影交互','Original studies']
  };
  const cases = [
    {
      id:'coast', name:['海岸电车','Railway'], ref:'digits', theme:['数字滚动','Rolling numbers'],
      guide:['选一站，换个班次，看看票面上的海。','Choose a stop and a departure. Watch the sea change on your ticket.'],
      point:['换班次，票价要动吗？','Should a new departure change the fare?'],
      reason:['同一站的票价固定。换班次时，海面变色，到达时间随之更新。多带一位朋友，人数和合计才一起滚动，车票下也多了一层纸。',
        'The fare depends on distance and party size. A new departure changes the light and arrival time. Tap + to add a rider. The total rolls up and another ticket slips into the stack.']
    },
    {
      id:'album', name:['印相室','Print lab'], ref:'switch', theme:['开关','Switches'],
      guide:['给一张底片调曝光，换张再切回来。','Adjust exposure in 显影, then switch prints and come back.'],
      point:['换了底片，哪些设置该留下？','What belongs to a single print?'],
      reason:['每张底片各自记住曝光和颗粒。纸张大小与印量跟着整笔订单走。回到选片时，可以比较不同底片，又不用重新填写印量。四幅底片均为 AI 插图。',
        'Exposure and grain belong to each image. Paper size and quantity belong to the order. You can compare all four AI illustrations without entering the order twice.']
    },
    {
      id:'gallery', key:'craft', name:['布展','Gallery'], ref:'transfer', theme:['加入与移除','Moving objects'],
      guide:['把底片挂上墙，试试「用首幅做封面」。','Hang a print and try “Make a cover”.'],
      point:['墙上的第一幅，接着做封面。','A print leaves the wall for a book.'],
      reason:['相片上墙时，展墙的占用宽度随之更新。选好顺序，再按「用首幅做封面」，排在最前面的照片就会落到下一件作品的书上。',
        'The wall measurement follows the framed prints. When you make a cover, the first picture travels to the book in the next study.']
    },
    {
      id:'folio', key:'craft-folio', name:['制册','Folio'], ref:'preview', theme:['试看与确认','Preview and commit'],
      guide:['把一张相片拖到书上，再换成满版。','Drag a photo onto the book, then switch to Full.'],
      point:['换版式，主角留在原处。','Keep the photograph in view.'],
      reason:['把照片放上书，试着在横幅、方幅和满版之间切换。同一张照片留在书面上，边缘慢慢收放，便于比较裁切后还留下了哪些细节。',
        'The print stays on the book while its frame changes. Compare the edges of the same picture across wide, square and full-bleed covers.']
    },
    {
      id:'collect', key:'craft-button', name:['收藏','Collect'], ref:'button', theme:['按钮','Buttons'],
      guide:['圈选两张底片，收进选集，再撤销。','Select two prints, file them with 收进选集, then undo.'],
      point:['圈选和收好，分成两步。','A selection is still a draft.'],
      reason:['红圈标出正在考虑的底片，按钮写明这次要收几张。确认后相片才进入选集。撤销时，之前圈好的底片还在，可以改一张再收。',
        'The marks and button count show what is about to move. The folder changes only after confirmation. Undo restores the draft so a single choice can be corrected.']
    },
    {
      id:'daylight', key:'craft-drag', name:['日照','Daylight'], ref:'range', theme:['滑杆','Sliders'],
      guide:['拖动太阳，再把骑行换成步行。','Move the sun, then switch from 骑行 (bike) to 步行 (walk).'],
      point:['想赶上日落，几点出发？','When should I leave for sunset?'],
      reason:['先选希望到达湖边的时间，再换交通方式。机位的光线保持在选定的那一刻，出发时间按路程倒推。天色和耗时均为演示数据。',
        'Choose the light you want at the lake. Changing transport recalculates departure while keeping arrival fixed. Light and travel times are illustrative.']
    },
    {
      id:'archive', key:'craft-space', name:['档案','Files'], ref:'curve', theme:['回弹与接管','Spring motion'],
      guide:['向上抽出一份项目档案，或直接点开。','Pull a project folder upwards, or tap it.'],
      point:['抽到一半，松手会怎样？','What if you let go halfway?'],
      reason:['档案跟着手指抬起。抽得不够远，它就回到原位。打开之后可以收回，也可以进入对应的 AI 产品，看完整工作流。',
        'A folder follows your hand and settles back if released early. Open it to read a brief, return it, or go straight to the product workflow.']
    },
    {
      id:'review', key:'craft-play', name:['回放','Replay'], ref:'timing', theme:['拖动与折返','Scrubbing'],
      guide:['选一段演示，拖动起点，反复看这几秒。','Pick a chapter and trim its start to study a short sequence.'],
      point:['让人看清操作发生的那一秒。','Find the moment an action happens.'],
      reason:['章节先给出一段范围。拖动两端确定想看的几秒，再用小步进微调。回放保持原速，离开这件作品时暂停。',
        'A chapter sets the first range. Adjust the ends in small increments to see one action again at its original speed. Playback pauses when you leave.']
    }
  ];
  const studies = [...document.querySelectorAll('.study')];
  const buttons = [...$('switcher').querySelectorAll('button')];
  const chapters = [...document.querySelectorAll('a[href^="library/"]')];
  const group = i => Math.min(i, 2);
  const fromHash = () => Math.max(0, cases.findIndex(item => '#' + item.id === location.hash));
  const requested = new URLSearchParams(location.search).get('riders');
  const riders = /^[1-6]$/.test(requested) ? Number(requested) : 2;
  let active = fromHash();
  const ui = DingeUI.mount($('notes'));
  const serial = ui.counter('#serial', active + 1, {places:2, format:n => String(n).padStart(2,'0')});
  const cue = ui.label('#caption', '', {frequency:21,distance:7,blur:.7});
  const rail = ui.rail('#switcher', active, i => select(i), {label:'交互作品'});
  const deck = ui.deck('#stage', group(active), {distance:42, frequency:17, effect:'fade'});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function translate() {
    document.documentElement.lang = i18n.isEn() ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = text(labels[el.dataset.t]); });
    $('language').firstElementChild.textContent = text(['EN','中文']);
    $('language').setAttribute('aria-label', text(['Switch to English','切换到中文']));
    $('switcher').setAttribute('aria-label', text(['八件交互作品','Eight interactive studies']));
    buttons.forEach((b,i) => { b.querySelector('[data-press-face]').textContent = text(cases[i].name); });
    requestAnimationFrame(rail.sync);
  }
  function caption(direction = 0) {
    const item = cases[active], title = text(item.name);
    document.title = title + ' · ' + text(['界面手记 · 顾丁阁','Interface Notes · Dingge Gu']);
    cue.set(text(item.guide), direction, !direction);
    $('point').textContent = text(item.point);
    $('reason').textContent = text(item.reason);
    $('next').setAttribute('aria-label', text(['下一件，','Next, ']) + text(cases[(active + 1) % cases.length].name));
    $('detail-link').href = 'library/#item/' + item.ref;
    // 目录内可以继续翻页。返回时用稳定的作品标识定位，不依赖浏览器后退次数。
    for (const a of chapters) {
      a.search = active ? '?from=' + item.id : '';
    }
    $('study-link').textContent = text(['看设计手记 · ','Read the note · ']) + text(item.theme);
    serial.set(active + 1);
  }
  function present(i) {
    const page = group(i), scene = studies[page], item = cases[i];
    let frame = scene.querySelector('iframe');
    if (frame) {
      frame.title = text(item.name);
      frame.caseKey = item.key;
      frame.present?.(item.key);
      frame.measure?.();
      return;
    }
    frame = document.createElement('iframe');
    frame.title = text(item.name);
    if (!page) frame.dingeSeed = { quantity:riders };
    frame.caseKey = item.key;
    frame.chooseCase = key => {
      const next = cases.findIndex(c => c.key === key);
      if (next < 0 || group(active) !== page) return;
      select(next);
      buttons[next].focus({preventScroll:true});
      $('guide').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
    };
    scene.classList.add('pending');
    scene.dataset.message = text(['正在打开','Opening']) + ' · ' + frame.title;
    scene.setAttribute('aria-busy','true');
    // 图片可能比脚本晚到。控件可用后立即测量，避免等所有原片下载完才显示底栏。
    let connected = false;
    frame.studyReady = () => {
      if (connected) return;
      connected = true;
      const doc = frame.contentDocument;
      scene.classList.remove('pending');
      scene.removeAttribute('aria-busy');
      const content = doc?.querySelector('main');
      if (!content || (page === 2 ? !frame.present : !content.hasAttribute('data-dg-ui'))) {
        const fallback = document.createElement('a');
        fallback.href = page === 2 ? '../#' + frame.caseKey : scene.dataset.file;
        fallback.textContent = text(['单独打开这件作品 ↗','Open the study separately ↗']);
        scene.classList.add('failed');
        scene.replaceChildren(fallback);
        return;
      }
      // 只测量文档主体，不用窗口高度回写自身。隐藏的场景保留最后的有效高度。
      let scheduled = 0;
      frame.measure = () => {
        if (scheduled) return;
        scheduled = requestAnimationFrame(() => {
          scheduled = 0;
          const height = Math.ceil(content.getBoundingClientRect().height);
          if (height > 0 && frame.offsetHeight !== height) frame.style.height = height + 'px';
        });
      };
      new ResizeObserver(frame.measure).observe(content);
      frame.measure();
    };
    frame.addEventListener('load', frame.studyReady, {once:true});
    frame.src = scene.dataset.file;
    scene.classList.remove('failed');
    scene.replaceChildren(frame);
  }
  function select(i, write = true) {
    if (active === i) return;
    const old = active;
    if (old === 7) studies[2].querySelector('iframe')?.pauseStudy?.();
    active = i;
    rail.select(i);
    deck.select(group(i), Math.sign(i - old));
    present(i);
    caption(Math.sign(i - old));
    if (write) {
      const query = !i && riders !== 2 ? '?riders=' + riders : '';
      history.replaceState(null, '', location.pathname + query + '#' + cases[i].id);
    }
  }
  $('next').addEventListener('click', () => select((active + 1) % cases.length));
  $('language').addEventListener('click', () => {
    i18n.toggleLang();
    translate();
    caption();
    const legacy = studies[2].querySelector('iframe');
    legacy?.translateStudy?.(i18n.getLang());
    present(active);
  });
  window.addEventListener('hashchange', () => select(fromHash(), false));
  window.addEventListener('pagehide', () => studies[2].querySelector('iframe')?.pauseStudy?.());
  translate();
  caption();
  present(active);
})();
