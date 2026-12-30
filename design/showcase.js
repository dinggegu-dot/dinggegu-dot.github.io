// 作品与设计目录共享同一个页面、动效时钟和返回历史。
window.NotesWorks = (() => {
  'use strict';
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

  const drawings = [
    'M5 17V6Q5 3 9 3H15Q19 3 19 6V17Q19 19 17 19H7Q5 19 5 17ZM5 12H19M12 6V12M5 6H19M8 15H9M15 15H16M9 19L6 22M15 19L18 22',
    'M3 4H21V18H3ZM3 15L9 9L15 15M13 13L16 10L21 15M16 7H17M6 21H18',
    'M2 5L10 3V19L2 21ZM14 3L22 5V21L14 19ZM5 9L7 8.5V13L5 13.5ZM17 8.5L19 9V13.5L17 13Z',
    'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20M5 9H8M16 9H19',
    'M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16ZM9 8H15M12 5V11',
    'M2 15H22M5 19H19M7 15A5 5 0 0 1 17 15M12 3V6M4 6L6 8M20 6L18 8M2 11L3 11.5M22 11L21 11.5',
    'M3 4H21V9H3ZM5 9V20H19V9M9 13H15',
    'M4 9A9 9 0 1 1 4 16M2 5L4 9L8 7M10 8V16L16 12Z'
  ];
  const inks = ['#405e70','#466958','#9b5344','#88652e','#905448','#805f30','#4a695b','#445e78'];
  const group = i => Math.min(i, 2);
  const index = id => Math.max(0,cases.findIndex(c => c.id === id));
  const face = content => `<span data-press-face>${content}</span>`;
  const icon = path => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
  // 只在当前页面生命周期内记住原型进度。路由只携带作品名。
  const progress = [];
  let english = false, wide = false;
  try { english = localStorage.getItem('dg_lang') === 'en'; } catch {}
  const text = pair => pair[Number(english)];

  function markup() {
    const labels = cases.map((item,i) => `<button class="segment" type="button">${face(icon(drawings[i])+'<span>'+text(item.name)+'</span>')}</button>`);
    return `<section id="portfolio" class="frontSection" aria-labelledby="portfolio-title">
      <div class="works-heading">
        <h2 id="portfolio-title" tabindex="-1">交互作品</h2>
        <span lang="en">Interaction Studies</span>
        <button id="portfolio-language" data-feel="line">${face('<span></span>')}</button>
      </div>
      <div class="works-strip"><div id="portfolio-switcher" class="flow-rail">${labels.join('')}</div></div>
      <div class="works-sheet">
        <div class="works-intro">
          <div class="works-index"><span id="portfolio-serial"></span> / 08 <i></i> <span id="portfolio-theme"></span></div>
          <h3 id="portfolio-name" aria-live="polite"></h3>
          <p id="portfolio-caption"></p>
        </div>
        <div class="works-live">
          <div class="works-frame">
            <div id="portfolio-stage">
              ${['coast.html?v=3','album.html?v=3','legacy.html?v=4'].map(file => `<div class="works-scene" data-file="../${file}"></div>`).join('')}
            </div>
          </div>
        </div>
        <div class="works-notes">
          <h4 id="portfolio-point"></h4>
          <p id="portfolio-reason"></p>
          <div class="works-actions">
            <a id="portfolio-detail" data-feel="line">${face('<span></span> ↗')}</a>
            <button id="portfolio-next" data-feel="quiet">${face('<span></span> →')}</button>
          </div>
        </div>
        <div id="portfolio-size" class="flow-rail">
          <button class="segment">${face(icon('M7 2H17V22H7ZM11 19H13')+'<span></span>')}</button>
          <button class="segment">${face(icon('M2 4H22V18H2ZM12 18V21M8 21H16')+'<span></span>')}</button>
        </div>
      </div>
    </section>`;
  }

  function mount({flow,reserve,start,restore,selected,quiet}) {
    const root = document.getElementById('portfolio');
    const $ = id => root.querySelector('#portfolio-' + id);
    const studies = [...$('stage').children], buttons = [...$('switcher').children];
    const sizes = [...$('size').children], entry = document.querySelector('#hero .seeWorks');
    const requested = new URLSearchParams(location.search).get('riders');
    const riders = /^[1-6]$/.test(requested) ? Number(requested) : 2;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = index(start);
    const serial = flow.counter($('serial'), active+1, {places:2,format:n=>String(n).padStart(2,'0'),lead:18});
    const deck = flow.deck($('stage'),studies,group(active),{distance:46,frequency:17,effect:'paper',travel:.24});
    const rail = flow.rail($('switcher'),active,i=>select(i),{label:'切换交互作品',drag:matchMedia('(min-width:1101px) and (pointer:fine)').matches,radius:6});
    const behavior = () => quiet() || reduced.matches ? 'instant' : 'smooth';
    function resize(value) {
      wide = !!value;
      root.classList.toggle('is-wide',wide);
    }
    resize(wide);
    root.toggleAttribute('data-still',quiet());
    flow.rail($('size'),Number(wide),value=>{
      resize(value);
      flow.kit.play($('stage'),[{opacity:.45,translate:'0 6px'},{opacity:1,translate:'0 0'}],260);
      if (root.getBoundingClientRect().top < 0) reveal(true,false);
    },{label:'预览尺寸',radius:6,drag:true});

    function reveal(smooth,focus = true) {
      if (focus) $('title').focus({preventScroll:true});
      root.scrollIntoView({block:'start',behavior:smooth?behavior():'instant'});
    }
    function track(instant) {
      const bar = $('switcher').parentElement;
      const rect = buttons[active].getBoundingClientRect(), view = bar.getBoundingClientRect();
      if (rect.left < view.left || rect.right > view.right) {
        bar.scrollBy({left:rect.left-view.left+(rect.width-view.width)/2,behavior:instant?'instant':behavior()});
      }
    }
    function label(node, value) {
      node.querySelector('[data-press-face] > span').textContent = value;
    }
    function syncLanguage(frame) {
      const lang = english?'en':'zh-CN';
      if (frame?.contentDocument?.documentElement.lang !== lang) frame?.translateStudy?.(english?'en':'zh');
    }
    function translate() {
      root.lang = english?'en':'zh-CN';
      $('title').textContent = text(['交互作品','Live studies']);
      label($('language'),text(['EN','中文']));
      $('language').ariaLabel = text(['用英文阅读作品说明','中文作品说明']);
      label(sizes[0],text(['手机','Phone']));
      label(sizes[1],text(['宽屏','Wide']));
      label($('next'),text(['下一件','Next']));
      buttons.forEach((b,i)=>label(b,text(cases[i].name)));
      syncLanguage(studies[2].querySelector('iframe'));
      rail.sync();
    }
    function caption(dir = 0) {
      const item = cases[active], title = text(item.name);
      root.style.setProperty('--work-ink',inks[active]);
      entry.href = '#work/'+item.id;
      $('name').textContent = title;
      $('caption').textContent = text(item.guide);
      $('theme').textContent = text(item.theme);
      $('point').textContent = text(item.point);
      $('reason').textContent = text(item.reason);
      $('next').ariaLabel = text(['下一件，','Next, '])+text(cases[(active+1)%cases.length].name);
      $('detail').href = '#item/'+item.ref;
      label($('detail'),text(['看手记 · ','Read · '])+text(item.theme));
      serial.set(active+1);
      if (dir) {
        for (const node of [$('name'),$('caption'),$('point'),$('reason')]) {
          flow.kit.play(node,[{opacity:.18,translate:dir*12+'px 0'},{opacity:1,translate:'0 0'}],285);
        }
      }
      track(!dir);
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
      frame.studyQuiet = quiet();
      if (!page) frame.dingeSeed = progress[0] || { quantity:riders };
      if (page === 1) frame.albumSeed = progress[1];
      if (page === 2) frame.craftSeed = progress[2];
      frame.caseKey = item.key;
      frame.chooseCase = key => {
        const next = cases.findIndex(c => c.key === key);
        if (next < 0 || group(active) !== page) return;
        select(next);
        buttons[next].focus({preventScroll:true});
        reveal(true);
      };
      scene.classList.add('pending');
      scene.dataset.message = text(['正在打开','Opening']) + ' · ' + frame.title;
      scene.setAttribute('aria-busy','true');
      // 图片可能比脚本晚到。控件可用后立即测量，避免等所有原片下载完才显示底栏。
      let connected = false;
      frame.studyReady = () => {
        if (connected || !frame.isConnected) return;
        connected = true;
        const doc = frame.contentDocument;
        scene.classList.remove('pending');
        scene.removeAttribute('aria-busy');
        const content = doc?.querySelector('main');
        if (!content || (page === 2 ? !frame.present : !content.hasAttribute('data-dg-ui'))) {
          const fallback = document.createElement('a');
          fallback.href = page === 2 ? '../../#' + frame.caseKey : scene.dataset.file;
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
        const observer = new ResizeObserver(frame.measure);
        observer.observe(content);
        reserve(() => { observer.disconnect(); cancelAnimationFrame(scheduled); });
        if (page === 2) syncLanguage(frame);
        frame.measure();
      };
      frame.addEventListener('load', frame.studyReady, {once:true});
      frame.src = scene.dataset.file;
      scene.classList.remove('failed');
      scene.replaceChildren(frame);
    }

    function select(i) {
      if (i === active) return;
      const old = active, dir = Math.sign(i-old);
      if (old === 7) studies[2].querySelector('iframe')?.pauseStudy?.();
      active = i;
      rail.select(i);
      deck.select(group(i),dir);
      present(i);
      caption(dir);
      selected(cases[i].id);
    }

    // 从图版下沿点选时把舞台带进视口，方向键切换仍保留在作品条上。
    $('switcher').onclick = event => {
      if (event.defaultPrevented || !event.target.closest('button')) return;
      if (location.hash !== '#work/'+cases[active].id) selected(cases[active].id);
      if ($('stage').getBoundingClientRect().top > innerHeight * .52) reveal(true,false);
    };
    $('next').onclick = () => {
      select((active+1) % cases.length);
      if ($('title').getBoundingClientRect().top < 0 || wide || matchMedia('(max-width:900px)').matches) reveal(true);
    };
    $('language').onclick = () => {
      english = !english;
      translate();
      caption();
      present(active);
    };
    const pause = () => studies[2].querySelector('iframe')?.pauseStudy?.();
    window.addEventListener('pagehide',pause);
    reserve(() => {
      pause();
      window.removeEventListener('pagehide',pause);
      studies.forEach((scene,i) => {
        const frame = scene.querySelector('iframe');
        const state = frame?.dingeSnapshot || frame?.albumSnapshot || frame?.snapshotStudy?.();
        if (state) progress[i] = structuredClone(state);
      });
    });
    translate();
    caption();
    present(active);
    // 先为首个场景占位，再按链接定位，避免浏览器把下方目录当作滚动锚点。
    deck.sync(true);
    if (start && !restore) {
      const request = requestAnimationFrame(() => reveal(false));
      reserve(() => cancelAnimationFrame(request));
    }
    return id => {
      if (index(id) === active) selected(cases[active].id);
      else select(index(id));
      reveal(true);
    };
  }
  return {markup,mount};
})();
