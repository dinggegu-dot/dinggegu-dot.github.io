/* 主站 · 首页 AI 优先舞台、惰性图层加载、常驻导航、独立 #outlook 专题、来源感知返回与中英双语同步。 */
(() => {
  const { works, photos, profile, macroOutlook2027, macroOutlooks2027, photoSrc, thumbSrc } = window.YUGUANG_DATA;
  const OUTLOOKS = Array.isArray(macroOutlooks2027) && macroOutlooks2027.length ? macroOutlooks2027 : [macroOutlook2027];
  const I18n = window.PortfolioI18n;
  const Color = window.Daylight;
  const $ = id => document.getElementById(id);
  const q = (sel, root = document) => root.querySelector(sel);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const num = n => String(n).padStart(2, '0');
  const wrap = i => (i + works.length) % works.length;
  const isPhoto = i => works[i]?.kind === 'photo';
  const isProduct = i => works[i]?.kind === 'product';
  const isFinder = i => works[i]?.kind === 'finder';
  const PHOTO_INDICES = works.map((w, i) => (w.kind === 'photo' ? i : -1)).filter(i => i >= 0);
  const FIRST_PHOTO_IDX = PHOTO_INDICES[0] ?? 4;
  const FINDER_IDX = works.findIndex(w => w.kind === 'finder');
  const DEFAULT_HOME_IDX = FIRST_PHOTO_IDX; // 先看雪山，选中作品后再加载项目封面。

  const home = $('home');
  const screenEl = $('screen');
  const listEl = $('list');
  const surface = $('surface');
  const printEl = $('print');
  const negativeImg = $('negative');
  const printShadow = $('print-shadow');
  const dialog = $('detail');
  const contentEl = $('content');
  const stockEl = $('stock');
  const toastEl = $('toast');

  const reflected = document.createElement('span');
  reflected.className = 'reflection';
  stockEl.append(reflected);
  const followReading = () => {
    const total = dialog.scrollHeight - dialog.clientHeight;
    reflected.style.opacity = reduced.matches || total <= 0 ? '0' : String(.72 * clamp(dialog.scrollTop / total));
  };
  dialog.addEventListener('scroll', followReading, { passive: true });

  const previewToggleBtn = $('preview-toggle');
  const mobileMenu = $('mobile-menu');
  const menuToggleBtn = $('menu-toggle');
  const menuCloseBtn = $('menu-close');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const desktopMotionMedia = matchMedia('(min-width: 761px)');
  const isMotionEligible = () => finePointer.matches && desktopMotionMedia.matches && !reduced.matches;
  const canBlend = CSS.supports('mix-blend-mode', 'plus-lighter');

  const kit = MotionKit.mount(home);
  const controlsKit = MotionKit.mount(document.documentElement);
  const buttonRate = Number(getComputedStyle(document.documentElement).getPropertyValue('--button-rate')) || 0.75;
  controlsKit.setPace(1 / buttonRate);
  let dialogTouchKit = null;

  function bindTouch(scope, targetKit = controlsKit) {
    if (!scope || !targetKit) return;
    scope.querySelectorAll('button, a[href], summary').forEach(el => {
      if (el.dataset.touch !== undefined || el.hasAttribute('data-feel') || el.closest('[data-feel-root]')) return;
      if (el.matches('.item, .wordmark')) el.dataset.squeeze = '.986';
      else if (el.matches('.catalog-card, .plate-frame, .hlist-row, .plate-tile')) el.dataset.squeeze = '.995';
      targetKit.touch(el);
    });
  }

  let current = DEFAULT_HOME_IDX;
  let goal = DEFAULT_HOME_IDX;
  let sourcePhotoWork = FIRST_PHOTO_IDX;
  let originWork = DEFAULT_HOME_IDX;
  let activePage = '';
  let activeOpts = {};
  let albumFrame = 0;
  let worksViewMode = 'grid';
  let activeOutlookId = OUTLOOKS[0]?.id || 'ai';
  let hoverTimer = null;
  let exitDelay = null;
  let dwellCancelTimer = null;
  let motionDwellTimer = null;
  let hoverPreview = false;
  let epoch = 0;
  let lastAimAt = -Infinity;
  let drag = null;
  let pressInfo = null;
  let openingSeq = 0;
  let passage = null;
  let catalogLife = null;
  let playerCleanup = null;
  let sandboxCleanup = null;
  let lastValidDetailFrameUrl = null;
  let cleanupCraft = null;
  let previousFocus = null;
  let morphStartScale = 1.0;

  const urlPreviewParam = new URLSearchParams(location.search).get('preview');
  let savedPreviewPref;
  try { savedPreviewPref = sessionStorage.getItem('yuguang_preview_mode'); } catch {}
  let previewMode = urlPreviewParam === 'static'
    ? 'static'
    : urlPreviewParam === 'motion'
      ? 'motion'
      : (savedPreviewPref === 'static' ? 'static' : 'motion');
  let motionToken = 0;
  let motionAbort = null;

  const navStack = [];
  const routeSnapshots = new Map();
  let lastDetailPlayTime = new Map();
  let suppressHashSync = false;
  let suppressNextPopstate = false;
  let pendingBackRestore = null;
  let historyDepth = 0;
  const startedAtHome = !location.hash || location.hash === '#check';
  try {
    history.replaceState({ yuguangDepth: 0, yuguangHash: location.hash || '' }, '', location.href);
  } catch {}

  function canonicalSnapshotKey(rawHash) {
    const clean = (rawHash || '').replace(/^#/, '').split('?')[0].trim();
    if (clean === 'craft' || clean.startsWith('craft-') || clean.startsWith('note-')) return '#craft';
    if (clean === 'outlook' || clean.startsWith('outlook/')) return '#outlook';
    return clean ? `#${clean}` : '';
  }

  function stepSameKind(idx, dir) {
    const w = works[idx];
    if (!w) return wrap(idx + dir);
    const same = works.filter(item => item.kind === w.kind).map(item => item.id);
    if (same.length <= 1) return idx;
    const pos = same.indexOf(idx);
    return same[(pos + dir + same.length) % same.length];
  }

  let layers = [];
  let rows = [];
  let plateFrames = [];
  let finderAnchorBox = null;
  let rowCenters = [];
  let layerReadyMap = new Map();
  let photoPushes = [];
  let mix = works.map((_, i) => (i === current ? 1 : 0));
  let viewW = innerWidth;
  let viewH = innerHeight;

  function sourcePhotoId() {
    return works[sourcePhotoWork].pics[0];
  }
  function finderSheetIds() {
    const first = sourcePhotoId();
    return [first, ...[3567, 3458, 3108, 3615, 3780, 3536].filter(id => id !== first)].slice(0, 6);
  }
  const workPalette = i => isPhoto(i) ? (i - FIRST_PHOTO_IDX) * .5 : isFinder(i) ? .35 : i;

  // 惰性按需加载单个图层图片（首屏仅解码默认作品，彻底消除 8.2MB 并发请求风暴）
  function ensureLayerLoaded(i) {
    if (layerReadyMap.has(i)) return layerReadyMap.get(i);
    const layer = layers[i];
    if (!layer) return Promise.resolve();
    const sources = [...layer.querySelectorAll('source[data-srcset]')];
    sources.forEach(s => {
      s.setAttribute('srcset', s.dataset.srcset);
      s.removeAttribute('data-srcset');
    });
    const imgs = [...layer.querySelectorAll('img[data-src], .cover, .plate-screen img, .finder-hits img')];
    const uniqueImgs = [...new Set(imgs)];
    uniqueImgs.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
    });
    const p = Promise.all(uniqueImgs.map(img => img.decode().catch(() => false)));
    layerReadyMap.set(i, p);
    return p;
  }

  function buildCoverPlateHTML(rawWork, eager) {
    const w = I18n.work(rawWork);
    if (w.kind === 'finder') {
      const ids = finderSheetIds();
      return `
        <div class="plate-frame finder-mount" data-open-work="${w.id}" role="button" tabindex="-1" aria-label="${w.title}">
          <div class="finder-body">
            <div class="finder-query"><span class="fq-text">${I18n.isEn() ? 'Cabin · Swan · Red' : '木屋　·　飞鸟　·　红色'}</span><span>${photos.length} ${I18n.isEn() ? 'plates' : '张照片'}</span></div>
            <div class="finder-hits">
              ${ids.map((id, idx) => `<img class="${idx === 0 ? 'anchor' : ''}" ${eager ? `src="${thumbSrc(id)}"` : `data-src="${thumbSrc(id)}"`} alt="" decoding="async">`).join('')}
            </div>
          </div>
          <div class="mobile-plate-copy">
            <div class="mp-head"><strong>${w.mobileTitle || w.shortTitle}</strong><span>${I18n.t('home.findPhotos')}</span></div>
            <p>${w.lead || w.desc}</p>
          </div>
        </div>
        <div class="preview-caption">
          <span class="cap-left"><em>${num(w.id + 1)}</em><strong>${w.title}</strong><i>— ${w.lead || w.desc}</i></span>
          <span class="open-cue">${I18n.t('home.openFinderCue')}</span>
        </div>
      `;
    }
    return `
      <div class="plate-frame product-cover-mount" data-open-work="${w.id}" role="button" tabindex="-1" aria-label="${w.title}">
        <div class="plate-screen">
          <picture>
            <source media="(max-width: 760px)" ${eager ? `srcset="${w.mobileCover}"` : `data-srcset="${w.mobileCover}"`}>
            <img class="cover-img" ${eager ? `src="${w.cover}" fetchpriority="high"` : `data-src="${w.cover}"`} alt="${w.title}" decoding="async">
          </picture>
          <video class="motion-preview-video" data-loop="${w.loop}" muted loop playsinline preload="none" aria-hidden="true"></video>
        </div>
        <div class="mobile-plate-copy">
          <div class="mp-head"><strong>${w.mobileTitle || w.shortTitle}</strong><span>${I18n.t('home.tapEnter')}</span></div>
          <p>${w.lead || w.desc}</p>
        </div>
      </div>
      <div class="preview-caption">
        <span class="cap-left"><em>${num(w.id + 1)}</em><strong>${w.title}</strong><i>— ${w.lead || w.desc}</i></span>
        <span class="open-cue">${w.cardCue || I18n.t('home.openCueDefault')}</span>
      </div>
    `;
  }

  function renderListMarkup() {
    const existingMarker = $('marker');
    listEl.innerHTML = works.map((raw, i) => {
      const w = I18n.work(raw);
      const heading = i === 0
        ? `<h2>${I18n.t('home.secAI')}</h2>`
        : i === FIRST_PHOTO_IDX
          ? `<h2>${I18n.t('home.secPhoto')}</h2>`
          : '';
      // 小屏按原文分隔符换行，保持“257 篇”等词组完整。
      const tagHtml = w.kind === 'product' && w.homeTag
        ? `<small class="item-sub">${w.homeTag.replace(/^(.+?) ([·×]) (.+)$/, '<span>$1 $2</span> <span>$3</span>')}</small>`
        : '';
      return `${heading}<button class="item ${w.kind === 'product' ? 'item-product' : ''}" data-id="${i}"><span class="item-main">${w.shortTitle}<em>, ${w.year}</em></span>${tagHtml}</button>`;
    }).join('');
    const marker = existingMarker || document.createElement('i');
    marker.id = 'marker';
    listEl.append(marker);
    rows = [...listEl.querySelectorAll('.item')];
    rows.forEach((r, k) => r.setAttribute('aria-current', String(k === current)));
    bindListEvents();
    bindTouch(listEl);
  }

  function refreshHomeLanguage() {
    I18n.applyStaticDOM(document);
    endPreview();
    renderListMarkup();
    measureRows();
    cursorSpring.to(rowCenters[current], true);
    layers.forEach((layer, i) => {
      const w = I18n.work(works[i]);
      if (isProduct(i)) {
        const capStrong = q('.cap-left strong', layer);
        const capDesc = q('.cap-left i', layer);
        const cue = q('.open-cue', layer);
        const mpStrong = q('.mp-head strong', layer);
        const mpSpan = q('.mp-head span', layer);
        const mpP = q('.mobile-plate-copy p', layer);
        if (capStrong) capStrong.textContent = w.title;
        if (capDesc) capDesc.textContent = `— ${w.lead || w.desc}`;
        if (cue) cue.textContent = w.cardCue || I18n.t('home.openCueDefault');
        if (mpStrong) mpStrong.textContent = w.mobileTitle || w.shortTitle;
        if (mpSpan) mpSpan.textContent = I18n.t('home.tapEnter');
        if (mpP) mpP.textContent = w.lead || w.desc;
      } else if (isFinder(i)) {
        const qText = q('.fq-text', layer);
        const qCount = q('.finder-query span:last-child', layer);
        const capStrong = q('.cap-left strong', layer);
        const capDesc = q('.cap-left i', layer);
        const cue = q('.open-cue', layer);
        const mpStrong = q('.mp-head strong', layer);
        const mpSpan = q('.mp-head span', layer);
        const mpP = q('.mobile-plate-copy p', layer);
        const frame = q('.plate-frame', layer);
        if (qText) qText.textContent = I18n.isEn() ? 'Cabin · Swan · Red' : '木屋　·　飞鸟　·　红色';
        if (qCount) qCount.textContent = `${photos.length} ${I18n.isEn() ? 'plates' : '张照片'}`;
        if (capStrong) capStrong.textContent = w.title;
        if (capDesc) capDesc.textContent = `— ${w.lead || w.desc}`;
        if (cue) cue.textContent = I18n.t('home.openFinderCue');
        if (mpStrong) mpStrong.textContent = w.mobileTitle || w.shortTitle;
        if (mpSpan) mpSpan.textContent = I18n.t('home.findPhotos');
        if (mpP) mpP.textContent = w.lead || w.desc;
        if (frame) frame.setAttribute('aria-label', w.title);
      }
      if (isProduct(i)) {
        const frame = q('.plate-frame', layer);
        if (frame) frame.setAttribute('aria-label', w.title);
      }
    });
    const curW = I18n.work(works[current]);
    $('open')?.setAttribute('aria-label', `${I18n.t('home.open')} ${curW.title}`);
    updateHintText();
    syncPreviewToggleUI();
    updatePageTitle();
  }

  function updateHintText() {
    const hint = $('hint');
    if (!hint) return;
    $('start').setAttribute('aria-label', I18n.isEn() ? 'Return to Snowmelt' : '回到首页雪山照');
    if (reduced.matches) {
      hint.textContent = isPhoto(current) ? (I18n.isEn() ? 'Open roll' : '点击看整卷') : (I18n.isEn() ? 'Open project' : '点击看详情');
      return;
    }
    hint.textContent = isPhoto(current) ? I18n.t('home.hintPhoto') : I18n.t('home.hintProduct');
  }

  function buildHome() {
    renderListMarkup();

    screenEl.innerHTML = works.map((w, i) => {
      const eager = i === DEFAULT_HOME_IDX;
      if (w.kind === 'photo') {
        const id = w.pics[0];
        return `<div class="layer still" data-work="${i}"><img class="cover" ${eager ? `src="${photoSrc(id)}" fetchpriority="high"` : `data-src="${photoSrc(id)}"`} decoding="async" alt="${w.title}"></div>`;
      }
      if (w.kind === 'finder') {
        return `
          <div class="layer finder-layer" data-work="${i}">
            <div class="preview">${buildCoverPlateHTML(w, eager)}</div>
          </div>
        `;
      }
      return `
        <div class="layer product-layer studio-bg" data-work="${i}" data-slug="${w.slug}">
          <div class="preview">${buildCoverPlateHTML(w, eager)}</div>
        </div>
      `;
    }).join('');

    layers = [...screenEl.querySelectorAll('.layer')];
    plateFrames = layers.map(el => q('.plate-frame', el));

    layers.forEach((layer, i) => {
      if (isProduct(i) || isFinder(i)) {
        const pal = workPalette(i);
        Color.paint(layer, pal);
        if (plateFrames[i]) Color.paint(plateFrames[i], pal);
      }
    });

    photoPushes = layers.map((el, i) => {
      if (!isPhoto(i)) return null;
      const img = q('.cover', el);
      return img.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.024)' }],
        { duration: 4400, easing: 'cubic-bezier(.18,.52,.3,1)', fill: 'both' }
      );
    });

    // 仅立即加载首屏默认作品图层
    ensureLayerLoaded(DEFAULT_HOME_IDX);

    bindTouch(home);
    bindTouch(mobileMenu);
  }

  function bindListEvents() {
    rows.forEach((btn, i) => {
      let inside = false;
      btn.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || dialog.open || drag) return;
        stayHover();
        hoverPreview = !isPhoto(i);
        if (inside) return;
        inside = true;
        if (i !== current) cancelPendingMotionDwell();
        clearTimeout(hoverTimer);
        if (document.activeElement?.matches('.item') && document.activeElement !== btn) {
          document.activeElement.blur();
        }
        cursorSpring.to(rowCenters[i]);
        hoverTimer = setTimeout(() => choose(i), 48);
      });
      btn.addEventListener('pointerleave', () => {
        inside = false;
        clearTimeout(hoverTimer);
        if (!drag) cursorSpring.to(rowCenters[current]);
        scheduleReturn();
      });
      btn.addEventListener('focus', () => {
        if (btn.matches(':focus-visible') && !dialog.open) {
          pinHover();
          choose(i);
        }
      });
      btn.addEventListener('click', e => {
        pinHover();
        // AI 产品在移动端支持 1 次点击直达详情（告别 2 次点击阻力）；摄影项首点预览再点进入
        const shouldOpen = isProduct(i) || (finePointer.matches && e.pointerType !== 'touch') || !e.detail || current === i;
        const handoff = shouldOpen ? captureActivePreviewHandoff(i) : null;
        choose(i);
        if (shouldOpen) {
          openDetail(i, btn, {
            handoffSec: handoff?.sec ?? null,
            handoffFrameUrl: handoff?.frameUrl ?? null
          });
        }
      });
    });
  }

  buildHome();
  I18n.applyStaticDOM(document);

  const markerDot = $('marker');
  function measureRows() {
    rowCenters = rows.map(b => b.offsetTop + b.offsetHeight / 2);
  }
  measureRows();

  const cursorSpring = kit.spring(rowCenters[current], y => {
    const stretch = 1 + Math.min(0.85, Math.abs(cursorSpring.velocity) / 1500);
    markerDot.style.transform = `translate3d(0, ${y - 2}px, 0) scaleY(${stretch})`;
  }, 36, 0.92, 0.06);
  cursorSpring.to(rowCenters[current], true);

  $('number').innerHTML = `<span class="count-mask" aria-hidden="true"><span id="value"></span></span> <i>—</i> ${num(works.length)}`;
  $('value').textContent = num(current + 1);

  // 首页目录只在松手时更换作品。细分线直接跟指，数字只翻到已选中的那一件。
  const guide = document.createElement('div');
  guide.id = 'work-scale';
  guide.tabIndex = 0;
  guide.setAttribute('role', 'slider');
  guide.setAttribute('aria-valuemin', '1');
  guide.setAttribute('aria-valuemax', String(works.length));
  guide.innerHTML = works.map(() => '<i aria-hidden="true"></i>').join('') +
    '<em aria-hidden="true"></em><span aria-hidden="true"></span>';
  $('controls').prepend(guide);
  const scaleCursor = q('em', guide), scaleCaption = q('span', guide);
  const guideSpring = kit.spring(current, i => {
    scaleCursor.style.transform = `translate3d(${i * 100}%,0,0)`;
  }, 33, .86, .001);
  let previewAt = null, countRun;
  const labelAt = i => {
    const w = I18n.work(works[i]);
    return num(i + 1) + '　' + (isPhoto(i) && !I18n.isEn() ? w.desc : w.shortTitle || w.title);
  };
  function syncScale(i, snap = false) {
    guide.setAttribute('aria-label', I18n.isEn() ? 'Select work' : '滑动选择作品');
    guide.setAttribute('aria-valuenow', String(i+1));
    guide.setAttribute('aria-valuetext', labelAt(i));
    if (previewAt === null) {
      scaleCaption.textContent = labelAt(i);
      guideSpring.to(i, snap);
    }
  }
  function endPreview() {
    previewAt = null;
    guide.classList.remove('pointing');
    syncScale(current);
  }
  DinggeGesture.track(guide, {
    blocked: () => dialog.open || menuOpen || !!pressInfo,
    start() { pinHover(); clearTimeout(hoverTimer); guide.focus({ preventScroll: true }); },
    move(p, held) {
      if (!p.inside) { endPreview(); return; }
      const i = Math.min(works.length-1, Math.floor(p.fraction*works.length));
      if (previewAt !== i) {
        scaleCaption.textContent = labelAt(i);
        guide.classList.add('pointing');
        previewAt = i;
      }
      guideSpring.to(held ? clamp(p.fraction * works.length - .5, 0, works.length-1) : i, held);
    },
    hide: endPreview,
    end(p) {
      if (p) choose(Math.min(works.length-1, Math.floor(p.fraction*works.length)));
      endPreview();
    }
  });
  guide.addEventListener('keydown', e => {
    if (dialog.open || e.altKey || e.metaKey || e.ctrlKey) return;
    const i = ({ Home:0, End:works.length-1, ArrowLeft:current-1, ArrowRight:current+1, ArrowUp:current+1, ArrowDown:current-1 })[e.key];
    if (i == null && !['Enter',' '].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    endPreview();
    if (i != null) choose(clamp(i, 0, works.length-1));
    else if (!e.repeat) $('open').click();
  });
  function flipNumber(i, prev, snap) {
    const value = $('value'), sign = wrap(i-prev) <= works.length/2 ? 1 : -1;
    countRun?.cancel();
    delete value.dataset.previous;
    value.textContent = num(i+1);
    if (reduced.matches || snap) return;
    value.dataset.previous = num(prev+1);
    value.dataset.direction = sign > 0 ? 'next' : 'prev';
    countRun = value.animate([{ transform:`translateY(${sign*100}%)` },{ transform:'translateY(0)' }],
      { duration:270, easing:'cubic-bezier(.18,.83,.24,1.06)' });
    countRun.onfinish = () => { delete value.dataset.previous; };
  }

  let measureRaf = 0;
  function measureAnchors() {
    viewW = innerWidth;
    viewH = innerHeight;
    if (FINDER_IDX >= 0 && layers[FINDER_IDX]) {
      const a = q('.anchor', layers[FINDER_IDX]);
      finderAnchorBox = a ? a.getBoundingClientRect() : null;
    }
    renderPrint();
  }
  function scheduleMeasure() {
    cancelAnimationFrame(measureRaf);
    measureRaf = requestAnimationFrame(() => {
      measureRows();
      cursorSpring.to(rowCenters[current], true);
      measureAnchors();
    });
  }
  new ResizeObserver(scheduleMeasure).observe(home);
  window.addEventListener('resize', scheduleMeasure);

  const HOVER_COVER_MS = 2500;
  const COVER_CROSSING_MS = 220;
  function stopAllMotionPreviews(clearSrc = false, keepVisualFrame = false) {
    motionToken++;
    clearTimeout(motionDwellTimer);
    motionDwellTimer = null;
    if (motionAbort) {
      motionAbort.abort();
      motionAbort = null;
    }
    layers.forEach((layer, i) => {
      if (!isProduct(i)) return;
      const vid = q('.motion-preview-video', layer);
      if (!vid) return;
      if (!vid.paused) vid.pause();
      if (!keepVisualFrame) vid.classList.remove('playing');
      if (clearSrc && vid.getAttribute('src')) {
        vid.removeAttribute('src');
        vid.load();
      }
    });
  }

  function scheduleMotionPreview(i) {
    const tok = ++motionToken;
    clearTimeout(motionDwellTimer);
    motionDwellTimer = null;
    if (motionAbort) {
      motionAbort.abort();
      motionAbort = null;
    }
    layers.forEach((layer, k) => {
      if (k === i || !isProduct(k)) return;
      const v = q('.motion-preview-video', layer);
      if (v) {
        if (!v.paused) v.pause();
        v.classList.remove('playing');
      }
    });
    if (previewMode !== 'motion' || !isProduct(i) || !isMotionEligible() || dialog.open || drag) {
      return;
    }
    motionDwellTimer = setTimeout(function startPreview() {
      motionDwellTimer = null;
      if (tok !== motionToken || previewMode !== 'motion' || goal !== i || current !== i || dialog.open || drag || reduced.matches) return;
      if (dwellCancelTimer) {
        motionDwellTimer = setTimeout(startPreview, COVER_CROSSING_MS);
        return;
      }
      const layer = layers[i];
      const vid = q('.motion-preview-video', layer);
      const w = works[i];
      if (!vid || !vid.dataset.loop) return;
      const ctl = (motionAbort = new AbortController());
      const { signal } = ctl;

      const savedFullSec = lastDetailPlayTime.get(w.slug);
      let startLoopAt = 0;
      if (typeof savedFullSec === 'number' && Array.isArray(w.loopSegments)) {
        const seg = w.loopSegments.reduce((best, s) => (savedFullSec >= s[1] - 0.5 ? s : best), w.loopSegments[0]);
        startLoopAt = clamp(seg[0] + clamp(savedFullSec - seg[1], 0, 1.6), 0, 7.2);
      }

      const armAndPlay = () => {
        if (signal.aborted || tok !== motionToken || goal !== i || current !== i || dialog.open || previewMode !== 'motion') return;
        if (startLoopAt > 0.2 && vid.seekable.length && vid.seekable.end(0) >= startLoopAt) {
          try { vid.currentTime = startLoopAt; } catch {}
        }
        const revealIfActive = () => {
          if (signal.aborted || tok !== motionToken || goal !== i || current !== i || dialog.open || previewMode !== 'motion') {
            vid.pause();
            vid.classList.remove('playing');
            return;
          }
          vid.classList.add('playing');
        };
        vid.play().then(() => {
          if (vid.readyState >= 2) revealIfActive();
          else vid.addEventListener('loadeddata', revealIfActive, { once: true, signal });
        }).catch(() => {
          vid.classList.remove('playing');
        });
      };

      if (!vid.getAttribute('src')) {
        vid.addEventListener('error', () => {
          if (tok === motionToken) vid.classList.remove('playing');
        }, { once: true, signal });
        vid.src = vid.dataset.loop;
        vid.addEventListener('loadedmetadata', armAndPlay, { once: true, signal });
        vid.load();
      } else if (vid.readyState >= 1) {
        armAndPlay();
      } else {
        vid.addEventListener('loadedmetadata', armAndPlay, { once: true, signal });
      }
    }, hoverPreview ? HOVER_COVER_MS : 1200);
  }

  function mapLoopTimeToShowcase(w, t, loopDur) {
    const segs = w.loopSegments || [[0, 0]];
    const dur = Number.isFinite(loopDur) && loopDur > 0.5 ? loopDur : 8.0;
    const safeT = clamp(t, 0, Math.max(0, dur - 0.05));
    let segIdx = 0;
    for (let k = 0; k < segs.length; k++) {
      if (safeT >= segs[k][0] - 0.02) segIdx = k;
    }
    const seg = segs[segIdx];
    const nextStart = segIdx + 1 < segs.length ? segs[segIdx + 1][0] : dur;
    const segSpan = Math.max(0.2, nextStart - seg[0] - 0.06);
    const localOffset = clamp(safeT - seg[0], 0, segSpan);
    return +(seg[1] + localOffset).toFixed(2);
  }

  function captureActivePreviewHandoff(i) {
    if (previewMode !== 'motion' || !isProduct(i) || reduced.matches) return null;
    const vid = q('.motion-preview-video', layers[i]);
    if (!vid || !vid.classList.contains('playing') || vid.readyState < 1 || vid.videoWidth < 2) return null;
    const sec = mapLoopTimeToShowcase(works[i], vid.currentTime, vid.duration);
    let frameUrl = null;
    try {
      const c = document.createElement('canvas');
      c.width = Math.min(vid.videoWidth, 960);
      c.height = Math.min(vid.videoHeight, 540);
      // 只复制已揭开的画面，避免在进入详情的第一帧突然换图。
      const ctx = c.getContext('2d');
      const inset = getComputedStyle(vid).clipPath.match(/inset\(0(?:px|%)? ([\d.]+)%/);
      const cover = q('.cover-img', layers[i]);
      if (inset && cover?.naturalWidth) {
        ctx.drawImage(cover, 0, 0, c.width, c.height);
        ctx.beginPath();
        ctx.rect(0, 0, c.width*(1-Number(inset[1])/100), c.height);
        ctx.clip();
      }
      ctx.drawImage(vid, 0, 0, c.width, c.height);
      frameUrl = c.toDataURL('image/jpeg', 0.88);
    } catch {}
    return { sec, frameUrl };
  }

  function syncPreviewToggleUI() {
    if (!previewToggleBtn) return;
    const eligible = isMotionEligible();
    previewToggleBtn.hidden = !eligible;
    const isMotion = previewMode === 'motion' && eligible;
    previewToggleBtn.setAttribute('aria-pressed', String(isMotion));
    previewToggleBtn.textContent = isMotion ? I18n.t('home.pausePreview') : I18n.t('home.resumePreview');
    home.dataset.previewMode = isMotion ? 'motion' : 'static';
    if (!isMotion) stopAllMotionPreviews(true);
    else if (isProduct(current)) scheduleMotionPreview(current);
  }

  previewToggleBtn?.addEventListener('click', () => {
    previewMode = previewMode === 'motion' ? 'static' : 'motion';
    try { sessionStorage.setItem('yuguang_preview_mode', previewMode); } catch {}
    syncPreviewToggleUI();
    showToast(previewMode === 'motion'
      ? (I18n.isEn() ? 'Hover preview resumed.' : '已开启悬停静默预演')
      : (I18n.isEn() ? 'Hover preview paused.' : '已暂停悬停预演，点进详情按需播放'));
  });
  syncPreviewToggleUI();

  // 语言改变会重新排版，优先恢复同一段或同一交互区的位置。
  function readingAnchor(page) {
    const selector = isProduct(page) ? '.sandbox-wrap, .brief-section h2, .brief-section p, .hr-tech-box h3, .hr-tech-list li, .deep-dive summary, .deep-dive-list li'
      : page === 'outlook' ? '.outlook-method, .outlook-thesis, .outlook-chapter p, .outlook-chapter h2' : '';
    if (!selector || dialog.scrollTop < 8) return;
    const line = (q('.bar', dialog)?.getBoundingClientRect().bottom || 60) + 12;
    const nodes = Array.from(dialog.querySelectorAll(selector));
    const index = nodes.findIndex(node => {
      const rect = node.getBoundingClientRect();
      return rect.height && rect.top <= line + 40 && rect.bottom > line - 4;
    });
    if (index < 0) return;
    const top = nodes[index].getBoundingClientRect().top;
    return () => {
      const next = dialog.querySelectorAll(selector)[index];
      if (next) return dialog.scrollTop + next.getBoundingClientRect().top - top;
    };
  }
  function handleLangToggle() {
    const anchor = dialog.open ? readingAnchor(activePage) : null;
    const keepFocus = document.activeElement === $('detail-lang-toggle');
    I18n.toggleLang();
    refreshHomeLanguage();
    if (dialog.open) {
      const savedScroll = dialog.scrollTop;
      const curPage = activePage;
      const craftSnap = curPage === 'craft' ? cleanupCraft?.snapshot?.() : null;
      const cleanOpts = { keepStack: true, skipHash: true, fromDirect: true };
      if (isProduct(curPage)) {
        cleanOpts.expanded = !!q('.deep-dive[open]', dialog);
        cleanOpts.sandboxState = window.PortfolioSandboxes?.snapshot?.($('sandbox-mount'));
        const video = $('detail-video');
        if (video?.currentTime > 0 && !video.ended) {
          cleanOpts.playhead = { time:video.currentTime, playing:!video.paused, muted:video.muted, volume:video.volume, rate:video.playbackRate };
        }
        cleanOpts.videoFirst = !!q('.product-spread.intent-video', dialog);
      } else if (curPage === 'craft' && craftSnap) {
        cleanOpts.anchor = craftSnap.key;
        cleanOpts.restoreSnap = { demo: craftSnap, scrollTop: savedScroll };
      } else if (curPage === 'outlook') {
        cleanOpts.outlookId = activeOutlookId;
      }
      openNow(curPage, null, cleanOpts);
      requestAnimationFrame(() => {
        if (!dialog.open || activePage !== curPage) return;
        dialog.scrollTop = anchor?.() ?? savedScroll;
        if (keepFocus && document.activeElement === $('heading')) $('detail-lang-toggle')?.focus({preventScroll:true});
      });
    }
    showToast(I18n.t('toast.langSwitched'));
  }
  ['lang-toggle', 'mobile-lang-toggle', 'detail-lang-toggle'].forEach(id => {
    $(id)?.addEventListener('click', handleLangToggle);
  });

  // 移动端无障碍抽屉菜单
  let menuOpen = false;
  function setMobileMenu(open, returnFocus = true) {
    if (menuOpen === open) return;
    menuOpen = open;
    mobileMenu.hidden = !open;
    menuToggleBtn?.setAttribute('aria-expanded', String(open));
    home.toggleAttribute('inert', open);
    if (open) {
      menuCloseBtn?.focus({ preventScroll: true });
    } else if (returnFocus) {
      menuToggleBtn?.focus({ preventScroll: true });
    }
  }
  window.addEventListener('resize', () => {
    if (menuOpen && !menuToggleBtn.offsetWidth) setMobileMenu(false, false);
  });
  menuToggleBtn?.addEventListener('click', () => setMobileMenu(!menuOpen));
  menuCloseBtn?.addEventListener('click', () => setMobileMenu(false));
  mobileMenu?.addEventListener('click', e => {
    if (e.target === mobileMenu) setMobileMenu(false);
    const pageBtn = e.target.closest('[data-menu-page]');
    if (pageBtn) {
      const target = pageBtn.dataset.menuPage;
      setMobileMenu(false, false);
      openDetail(target, menuToggleBtn);
    }
  });
  mobileMenu?.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setMobileMenu(false);
      return;
    }
    if (e.key === 'Tab') {
      const focusables = [...mobileMenu.querySelectorAll('button, a[href]')];
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function syncSourcePhoto(photoIdx) {
    if (!isPhoto(photoIdx)) return;
    sourcePhotoWork = photoIdx;
    const pid = works[photoIdx].pics[0];
    // 仅在真正切换到摄影或底片索引时按需设置变形相纸 src
    if (layerReadyMap.has(photoIdx) || layerReadyMap.has(FINDER_IDX)) {
      negativeImg.src = photoSrc(pid);
    }
    if (FINDER_IDX >= 0 && layers[FINDER_IDX]) {
      const fLayer = layers[FINDER_IDX];
      const pal = workPalette(FINDER_IDX);
      Color.paint(fLayer, pal);
      if (plateFrames[FINDER_IDX]) Color.paint(plateFrames[FINDER_IDX], pal);
      const ids = finderSheetIds();
      const imgs = fLayer.querySelectorAll('.finder-hits img');
      ids.forEach((id, k) => {
        if (!imgs[k]) return;
        if (imgs[k].dataset.src) imgs[k].dataset.src = thumbSrc(id);
        else imgs[k].src = thumbSrc(id);
      });
    }
  }

  function readLiveCoverScale(photoIdx) {
    if (!isPhoto(photoIdx)) return 1.0;
    const img = q('.cover', layers[photoIdx]);
    if (!img) return 1.0;
    const tr = getComputedStyle(img).transform;
    if (!tr || tr === 'none') return 1.0;
    try {
      const m = new DOMMatrix(tr);
      return Number.isFinite(m.a) && m.a > 0.5 ? m.a : 1.0;
    } catch {
      return 1.0;
    }
  }

  function majorIndex(arr) {
    let best = 0;
    for (let i = 1; i < arr.length; i++) if (arr[i] > arr[best]) best = i;
    return best;
  }

  function renderPrint() {
    if (FINDER_IDX < 0) return;
    const finderWeight = clamp(mix[FINDER_IDX]);
    const photoWeight = PHOTO_INDICES.reduce((acc, idx) => acc + clamp(mix[idx]), 0);
    const morphing = canBlend && finderWeight > 0.002 && photoWeight > 0.002 && !reduced.matches;

    const a = q('.anchor', layers[FINDER_IDX]);
    if (a) a.classList.toggle('morphing', morphing);

    if (!morphing) {
      printEl.style.visibility = 'hidden';
      printShadow.style.opacity = '0';
      if (finderWeight <= 0.002 && isPhoto(goal) && sourcePhotoWork !== goal) {
        syncSourcePhoto(goal);
      }
      return;
    }

    if (!negativeImg.getAttribute('src')) {
      negativeImg.src = photoSrc(sourcePhotoId());
    }

    const box = finderAnchorBox;
    if (!box || box.width <= 0) {
      printEl.style.visibility = 'hidden';
      return;
    }

    const t = smoothstep(0.03, 0.98, finderWeight / (finderWeight + photoWeight));
    const x = lerp(0, box.left, t);
    const y = lerp(0, box.top, t);
    const w = lerp(viewW, box.width, t);
    const h = lerp(viewH, box.height, t);

    const nw = negativeImg.naturalWidth || 1500;
    const nh = negativeImg.naturalHeight || 1000;
    if (negativeImg._nw !== nw || negativeImg._nh !== nh) {
      negativeImg._nw = nw; negativeImg._nh = nh;
      negativeImg.style.width = nw + 'px'; negativeImg.style.height = nh + 'px';
    }
    const s = Math.max(w / nw, h / nh) * lerp(morphStartScale, 1, t);
    const ox = (nw * s - w) * 0.5;
    const oy = (nh * s - h) * 0.47;

    negativeImg.style.transform = `translate3d(${(x - ox).toFixed(2)}px, ${(y - oy).toFixed(2)}px, 0) scale(${s.toFixed(5)})`;
    const topC = Math.max(0, oy / s);
    const rightC = Math.max(0, (nw * s - w - ox) / s);
    const bottomC = Math.max(0, (nh * s - h - oy) / s);
    const leftC = Math.max(0, ox / s);
    negativeImg.style.clipPath = `inset(${topC.toFixed(2)}px ${rightC.toFixed(2)}px ${bottomC.toFixed(2)}px ${leftC.toFixed(2)}px round 1px)`;

    printShadow.style.width = `${w.toFixed(1)}px`;
    printShadow.style.height = `${h.toFixed(1)}px`;
    printShadow.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    printShadow.style.opacity = String(smoothstep(0.18, 0.88, t) * 0.88);

    printEl.style.visibility = 'visible';
    printEl.style.opacity = String(smoothstep(0, 0.14, finderWeight));
  }

  function drawLayers() {
    const sum = mix.reduce((acc, v) => acc + clamp(v), 0);
    const norm = sum > 0 ? mix.map(v => clamp(v) / sum) : mix.map((_, i) => Number(i === goal));
    const finderVal = FINDER_IDX >= 0 ? norm[FINDER_IDX] : 0;
    const photoSum = PHOTO_INDICES.reduce((acc, idx) => acc + norm[idx], 0);
    const prodSum = works.reduce((acc, w, idx) => acc + (w.kind === 'product' ? norm[idx] : 0), 0);

    const crossing = canBlend && photoSum > 0 && photoSum < 1 && (prodSum + finderVal) > .0001;
    const remaining = crossing ? Math.pow(photoSum, 3.1) : photoSum;
    const front = crossing ? (1 - remaining) / (prodSum + finderVal) : 1;
    const back = crossing ? remaining / photoSum : 1;
    layers.forEach((el, i) => {
      const amount = canBlend ? norm[i] : Number(i === goal);
      const weight = amount * (isPhoto(i) ? back : front);
      el.style.opacity = String(weight);
      el.classList.toggle('active', weight > .0001);
      const plate = plateFrames[i];
      if (!plate) return;
      // 两张信息图在过渡中点交接，文字不会重叠。
      const bloom = smoothstep(.5, .82, amount);
      plate.style.opacity = String(bloom);
      const zoom = lerp(isFinder(i) ? .985 : .962, 1, smoothstep(.1, .94, amount));
      plate.style.transform = amount >= .999 || reduced.matches ? 'none' : `scale(${zoom.toFixed(5)})`;
      plate.nextElementSibling.style.opacity = String(smoothstep(.5, .91, amount));
    });
    renderPrint();
  }

  const axes = mix.map((val, i) => kit.spring(val, v => {
    mix[i] = v;
    kit.paint(drawLayers);
  }, 15, 1, 0.001));

  function aim(i, fast = false) {
    ensureLayerLoaded(i);
    if (isFinder(i) && mix[FINDER_IDX] < 0.005) {
      const bestPhoto = majorIndex(mix);
      if (isPhoto(bestPhoto) && bestPhoto !== sourcePhotoWork) syncSourcePhoto(bestPhoto);
      morphStartScale = readLiveCoverScale(sourcePhotoWork);
    }

    const crossType = isPhoto(i) !== isPhoto(goal);
    goal = i;
    const freq = fast ? 18 : crossType ? 9.6 : 13;
    axes.forEach((axis, k) => axis.to(Number(k === i), false, undefined, freq, 1));
    drawLayers();
    scheduleMotionPreview(i);
  }

  function mark(i, snap = false) {
    const changed = current !== i;
    const prev = current;
    current = i;

    rows.forEach((r, k) => r.setAttribute('aria-current', String(k === i)));
    cursorSpring.to(rowCenters[i], snap);
    if (prev !== i) flipNumber(i, prev, snap);
    syncScale(i, snap);

    home.classList.toggle('is-product', !isPhoto(i));
    const w = I18n.work(works[i]);
    $('status').textContent = `${w.title}，${w.desc}`;
    $('open').setAttribute('aria-label', `${I18n.t('home.open')} ${w.title}`);
    updateHintText();

    Color.paint(home, workPalette(i));

    if (changed && !reduced.matches && !drag) {
      if (isPhoto(i) && photoPushes[i]) {
        photoPushes[i].currentTime = 0;
        photoPushes[i].play();
      }
    }
  }

  function choose(i) {
    clearTimeout(hoverTimer);
    if (drag) return;
    i = wrap(i);
    if (!dialog.open && i !== current) openingSeq++;
    const id = ++epoch;
    mark(i);
    ensureLayerLoaded(i).then(() => {
      if (id !== epoch || drag || dialog.open) return;
      const now = performance.now();
      aim(i, now - lastAimAt < 300);
      lastAimAt = now;
    });
  }

  syncSourcePhoto(DEFAULT_HOME_IDX);
  Color.paint(home, workPalette(DEFAULT_HOME_IDX));
  mark(DEFAULT_HOME_IDX, true);
  drawLayers();
  requestAnimationFrame(measureAnchors);

  function stayHover() {
    clearTimeout(exitDelay);
    clearTimeout(dwellCancelTimer);
    dwellCancelTimer = null;
  }
  function pinHover() { stayHover(); hoverPreview = false; }
  function cancelPendingMotionDwell() {
    clearTimeout(motionDwellTimer);
    motionDwellTimer = null;
  }
  function scheduleReturn(immediateCancelDwell = false) {
    stayHover();
    if (immediateCancelDwell) {
      cancelPendingMotionDwell();
    } else if (motionDwellTimer) {
      dwellCancelTimer = setTimeout(() => {
        dwellCancelTimer = null;
        cancelPendingMotionDwell();
      }, COVER_CROSSING_MS);
    }
    if (!hoverPreview || dialog.open || drag) return;
    exitDelay = setTimeout(() => {
      if (hoverPreview && !dialog.open && !drag && !isPhoto(current)) {
        hoverPreview = false;
        choose(sourcePhotoWork);
      }
    }, 520);
  }

  $('controls').addEventListener('pointerenter', stayHover);
  $('controls').addEventListener('pointerleave', () => scheduleReturn(false));
  q('#home header').addEventListener('pointerenter', () => scheduleReturn(true));
  document.documentElement.addEventListener('pointerleave', () => scheduleReturn(true));
  document.addEventListener('pointerdown', pinHover, true);
  document.addEventListener('keydown', pinHover, true);

  function pauseAtmosphere() {
    photoPushes.forEach(a => { if (a?.playState === 'running') a.pause(); });
  }
  function resumeAtmosphere() {
    if (reduced.matches) return;
    const a = photoPushes[current];
    if (a?.playState === 'paused') a.play();
  }

  surface.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || pressInfo || drag || dialog.open || menuOpen) return;
    const handoffAtPress = captureActivePreviewHandoff(current);
    pressInfo = {
      x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp, maxOffset: 0,
      sample: DinggeGesture.sampler(e.clientX, e.timeStamp),
      handoffSec: handoffAtPress?.sec ?? null,
      handoffFrameUrl: handoffAtPress?.frameUrl ?? null
    };
    pauseAtmosphere();
    stopAllMotionPreviews(false, Boolean(handoffAtPress));
    clearTimeout(hoverTimer);
    if (reduced.matches || !canBlend) {
      try { surface.setPointerCapture(e.pointerId); } catch { /* 无可捕获的指针 */ }
      return;
    }
    epoch++;
    axes.forEach(a => a.stop());
    cursorSpring.stop();
    const from = majorIndex(mix);
    if (isPhoto(from)) morphStartScale = readLiveCoverScale(from);
    const alt = majorIndex(mix.map((v, k) => (k === goal ? -1 : v)));
    const pair = mix[alt] > 0.005 ? [alt, goal].sort((a, b) => a - b) : null;
    // 最后一件与第一件在环上相邻。跨过接缝再按住时，拖动方向仍与下一件一致。
    if (pair && pair[0] === 0 && pair[1] === works.length - 1) pair.reverse();
    drag = {
      id: e.pointerId, x: e.clientX, base: mix.slice(), cursorY: cursorSpring.value,
      pair, from, restore: current, dist: Math.min(480, innerWidth * 0.62), moved: false
    };
    try { surface.setPointerCapture(e.pointerId); } catch { /* 无可捕获的指针 */ }
    home.classList.add('holding');
  });

  function moveCover(e) {
    if (pressInfo && pressInfo.id === e.pointerId) {
      pressInfo.sample.push(e.clientX, e.timeStamp);
      pressInfo.maxOffset = Math.max(pressInfo.maxOffset, Math.hypot(e.clientX - pressInfo.x, e.clientY - pressInfo.y));
    }
    if (!drag && hoverPreview && !isPhoto(current)) {
      const frame = plateFrames[current];
      if (frame) {
        const r = frame.getBoundingClientRect();
        const inside = e.clientX >= r.left - 36 && e.clientX <= r.right + 36 &&
                       e.clientY >= r.top - 36 && e.clientY <= r.bottom + 42;
        if (inside) stayHover();
        else scheduleReturn();
      }
    }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = drag.x - e.clientX;
    if (!drag.moved && (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - pressInfo.y))) return;
    drag.moved = true;
    $('hint').classList.add('used');
    const to = drag.pair ? drag.pair[dx > 0 ? 1 : 0] : wrap(drag.from + (dx > 0 ? 1 : -1));
    if (drag.to !== to) { drag.to = to; ensureLayerLoaded(to); }
    const t = clamp(Math.abs(dx) / drag.dist);
    axes.forEach((axis, k) => axis.to(drag.base[k] * (1 - t) + Number(k === to) * t, true));
    const lead = majorIndex(mix);
    if (current !== lead) mark(lead, true);
    if (drag.pair) cursorSpring.to(drag.cursorY * (1 - t) + rowCenters[to] * t, true);
    else if (Math.abs(to - drag.from) === 1) cursorSpring.to(rowCenters[drag.from] * (1 - t) + rowCenters[to] * t, true);
    else cursorSpring.to(rowCenters[lead], true);
    drawLayers();
  }
  surface.addEventListener('pointermove', moveCover);

  function endDrag(cancel, e) {
    if (!pressInfo || (e && pressInfo.id !== e.pointerId)) return;
    // 浏览器可能把最后一次反向移动和抬手合成一帧。方向、速度和目标都取自这一帧。
    if (!cancel && e && drag) moveCover(e);
    const p = pressInfo, d = drag;
    const dx = p.x - (e?.clientX ?? p.x), dy = (e?.clientY ?? p.y) - p.y;
    const distance = Math.max(p.maxOffset, Math.hypot(dx, dy));
    const tap = !cancel && !d?.moved && distance < 6 && e && e.timeStamp - p.t < 420 && !dialog.open;
    pressInfo = drag = null;
    if (surface.hasPointerCapture(p.id)) surface.releasePointerCapture(p.id);
    home.classList.remove('holding');
    if (d) {
      let target = d.restore;
      if (!cancel && d.moved) {
        const velocity = -p.sample.velocity(e.timeStamp);
        const projection = dx + clamp(velocity*.095, -d.dist*.32, d.dist*.32);
        // 短促甩动和慢拖过半都能翻页。最后一小段回拉不把上一段速度带进来。
        const advance = Math.sign(projection) === Math.sign(dx) &&
          Math.abs(projection) > d.dist*.42 && Math.abs(dx) > 16;
        target = advance ? d.to : d.pair ? majorIndex(mix) : d.from;
      }
      if (!tap) stopAllMotionPreviews(false, false);
      mark(target);
      aim(target, true);
    } else if (!cancel && Math.abs(dx) > Math.max(36,innerWidth*.09) && Math.abs(dx)>Math.abs(dy)) {
      choose(current + Math.sign(dx));
    } else if (!tap) scheduleMotionPreview(current);
    resumeAtmosphere();
    if (tap) {
      openDetail(current, $('open'), { handoffSec: p.handoffSec, handoffFrameUrl: p.handoffFrameUrl });
    } else if (!isProduct(current)) stopAllMotionPreviews(false, false);
  }

  surface.addEventListener('pointerup', e => endDrag(false, e));
  surface.addEventListener('pointercancel', e => endDrag(true, e));
  surface.addEventListener('lostpointercapture', e => endDrag(true, e));
  window.addEventListener('blur', () => { endDrag(true); endPreview(); });
  window.addEventListener('resize', () => endDrag(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) endDrag(true); });

  $('start').addEventListener('click', () => { pinHover(); choose(DEFAULT_HOME_IDX); });
  $('prev').addEventListener('click', () => { pinHover(); choose(current - 1); });
  $('next').addEventListener('click', () => { pinHover(); choose(current + 1); });
  $('open').addEventListener('click', () => {
    pinHover();
    const handoff = captureActivePreviewHandoff(current);
    openDetail(current, $('open'), {
      handoffSec: handoff?.sec ?? null,
      handoffFrameUrl: handoff?.frameUrl ?? null
    });
  });
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => { pinHover(); openDetail(btn.dataset.page, btn); });
  });
  document.querySelectorAll('[data-bar-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.barPage;
      if (target === activePage) return;
      openDetail(target, btn, { keepStack: false });
    });
  });

  function applyReducedMotion() {
    updateHintText();
    if (reduced.matches) {
      photoPushes.forEach(a => a?.finish());
      endDrag(true);
    }
    syncPreviewToggleUI();
  }
  applyReducedMotion();
  reduced.addEventListener('change', applyReducedMotion);
  finePointer.addEventListener?.('change', syncPreviewToggleUI);
  desktopMotionMedia.addEventListener?.('change', syncPreviewToggleUI);

  // =====================================================================
  // 静态 Hash 路由、动态标题与来源感知状态同步
  // =====================================================================
  function updatePageTitle(page = dialog.open ? activePage : '') {
    const en = I18n.isEn();
    const brand = en ? 'Dingge Gu · AI Builder & Photography' : '顾丁阁 · Dingge Gu — AI Builder & Photography';
    if (!dialog.open || page === '' || page === 'home') {
      document.title = brand;
      return;
    }
    if (typeof page === 'number' && works[page]) {
      const w = I18n.work(works[page]);
      document.title = `${w.title} — ${en ? 'Dingge Gu' : '顾丁阁 Dingge Gu'}`;
      return;
    }
    const activeOut = OUTLOOKS.find(item => item.id === activeOutlookId) || OUTLOOKS[0];
    const activeOutLoc = I18n.outlook(activeOut);
    const labels = {
      work: en ? 'AI Works' : 'AI 产品',
      outlook: activeOutLoc?.title || (en ? '2027 Macro & Industry Monographs' : '2027 年度宏观与产业双专题'),
      craft: en ? 'Interaction Craft & MotionKit' : '交互设计与 MotionKit',
      photos: en ? 'Film Room · Photography' : '胶卷收藏室',
      about: en ? 'About' : '关于我'
    };
    const lbl = labels[page];
    document.title = lbl ? `${lbl} — ${en ? 'Dingge Gu' : '顾丁阁 Dingge Gu'}` : brand;
  }

  function updateBarNavCurrent(page) {
    document.querySelectorAll('[data-bar-page]').forEach(btn => {
      const target = btn.dataset.barPage;
      const on = target === page || (target === 'work' && typeof page === 'number' && isProduct(page));
      if (on) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function routeHashFor(page, extra = {}) {
    if (page === '' || page === 'home') return '';
    if (page === 'work') return (extra.viewMode || worksViewMode) === 'list' ? '#works/list' : '#works';
    if (page === 'outlook') {
      const tid = extra.outlookId || activeOutlookId;
      return tid && tid !== 'ai' ? `#outlook/${tid}` : '#outlook';
    }
    if (page === 'photos') return '#photos';
    if (page === 'craft') return extra.anchor ? `#${extra.anchor}` : extra.demo ? '#' + extra.demo.key : '#craft';
    if (page === 'about') return '#about';
    if (typeof page === 'number') {
      const w = works[page];
      if (!w) return '#works';
      if (w.kind === 'product') return `#work/${w.slug}`;
      if (w.kind === 'photo') return `#photo/${w.slug}` + (activePage === page && albumFrame ? '/' + albumFrame : '');
      if (w.kind === 'finder') return '#index';
    }
    return '';
  }

  function parseRoute(rawHash) {
    const rawStr = (rawHash || '').replace(/^#/, '').trim();
    const [pathPart, hashQuery] = rawStr.split('?');
    const clean = (pathPart || '').trim();
    const hashOptions = new URLSearchParams(hashQuery || '');
    const tParam = hashOptions.get('t') || new URLSearchParams(location.search).get('t');
    const seekSec = tParam !== null && Number.isFinite(Number(tParam)) && Number(tParam) >= 0 ? Number(tParam) : null;

    if (!clean) return { type: 'home' };
    if (clean === 'check') return { type: 'home', check: true };
    if (clean === 'works') return { type: 'page', page: 'work', viewMode: 'grid' };
    if (clean === 'works/list') return { type: 'page', page: 'work', viewMode: 'list' };
    if (clean === 'outlook' || clean === 'outlook/ai' || clean === '2027') {
      return { type: 'page', page: 'outlook', outlookId: 'ai', legacy: clean !== 'outlook' };
    }
    if (clean === 'outlook/embodied' || clean === 'outlook/physical') {
      return { type: 'page', page: 'outlook', outlookId: 'embodied', legacy: clean !== 'outlook/embodied' };
    }
    if (clean === 'photos') return { type: 'page', page: 'photos' };
    if (clean === 'about') return { type: 'page', page: 'about' };
    if (clean === 'craft' || clean.startsWith('craft-') || clean.startsWith('note-')) {
      return { type: 'page', page: 'craft', anchor: clean === 'craft' ? null : clean };
    }
    if (clean === 'index' || clean === 'study/finder' || clean === 'finder') {
      return { type: 'work', id: FINDER_IDX };
    }
    // 兼容历史别名：#work/autoloop -> #work/threadline，#work/trading -> #work/chainpulse
    const workMatch = /^work[\/-]([a-z0-9-]+)$/i.exec(clean);
    if (workMatch) {
      const rawSlug = workMatch[1].toLowerCase();
      const aliasMap = { autoloop: 'threadline', trading: 'chainpulse' };
      const slug = aliasMap[rawSlug] || rawSlug;
      const idx = works.findIndex(w => w.kind === 'product' && w.slug === slug);
      if (idx >= 0) return { type: 'work', id: idx, seekSec, tryProject: seekSec === null && hashOptions.get('try') === '1', legacy: rawSlug !== slug || clean.includes('-') && !clean.includes('/') };
      return { type: 'invalid', raw: rawHash };
    }
    const photoMatch = /^photo[\/-]([a-z0-9-]+)(?:\/(\d+))?$/i.exec(clean);
    if (photoMatch) {
      const slug = photoMatch[1].toLowerCase();
      const previous = {
        'last-light': [3192, 3108, 3154, 3141, 3080],
        'along-shore': [3567, 3536, 3458, 3335],
        'blue-distance': [3615, 3780, 3444]
      };
      if (Object.hasOwn(previous, slug)) {
        const ids = previous[slug];
        const pid = ids[Math.min(Number(photoMatch[2] || 0), ids.length - 1)];
        const roll = works.find(w => w.kind === 'photo' && w.pics.includes(pid));
        if (roll) return { type: 'work', id: roll.id, frame: roll.pics.indexOf(pid), legacy: true };
      }
      const idx = works.findIndex(w => w.kind === 'photo' && w.slug === slug);
      if (idx >= 0) return { type: 'work', id: idx, frame: Math.min(works[idx].pics.length - 1, Number(photoMatch[2] || 0)) };
      return { type: 'invalid', raw: rawHash };
    }
    return { type: 'invalid', raw: rawHash };
  }

  function snapshotNavStack() {
    return navStack.map(s => ({ ...s }));
  }

  function syncUrlHash(hash, replace = false) {
    if (suppressHashSync) return;
    const base = location.pathname + location.search;
    const nextUrl = hash ? `${base}${hash}` : base;
    if (location.hash === hash || (!hash && !location.hash)) return;
    try {
      const curDepth = typeof history.state?.yuguangDepth === 'number' ? history.state.yuguangDepth : historyDepth;
      const yuguangNav = snapshotNavStack();
      if (replace) {
        historyDepth = curDepth;
        history.replaceState({ yuguangDepth: historyDepth, yuguangHash: hash, yuguangNav }, '', nextUrl);
      } else {
        historyDepth = curDepth + 1;
        history.pushState({ yuguangDepth: historyDepth, yuguangHash: hash, yuguangNav }, '', nextUrl);
      }
    } catch {}
  }

  function saveCurrentSnapshot(entryId = null) {
    if (!dialog.open) return null;
    const key = canonicalSnapshotKey(routeHashFor(activePage));
    const curDepth = typeof history.state?.yuguangDepth === 'number' ? history.state.yuguangDepth : historyDepth;
    const snap = {
      source: activePage,
      viewMode: worksViewMode,
      outlookId: activeOutlookId,
      scrollTop: dialog.scrollTop,
      entryId,
      homeWork: originWork,
      historyDepth: curDepth
    };
    if (key) routeSnapshots.set(key, snap);
    return snap;
  }

  function updateBackButtonLabel() {
    const closeBtn = $('close');
    const goHomeBtn = $('go-home');
    goHomeBtn.textContent = I18n.t('back.goHome');
    const top = navStack[navStack.length - 1];
    if (!top) {
      closeBtn.textContent = I18n.t('back.home');
      goHomeBtn.hidden = true;
      return;
    }
    if (top.archive) { closeBtn.textContent = I18n.t('back.cabinet'); goHomeBtn.hidden = false; }
    else if (top.source === 'work') {
      closeBtn.textContent = top.viewMode === 'list' ? I18n.t('back.worksList') : I18n.t('back.works');
      goHomeBtn.hidden = false;
    } else if (top.source === 'outlook') {
      closeBtn.textContent = I18n.t('back.outlook');
      goHomeBtn.hidden = false;
    } else if (top.source === 'photos') {
      closeBtn.textContent = I18n.t('back.photos');
      goHomeBtn.hidden = false;
    } else if (top.source === 'finder') {
      closeBtn.textContent = I18n.t('back.finder');
      goHomeBtn.hidden = false;
    } else if (top.source === 'craft') {
      closeBtn.textContent = I18n.t('back.craft');
      goHomeBtn.hidden = false;
    } else if (top.source === 'about') {
      closeBtn.textContent = I18n.t('back.about');
      goHomeBtn.hidden = false;
    } else if (typeof top.source === 'number' && works[top.source]) {
      closeBtn.textContent = `← ${I18n.work(works[top.source]).shortTitle}`;
      goHomeBtn.hidden = false;
    } else if (top.source === 'direct') {
      closeBtn.textContent = typeof activePage === 'number' && (isPhoto(activePage) || isFinder(activePage))
        ? I18n.t('back.photoAll')
        : I18n.t('back.workAll');
      goHomeBtn.hidden = false;
    } else {
      closeBtn.textContent = I18n.t('back.home');
      goHomeBtn.hidden = true;
    }
  }

  // =====================================================================
  // 视频放映机与章节定位控制器（移除 playing/seeked 同步 canvas.toDataURL 阻塞）
  // =====================================================================
  function mountProductPlayer(w, opts = {}) {
    const video = $('detail-video');
    const cinemaBox = $('cinema-box');
    const toggleBtn = $('cinema-toggle-btn');
    const replayBtn = $('cinema-replay-btn');
    const statusEl = $('player-status');
    const errorBox = $('player-error');
    const retryBtn = $('player-retry-btn');
    const handoffStill = $('handoff-still');
    const chapterBtns = [...contentEl.querySelectorAll('.chapter-btn[data-seek]')];
    const plateSeekBtns = [...contentEl.querySelectorAll('[data-plate-seek]')];

    const dismissHandoffStill = () => {
      if (!handoffStill || handoffStill.dataset.gone) return;
      handoffStill.dataset.gone = '1';
      handoffStill.classList.add('fade-out');
      setTimeout(() => handoffStill.remove(), 200);
    };

    const ctl = new AbortController();
    const { signal } = ctl;
    let armed = false;
    let seekToken = 0;
    let activeChapterIdx = -1;
    let rangeUnsupported = false;
    let lastRequestedSeek = { targetSec: 0, label: '', chapterIdx: -1 };
    lastValidDetailFrameUrl = opts.handoffFrameUrl || null;

    // 共用原播放器，不为预览创建第二条视频流。游标只预选，真正的播放头由媒体事件驱动。
    const ruler = $('chapter-ruler');
    const tick = q('.chapter-pin', ruler), played = q('.chapter-played', ruler);
    const flag = q('.chapter-flag', ruler), timing = q('.chapter-clock', ruler);
    const stops = [...ruler.querySelectorAll('.chapter-stop')];
    let duration = parseFloat(w.duration) || w.chapters.at(-1).t + 1;
    let preview = null, offset = 0, onKeys = false, motionFrame = 0, lastTime = -1;
    const clock = t => {
      const seconds = Math.round(t);
      return num(Math.floor(seconds/60)) + ':' + num(seconds%60);
    };
    const chapterFor = t => w.chapters.reduce((best, c, i) => t + .001 >= c.t ? i : best, -1);
    const titleFor = t => w.chapters[chapterFor(t)]?.label || (I18n.isEn() ? 'Introduction' : '开场');
    function positionStops() {
      if (Number.isFinite(video.duration) && video.duration > 0) duration = video.duration;
      ruler.setAttribute('aria-valuemax', String(duration));
      stops.forEach((s, i) => { s.style.left = clamp(w.chapters[i].t / duration) * 100 + '%'; });
    }
    function position(t, exploring = false) {
      const progress = clamp(t / duration);
      tick.style.left = progress * 100 + '%';
      const whole = Math.round(t);
      if (lastTime !== whole || exploring) {
        timing.textContent = clock(t);
        lastTime = whole;
      }
      ruler.setAttribute('aria-valuenow', String(Math.round(t*10)/10));
      ruler.setAttribute('aria-valuetext', clock(t) + ' · ' + titleFor(t));
      if (exploring) {
        flag.textContent = clock(t) + '　' + titleFor(t);
        flag.style.left = progress * 100 + '%';
        flag.style.transform = `translateX(-${progress*100}%)`;
        const i = chapterFor(t);
        chapterBtns.forEach((b,k) => b.classList.toggle('at-preview',i===k));
        ruler.classList.add('exploring');
      }
    }
    function syncProgress() {
      const t = video.currentTime || 0;
      played.style.transform = `scaleX(${clamp(t/duration)})`;
      if (preview === null) position(t);
    }
    function stopProgress() { cancelAnimationFrame(motionFrame); motionFrame=0; }
    function progress() {
      motionFrame=0;
      if (signal.aborted || video.paused || video.ended || document.hidden || reduced.matches) return;
      // 原生 timeupdate 负责读数，逐帧仅改变两处视觉位置。
      const p = clamp(video.currentTime / duration);
      played.style.transform = `scaleX(${p})`;
      if (preview === null) tick.style.left = p*100 + '%';
      motionFrame=requestAnimationFrame(progress);
    }
    function resumeProgress() { if (!motionFrame) progress(); }
    function clear() {
      onKeys=false; preview=null; offset=0;
      chapterBtns.forEach(b => b.classList.remove('at-preview'));
      ruler.classList.remove('exploring');
      syncProgress();
    }
    function commitPreview(t) {
      const resume = !video.paused && !video.ended;
      const label = titleFor(t);
      clear();
      if (signal.aborted) return;
      seekAndPlay(t, label, -1, false, resume);
    }
    function timeAt(p) {
      const t = clamp(p.fraction - offset) * duration;
      const snap = w.chapters.find(c => Math.abs((c.t-t)*p.width/duration) <= 4);
      return snap ? snap.t : t;
    }
    const chapterInput = DinggeGesture.track(ruler, {
      start(p) {
        onKeys=false;
        ruler.focus({preventScroll:true});
        // 抓住已有播放头时保留手指偏移。点击空白轨道才立即对齐。
        const diff = p.fraction - video.currentTime / duration;
        offset = Math.abs(diff * p.width) < 7 ? diff : 0;
      },
      move(p, held) {
        if (onKeys) return;
        if (!p.inside) { if (!held) clear(); return; }
        const t = timeAt(p);
        if (held) { preview = t; position(t, true); }
        else {
          const i = chapterFor(t);
          flag.textContent = clock(t) + '　' + titleFor(t);
          flag.style.left = t/duration*100 + '%';
          flag.style.transform = `translateX(-${t/duration*100}%)`;
          ruler.classList.add('exploring');
          chapterBtns.forEach((b,k) => b.classList.toggle('at-preview',i===k));
        }
      },
      hide() { if (!onKeys) clear(); },
      end(p) { if (p) commitPreview(timeAt(p)); else clear(); }
    }, signal);
    const seekKeys = ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'];
    ruler.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || chapterInput.active) return;
      if (e.key==='Escape' && onKeys) { e.preventDefault(); e.stopPropagation(); clear(); return; }
      if (!seekKeys.includes(e.key)) return;
      e.preventDefault(); e.stopPropagation();
      const t = preview ?? video.currentTime;
      const step = e.shiftKey ? 5 : 1;
      const next = { ArrowRight:t+step, ArrowUp:t+step, ArrowLeft:t-step, ArrowDown:t-step,
        Home:0, End:duration-.1, PageUp:w.chapters.find(c=>c.t>t+.1)?.t??duration-.1,
        PageDown:w.chapters.filter(c=>c.t<t-.1).at(-1)?.t??0 };
      preview=clamp(next[e.key],0,duration-.1);
      onKeys=true;
      position(preview,true);
    },{signal});
    ruler.addEventListener('keyup',e=>{
      if (onKeys && seekKeys.includes(e.key)) commitPreview(preview);
    },{signal});
    ruler.addEventListener('blur',()=>{if (onKeys) clear();},{signal});
    video.addEventListener('loadedmetadata', () => {positionStops();syncProgress();}, {signal});
    video.addEventListener('playing', resumeProgress, {signal});
    ['pause','ended','waiting','seeking','error'].forEach(type=>video.addEventListener(type,stopProgress,{signal}));
    ['timeupdate','seeked','ended'].forEach(type=>video.addEventListener(type,syncProgress,{signal}));
    document.addEventListener('visibilitychange', () => { if(document.hidden) stopProgress(); else resumeProgress(); }, {signal});
    reduced.addEventListener('change',()=>{ if(reduced.matches) stopProgress(); else resumeProgress(); },{signal});
    signal.addEventListener('abort',stopProgress,{once:true});
    positionStops();syncProgress();

    const setStatus = (msg, isWarn = false) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.toggle('warn', isWarn);
    };

    const setChapterHighlight = idx => {
      activeChapterIdx = idx;
      chapterBtns.forEach((b, k) => {
        const on = k === idx;
        b.setAttribute('aria-pressed', String(on));
        if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    };

    const syncChapterByTime = () => {
      if (video.readyState < 1 || (!armed && video.currentTime === 0)) return;
      const t = video.currentTime;
      if (rangeUnsupported && t < (w.chapters[0]?.t ?? 4) - 0.5) return;
      let match = -1;
      for (let k = 0; k < w.chapters.length; k++) {
        if (t + .001 >= w.chapters[k].t) match = k;
      }
      if (match !== activeChapterIdx) setChapterHighlight(match);
    };

    const syncToggleText = () => {
      if (!toggleBtn) return;
      if (!armed) {
        toggleBtn.textContent = `${I18n.t('detail.playPrefix')}${w.videoKind || '实机录屏'}（${w.duration}）`;
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else if (video.ended) {
        toggleBtn.textContent = I18n.t('detail.replayDone');
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else if (video.paused) {
        toggleBtn.textContent = I18n.t('detail.resume');
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else {
        toggleBtn.textContent = I18n.t('detail.pause');
        toggleBtn.setAttribute('aria-pressed', 'true');
      }
    };

    const isTimeSeekable = t => {
      for (let i = 0; i < video.seekable.length; i++) {
        if (t >= video.seekable.start(i) - 0.1 && t <= video.seekable.end(i) + 0.25) return true;
      }
      return false;
    };

    const ensureArmed = (forceReload = false) => {
      errorBox.hidden = true;
      const broken = Boolean(video.error) || video.networkState === 3;
      if (armed && !forceReload && !broken) return;
      armed = true;
      video.controls = true;
      cinemaBox?.classList.add('is-armed');
      cinemaBox?.removeAttribute('role');
      cinemaBox?.removeAttribute('tabindex');
      const cacheSuffix = (forceReload || broken) ? `?retry=${Date.now()}` : '';
      video.src = `${video.dataset.src}${cacheSuffix}`;
      video.load();
    };

    const waitForReadyMetadata = tok => new Promise((resolve, reject) => {
      if (signal.aborted || tok !== seekToken) return reject(new Error('cancelled'));
      if (video.readyState >= 1 && Number.isFinite(video.duration)) return resolve();
      const onMeta = () => { cleanup(); resolve(); };
      const onErr = () => { cleanup(); reject(new Error('media-error')); };
      const onAbort = () => { cleanup(); reject(new Error('cancelled')); };
      const cleanup = () => {
        video.removeEventListener('loadedmetadata', onMeta);
        video.removeEventListener('error', onErr);
        signal.removeEventListener('abort', onAbort);
      };
      video.addEventListener('loadedmetadata', onMeta, { once: true });
      video.addEventListener('error', onErr, { once: true });
      signal.addEventListener('abort', onAbort, { once: true });
    });

    const waitForSeeked = (tok, targetSec) => new Promise((resolve, reject) => {
      if (signal.aborted || tok !== seekToken) return reject(new Error('cancelled'));
      if (Math.abs(video.currentTime - targetSec) <= 0.15 && !video.seeking) return resolve({ timedOut: false });
      let timer = setTimeout(() => { cleanup(); resolve({ timedOut: true }); }, 3500);
      const onSeeked = () => { cleanup(); resolve({ timedOut: false }); };
      const onErr = () => { cleanup(); reject(new Error('media-error')); };
      const onAbort = () => { cleanup(); reject(new Error('cancelled')); };
      const cleanup = () => {
        clearTimeout(timer);
        video.removeEventListener('seeked', onSeeked);
        video.removeEventListener('error', onErr);
        signal.removeEventListener('abort', onAbort);
      };
      video.addEventListener('seeked', onSeeked, { once: true });
      video.addEventListener('error', onErr, { once: true });
      signal.addEventListener('abort', onAbort, { once: true });
    });

    // 元数据可能先于可定位区间到达。语言切换期间不能因暂时缺少区间而从头播放。
    const awaitRange = (tok, time) => new Promise(resolve => {
      const events = ['loadeddata','progress','canplay','error'];
      const done = () => {
        clearTimeout(timer);
        events.forEach(name => video.removeEventListener(name, checkRange));
        signal.removeEventListener('abort', done);
        resolve();
      };
      const checkRange = () => {
        if (video.error || tok !== seekToken || isTimeSeekable(time)) done();
      };
      const timer = setTimeout(done, 1800);
      events.forEach(name => video.addEventListener(name, checkRange));
      signal.addEventListener('abort', done, {once:true});
      checkRange();
    });

    async function seekAndPlay(targetSec, label = '', chapterIdx = -1, bringIntoView = true, playAfter = true, restoring = false) {
      const tok = ++seekToken;
      const request = { targetSec, label, chapterIdx, playAfter, restoring };
      lastRequestedSeek = request;
      // 原生播放器在定位中也能被暂停。只为从静止启动的明确播放操作补发 play。
      const startPaused = video.paused;
      const wantsPlay = () => request.playAfter && (startPaused || !video.paused);
      rangeUnsupported = false;
      if (bringIntoView) {
        const plate = $('hero-plate');
        if (plate) {
          const r = plate.getBoundingClientRect();
          if (r.top < 64 || r.bottom > innerHeight) {
            plate.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
          }
        }
      }
      setStatus(label ? `${I18n.isEn() ? 'Seeking: ' : '正在定位：'}${label}...` : (I18n.isEn() ? 'Loading demo...' : '正在加载演示...'));
      ensureArmed(false);

      try {
        await waitForReadyMetadata(tok);
        if (signal.aborted || tok !== seekToken) return;

        const safeTarget = clamp(targetSec, 0, Math.max(0, (video.duration || targetSec) - 0.1));
        if (restoring && !isTimeSeekable(safeTarget)) {
          await awaitRange(tok, safeTarget);
          if (signal.aborted || tok !== seekToken) return;
          if (!isTimeSeekable(safeTarget)) {
            const at = safeTarget.toFixed(1);
            errorBox.hidden = false;
            setStatus(I18n.isEn() ? `Cannot resume at ${at}s yet. Retry to keep your place.` : `暂时无法定位到 ${at} 秒。请重试以回到原位置。`, true);
            return;
          }
        }
        if (safeTarget > 0.25 && !isTimeSeekable(safeTarget)) {
          rangeUnsupported = true;
          setChapterHighlight(-1);
          if (!wantsPlay()) {
            setStatus(I18n.isEn() ? 'Seeking is unavailable.' : '当前视频暂不支持跳转。', true);
            return;
          }
          setStatus(
            I18n.isEn()
              ? `Server lacks HTTP 206 range seeking; playing from start.`
              : `当前静态服务未返回 HTTP 206 分段定位，已从头顺序播放。`,
            true
          );
          if (video.paused) video.play().catch(() => {});
          return;
        }

        let seekTimedOut = false;
        if (safeTarget >= 0) {
          video.currentTime = safeTarget;
          const res = await waitForSeeked(tok, safeTarget);
          seekTimedOut = Boolean(res?.timedOut);
          if (signal.aborted || tok !== seekToken) return;
        }

        const drift = Math.abs(video.currentTime - safeTarget);
        if (seekTimedOut || video.seeking) {
          request.buffering=true;
          setChapterHighlight(-1);
          setStatus(I18n.isEn() ? `Buffering ${label || safeTarget.toFixed(1) + 's'}...` : `正在缓冲 ${label || safeTarget.toFixed(1) + 's'}...`);
        } else if (safeTarget > 0.5 && drift > 0.8) {
          rangeUnsupported = true;
          setChapterHighlight(-1);
          setStatus(I18n.isEn() ? `Playhead at ${video.currentTime.toFixed(1)}s.` : `播放头位于 ${video.currentTime.toFixed(1)}s。`, true);
        } else {
          if (chapterIdx >= 0) setChapterHighlight(chapterIdx);
          else syncChapterByTime();
          setStatus(label ? `${label} (${video.currentTime.toFixed(1)}s)` : `${w.videoKind || '实机录屏'}（${w.duration}）`);
        }

        if (restoring && (seekTimedOut || video.seeking || drift > 0.8)) {
          syncToggleText(); syncProgress(); return;
        }
        if (!wantsPlay() || !video.paused) { syncToggleText(); syncProgress(); return; }
        await video.play().catch(err => {
          if (signal.aborted || tok !== seekToken) return;
          if (err?.name === 'NotAllowedError') {
            dismissHandoffStill();
            setStatus(I18n.isEn() ? `Positioned at ${video.currentTime.toFixed(1)}s — click player to play.` : `已定位至 ${video.currentTime.toFixed(1)}s，请点播放继续`);
          }
        });
        syncToggleText();
      } catch (err) {
        if (signal.aborted || tok !== seekToken || err?.message === 'cancelled') return;
        setChapterHighlight(-1);
        errorBox.hidden = false;
        setStatus(I18n.isEn() ? 'Video failed to load. Retry or use the interactive sandbox below.' : '视频加载失败，可点击重试或直接体验下方交互微沙盒。', true);
      }
    }

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      if (!armed) { seekAndPlay(0, '', -1, false); return; }
      if (video.ended) { seekAndPlay(0, '', -1, false); return; }
      if (video.paused) video.play().catch(() => {});
      else { lastRequestedSeek.playAfter=false; video.pause(); }
    }, { signal });

    replayBtn?.addEventListener('click', e => {
      e.stopPropagation();
      seekAndPlay(0, I18n.isEn() ? 'Replay' : '从头重播', -1, true);
    }, { signal });

    cinemaBox?.addEventListener('click', () => { if (!armed) seekAndPlay(0, '', -1, false); }, { signal });
    cinemaBox?.addEventListener('keydown', e => {
      if (!armed && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        seekAndPlay(0, '', -1, false);
      }
    }, { signal });

    chapterBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.seek);
        const code = w.chapters[idx]?.code || '';
        const lbl = w.chapters[idx]?.label || '';
        seekAndPlay(sec, `${code} ${lbl}`.trim(), idx, true);
      }, { signal });
    });

    // 激活 Threadline 架构图版的 seekSec 联动跳转
    plateSeekBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.plateSeek);
        const chIdx = Number(btn.dataset.plateCh);
        const title = btn.dataset.plateTitle || '';
        if (Number.isFinite(sec)) {
          seekAndPlay(sec, title, Number.isFinite(chIdx) ? chIdx : -1, true);
        }
      }, { signal });
    });

    retryBtn?.addEventListener('click', () => {
      ensureArmed(true);
      seekAndPlay(lastRequestedSeek.targetSec, lastRequestedSeek.label, lastRequestedSeek.chapterIdx, false, lastRequestedSeek.playAfter, lastRequestedSeek.restoring);
    }, { signal });

    video.addEventListener('play', syncToggleText, { signal });
    video.addEventListener('loadeddata', () => { if (video.readyState >= 2) dismissHandoffStill(); }, { signal });
    video.addEventListener('canplay', () => { if (video.readyState >= 2) dismissHandoffStill(); }, { signal });
    video.addEventListener('playing', () => {
      syncToggleText();
      if (video.readyState >= 2) dismissHandoffStill();
    }, { signal });
    video.addEventListener('pause', () => {
      if (video.paused) lastRequestedSeek.playAfter=false;
      syncToggleText();
      if (armed && video.currentTime > 0) lastDetailPlayTime.set(w.slug, video.currentTime);
    }, { signal });
    video.addEventListener('ended', () => {
      syncToggleText();
      setStatus(I18n.isEn() ? 'Finished — replay or pick any chapter.' : '演示已播完，可重播或点选任一章节。');
    }, { signal });
    video.addEventListener('timeupdate', () => {
      syncChapterByTime();
      if (armed && video.currentTime > 0) lastDetailPlayTime.set(w.slug, video.currentTime);
    }, { signal });
    video.addEventListener('seeked', () => {
      if (lastRequestedSeek.buffering && !video.seeking) {
        lastRequestedSeek.buffering=false;
        setStatus(titleFor(video.currentTime)+' ('+video.currentTime.toFixed(1)+'s)');
      }
      syncChapterByTime();
      if (video.readyState >= 2) dismissHandoffStill();
    }, { signal });
    video.addEventListener('error', () => {
      if (!armed) return;
      dismissHandoffStill();
      setChapterHighlight(-1);
      errorBox.hidden = false;
      setStatus(I18n.isEn() ? 'Video temporarily unavailable.' : '视频暂时无法加载，请重试。', true);
    }, { signal });

    syncToggleText();

    if (opts.playhead) {
      const {time, playing, muted, volume, rate} = opts.playhead;
      video.muted = muted;
      video.volume = volume;
      video.defaultPlaybackRate = rate;
      seekAndPlay(time, I18n.isEn() ? 'Same position' : '原播放位置', -1, false, playing, true);
    } else if (typeof opts.initialSeekSec === 'number') {
      const ch = opts.initialChapterIdx >= 0 ? w.chapters[opts.initialChapterIdx] : null;
      const lbl = ch ? `${ch.code} ${ch.label}` : `${opts.initialSeekSec}s`;
      seekAndPlay(opts.initialSeekSec, lbl, opts.initialChapterIdx ?? -1, false);
    } else if (typeof opts.handoffSec === 'number' && opts.handoffSec >= 0 && !reduced.matches) {
      seekAndPlay(opts.handoffSec, I18n.isEn() ? 'Resumed' : '续播片段', -1, false);
    }

    return () => {
      seekToken++;
      ctl.abort();
      if (armed && video.currentTime > 0) lastDetailPlayTime.set(w.slug, video.currentTime);
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}
    };
  }

  // =====================================================================
  // 详情页、目录、独立 #outlook 专题与 About 渲染
  // =====================================================================
  let toastTimer = null, feedbackId=0, receipt;
  function dismissToast(){
    ++feedbackId;
    clearTimeout(toastTimer);
    receipt?.cancel();
    toastEl.classList.remove('show');
    toastEl.setAttribute('aria-hidden','true');
  }
  async function copyWithFeedback(value, message) {
    const seq=++feedbackId;
    // 上一次提示的退场只能隐藏它自己，不能撤销下一次还没返回的复制。
    clearTimeout(toastTimer);
    if(toastEl.classList.contains('show'))toastTimer=setTimeout(()=>toastEl.classList.remove('show'),1000);
    try {
      await navigator.clipboard.writeText(value);
      if(seq===feedbackId)showToast(message);
    } catch {
      if(seq===feedbackId)showToast((I18n.isEn() ? 'Copy manually: ' : '请手动复制：') + value, true);
    }
  }

  function showToast(msg, manual = false) {
    const repeat=toastEl.classList.contains('show');
    const parent=dialog.open ? dialog : document.body;
    if(toastEl.parentElement!==parent)parent.appendChild(toastEl);
    receipt?.cancel();
    toastEl.removeAttribute('aria-hidden');
    toastEl.classList.toggle('manual', manual);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if(repeat&&!reduced.matches)receipt=controlsKit.play(toastEl,[
      {scale:'.98',opacity:.78},{scale:'1.012',opacity:1,offset:.46},{scale:'1',opacity:1}
    ],175);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(dismissToast, manual ? 12000 : 2500);
  }

  function renderLinkItem(l, primaryClass = 'primary-link') {
    const en = I18n.isEn();
    let label = l.label;
    if (primaryClass === 'primary-link') {
      if (l.internalPage === 'outlook') label = en ? 'Report' : '研报';
      else if (l.href?.endsWith('.pdf')) label = en ? 'CV ↗' : '简历 ↗';
      else if (l.href?.startsWith('https://github.com/')) label = en ? 'Code ↗' : '源码 ↗';
      else if (l.href?.endsWith('/chainpulse/')) label = en ? 'Demo ↗' : '展厅 ↗';
      else if (l.href?.endsWith('/wearwise/journal/')) label = en ? 'Journal ↗' : '衣志 ↗';
      else if (l.href?.endsWith('/wearwise/')) label = en ? 'Try it ↗' : '试玩 ↗';
    }
    if (l.internalPage) {
      return `<button title="${l.label}" aria-label="${l.label}" type="button" class="u-line ${l.primary ? primaryClass : ''}" data-internal-page="${l.internalPage}">${label}</button>`;
    }
    return `<a title="${l.label}" aria-label="${l.label}" class="u-line ${l.primary ? primaryClass : ''}" href="${l.href}" ${l.download ? 'download' : ''} ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  }

  function renderProductSpread(rawWork, opts = {}) {
    const w = I18n.work(rawWork);
    Color.paint(dialog, workPalette(w.id));
    const productIds = works.filter(item => item.kind === 'product').map(item => item.id);
    const posInProducts = productIds.indexOf(w.id);
    const prevIdx = productIds[(posInProducts - 1 + productIds.length) % productIds.length];
    const nextIdx = productIds[(posInProducts + 1) % productIds.length];

    const videoFirst = opts.videoFirst || (typeof opts.handoffSec === 'number' && opts.handoffSec >= 0 && !reduced.matches)
      || typeof opts.initialSeekSec === 'number';
    const actionsHTML = `
      <div class="spread-actions">
        <button type="button" class="u-line primary-link" id="try-project" aria-controls="sandbox-mount">${I18n.isEn() ? 'Try it here ↓' : '亲手试一试 ↓'}</button>
        ${w.links.map(l => renderLinkItem(l, 'primary-link')).join('')}
        <button type="button" class="u-line" id="copy-project-link">${I18n.t('detail.copyLink')}</button>
      </div>
    `;
    const playerStageHTML = `
      <section class="hero-plate screening-plate" id="hero-plate">
        <div class="cinema-box" id="cinema-box" role="button" tabindex="0" aria-label="${I18n.t('detail.playPrefix')}${w.title}">
          <picture>
            <source media="(max-width: 760px)" srcset="${w.mobileCover}">
            <img class="detail-cover" src="${w.cover}" alt="${w.title} · ${w.lead}" decoding="async">
          </picture>
          <video id="detail-video" data-src="${w.film}" playsinline preload="none"></video>
          ${opts.handoffFrameUrl ? `<img class="handoff-still" id="handoff-still" src="${opts.handoffFrameUrl}" alt="" aria-hidden="true">` : ''}
        </div>
        <div class="player-error" id="player-error" hidden role="alert">
          <span>${I18n.isEn() ? 'Video load issue — retry or try the interactive sandbox below.' : '视频加载异常，请重试或直接体验下方交互沙盒。'}</span>
          <button type="button" class="u-line" id="player-retry-btn">${I18n.isEn() ? 'Retry ↻' : '重试加载 ↻'}</button>
        </div>
      </section>

      <div class="chapter-strip">
        <div class="player-controls-row">
          <div class="player-primary-ops">
            <button type="button" class="u-line play-text-cue" id="cinema-toggle-btn" aria-pressed="false">${I18n.t('detail.playPrefix')}${w.videoKind || '实机录屏'}（${w.duration}）</button>
            <button type="button" class="u-line replay-text-cue" id="cinema-replay-btn">${I18n.t('detail.replay')}</button>
          </div>
          <span class="player-status" id="player-status" role="status" aria-live="polite">${I18n.t('detail.clickChapter')}</span>
        </div>
        <div class="chapter-time">
          <div id="chapter-ruler" role="slider" tabindex="0" aria-valuemin="0" aria-label="${I18n.isEn() ? 'Seek the recording' : '拖动定位录屏章节'}">
            <span class="chapter-played"></span>
            ${w.chapters.map(() => '<span class="chapter-stop"></span>').join('')}
            <span class="chapter-pin"></span>
            <span class="chapter-flag" aria-hidden="true"></span>
            <span class="chapter-clock" aria-hidden="true"></span>
          </div>
        </div>
        <div class="chapter-btns" aria-label="Video chapters">
          ${w.chapters.map(c => `<button type="button" class="u-line chapter-btn" data-seek="${c.t}" aria-pressed="false"><small>${c.code}</small><span>${c.label}</span></button>`).join('')}
        </div>
      </div>
    `;

    const platesGalleryHTML = Array.isArray(w.plates) && w.plates.length ? `
      <section class="plate-gallery" aria-label="${w.title} architecture plates">
        <div class="plate-gallery-head">
          <span>${I18n.t('detail.plateHead')}</span>
          <small>${I18n.t('detail.plateSub')}</small>
        </div>
        <div class="plate-gallery-grid">
          ${w.plates.map(p => `
            <div class="plate-tile">
              <button type="button" class="plate-tile-media" data-plate-seek="${p.seekSec}" data-plate-ch="${p.chapterIdx ?? -1}" data-plate-title="${p.title}" aria-label="${I18n.t('detail.plateSeek')} ${p.title}">
                <img src="${p.src}" alt="${p.title}" loading="lazy" decoding="async">
              </button>
              <div class="plate-tile-cap">
                <div class="plate-tile-cap-row">
                  <small>${p.code}</small>
                  <div class="plate-tile-ops">
                    <button type="button" class="u-line plate-seek-link" data-plate-seek="${p.seekSec}" data-plate-ch="${p.chapterIdx ?? -1}" data-plate-title="${p.title}">${I18n.t('detail.plateSeek')} ${num(Math.floor(p.seekSec / 60))}:${num(Math.floor(p.seekSec % 60))}</button>
                    <a class="u-line plate-raw-link" href="${p.src}" target="_blank" rel="noopener noreferrer">${I18n.t('detail.plateRaw')}</a>
                  </div>
                </div>
                <strong>${p.title}</strong>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const markUnits = s => String(s ?? '').replace(
      /(#\^e\d+|L\d[–-]L\d|\d+(?:\.\d+)?(?:ms|s|%|KB|MB|px)\b|\d+\s*\/\s*\d+|\d+[–-]\d+\s*(?:日|天|个月|次|层)|2s\s*\/\s*15s|0-Token)/g,
      '<span class="ut-number ut-unit">$1</span>'
    );

    const antiRagHTML = w.antiRag ? `
            <div class="brief-section rag-section" id="anti-rag-design">
              <div class="rag-eyebrow ut-caption">${w.antiRag.eyebrow}</div>
              <h2 class="brief-h2 ut-section">${w.antiRag.heading}</h2>
              <p class="ut-prose rag-intro">${markUnits(w.antiRag.plainIntro)}</p>
              <ul class="qa-list rag-plain-list">
                ${w.antiRag.compare.map(row => `
                  <li>
                    <span class="qa-tag ut-caption">${row.label}</span>
                    <p class="ut-prose">${markUnits(row.text)}</p>
                  </li>
                `).join('')}
              </ul>

              <section class="hr-tech-box" aria-label="${w.antiRag.hrHeading}">
                <div class="hr-tech-eyebrow ut-caption">${w.antiRag.hrEyebrow}</div>
                <h3 class="hr-tech-title ut-section">${w.antiRag.hrHeading}</h3>
                <p class="ut-prose hr-tech-intro">${markUnits(w.antiRag.hrIntro)}</p>
                <dl class="hr-tech-list">
                  ${w.antiRag.hrPoints.map(pt => `
                    <div class="hr-tech-row">
                      <dt class="ut-caption">${pt.tag}</dt>
                      <dd class="ut-prose">${markUnits(pt.detail)}</dd>
                    </div>
                  `).join('')}
                </dl>
              </section>
            </div>
    ` : '';

    contentEl.innerHTML = `
      <article data-slug="${w.slug}" class="product-spread ${videoFirst ? 'intent-video' : 'intent-summary'}" data-entry-intent="${videoFirst ? 'video' : 'summary'}">
        <div class="opening">
          <div class="introduction">
            <div class="work-type"><i></i>${w.kicker}</div>
            <h1 id="heading" class="ut-title">${w.title}</h1>
            <p class="lead ut-intro">${w.lead}</p>
            <p class="byline ut-caption">${w.roleChips.join('　/　')}</p>
            ${actionsHTML}
          </div>
          <div class="project-film">${playerStageHTML}</div>
        </div>

        ${w.disclaimer ? `<p class="product-disclaimer" role="note">${w.disclaimer}</p>` : ''}

        <!-- 第二幕：10 秒零后端交互微沙盒 -->
        <div id="sandbox-mount"></div>

        <!-- 第三幕：去重四段式架构叙事 + 可核实口径台账 -->
        <section class="spread-columns" id="brief-after-video">
          <div class="brief-col">
            <div class="brief-section">
              <p class="product-hook ut-intro">${w.hookQuestion}</p>
            </div>

            <div class="brief-section">
              <h2 class="brief-h2">${w.decisionHeading}</h2>
              <ul class="qa-list">
                <li>
                  <span class="qa-tag">${I18n.t('detail.designDecision')}</span>
                  <p class="ut-prose">${w.tradeoff.decision}</p>
                </li>
                <li>
                  <span class="qa-tag">${I18n.t('detail.tradeoffCost')}</span>
                  <p class="ut-prose">${w.tradeoff.cost}</p>
                </li>
              </ul>
            </div>

            <div class="brief-section">
              <h2 class="brief-h2">${w.howHeading}</h2>
              <ol class="essence-list">
                ${w.essence.map((item, idx) => `
                  <li>
                    <span class="essence-idx">0${idx + 1}</span>
                    <div>
                      <h3>${item.title}</h3>
                      <p class="ut-prose">${item.detail}</p>
                    </div>
                  </li>
                `).join('')}
              </ol>
            </div>

            ${antiRagHTML}

            <div class="brief-section brief-deep-wrap">
              <details class="deep-dive"${opts.expanded ? ' open' : ''}>
                <summary class="u-line"><span class="summary-closed">${I18n.t('detail.deepOpen')}</span><span class="summary-open">${I18n.t('detail.deepClose')}</span></summary>
                <ul class="deep-dive-list">
                  ${w.deepDive.map(line => `<li>${line}</li>`).join('')}
                </ul>
              </details>
            </div>
          </div>

          <aside class="spec-col">
            <div class="ledger-box">
              <div class="ledger-title">${I18n.t('detail.evidenceTitle')}</div>
              <ul class="scoped-ledger">
                ${w.metrics.map(m => `
                  <li>
                    <div class="sl-top"><span>${m.k}</span><strong class="ut-number">${m.v}</strong></div>
                    <small class="ut-summary">${markUnits(m.scope)}</small>
                  </li>
                `).join('')}
              </ul>
            </div>

            <div class="ledger-box spec-box">
              <div class="ledger-title">${I18n.t('detail.roleTitle')}</div>
              <p class="private-note">${w.roleSummary}</p>
            </div>

            <div class="ledger-box spec-box">
              <div class="ledger-title">${I18n.t('detail.sourceTitle')}</div>
              <div class="side-links">
                ${(w.sideLinks || w.links).map(l => renderLinkItem(l, 'spec-link')).join('')}
                ${w.relatedNoteId ? `<button type="button" class="u-line side-note-btn" data-open-note="${w.relatedNoteId}">${I18n.t('detail.tryMotion')}</button>` : ''}
              </div>
            </div>
          </aside>
        </section>

        ${platesGalleryHTML}

        <footer class="spread-foot">
          <button type="button" class="u-line foot-prev" data-jump-work="${prevIdx}">← ${num(prevIdx + 1)} ${I18n.work(works[prevIdx]).shortTitle}</button>
          <button type="button" class="u-line foot-all" data-jump-page="work">${I18n.t('detail.allWorks')}</button>
          <button type="button" class="u-line foot-next" data-jump-work="${nextIdx}">${num(nextIdx + 1)} ${I18n.work(works[nextIdx]).shortTitle} →</button>
        </footer>
      </article>
    `;

    // 挂载 10 秒零后端交互微沙盒
    sandboxCleanup?.();
    sandboxCleanup = window.PortfolioSandboxes?.mount(w.slug, $('sandbox-mount'), dialogTouchKit, opts.sandboxState) || null;
    playerCleanup = mountProductPlayer(w, opts);
    const proof=$('sandbox-mount').querySelector('.sandbox-wrap');
    const enterProof = direct => {
      if (!proof?.isConnected || !dialog.open) return;
      const bar = q('.bar', dialog);
      const top = dialog.scrollTop + proof.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 12;
      proof.tabIndex=-1;
      proof.focus({preventScroll:true});
      dialog.scrollTo({top,behavior:direct||reduced.matches?'instant':'smooth'});
    };
    $('try-project').hidden=!proof;
    $('try-project').addEventListener('click',()=>enterProof(false));
    if (opts.tryProject && !opts.restoreSnap) requestAnimationFrame(()=>enterProof(true));

    $('copy-project-link')?.addEventListener('click', () => {
      const shareUrl = `${location.origin}${location.pathname}#work/${w.slug}`;
      const isLocal = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname);
      const msg = isLocal
        ? (I18n.isEn() ? `Local link copied · #work/${w.slug} (this device only)` : `已复制本机直达地址：#work/${w.slug}（仅本机预览有效）`)
        : (I18n.isEn() ? `Copied link: #work/${w.slug}` : `已复制项目直达链接：#work/${w.slug}`);
      copyWithFeedback(shareUrl, msg);
    });

    // 同级切换使用 replaceHash: true，彻底解决 navStack 与 pushState 脱节
    contentEl.querySelectorAll('[data-jump-work]').forEach(btn => {
      btn.addEventListener('click', () => openDetail(Number(btn.dataset.jumpWork), btn, { keepStack: true, replaceHash: true }));
    });
    contentEl.querySelectorAll('[data-jump-page]').forEach(btn => {
      btn.addEventListener('click', () => openDetail(btn.dataset.jumpPage, btn));
    });
    contentEl.querySelectorAll('[data-internal-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const snap = saveCurrentSnapshot(null);
        if (snap) navStack.push(snap);
        openDetail(btn.dataset.internalPage, btn, { keepStack: true });
      });
    });
    contentEl.querySelectorAll('[data-open-note]').forEach(btn => {
      btn.addEventListener('click', () => {
        const snap = saveCurrentSnapshot(null);
        if (snap) {
          snap.focusSel = `[data-open-note="${btn.dataset.openNote}"]`;
          navStack.push(snap);
        }
        openDetail('craft', btn, { anchor: btn.dataset.openNote, keepStack: true });
      });
    });
  }

  function renderArchive(page, opts) {
    const frame = document.createElement('iframe');
    frame.id = 'film-room';
    frame.title = I18n.t('nav.photos');
    albumFrame = opts.startFrame || 0;
    const state = {
      keyboard: !!previousFocus?.matches?.(':focus-visible'),
      indexed: isFinder(page),
      roll: isPhoto(page) ? PHOTO_INDICES.indexOf(page) + 1 : null,
      frame: albumFrame,
      ...opts.restoreSnap?.archive
    };
    let playing = false, pushed = false, rewinding = false;
    contentEl.innerHTML = `<h1 id="heading" class="sr">${I18n.t('nav.photos')}</h1><div class="film-wait"><button id="film-cancel">← ${I18n.isEn() ? 'Back' : '返回'}</button><span role="status">${I18n.isEn() ? 'Opening film room…' : '正在打开卷架…'}</span></div>`;
    $('film-cancel').onclick = handleBack;
    let timeout = setTimeout(() => {
      const msg = q('.film-wait span');
      if (msg) msg.innerHTML = `${I18n.isEn() ? 'Could not open film room.' : '卷架暂时未能打开。'}<button id="film-retry">${I18n.isEn() ? 'Retry' : '重试'}</button>`;
      if ($('film-retry')) $('film-retry').onclick = () => openNow(page, null, { ...opts, keepStack: true, skipHash: true });
    }, 8500);
    const live = () => frame.isConnected && dialog.open && $('film-room') === frame && passage?.entering !== false;
    const host = frame.filmHost = {
      state, light: Color.light,
      label: navStack.at(-1)?.source === 'direct' ? (I18n.isEn() ? 'Cover' : '返回封面') : $('close').textContent.replace(/^← */, ''),
      dispose() {
        clearTimeout(timeout);
        frame.filmHost = null;
        if (dialog.open && frame.classList.contains('visible') && !reduced.matches) {
          frame.removeAttribute('id');
          frame.inert = true;
          frame.className = 'leaving-film';
          frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 530, easing: 'ease-in-out', fill: 'forwards' }).finished
            .then(() => frame.remove(), () => frame.remove());
        } else frame.remove();
      },
      ready() {
        clearTimeout(timeout);
        if (!live()) return;
        q('.film-wait')?.remove();
        frame.classList.add('visible');
      },
      view(indexed) {
        if (!live()) return;
        activePage = indexed ? FINDER_IDX : 'photos';
        syncUrlHash(routeHashFor(activePage), true);
      },
      mark(roll, index) {
        if (!live() || roll.local || rewinding) return;
        activePage = PHOTO_INDICES[roll.num - 1];
        albumFrame = index;
        const push = !playing && !state.roll;
        if (push) pushed = true;
        playing = true;
        syncUrlHash(routeHashFor(activePage), !push);
      },
      rest(indexed) {
        if (!live()) return;
        state.roll = null;
        playing = false;
        activePage = indexed ? FINDER_IDX : 'photos';
        if (pushed && !rewinding) {
          suppressNextPopstate = routeHashFor(activePage);
          history.back();
        } else syncUrlHash(routeHashFor(activePage), true);
        pushed = rewinding = false;
      },
      rewindIfNeeded(route) {
        if (!playing || !pushed || !(route.page === 'photos' || route.id === FINDER_IDX)) return false;
        rewinding = true;
        historyDepth = history.state?.yuguangDepth || 0;
        host.rewind();
        return true;
      },
      back() {
        if (!live()) return;
        if (navStack.at(-1)?.source === 'direct') navStack.pop();
        handleBack();
      },
      projects(archive) {
        if (!live()) return;
        if (navStack.at(-1)?.source === 'work') { handleBack(); return; }
        if (navStack.at(-1)?.source === 'direct') navStack.pop();
        const snap = saveCurrentSnapshot(null);
        snap.archive = { ...archive, returning: true };
        navStack.push(snap);
        openDetail('work', frame, { keepStack: true });
      }
    };
    frame.src = 'cabinet-v/?portfolio=6';
    dialog.append(frame);
  }

  function renderCatalog(kind, restoreSnap = null) {
    if (restoreSnap?.viewMode) worksViewMode = restoreSnap.viewMode;
    const subset = works.filter(w => w.kind === 'product');
    const defaultPal = restoreSnap?.entryId ?? 0;
    Color.paint(dialog, defaultPal);
    contentEl.innerHTML = `
      <section class="archive-room">
        <div class="spread-head">
          <div><div class="spread-kicker">DINGGE GU　/　SELECTED WORKS</div><h1 id="heading">${I18n.t('works.heading')} <i>Selected Works</i></h1></div>
          <div class="hideaki-toggle" role="group" aria-label="View switch">
            <button type="button" class="u-line ht-btn" data-vmode="grid" aria-pressed="${worksViewMode === 'grid'}">${I18n.t('works.grid')}<span class="view-line" aria-hidden="true"></span></button>
            <span class="ht-sep" aria-hidden="true">/</span>
            <button type="button" class="u-line ht-btn" data-vmode="list" aria-pressed="${worksViewMode === 'list'}">${I18n.t('works.list')}<span class="view-line" aria-hidden="true"></span></button>
          </div>
        </div>
        <div id="archive-body"></div>
        <div class="archive-foot-links">
          <a class="u-line" href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button type="button" class="u-line" id="catalog-to-outlook">${I18n.t('works.toOutlook')}</button>
          <button type="button" class="u-line" id="catalog-to-photos">${I18n.t('works.toPhotos')}</button>
          <button type="button" class="u-line" id="catalog-to-about">${I18n.t('works.toAbout')}</button>
        </div>
      </section>`;

    const bodyWrap = $('archive-body');

    // 只记录可见的作品封面。连点时从当下的几何位置接手，文字和整行的点击区域保持在新布局。
    function coversNow() {
      const tiles = new Map();
      if (reduced.matches) return tiles;
      for (const tile of bodyWrap.querySelectorAll('.catalog-tile')) {
        const b = tile.getBoundingClientRect(), img = tile.querySelector('img');
        if (b.width && b.bottom > 0 && b.top < innerHeight && img?.naturalWidth) {
          tiles.set(tile.closest('[data-entry]').dataset.entry, b);
        }
      }
      return tiles;
    }

    function carryCovers(previous, signal) {
      if (!previous || reduced.matches || !previous.size) return;
      const cards = Array.from(bodyWrap.querySelectorAll('[data-entry]'), btn => {
        const tile = btn.querySelector('.catalog-tile');
        return { btn, tile, a: previous.get(btn.dataset.entry), b: tile.getBoundingClientRect() };
      });
      const animations = [];
      for (const { btn, tile, a, b } of cards) {
        if (!b.width || !b.height || b.top > innerHeight || b.bottom < 0) continue;
        const distance = a ? Math.hypot(a.left-b.left, a.top-b.top) : 0;
        if (a && (distance > 1 || Math.abs(a.width-b.width) > 1)) {
          const start = `translate3d(${a.left-b.left}px,${a.top-b.top}px,0) scale(${a.width/b.width},${a.height/b.height})`;
          const animation = tile.animate([{transform:start}, {transform:'none'}],
            {duration: 335 + Math.min(110,distance*.15), easing:'cubic-bezier(.22,.84,.24,1)'});
          tile.classList.add('carrying');
          animation.onfinish = () => tile.classList.remove('carrying');
          animations.push(animation);
        } else if (!a) {
          animations.push(tile.animate([{opacity:.45},{opacity:1}], {duration:195}));
        }
        for (const el of btn.children) {
          if (el === tile) continue;
          animations.push(el.animate([{ opacity: .06, transform:'translateY(4px)' }, {opacity:1, transform:'none'}],
            {duration:205, delay: a ? 65 : 0, fill:'backwards', easing:'cubic-bezier(.18,.83,.23,1)'}));
        }
      }
      const finish = () => animations.forEach(a => a.finish());
      const cleanup = () => animations.forEach(a => a.cancel());
      signal.addEventListener('abort', cleanup, { once:true });
      reduced.addEventListener('change', finish, { signal, once:true });
      window.addEventListener('resize', finish, { signal, once:true });
    }

    function paintArchiveBody(previous) {
      catalogLife?.abort();
      catalogLife = new AbortController();
      const { signal } = catalogLife;

      if (worksViewMode === 'list') {
        bodyWrap.innerHTML = `
          <div class="hideaki-list">
            ${subset.map(raw => {
              const w = I18n.work(raw);
              return `
                <button type="button" class="hlist-row" data-slug="${w.slug}" data-entry="${w.id}">
                  <span class="mono-note">${num(w.id + 1)}</span>
                  <span class="catalog-tile product-cover-tile catalog-stamp"><picture>
                    <source media="(max-width: 760px)" srcset="${w.mobileCover}">
                    <img class="catalog-img" src="${w.cover}" alt="" loading="lazy">
                  </picture></span>
                  <div class="hlist-main">
                    <div class="hlist-title-row"><strong>${w.title}</strong>${w.catLabel ? `<em class="hlist-cat">${w.catLabel}</em>` : ''}</div>
                    <span>${w.desc}</span>
                  </div>
                  <span class="hlist-proof">${w.listProof || w.metrics.slice(0, 2).map(m => m.v).join(' · ')}</span>
                  <span class="hlist-cue">${w.cardCue || I18n.t('home.openCueDefault')}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else {
        bodyWrap.innerHTML = `
          <div class="catalog-grid">
            ${subset.map(raw => {
              const w = I18n.work(raw);
              return `
                <button type="button" class="catalog-card" data-slug="${w.slug}" data-entry="${w.id}">
                  <div class="catalog-tile product-cover-tile">
                    <picture>
                      <source media="(max-width: 760px)" srcset="${w.mobileCover}">
                      <img class="catalog-img" src="${w.cover}" alt="${w.title}" loading="lazy">
                    </picture>
                  </div>
                  <div class="catalog-meta"><span>${w.gridMeta || w.kicker}</span><span>${w.cardCue || I18n.t('home.openCueDefault')}</span></div>
                  <h3>${w.title}</h3>
                  <p>${w.desc}</p>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      carryCovers(previous, signal);
      bindTouch(bodyWrap, dialogTouchKit || controlsKit);

      bodyWrap.querySelectorAll('[data-entry]').forEach(btn => {
        const id = Number(btn.dataset.entry);
        const pal = workPalette(id);
        btn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') Color.paint(dialog, pal); }, { signal });
        btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) Color.paint(dialog, pal); }, { signal });
        btn.addEventListener('pointerleave', () => Color.paint(dialog, defaultPal), { signal });
        btn.addEventListener('click', () => {
          const snap = saveCurrentSnapshot(id);
          if (snap) navStack.push(snap);
          const tile = q('.catalog-tile', btn);
          openDetail(id, btn, { sourceRect: tile ? Object.assign(tile.getBoundingClientRect(), { cover: tile.querySelector('img').currentSrc }) : null, keepStack: true });
        }, { signal });
      });
    }

    paintArchiveBody();

    if (restoreSnap) {
      requestAnimationFrame(() => {
        if (typeof restoreSnap.scrollTop === 'number') dialog.scrollTop = restoreSnap.scrollTop;
        if (restoreSnap.focusSel) contentEl.querySelector(restoreSnap.focusSel)?.focus({ preventScroll: true });
        if (restoreSnap.entryId !== null && restoreSnap.entryId !== undefined) {
          contentEl.querySelector(`[data-entry="${restoreSnap.entryId}"]`)?.focus({ preventScroll: true });
        }
      });
    }

    contentEl.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (worksViewMode === btn.dataset.vmode) return;
        const previous = coversNow();
        const marker = contentEl.querySelector('[data-vmode][aria-pressed="true"] .view-line');
        const old = marker?.getBoundingClientRect();
        worksViewMode = btn.dataset.vmode;
        contentEl.querySelectorAll('[data-vmode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vmode === worksViewMode)));
        syncUrlHash(routeHashFor('work', { viewMode: worksViewMode }), true);
        paintArchiveBody(previous);
        const next = btn.querySelector('.view-line');
        if (old && next && !reduced.matches) {
          next.getAnimations().forEach(a => a.cancel());
          const b = next.getBoundingClientRect();
          next.animate([{transform:`translateX(${old.left-b.left}px)`},{transform:'none'}],
            {duration:290,easing:'cubic-bezier(.18,.95,.25,1.09)'});
        }
      });
    });

    $('catalog-to-outlook')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#catalog-to-outlook'; navStack.push(snap); }
      openDetail('outlook', e.currentTarget, { keepStack: true });
    });
    $('catalog-to-about')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#catalog-to-about'; navStack.push(snap); }
      openDetail('about', e.currentTarget, { keepStack: true });
    });
    $('catalog-to-photos')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#catalog-to-photos'; navStack.push(snap); }
      openDetail('photos', e.currentTarget, { keepStack: true });
    });
  }

  // 一等公民独立双专题：#outlook（#outlook = 专题一算力之后，#outlook/embodied = 专题二物理 AI 的 2027）
  let outlookRail=null;
  function renderOutlookSpread(requestedId = null) {
    Color.paint(dialog, 0.85);
    const resolvedId = OUTLOOKS.some(item => item.id === requestedId)
      ? requestedId
      : (OUTLOOKS.some(item => item.id === activeOutlookId) ? activeOutlookId : OUTLOOKS[0].id);
    activeOutlookId = resolvedId;
    const rawOut = OUTLOOKS.find(item => item.id === activeOutlookId) || OUTLOOKS[0];
    const out = I18n.outlook(rawOut);
    const localizedTabs = OUTLOOKS.map(item => I18n.outlook(item));
    const badgeText = out.badge || I18n.t('outlook.badge');
    // 只对出版时确定的中文短标题标记语义停顿。宽屏连续排，空间不足再整组换行。
    const phrase = text => {
      const span = document.createElement('span');
      span.className = 'ut-phrase';
      span.textContent = text;
      return span.outerHTML;
    };
    const typeset = title => {
      if (I18n.isEn()) return title;
      const cut = title.match(/，|：|(?=全链推理)|(?=纯仿真)|(?=高毛利卡口)/);
      if (!cut) return title;
      const pos = cut.index + cut[0].length;
      return phrase(title.slice(0, pos)) + phrase(title.slice(pos));
    };
    const markCount = text => text.replace(/(?:\d{4} 年 \d+ 月|（?\d+ (?:篇归档资料|条事件|活主题|只读 MCP 检索）?)|AFR 5\.0)/g, phrase);
    const indTitle = out.indicatorsTitle || I18n.t('outlook.indicatorsTitle');

    const existing=outlookRail && contentEl.querySelector('.outlook-standalone');
    const page=document.createElement('template');
    page.innerHTML = `
      <article class="outlook-standalone motion-ui" data-outlook-id="${out.id}">
        <div class="outlook-switcher" role="tablist" aria-label="${I18n.t('outlook.switcherLabel')}">
          ${localizedTabs.map(tab => {
            const on = tab.id === out.id;
            return `
              <button
                type="button"
                class="outlook-tab${on ? ' is-active' : ''}"
                id="outlook-tab-${tab.id}"
                role="tab"
                aria-selected="${on}"
                aria-controls="outlook-panel"
                tabindex="${on ? '0' : '-1'}"
                data-outlook-tab="${tab.id}"
              >
                <span class="outlook-tab-eyebrow">${tab.tabEyebrow}</span>
                <strong class="outlook-tab-title">${typeset(tab.tabTitle)}</strong>
              </button>
            `;
          }).join('')}
        </div>

        <div id="outlook-panel" role="tabpanel" aria-labelledby="outlook-tab-${out.id}">
          <header class="outlook-hero">
            <div class="outlook-kicker">${out.kicker.split(' · ').map((s,i,a)=>phrase(s+(i<a.length-1?' · ':''))).join('')}</div>
            <h1 id="heading" class="ut-title">${typeset(out.title)}</h1>
            <p class="outlook-meta">${markCount(out.meta)}</p>
            <div class="outlook-method">
              <span class="outlook-badge">${badgeText.split(' · ').map((s,i,a)=>phrase(s+(i<a.length-1?' · ':''))).join('')}</span>
              <p class="ut-prose">${out.toolNote}</p>
            </div>
          </header>

          <section class="outlook-theses" aria-label="Core Theses">
            ${out.theses.map((th, idx) => `
              <div class="outlook-thesis">
                <span class="outlook-tag">${th.tag}</span>
                <h3 class="ut-section">${typeset(th.title)}</h3>
                <p class="ut-summary">${th.summary}</p>
                ${th.refUrl
                  ? `<a class="u-line outlook-ref-link" href="${th.refUrl}" target="_blank" rel="noopener noreferrer">${th.refLabel}</a>`
                  : `<button type="button" class="u-line outlook-ref-link" data-outlook-work="${th.refWorkId}" id="outlook-ref-${idx}">${th.refLabel}</button>`
                }
              </div>
            `).join('')}
          </section>

          <div class="outlook-body">
            <div class="outlook-chapters">
              ${out.sections.map(sec => `
                <section class="outlook-chapter">
                  <div class="outlook-ch-head">
                    <span class="outlook-ch-num">${sec.num}</span>
                    <h2 class="ut-section">${typeset(sec.heading)}</h2>
                  </div>
                  ${sec.paragraphs.map(p => `<p class="ut-prose">${p}</p>`).join('')}
                </section>
              `).join('')}
            </div>

            <section class="outlook-ind-wrap">
              <h3>${indTitle}</h3>
              <div class="outlook-indicators">
                ${out.indicators.map((ind, idx) => `
                  <div class="outlook-ind">
                    <strong>${num(idx + 1)} · ${ind.k}</strong>
                    <span>${ind.v}</span>
                  </div>
                `).join('')}
              </div>
            </section>

            <footer class="outlook-foot">
              <p>${out.disclaimer}</p>
              <div class="outlook-foot-ops">
                ${out.nextTopicId ? `<button type="button" class="u-line outlook-switch-next" id="outlook-switch-next" data-outlook-jump="${out.nextTopicId}">${out.nextTopicLabel}</button>` : ''}
                <button type="button" class="u-line" id="outlook-to-afr">${I18n.t('outlook.toAfr')}</button>
                <button type="button" class="u-line" id="outlook-to-cp">${I18n.t('outlook.toChainPulse')}</button>
                <button type="button" class="u-line" id="outlook-to-about">${I18n.t('outlook.toAbout')}</button>
              </div>
            </footer>
          </div>
        </div>
      </article>
    `;

    // 专题切换保留导航节点。按住、重按、焦点和选中底板都沿当前的位置接续。
    if(existing){
      existing.dataset.outlookId=out.id;
      existing.querySelector('#outlook-panel').replaceWith(page.content.querySelector('#outlook-panel'));
    }else contentEl.replaceChildren(page.content);
    const tabEls = [...contentEl.querySelectorAll('[data-outlook-tab]')];
    const target=tabEls.findIndex(btn=>btn.dataset.outlookTab===out.id);
    tabEls.forEach((btn,i)=>{
      btn.classList.toggle('is-active',i===target);
      btn.tabIndex=i===target?0:-1;
      btn.setAttribute('aria-selected',String(i===target));
    });
    if(!existing)outlookRail=dialogTouchKit.rail(tabEls[0].parentElement,tabEls,target,{frequency:33});
    else outlookRail?.set(target);
    updatePageTitle('outlook');

    const switchTopic = (nextId, focusTab = false, scrollTopReset = true) => {
      if (!nextId || nextId === activeOutlookId) return;
      renderOutlookSpread(nextId);
      bindTouch(contentEl, dialogTouchKit);
      syncUrlHash(routeHashFor('outlook', { outlookId: activeOutlookId }), true);
      if (scrollTopReset) dialog.scrollTop = 0;
      if (focusTab) {
        $(`outlook-tab-${activeOutlookId}`)?.focus({ preventScroll: true });
      } else if (scrollTopReset) {
        const h = $('heading');
        if (h) {
          h.setAttribute('tabindex', '-1');
          h.focus({ preventScroll: true });
        }
      }
      if (!reduced.matches) {
        const panel = $('outlook-panel');
        dialogTouchKit.play(panel,[{ opacity: .45, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 170);
      }
    };

    if(!existing)tabEls.forEach(btn=>{
      btn.addEventListener('click',()=>switchTopic(btn.dataset.outlookTab,true,false));
    });

    $('outlook-switch-next')?.addEventListener('click', e => {
      switchTopic(e.currentTarget.dataset.outlookJump, false, true);
    });

    contentEl.querySelectorAll('[data-outlook-work]').forEach(btn => {
      btn.addEventListener('click', () => {
        const snap = saveCurrentSnapshot(null);
        if (snap) { snap.focusSel = `#${btn.id}`; navStack.push(snap); }
        openDetail(Number(btn.dataset.outlookWork), btn, { keepStack: true });
      });
    });
    $('outlook-to-afr')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#outlook-to-afr'; navStack.push(snap); }
      openDetail(0, e.currentTarget, { keepStack: true });
    });
    $('outlook-to-cp')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#outlook-to-cp'; navStack.push(snap); }
      openDetail(1, e.currentTarget, { keepStack: true });
    });
    $('outlook-to-about')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#outlook-to-about'; navStack.push(snap); }
      openDetail('about', e.currentTarget, { keepStack: true });
    });
  }

  // 精炼聚焦的 #about：个人介绍、时间线、单页简历与脱敏联系方式 + #outlook 专题入口
  function renderAboutSpread() {
    Color.paint(dialog, 2.65);
    const p = I18n.profile(profile);
    const bioHtml = (p.bio || []).map(line => `<p class="about-lead ut-prose">${line}</p>`).join('');
    contentEl.innerHTML = `
      <article>
        <div class="about-spread">
          <figure class="about-figure">
            <img src="${photoSrc(3458)}" alt="赛里木湖通向雪山的红跑道 · DSCF3458" loading="lazy">
            <figcaption>
              <span>${I18n.isEn() ? 'Sayram Lake · Red Track to Snow Peaks · DSCF3458' : '赛里木湖 · 通向雪山的红跑道 · DSCF3458'}</span>
              <span>XINJIANG · 35MM</span>
            </figcaption>
          </figure>

          <div class="about-bio">
            <div class="spread-kicker">ABOUT · ${p.city}</div>
            <h1 id="heading">${p.nameZh}　${p.nameEn}</h1>
            <div class="about-bio-copy">${bioHtml}</div>
            <p class="about-avail">${p.availability}</p>
          </div>
        </div>
        <div class="experience">
            <h2>${I18n.isEn() ? 'Timeline' : '经历 <i>Timeline</i>'}</h2>
            <ul class="chrono">
              ${p.chronology.map(c => `<li><strong>${c.year}</strong><span>${c.text}</span></li>`).join('')}
            </ul>
        </div>

        <!-- 独立 2027 展望专题引流卡 -->
        <section class="outlook-promo-card" aria-label="2027 Outlook">
          <div>
            <span class="outlook-kicker">${I18n.t('about.outlookPromoKicker')}</span>
            <h2>${I18n.t('about.outlookPromoTitle')}</h2>
            <p>${I18n.t('about.outlookPromoDesc')}</p>
          </div>
          <button type="button" class="u-line outlook-toggle-btn" id="about-to-outlook">${I18n.t('about.outlookPromoCta')}</button>
        </section>

        <section class="resume-section">
          <div class="doc-col">
            <div class="doc-block">
              <h2>${I18n.t('about.resumeTitle')}</h2>
              ${p.resumes.map(r => `
                <div class="doc-row">
                  <div><strong>${r.title}</strong><small>${r.sub}</small></div>
                  <div class="doc-ops">
                    <a class="u-line" href="${r.preview || r.pdf}" target="_blank" rel="noopener noreferrer">${I18n.t('about.viewPdf')}</a>
                    <a class="u-line" href="${r.pdf}" download>${I18n.t('about.downloadPdf')}</a>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="doc-block doc-block-gap">
              <h2>${I18n.t('about.exploreTitle')}</h2>
              <div class="doc-row">
                <div><strong>${I18n.t('about.craftTitle')}</strong><small>${I18n.t('about.craftSub')}</small></div>
                <div class="doc-ops"><button type="button" class="u-line" id="about-to-craft">${I18n.t('about.craftBtn')}</button></div>
              </div>
              <div class="doc-row">
                <div><strong>${I18n.t('about.filmTitle')}</strong><small>${I18n.t('about.filmSub')}</small></div>
                <div class="doc-ops"><button type="button" class="u-line" id="about-to-finder">${I18n.t('about.filmBtn')}</button></div>
              </div>
            </div>
          </div>

          <div class="doc-block">
            <h2>${I18n.t('about.contactTitle')}</h2>
            <div class="doc-row">
              <div><strong>Email</strong><small>${I18n.t('about.copyEmailSub')}</small></div>
              <div class="doc-ops"><button type="button" class="u-line" id="copy-email">${p.email}</button></div>
            </div>
            <div class="doc-row">
              <div><strong>GitHub</strong><small>${I18n.t('about.githubSub')}</small></div>
              <div class="doc-ops"><a class="u-line" href="${p.github}" target="_blank" rel="noopener noreferrer">github.com/dinggegu-dot ↗</a></div>
            </div>
            <div class="doc-row">
              <div><strong>${I18n.t('about.chainpulseTitle')}</strong><small>${I18n.t('about.chainpulseSub')}</small></div>
              <div class="doc-ops"><a class="u-line" href="${p.chainpulse}" target="_blank" rel="noopener noreferrer">${I18n.t('about.openDemo')}</a></div>
            </div>
            <div class="doc-row">
              <div><strong>${I18n.t('about.wearwiseTitle')}</strong><small>${I18n.t('about.wearwiseSub')}</small></div>
              <div class="doc-ops"><a class="u-line" href="${p.wearwise}" target="_blank" rel="noopener noreferrer">${I18n.t('about.openPlay')}</a></div>
            </div>
          </div>
        </section>
      </article>
    `;

    $('copy-email').addEventListener('click', () => {
      copyWithFeedback(p.email, I18n.t('toast.emailCopied') + p.email);
    });
    $('about-to-outlook')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#about-to-outlook'; navStack.push(snap); }
      openDetail('outlook', e.currentTarget, { keepStack: true });
    });
    $('about-to-craft').addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#about-to-craft'; navStack.push(snap); }
      openDetail('craft', e.currentTarget, { keepStack: true });
    });
    $('about-to-finder').addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#about-to-finder'; navStack.push(snap); }
      openDetail('photos', e.currentTarget, { keepStack: true });
    });
  }

  function clearPassage() {
    if (!passage) return;
    const p = passage;
    passage = null;
    p.effects.forEach(a => a.cancel());
    p.node?.remove();
    if (p.to) p.to.style.visibility = '';
    if (p.from) p.from.style.visibility = '';
    dialog.classList.remove('flow');
    document.body.classList.remove('in-flight');
  }

  function closeDialogCleanly() {
    teardownSubViews();
    contentEl.innerHTML = '';
    dialog.close();
  }

  function runFlight(entering, sourceRect = null, handoffFrameUrl = null) {
    if (!entering && dialog.classList.contains('with-film') && !reduced.matches) {
      home.classList.remove('behind-film');
      const out = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 460, easing: 'ease-in-out' });
      out.onfinish = () => { if (dialog.classList.contains('with-film')) closeDialogCleanly(); };
      return;
    }
    if (reduced.matches) {
      if (!entering) closeDialogCleanly();
      return;
    }
    const i = activePage;
    const isPlateWork = isProduct(i);
    const fromEl = isPlateWork ? q('.plate-screen', plateFrames[i]) : null;
    const toEl = isPlateWork ? $('cinema-box') : null;
    const first = sourceRect || fromEl?.getBoundingClientRect();
    const end = toEl?.getBoundingClientRect();
    const exitVisibleMatch = entering || (i === originWork && mix[i] > 0.5);
    const canFly = Boolean(exitVisibleMatch && toEl && first && end && first.width > 0 && end.width > 0 && end.top < innerHeight && end.bottom > 0);

    const effects = [];
    const p = (passage = { from: fromEl, to: toEl, effects, entering, viaTile: Boolean(sourceRect) });
    dialog.classList.add('flow');
    document.body.classList.add('in-flight');

    const dur = canFly ? 720 : 450;
    const ease = entering ? 'cubic-bezier(.28,.66,.18,1)' : 'cubic-bezier(.78,0,.65,.4)';
    const dir = entering ? 'normal' : 'reverse';
    const anim = (el, frames) => {
      const a = el.animate(frames, { duration: dur, easing: ease, fill: 'both', direction: dir });
      effects.push(a);
      return a;
    };

    if (!sourceRect) {
      const chrome = [q('header', home), listEl, $('controls'), $('hint'), q('.preview-caption', layers[originWork]), q('.mobile-plate-copy', layers[originWork])];
      for (const el of chrome) if (el) {
        anim(el, [{ opacity: getComputedStyle(el).opacity }, { opacity: 0, offset: .32 }, { opacity: 0 }]);
      }
    }
    anim(stockEl, [{ opacity: sourceRect ? 1 : 0 }, { opacity: 1, offset: .86 }, { opacity: 1 }]);
    anim(q('.bar', dialog), [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1 }]);
    anim(contentEl, [{ opacity: 0 }, { opacity: 0, offset: 0.34 }, { opacity: 1 }]);

    if (canFly) {
      const clone = document.createElement('div');
      clone.className = 'flight';
      clone.setAttribute('aria-hidden', 'true');
      const img = new Image();
      img.alt = '';
      img.src = handoffFrameUrl || (sourceRect?.cover || fromEl.querySelector('img')?.currentSrc || works[i].cover);
      img.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain';
      clone.append(img);
      Object.assign(clone.style, {
        left: `${end.left}px`, top: `${end.top}px`, width: `${end.width}px`, height: `${end.height}px`
      });
      dialog.append(clone);
      p.node = clone;

      if (fromEl && !sourceRect) fromEl.style.visibility = 'hidden';
      toEl.style.visibility = 'hidden';

      const scale = first.width / end.width;
      const dy = first.top - end.top + (first.height - scale * end.height) / 2;
      anim(clone, [
        { transform: `translate3d(${first.left - end.left}px,${dy}px,0) scale(${scale})` },
        { transform: 'none' }
      ]);
      toEl.style.visibility = '';
      anim(toEl, [{ opacity: 0 }, { opacity: 0, offset: .73 }, { opacity: 1 }]);
      anim(img, [{ opacity: 1 }, { opacity: 1, offset: .77 }, { opacity: 0 }]);
      if (fromEl && !sourceRect) {
        fromEl.style.visibility = '';
        anim(fromEl, [{ opacity: 1 }, { opacity: 0, offset: .19 }, { opacity: 0 }]);
      }
    }

    effects[0].onfinish = () => {
      if (passage !== p) return;
      clearPassage();
      if (!p.entering) closeDialogCleanly();
    };
  }

  function teardownSubViews() {
    dismissToast();
    outlookRail=null;
    q('.flight.returning', dialog)?.remove();
    catalogLife?.abort();
    if (playerCleanup) { playerCleanup(); playerCleanup = null; }
    if (sandboxCleanup) { sandboxCleanup(); sandboxCleanup = null; }
    if (cleanupCraft) { cleanupCraft(); cleanupCraft = null; }
    if (dialogTouchKit) { dialogTouchKit.destroy(); dialogTouchKit = null; }
    $('film-room')?.filmHost?.dispose();
  }

  function openNow(page, trigger, opts = {}) {
    const returning = page === 'work' && isProduct(activePage) &&
      opts.restoreSnap?.entryId === activePage && opts.restoreSnap.viewMode === 'grid' && !reduced.matches;
    const start = returning && (q('.flight', dialog) || $('cinema-box'))?.getBoundingClientRect();
    const still = start && start.bottom > 60 && start.top < innerHeight
      ? { rect: start, src: captureDetailVideoFrame(true) || q('#cinema-box .detail-cover')?.currentSrc || works[activePage].cover, id: activePage } : null;
    clearPassage();
    teardownSubViews();
    stopAllMotionPreviews(false, true);

    const initial = !dialog.open;
    toastEl.classList.remove('show');
    if (initial) {
      previousFocus = trigger || document.activeElement;
      originWork = current;
      dialog.showModal();
      if (!opts.keepStack) {
        navStack.length = 0;
        if (opts.fromDirect && typeof page === 'number') {
          navStack.push({ source: 'direct', homeWork: DEFAULT_HOME_IDX });
        }
      }
    } else if (!opts.keepStack && !opts.replaceCurrent) {
      navStack.length = 0;
    }

    activePage = page;
    activeOpts = opts;
    updateBackButtonLabel();
    updateBarNavCurrent(page);
    updatePageTitle(page);

    const single = typeof page === 'number';
    $('pager').hidden = !(single && !isFinder(page));
    dialog.scrollTop = 0;
    reflected.style.opacity = '0';

    dialogTouchKit = MotionKit.mount(contentEl);
    dialogTouchKit.setPace(1 / buttonRate);

    const inArchive = page === 'photos' || isPhoto(page) || isFinder(page);
    dialog.classList.toggle('with-film', inArchive);
    home.classList.toggle('behind-film', inArchive);
    if (inArchive) {
      dialog.classList.toggle('from-inside', !initial);
      renderArchive(page, opts);
    } else if (single) {
      renderProductSpread(works[page], opts);
      bindTouch(contentEl, dialogTouchKit);
    } else if (page === 'outlook') {
      renderOutlookSpread(opts.outlookId || opts.restoreSnap?.outlookId || null);
      bindTouch(contentEl, dialogTouchKit);
    } else if (page === 'craft') {
      cleanupCraft = window.YuguangCraft.mount(dialog, contentEl, dialogTouchKit, (workId, button) => {
        const snap = saveCurrentSnapshot(workId);
        snap.demo = cleanupCraft.snapshot();
        snap.focusSel = `[data-goto-work="${workId}"]`;
        navStack.push(snap);
        openDetail(workId, button, { keepStack: true });
      }, {
        anchor: opts.anchor,
        state: opts.restoreSnap?.demo,
        change: key => syncUrlHash('#' + key, true)
      });
    } else if (page === 'about') {
      renderAboutSpread();
      bindTouch(contentEl, dialogTouchKit);
    } else {
      renderCatalog(page, opts.restoreSnap || null);
      bindTouch(contentEl, dialogTouchKit);
    }

    if (opts.restoreSnap && page !== 'work' && page !== 'photos') {
      requestAnimationFrame(() => {
        if (typeof opts.restoreSnap.scrollTop === 'number') dialog.scrollTop = opts.restoreSnap.scrollTop;
        const sel = opts.restoreSnap.focusSel
          || (opts.restoreSnap.entryId != null ? `[data-open-photo="${opts.restoreSnap.entryId}"], [data-goto-work="${opts.restoreSnap.entryId}"]` : null);
        const focusTarget = sel ? contentEl.querySelector(sel) : null;
        focusTarget?.focus({ preventScroll: true });
      });
    } else if (!opts.restoreSnap) {
      const h = $('heading');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    }

    if (!opts.skipHash) {
      const targetHash = routeHashFor(page, { viewMode: worksViewMode, outlookId: activeOutlookId, anchor: opts.anchor, demo: opts.restoreSnap?.demo });
      syncUrlHash(targetHash, Boolean(opts.replaceHash || opts.replaceCurrent));
    }

    if (inArchive) return;
    if (still) {
      dialog.scrollTop = opts.restoreSnap.scrollTop || 0;
      const tile = q(`[data-entry="${still.id}"] .catalog-tile`, contentEl);
      const dest = tile?.getBoundingClientRect();
      if (dest?.width && dest.bottom > 0 && dest.top < innerHeight) {
        const img = new Image();
        img.alt = ''; img.className = 'flight returning'; img.src = still.src;
        Object.assign(img.style, { left: dest.x + 'px', top: dest.y + 'px', width: dest.width + 'px', height: dest.height + 'px', objectFit: 'contain' });
        dialog.append(img);
        const { x, y, width } = still.rect;
        const move = img.animate([
          { transform: `translate(${x - dest.x}px,${y - dest.y}px) scale(${width / dest.width})`, opacity: 1 },
          { transform: 'none', opacity: 1, offset: .8 }, { transform: 'none', opacity: 0 }
        ], { duration: 660, easing: 'cubic-bezier(.25,.64,.26,1)' });
        move.onfinish = () => img.remove();
        contentEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480, easing: 'ease-in-out' });
        return;
      }
    }
    if ((initial && !opts.fromDirect) || opts.sourceRect) runFlight(true, opts.sourceRect || null, opts.handoffFrameUrl || null);
    else if (!reduced.matches && !opts.fromDirect) {
      contentEl.animate([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], { duration: 430, easing: 'cubic-bezier(.22,.7,.18,1)' });
    }
    stopAllMotionPreviews(false, false);
  }

  function openDetail(page, trigger, opts = {}) {
    clearTimeout(hoverTimer);
    pinHover();
    if (!dialog.open && typeof page === 'number' && page !== current) choose(page);
    const req = ++openingSeq;

    if (!dialog.open && !opts.fromDirect && typeof page === 'number' && !isPhoto(page) && !reduced.matches && mix[page] < 0.96) {
      choose(page);
      const t0 = performance.now();
      const wait = now => {
        if (req !== openingSeq || current !== page) return;
        if (mix[page] > 0.91 || now - t0 > 520) openNow(page, trigger, opts);
        else requestAnimationFrame(wait);
      };
      requestAnimationFrame(wait);
      return;
    }
    openNow(page, trigger, opts);
  }

  function captureDetailVideoFrame(liveOnly = false) {
    const v = $('detail-video');
    if (v && v.readyState >= 1 && v.videoWidth >= 2) {
      try {
        const c = document.createElement('canvas');
        c.width = Math.min(v.videoWidth, 960);
        c.height = Math.min(v.videoHeight, 540);
        c.getContext('2d')?.drawImage(v, 0, 0, c.width, c.height);
        return c.toDataURL('image/jpeg', 0.85);
      } catch {}
    }
    return liveOnly ? null : lastValidDetailFrameUrl;
  }

  function closeToHome(skipHash = false) {
    openingSeq++;
    navStack.length = 0;
    const exitFrameUrl = captureDetailVideoFrame();
    const curVid = $('detail-video');
    if (curVid && !curVid.paused) {
      try { curVid.pause(); } catch {}
    }

    if (!skipHash) {
      const curDepth = typeof history.state?.yuguangDepth === 'number' ? history.state.yuguangDepth : 0;
      if (curDepth > 0 && startedAtHome) {
        suppressNextPopstate = true;
        historyDepth = 0;
        history.go(-curDepth);
      } else {
        historyDepth = 0;
        syncUrlHash('', true);
      }
    }

    if (passage) {
      if (playerCleanup) { playerCleanup(); playerCleanup = null; }
      const p = passage;
      if (!p.entering) return;
      p.entering = false;
      if (p.viaTile) {
        const stockAnim = p.effects[0];
        const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: Math.max(150, Math.min(280, stockAnim.currentTime || 180)), easing: 'ease-out', fill: 'both'
        });
        fade.onfinish = stockAnim.onfinish;
        stockAnim.onfinish = null;
        p.effects.forEach(a => a.reverse());
        p.effects.push(fade);
      } else {
        p.effects.forEach(a => a.reverse());
      }
      return;
    }
    runFlight(false, null, exitFrameUrl);
    if (playerCleanup) { playerCleanup(); playerCleanup = null; }
  }

  function handleBack() {
    openingSeq++;
    if (passage && passage.entering) {
      if (navStack.length === 0) {
        closeToHome(false);
        return;
      }
      clearPassage();
    }
    const top = navStack.pop();
    if (!top) {
      closeToHome(false);
      return;
    }
    if (top.source === 'direct') {
      const dest = typeof activePage === 'number' && (isPhoto(activePage) || isFinder(activePage)) ? 'photos' : 'work';
      openNow(dest, $('close'), { keepStack: false, replaceHash: true });
      return;
    }
    const curDepth = typeof history.state?.yuguangDepth === 'number' ? history.state.yuguangDepth : historyDepth;
    if (typeof top.historyDepth === 'number' && top.historyDepth < curDepth) {
      pendingBackRestore = top;
      history.go(top.historyDepth - curDepth);
      return;
    }
    if (top.archive) { openNow(top.source, null, { keepStack: true, restoreSnap: top, replaceHash: true }); return; }
    if (top.source === 'work' || top.source === 'outlook' || top.source === 'photos' || top.source === 'craft' || top.source === 'about') {
      openNow(top.source, $('close'), { keepStack: true, restoreSnap: top, replaceHash: true });
      return;
    }
    if (top.source === 'finder') {
      openNow(FINDER_IDX, $('close'), { keepStack: true, restoreSnap: top, replaceHash: true });
      return;
    }
    if (typeof top.source === 'number') {
      openNow(top.source, $('close'), { keepStack: true, restoreSnap: top, replaceHash: true });
      return;
    }
    closeToHome(false);
  }

  $('close').addEventListener('click', handleBack);
  $('go-home').addEventListener('click', () => closeToHome(false));
  dialog.addEventListener('cancel', e => { e.preventDefault(); handleBack(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    clearPassage();
    teardownSubViews();
    lastValidDetailFrameUrl = null;
    contentEl.innerHTML = '';
    dialog.classList.remove('with-film');
    home.classList.remove('behind-film');
    activePage = '';
    updatePageTitle('');
    previousFocus?.focus({ preventScroll: true });
    choose(originWork);
  });

  // 同级上一件/下一件使用 replaceHash: true 保持 navStack 与浏览器历史一致
  $('back').addEventListener('click', () => {
    if (typeof activePage === 'number' && !isFinder(activePage)) {
      openDetail(stepSameKind(activePage, -1), $('back'), { keepStack: true, replaceHash: true });
    }
  });
  $('forward').addEventListener('click', () => {
    if (typeof activePage === 'number' && !isFinder(activePage)) {
      openDetail(stepSameKind(activePage, 1), $('forward'), { keepStack: true, replaceHash: true });
    }
  });

  function reconcileStackForRoute(destPage, isExternalJump = false) {
    if (isExternalJump) {
      navStack.length = 0;
      if (typeof destPage === 'number') {
        navStack.push({ source: 'direct', homeWork: DEFAULT_HOME_IDX });
      }
      return;
    }
    const matches = entry =>
      entry.source === destPage ||
      (entry.source === 'direct' && (destPage === 'work' || destPage === 'photos')) ||
      (destPage === FINDER_IDX && entry.source === 'finder');
    for (let idx = navStack.length - 1; idx >= 0; idx--) {
      if (matches(navStack[idx])) {
        navStack.length = idx;
        return;
      }
    }
    if (destPage === 'work' || destPage === 'outlook' || destPage === 'photos' || destPage === 'craft' || destPage === 'about') {
      navStack.length = 0;
    }
  }

  function applyRouteFromLocation(isInitial = false) {
    if (!isInitial && suppressNextPopstate !== false) {
      const restored = suppressNextPopstate;
      suppressNextPopstate = false;
      if (typeof restored === 'string') syncUrlHash(restored, true);
      if (typeof history.state?.yuguangDepth === 'number') historyDepth = history.state.yuguangDepth;
      return;
    }
    if (menuOpen) setMobileMenu(false, false);
    const hasManagedState = typeof history.state?.yuguangDepth === 'number';
    if (hasManagedState) historyDepth = history.state.yuguangDepth;
    const isExternalJump = !isInitial && !hasManagedState;

    const parsed = parseRoute(location.hash);
    if (parsed.legacy) {
      const hash = parsed.type === 'work'
        ? (isPhoto(parsed.id) ? '#photo/' + works[parsed.id].slug + (parsed.frame ? '/' + parsed.frame : '') : routeHashFor(parsed.id))
        : routeHashFor(parsed.page, { outlookId: parsed.outlookId });
      syncUrlHash(hash, true);
    }
    const film = $('film-room')?.filmHost;
    if (film?.rewindIfNeeded(parsed)) return;
    const queuedSnap = pendingBackRestore;
    pendingBackRestore = null;

    suppressHashSync = true;
    try {
      if (parsed.type === 'home') {
        navStack.length = 0;
        if (dialog.open) closeToHome(true);
        return;
      }
      if (parsed.type === 'invalid') {
        worksViewMode = 'grid';
        navStack.length = 0;
        suppressHashSync = false;
        openNow('work', null, { fromDirect: isInitial, replaceHash: true });
        showToast(I18n.isEn() ? 'Route not found — opened AI Works.' : '未找到对应页面，已为你打开 AI 产品总览');
        return;
      }
      if (dialog.open && activePage === 'craft' && parsed.page === 'craft') {
        cleanupCraft?.select(parsed.anchor);
        return;
      }
      if (dialog.open && activePage === 'outlook' && parsed.page === 'outlook') {
        renderOutlookSpread(parsed.outlookId || 'ai');
        bindTouch(contentEl, dialogTouchKit);
        dialog.scrollTop = 0;
        return;
      }
      const snap = queuedSnap || routeSnapshots.get(canonicalSnapshotKey(location.hash)) || null;
      const restoreHistoryNav = destPage => {
        if (isInitial) return;
        if (!isExternalJump && Array.isArray(history.state?.yuguangNav)) {
          navStack.length = 0;
          history.state.yuguangNav.forEach(entry => navStack.push({ ...entry }));
        } else {
          reconcileStackForRoute(destPage, isExternalJump);
        }
      };
      if (parsed.type === 'page') {
        restoreHistoryNav(parsed.page);
        if (parsed.page === 'work' && parsed.viewMode) worksViewMode = parsed.viewMode;
        if (parsed.page === 'outlook' && parsed.outlookId) activeOutlookId = parsed.outlookId;
        openNow(parsed.page, null, {
          fromDirect: isInitial,
          skipHash: true,
          keepStack: !isInitial,
          outlookId: parsed.outlookId || null,
          anchor: parsed.anchor || null,
          restoreSnap: snap
        });
        return;
      }
      if (parsed.type === 'work') {
        restoreHistoryNav(parsed.id);
        openNow(parsed.id, null, {
          fromDirect: isInitial,
          skipHash: true,
          keepStack: !isInitial,
          startFrame: parsed.frame || 0,
          initialSeekSec: parsed.seekSec ?? undefined,
          tryProject: parsed.tryProject,
          restoreSnap: snap
        });
      }
    } finally {
      suppressHashSync = false;
    }
  }

  window.addEventListener('popstate', () => applyRouteFromLocation(false));

  // 移除产品详情阅读时的裸 ArrowLeft/ArrowRight 翻页劫持，仅保留首页方向键切换
  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.defaultPrevented || e.isComposing || ['INPUT', 'TEXTAREA', 'SELECT', 'VIDEO', 'AUDIO'].includes(e.target.tagName) || e.target.closest?.('video, audio')) return;
    if (menuOpen) return;
    if (e.key === 'Escape' && !dialog.open) {
      openingSeq++;
      if (pressInfo) endDrag(true);
      return;
    }
    if (dialog.open) return;
    const d = (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : 0;
    if (!d) return;
    e.preventDefault();
    pinHover();
    choose(current + d);
    rows[current]?.focus({ preventScroll: true });
  });

  bindTouch(q('.bar', dialog));
  updatePageTitle('');

  if (location.hash && location.hash !== '#check') {
    requestAnimationFrame(() => applyRouteFromLocation(true));
  }

  if (location.hash === '#check' || new URLSearchParams(location.search).get('check') === '1') {
    const probe = document.createElement('button');
    probe.id = 'check-probe';
    probe.style.cssText = 'position:fixed;left:24px;top:110px;color:#fff;background:#183040;padding:8px 12px;z-index:30;font:500 12px/1.2 var(--mono);border-radius:2px';
    probe.textContent = '测量八次切换';
    document.body.append(probe);

    probe.addEventListener('click', async () => {
      if (probe.disabled) return;
      probe.disabled = true;
      await Promise.all(works.map((_, idx) => ensureLayerLoaded(idx)));
      probe.textContent = '回放中...';
      const schedule = [[0, 5], [560, 0], [800, 1], [1020, 2], [1240, 3], [1460, 7], [1700, 6], [1940, 4]];
      let start, prev, frames = [], maxGap = 0;
      function tick(t) {
        start ??= t;
        if (prev !== undefined) frames.push(t - prev);
        prev = t;
        while (schedule.length && t - start >= schedule[0][0]) choose(schedule.shift()[1]);
        const opSum = layers.reduce((acc, el) => acc + Number(getComputedStyle(el).opacity), 0);
        maxGap = Math.max(maxGap, Math.max(0, 1 - opSum));
        if (t - start < 2600) return requestAnimationFrame(tick);
        frames.sort((a, b) => a - b);
        const p95 = frames[Math.floor(frames.length * 0.95)] || 0;
        const maxMs = frames[frames.length - 1] || 0;
        probe.textContent = `过渡权重缺口 ${(100 * maxGap).toFixed(1)}% · P95 ${p95.toFixed(1)}ms · 最大 ${maxMs.toFixed(1)}ms`;
        probe.disabled = false;
      }
      requestAnimationFrame(tick);
    });
  }
})();
