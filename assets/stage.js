/* 主站 · 封面、收藏室、产品与来源感知返回。 */
(() => {
  const { works, photos, profile, macroOutlook2027, photoSrc, thumbSrc, envPhotoSrc } = window.YUGUANG_DATA;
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
  const FINDER_IDX = works.findIndex(w => w.kind === 'finder');
  const DEFAULT_HOME_IDX = PHOTO_INDICES[0] ?? 4; // Last Light (DSCF3192)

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
  // 随阅读距离推进一小段日照，回到同一位置时恢复同一层光。
  const reflected=document.createElement('span');
  reflected.className='reflection';
  stockEl.append(reflected);
  const followReading=()=>{
    const total=dialog.scrollHeight-dialog.clientHeight;
    reflected.style.opacity=reduced.matches||total<=0?'0':String(.72*clamp(dialog.scrollTop/total));
  };
  dialog.addEventListener('scroll',followReading,{passive:true});
  const previewToggleBtn = $('preview-toggle');
  const mobileMenu = $('mobile-menu');
  const menuToggleBtn = $('menu-toggle');
  const menuCloseBtn = $('menu-close');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const desktopMotionMedia = matchMedia('(min-width: 761px)');
  const isMotionEligible = () => finePointer.matches && desktopMotionMedia.matches && !reduced.matches;
  const canBlend = CSS.supports('mix-blend-mode', 'plus-lighter');

  // 双时钟：空间物理 (1.0×) 与 按钮触感 (0.75× 独立控制，不拖慢整站)
  const kit = MotionKit.mount(home);
  const controlsKit = MotionKit.mount(document.documentElement);
  const buttonRate = Number(getComputedStyle(document.documentElement).getPropertyValue('--button-rate')) || 0.75;
  controlsKit.setPace(1 / buttonRate);
  let dialogTouchKit = null;

  function bindTouch(scope, targetKit = controlsKit) {
    if (!scope || !targetKit) return;
    scope.querySelectorAll('button, a[href], summary').forEach(el => {
      if (el.dataset.touch !== undefined) return;
      if (el.matches('.item, .wordmark')) el.dataset.squeeze = '.986';
      else if (el.matches('.photo-stage, .catalog-card, .plate-frame, .finder-thumb, .applied-item, .finder-feature-band, .hlist-row')) el.dataset.squeeze = '.995';
      targetKit.touch(el);
    });
  }

  let current = DEFAULT_HOME_IDX;
  let goal = DEFAULT_HOME_IDX;
  let sourcePhotoWork = DEFAULT_HOME_IDX;
  let originWork = DEFAULT_HOME_IDX;
  let activePage = '';
  let albumFrame = 0;
  let worksViewMode = 'grid'; // 'grid' | 'list'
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
  let lastValidDetailFrameUrl = null;
  let cleanupCraft = null;
  let previousFocus = null;
  let morphStartScale = 1.0;

  // 桌面端（精确指针且允许动效）默认悬停静默预览；支持 ?preview=static 静态对照与随时暂停
  const urlPreviewParam = new URLSearchParams(location.search).get('preview');
  let savedPreviewPref;
  try { savedPreviewPref = sessionStorage.getItem('yuguang_preview_mode'); } catch { /* 使用默认预览模式 */ }
  let previewMode = urlPreviewParam === 'static'
    ? 'static'
    : urlPreviewParam === 'motion'
      ? 'motion'
      : (savedPreviewPref === 'static' ? 'static' : 'motion');
  let motionToken = 0;
  let motionAbort = null;

  // 来源感知返回栈与路由状态快照（兼容按钮返回、Esc、浏览器前进后退，零幽灵历史）
  const navStack = [];
  const routeSnapshots = new Map();
  let lastDetailPlayTime = new Map(); // slug -> 秒数（返回预览可找回位置）
  let suppressHashSync = false;
  let suppressNextPopstate = false;
  let pendingBackRestore = null;
  let historyDepth = 0;
  const startedAtHome = !location.hash || location.hash === '#check';
  try {
    history.replaceState({ yuguangDepth: 0, yuguangHash: location.hash || '' }, '', location.href);
  } catch {}

  function canonicalSnapshotKey(rawHash) {
    const clean = (rawHash || '').replace(/^#/, '').trim();
    if (clean === 'craft' || clean.startsWith('craft-') || clean.startsWith('note-')) return '#craft';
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
  let readyPromises = [];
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
  // 相邻序号对应相邻时刻，所有层共用同一条光色曲线。
  const workPalette = i => isPhoto(i) ? (i-DEFAULT_HOME_IDX)*.5 : isFinder(i) ? .35 : i;

  function buildCoverPlateHTML(w) {
    if (w.kind === 'finder') {
      const ids = finderSheetIds();
      return `
        <div class="plate-frame finder-mount" data-open-work="${w.id}" role="button" tabindex="-1" aria-label="打开 ${w.title}">
          <div class="finder-body">
            <div class="finder-query"><span class="fq-text">木屋　·　飞鸟　·　红色</span><span>${photos.length} 张照片</span></div>
            <div class="finder-hits">
              ${ids.map((id, idx) => `<img class="${idx === 0 ? 'anchor' : ''}" src="${thumbSrc(id)}" alt="">`).join('')}
            </div>
          </div>
          <div class="mobile-plate-copy">
            <div class="mp-head"><strong>${w.mobileTitle || w.shortTitle}</strong><span>查找照片 →</span></div>
            <p>${w.lead || w.desc}</p>
          </div>
        </div>
        <div class="preview-caption">
          <span class="cap-left"><em>${num(w.id + 1)}</em><strong>${w.title}</strong><i>— ${w.lead || w.desc}</i></span>
          <span class="open-cue">查看底片索引 →</span>
        </div>
      `;
    }
    return `
      <div class="plate-frame product-cover-mount" data-open-work="${w.id}" role="button" tabindex="-1" aria-label="查看 ${w.title} 产品详情">
        <div class="plate-screen">
          <picture>
            <source media="(max-width: 760px)" srcset="${w.mobileCover}">
            <img class="cover-img" src="${w.cover}" alt="${w.title} 独立产品封面" decoding="async">
          </picture>
          <video class="motion-preview-video" data-loop="${w.loop}" muted loop playsinline preload="none" aria-hidden="true"></video>
        </div>
        <div class="mobile-plate-copy">
          <div class="mp-head"><strong>${w.mobileTitle || w.shortTitle}</strong><span>点图进入 →</span></div>
          <p>${w.lead || w.desc}</p>
        </div>
      </div>
      <div class="preview-caption">
        <span class="cap-left"><em>${num(w.id + 1)}</em><strong>${w.title}</strong><i>— ${w.lead || w.desc}</i></span>
        <span class="open-cue">${w.cardCue || '查看详情 →'}</span>
      </div>
    `;
  }

  function buildHome() {
    listEl.innerHTML = works.map((w, i) => {
      const heading = i === 0 ? '<h2>AI Products</h2>' : i === DEFAULT_HOME_IDX ? '<h2>Photography</h2>' : '';
      return `${heading}<button class="item" data-id="${i}">${w.shortTitle}<span>, ${w.year}</span></button>`;
    }).join('');

    const marker = document.createElement('i');
    marker.id = 'marker';
    listEl.append(marker);

    screenEl.innerHTML = works.map((w, i) => {
      if (w.kind === 'photo') {
        const id = w.pics[0];
        return `<div class="layer still" data-work="${i}"><img class="cover" src="${photoSrc(id)}" fetchpriority="${i === DEFAULT_HOME_IDX ? 'high' : 'auto'}" decoding="async" alt="${w.title}"></div>`;
      }
      if (w.kind === 'finder') {
        return `
          <div class="layer finder-layer" data-work="${i}">
            <img class="env-bg" src="${envPhotoSrc(sourcePhotoId())}" alt="">
            <div class="preview">${buildCoverPlateHTML(w)}</div>
          </div>
        `;
      }
      return `
        <div class="layer product-layer studio-bg" data-work="${i}" data-slug="${w.slug}">
          <div class="preview">${buildCoverPlateHTML(w)}</div>
        </div>
      `;
    }).join('');

    layers = [...screenEl.querySelectorAll('.layer')];
    rows = [...listEl.querySelectorAll('.item')];
    plateFrames = layers.map(el => q('.plate-frame', el));

    layers.forEach((layer, i) => {
      if (isProduct(i)) {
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

    readyPromises = layers.map((el, i) => {
      const imgs = isPhoto(i) ? [q('.cover', el)] : [...el.querySelectorAll('.plate-screen img, .finder-hits img')];
      return Promise.all(imgs.filter(Boolean).map(img => img.decode().catch(() => false)));
    });

    bindTouch(home);
    bindTouch(mobileMenu);
  }

  buildHome();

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

  $('number').innerHTML = `<span id="value"></span> <i>—</i> ${num(works.length)}`;
  $('value').textContent = num(current+1);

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

  // 左下角扫选时给封面留出阅读时间，键盘和按钮选中仍用原来的节奏。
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
    // 立即暂停并隐去其他所有产品预演，保证同屏至多 1 条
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
      // 停留时间恰好在移出途中到期时，等指针进入封面再播。移到空白处会取消计时。
      if (dwellCancelTimer) {
        motionDwellTimer = setTimeout(startPreview, COVER_CROSSING_MS);
        return;
      }
      const layer = layers[i];
      const vid = q('.motion-preview-video', layer);
      const w = works[i];
      if (!vid) return;
      const ctl = (motionAbort = new AbortController());
      const { signal } = ctl;

      // 若上次看过详情，映射回对应 2 秒高光段起点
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
    }, hoverPreview ? HOVER_COVER_MS : 500);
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
      // 在淡入途中点击时，按屏幕上封面与视频的比例接入详情。
      const ctx = c.getContext('2d');
      const opacity = Number(getComputedStyle(vid).opacity);
      const cover = q('.cover-img', layers[i]);
      if (opacity < 1 && cover?.naturalWidth) {
        ctx.drawImage(cover, 0, 0, c.width, c.height);
        ctx.globalAlpha = opacity;
      }
      ctx.drawImage(vid, 0, 0, c.width, c.height);
      frameUrl = c.toDataURL('image/jpeg', 0.90);
    } catch {}
    return { sec, frameUrl };
  }

  function syncPreviewToggleUI() {
    if (!previewToggleBtn) return;
    const eligible = isMotionEligible();
    previewToggleBtn.hidden = !eligible;
    const isMotion = previewMode === 'motion' && eligible;
    previewToggleBtn.setAttribute('aria-pressed', String(isMotion));
    previewToggleBtn.textContent = isMotion ? '暂停预演' : '开启预演';
    previewToggleBtn.title = isMotion
      ? `悬停产品约 ${HOVER_COVER_MS / 1000} 秒后静默预演，点击暂停`
      : '点击开启悬停预演';
    home.dataset.previewMode = isMotion ? 'motion' : 'static';
    if (!isMotion) stopAllMotionPreviews(true);
    else if (isProduct(current)) scheduleMotionPreview(current);
  }

  previewToggleBtn?.addEventListener('click', () => {
    previewMode = previewMode === 'motion' ? 'static' : 'motion';
    try { sessionStorage.setItem('yuguang_preview_mode', previewMode); } catch { /* 当前页面仍可切换 */ }
    syncPreviewToggleUI();
    showToast(previewMode === 'motion'
      ? `悬停约 ${HOVER_COVER_MS / 1000} 秒后静默预演，点击进入续播`
      : '已暂停悬停预演：首页仅显示静态封面，点进详情按需播放');
  });
  syncPreviewToggleUI();

  // --- 移动端无障碍抽屉菜单 (#mobile-menu) ---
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
    negativeImg.src = photoSrc(pid);

    if (FINDER_IDX >= 0 && layers[FINDER_IDX]) {
      const fLayer = layers[FINDER_IDX];
      const pal = workPalette(FINDER_IDX);
      Color.paint(fLayer, pal);
      if (plateFrames[FINDER_IDX]) Color.paint(plateFrames[FINDER_IDX], pal);
      const envImg = q('.env-bg', fLayer);
      if (envImg) envImg.src = envPhotoSrc(pid);
      const ids = finderSheetIds();
      const imgs = fLayer.querySelectorAll('.finder-hits img');
      ids.forEach((id, k) => { if (imgs[k]) imgs[k].src = thumbSrc(id); });
      const qText = q('.fq-text', fLayer);
      if (qText) qText.textContent = '木屋　·　飞鸟　·　红色';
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

    // 先让山景沉入天光，再显出屏幕，最后落下题注。所有方向都由当前位移求值。
    const crossing=canBlend && photoSum>0 && photoSum<1 && (prodSum+finderVal)>.0001;
    const remaining=crossing?Math.pow(photoSum,3.1):photoSum;
    const front=crossing?(1-remaining)/(prodSum+finderVal):1;
    const back=crossing?remaining/photoSum:1;
    layers.forEach((el,i)=>{
      const amount=canBlend?norm[i]:Number(i===goal);
      const weight=amount*(isPhoto(i)?back:front);
      el.style.opacity=String(weight);
      el.classList.toggle('active',weight>.0001);
      const plate=plateFrames[i];
      if(!plate)return;
      const envelope=smoothstep(.14,.67,amount);
      const bloom=isFinder(i)?smoothstep(.12,.86,amount):lerp(1,envelope,photoSum**.45);
      plate.style.opacity=String(bloom);
      const zoom=lerp(isFinder(i) ? .985 : .962,1,smoothstep(.1,.94,amount));
      plate.style.transform=amount>=.999||reduced.matches?'none':`scale(${zoom.toFixed(5)})`;
      plate.nextElementSibling.style.opacity=String(smoothstep(.5,.91,amount));
    });
    renderPrint();
  }

  const axes = mix.map((val, i) => kit.spring(val, v => {
    mix[i] = v;
    kit.paint(drawLayers);
  }, 15, 1, 0.001));

  function aim(i, fast = false) {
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
    if (prev !== i) $('value').textContent = num(i+1);

    home.classList.toggle('is-product', !isPhoto(i));
    $('status').textContent = `${works[i].title}，${works[i].desc}`;
    $('open').setAttribute('aria-label', `查看 ${works[i].title}`);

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
    readyPromises[i].then(() => {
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
    // 离开至顶部/页面外立刻取消未触发预演；离开目录项时给 220ms 缓冲让鼠标平滑移入中央封面而不中断播放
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
        pinHover();
        choose(sourcePhotoWork);
      }
    }, 520);
  }

  rows.forEach((btn, i) => {
    let inside = false;
    btn.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || dialog.open || drag) return;
      stayHover();
      hoverPreview = !isPhoto(i);
      if (inside) return;
      inside = true;
      // 在新封面选中前的 48ms 内，上一项也不能突然开始播放。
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
      // 触屏首次轻点选中预览，再次轻点或点封面打开详情；桌面鼠标与键盘直接打开
      const shouldOpen = (finePointer.matches && e.pointerType !== 'touch') || !e.detail || current === i;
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

  // #surface 覆盖全屏负责拖动与点击，此处无需在被遮挡的 plateFrames 上重复绑死监听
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

  // 拖动区分最大偏移（来回拖回原点绝不误触点击）；先捕获实时视频帧与时刻再暂停，确保点击零闪回续播
  surface.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag || dialog.open || menuOpen) return;
    const handoffAtPress = captureActivePreviewHandoff(current);
    pressInfo = {
      x: e.clientX, y: e.clientY, id: e.pointerId, t: e.timeStamp, maxOffset: 0,
      handoffSec: handoffAtPress?.sec ?? null,
      handoffFrameUrl: handoffAtPress?.frameUrl ?? null
    };
    pauseAtmosphere();
    stopAllMotionPreviews(false, Boolean(handoffAtPress));
    if (reduced.matches || !canBlend) return;
    clearTimeout(hoverTimer);
    epoch++;
    axes.forEach(a => a.stop());
    cursorSpring.stop();
    const from = majorIndex(mix);
    if (isPhoto(from)) morphStartScale = readLiveCoverScale(from);
    const alt = majorIndex(mix.map((v, k) => (k === goal ? -1 : v)));
    const pair = mix[alt] > 0.005 ? [alt, goal].sort((a, b) => a - b) : null;
    drag = {
      id: e.pointerId, x: e.clientX, base: mix.slice(), cursorY: cursorSpring.value,
      pair, from, restore: current, dist: Math.min(480, innerWidth * 0.62), moved: false
    };
    surface.setPointerCapture(e.pointerId);
    home.classList.add('holding');
  });

  surface.addEventListener('pointermove', e => {
    if (pressInfo && pressInfo.id === e.pointerId) {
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
    if (Math.abs(dx) < 5 && !drag.moved) return;
    drag.moved = true;
    $('hint').classList.add('used');
    const to = drag.pair ? drag.pair[dx > 0 ? 1 : 0] : wrap(drag.from + (dx > 0 ? 1 : -1));
    const t = clamp(Math.abs(dx) / drag.dist);
    axes.forEach((axis, k) => axis.to(drag.base[k] * (1 - t) + Number(k === to) * t, true));
    const lead = majorIndex(mix);
    if (current !== lead) mark(lead, true);
    if (drag.pair) cursorSpring.to(drag.cursorY * (1 - t) + rowCenters[to] * t, true);
    else if (Math.abs(to - drag.from) === 1) cursorSpring.to(rowCenters[drag.from] * (1 - t) + rowCenters[to] * t, true);
    else cursorSpring.to(rowCenters[lead], true);
    drawLayers();
  });

  function endDrag(cancel, e) {
    resumeAtmosphere();
    const savedHandoffSec = pressInfo?.handoffSec ?? null;
    const savedHandoffFrame = pressInfo?.handoffFrameUrl ?? null;
    const clickCandidate = pressInfo && pressInfo.maxOffset < 7 && !cancel && e &&
      e.pointerId === pressInfo.id && (e.timeStamp - pressInfo.t < 420) && !dialog.open;
    pressInfo = null;

    if (drag) {
      const { id, restore, moved } = drag;
      drag = null;
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
      home.classList.remove('holding');
      const target = (!moved || cancel) ? restore : majorIndex(mix);
      if (!clickCandidate) stopAllMotionPreviews(false, false);
      mark(target);
      aim(target, true);
    }
    if (clickCandidate) {
      openDetail(current, $('open'), { handoffSec: savedHandoffSec, handoffFrameUrl: savedHandoffFrame });
    } else if (!isProduct(current)) {
      stopAllMotionPreviews(false, false);
    }
  }

  surface.addEventListener('pointerup', e => endDrag(false, e));
  surface.addEventListener('pointercancel', () => endDrag(true));
  surface.addEventListener('lostpointercapture', () => endDrag(true));
  window.addEventListener('blur', () => endDrag(true));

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

  function applyReducedMotion() {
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
  // 静态 Hash 路由与来源感知状态同步
  // =====================================================================
  function routeHashFor(page, extra = {}) {
    if (page === '' || page === 'home') return '';
    if (page === 'work') return (extra.viewMode || worksViewMode) === 'list' ? '#works/list' : '#works';
    if (page === 'photos') return '#photos';
    if (page === 'craft') return extra.anchor ? `#${extra.anchor}` : extra.demo ? '#'+extra.demo.key : '#craft';
    if (page === 'about') return '#about';
    if (typeof page === 'number') {
      const w = works[page];
      if (!w) return '#works';
      if (w.kind === 'product') return `#work/${w.slug}`;
      if (w.kind === 'photo') return `#photo/${w.slug}`+(activePage===page&&albumFrame?"/"+albumFrame:"");
      if (w.kind === 'finder') return '#index';
    }
    return '';
  }

  function parseRoute(rawHash) {
    const clean = (rawHash || '').replace(/^#/, '').trim();
    if (!clean) return { type: 'home' };
    if (clean === 'check') return { type: 'home', check: true };
    if (clean === 'works') return { type: 'page', page: 'work', viewMode: 'grid' };
    if (clean === 'works/list') return { type: 'page', page: 'work', viewMode: 'list' };
    if (clean === 'photos') return { type: 'page', page: 'photos' };
    if (clean === 'about') return { type: 'page', page: 'about' };
    if (clean === 'craft' || clean.startsWith('craft-') || clean.startsWith('note-')) {
      return { type: 'page', page: 'craft', anchor: clean === 'craft' ? null : clean };
    }
    if (clean === 'index' || clean === 'study/finder' || clean === 'finder') {
      return { type: 'work', id: FINDER_IDX };
    }
    // 支持规范 #work/<slug> 与旧简历链接 #work-<slug>（兼容历史 #work/autoloop -> #work/threadline）
    const workMatch = /^work[\/-]([a-z0-9-]+)$/i.exec(clean);
    if (workMatch) {
      const rawSlug = workMatch[1].toLowerCase();
      const slug = rawSlug === 'autoloop' ? 'threadline' : rawSlug;
      const idx = works.findIndex(w => w.kind === 'product' && w.slug === slug);
      if (idx >= 0) return { type: 'work', id: idx, legacy: rawSlug !== slug };
      return { type: 'invalid', raw: rawHash };
    }
    const photoMatch = /^photo[\/-]([a-z0-9-]+)(?:\/(\d+))?$/i.exec(clean);
    if (photoMatch) {
      const slug = photoMatch[1].toLowerCase();
      // 旧分卷的链接按当时的照片编号定位，避免重新排片后跳到另一张图。
      const previous = {
        'last-light':[3192,3108,3154,3141,3080],
        'along-shore':[3567,3536,3458,3335],
        'blue-distance':[3615,3780,3444]
      };
      if (Object.hasOwn(previous, slug)) {
        const ids = previous[slug];
        const pid = ids[Math.min(Number(photoMatch[2] || 0), ids.length - 1)];
        const roll = works.find(w => w.kind === 'photo' && w.pics.includes(pid));
        if (roll) return {type: 'work', id: roll.id, frame: roll.pics.indexOf(pid), legacy: true};
      }
      const idx = works.findIndex(w => w.kind === 'photo' && w.slug === slug);
      if (idx >= 0) return { type: 'work', id: idx, frame: Math.min(works[idx].pics.length-1,Number(photoMatch[2] || 0)) };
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
    const top = navStack[navStack.length - 1];
    if (!top) {
      closeBtn.textContent = '← 返回封面';
      goHomeBtn.hidden = true;
      return;
    }
    if (top.archive) {closeBtn.textContent='← 返回收藏室';goHomeBtn.hidden=false;} else if (top.source === 'work') {
      closeBtn.textContent = top.viewMode === 'list' ? '← 返回产品列表' : '← 返回 AI 产品';
      goHomeBtn.hidden = false;
    } else if (top.source === 'photos') {
      closeBtn.textContent = '← 返回卷架';
      goHomeBtn.hidden = false;
    } else if (top.source === 'finder') {
      closeBtn.textContent = '← 返回底片索引';
      goHomeBtn.hidden = false;
    } else if (top.source === 'craft') {
      closeBtn.textContent = '← 返回交互设计';
      goHomeBtn.hidden = false;
    } else if (top.source === 'about') {
      closeBtn.textContent = '← 返回 About';
      goHomeBtn.hidden = false;
    } else if (typeof top.source === 'number' && works[top.source]) {
      closeBtn.textContent = `← 返回 ${works[top.source].shortTitle}`;
      goHomeBtn.hidden = false;
    } else if (top.source === 'direct') {
      closeBtn.textContent = typeof activePage === 'number' && (isPhoto(activePage) || isFinder(activePage)) ? '← 摄影总览' : '← 作品总览';
      goHomeBtn.hidden = false;
    } else {
      closeBtn.textContent = '← 返回封面';
      goHomeBtn.hidden = true;
    }
  }

  // =====================================================================
  // P0.1 · 高可靠视频放映机与章节定位控制器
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
    const inlineSeekBtns = [...contentEl.querySelectorAll('.inline-seek-btn[data-inline-seek]')];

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

    const refreshCachedFrame = () => {
      const snap = captureDetailVideoFrame(true);
      if (snap) lastValidDetailFrameUrl = snap;
    };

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
      if (video.readyState < 1 || (!armed && video.currentTime === 0)) {
        return;
      }
      // 无 Range 回退线性播时，刚从头起播（< 章节0）不假高亮；真实播到后续章节仍正常跟随
      const t = video.currentTime;
      if (rangeUnsupported && t < (w.chapters[0]?.t ?? 4) - 0.5) return;
      let match = -1;
      for (let k = 0; k < w.chapters.length; k++) {
        if (t + 0.35 >= w.chapters[k].t) match = k;
      }
      if (match !== activeChapterIdx) setChapterHighlight(match);
    };

    const syncToggleText = () => {
      if (!toggleBtn) return;
      if (!armed) {
        toggleBtn.textContent = `▶ 播放${w.videoKind || '实机录屏'}（${w.duration}）`;
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else if (video.ended) {
        toggleBtn.textContent = '▶ 再次播放';
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else if (video.paused) {
        toggleBtn.textContent = '▶ 继续播放';
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else {
        toggleBtn.textContent = 'Ⅱ 暂停';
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
      // 激活原生 controls 后移除外层 button 语义，杜绝 nested-interactive 无障碍冲突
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

    async function seekAndPlay(targetSec, label = '', chapterIdx = -1, bringIntoView = true) {
      const tok = ++seekToken;
      lastRequestedSeek = { targetSec, label, chapterIdx };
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
      setStatus(label ? `正在定位：${label}...` : '正在加载实机录屏...');
      ensureArmed(false);

      try {
        await waitForReadyMetadata(tok);
        if (signal.aborted || tok !== seekToken) return;

        const safeTarget = clamp(targetSec, 0, Math.max(0, (video.duration || targetSec) - 0.1));
        if (safeTarget > 0.25 && !isTimeSeekable(safeTarget)) {
          rangeUnsupported = true;
          setChapterHighlight(-1);
          setStatus(
            `当前静态服务未返回 HTTP 206 分段定位（仅支持顺序播放），无法直接跳至 ${label || safeTarget + 's'}，已从头开始播放。`,
            true
          );
          video.play().catch(() => {});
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
          // 慢速缓冲尚未真正落帧时绝不假高亮，等待真实 seeked/timeupdate 落地后再点亮
          setChapterHighlight(-1);
          setStatus(`正在缓冲 ${label || safeTarget.toFixed(1) + 's'}，帧到达后自动高亮...`);
        } else if (safeTarget > 0.5 && drift > 0.8) {
          rangeUnsupported = true;
          setChapterHighlight(-1);
          setStatus(`播放头位于 ${video.currentTime.toFixed(1)}s（未能定位至 ${label || safeTarget + 's'}），当前静态服务可能不支持 HTTP Range。`, true);
        } else {
          if (chapterIdx >= 0) setChapterHighlight(chapterIdx);
          else syncChapterByTime();
          if (label === '续播片段') {
            setStatus(`正从 ${video.currentTime.toFixed(1)}s 续播`);
          } else {
            setStatus(label ? `已定位：${label}（${video.currentTime.toFixed(1)}s）` : `${w.videoKind || '实机录屏'}（${w.duration}）`);
          }
        }

        await video.play().catch(err => {
          if (signal.aborted || tok !== seekToken) return;
          if (err?.name === 'NotAllowedError') {
            dismissHandoffStill();
            setStatus(`已定位至 ${video.currentTime.toFixed(1)}s，请点击播放器开始播放`);
          }
        });
        syncToggleText();
      } catch (err) {
        if (signal.aborted || tok !== seekToken || err?.message === 'cancelled') return;
        setChapterHighlight(-1);
        errorBox.hidden = false;
        setStatus('视频加载失败，可点击重试或先阅读下方文字与开源仓库。', true);
      }
    }

    toggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      if (!armed) {
        seekAndPlay(0, '', -1, false);
        return;
      }
      if (video.ended) {
        seekAndPlay(0, '从头开始', -1, false);
        return;
      }
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        seekToken++; // 取消任何未落地的跳转意图
        video.pause();
      }
    }, { signal });

    replayBtn?.addEventListener('click', e => {
      e.stopPropagation();
      seekAndPlay(0, '从头重播', -1, true);
    }, { signal });

    cinemaBox?.addEventListener('click', () => {
      if (!armed) seekAndPlay(0, '', -1, false);
    }, { signal });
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

    inlineSeekBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.inlineSeek);
        const chIdx = Number(btn.dataset.inlineCh);
        const code = btn.dataset.inlineCode || '';
        const lbl = btn.dataset.inlineLabel || '';
        seekAndPlay(sec, `${code} ${lbl}`.trim(), Number.isFinite(chIdx) ? chIdx : -1, true);
      }, { signal });
    });

    retryBtn?.addEventListener('click', () => {
      ensureArmed(true);
      seekAndPlay(
        lastRequestedSeek.targetSec,
        lastRequestedSeek.label || '重新加载',
        lastRequestedSeek.chapterIdx,
        false
      );
    }, { signal });

    video.addEventListener('play', syncToggleText, { signal });
    video.addEventListener('loadeddata', () => {
      if (video.readyState >= 2) dismissHandoffStill();
    }, { signal });
    video.addEventListener('canplay', () => {
      if (video.readyState >= 2) dismissHandoffStill();
    }, { signal });
    video.addEventListener('playing', () => {
      syncToggleText();
      if (video.readyState >= 2) {
        dismissHandoffStill();
        refreshCachedFrame();
      }
    }, { signal });
    video.addEventListener('seeked', () => {
      if (video.readyState >= 2) refreshCachedFrame();
    }, { signal });
    video.addEventListener('pause', () => {
      syncToggleText();
      if (armed && video.currentTime > 0) lastDetailPlayTime.set(w.slug, video.currentTime);
    }, { signal });
    video.addEventListener('ended', () => {
      syncToggleText();
      setStatus('实机录屏已播完，可点「重播」或任选章节复看。');
    }, { signal });
    video.addEventListener('timeupdate', () => {
      syncChapterByTime();
      if (armed && video.currentTime > 0) lastDetailPlayTime.set(w.slug, video.currentTime);
    }, { signal });
    video.addEventListener('seeked', () => {
      syncChapterByTime();
      if (video.readyState >= 2) dismissHandoffStill();
    }, { signal });
    video.addEventListener('error', () => {
      if (!armed) return;
      dismissHandoffStill();
      setChapterHighlight(-1);
      errorBox.hidden = false;
      setStatus('实机视频暂时无法加载，请重试或检查本地服务。', true);
    }, { signal });

    syncToggleText();

    // 若从播放中悬停预演或手记/章节直链进入，直接定位续播（视频已在首屏顶部，不触发突兀滚动）
    if (typeof opts.initialSeekSec === 'number') {
      const ch = opts.initialChapterIdx >= 0 ? w.chapters[opts.initialChapterIdx] : null;
      const lbl = ch ? `${ch.code} ${ch.label}` : `${opts.initialSeekSec}s`;
      seekAndPlay(opts.initialSeekSec, lbl, opts.initialChapterIdx ?? -1, false);
    } else if (typeof opts.handoffSec === 'number' && opts.handoffSec >= 0 && !reduced.matches) {
      seekAndPlay(opts.handoffSec, '续播片段', -1, false);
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
  // ACT 2 · 详情页、目录与 About 渲染
  // =====================================================================
  let toastTimer = null;
  async function copyWithFeedback(value, message) {
    try {
      await navigator.clipboard.writeText(value);
      showToast(message);
    } catch {
      showToast('请手动复制：' + value, true);
    }
  }

  function showToast(msg, manual = false) {
    (dialog.open ? dialog : document.body).appendChild(toastEl);
    toastEl.classList.toggle('manual', manual);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), manual ? 12000 : 2500);
  }

  function renderProductSpread(w, opts = {}) {
    Color.paint(dialog, workPalette(w.id));
    const productIds = works.filter(item => item.kind === 'product').map(item => item.id);
    const posInProducts = productIds.indexOf(w.id);
    const prevIdx = productIds[(posInProducts - 1 + productIds.length) % productIds.length];
    const nextIdx = productIds[(posInProducts + 1) % productIds.length];

    const videoFirst = (typeof opts.handoffSec === 'number' && opts.handoffSec >= 0 && !reduced.matches)
      || typeof opts.initialSeekSec === 'number';
    const actionsHTML = `
      <div class="spread-actions">
        ${w.links.map(l => `<a class="u-line ${l.primary ? 'primary-link' : ''}" href="${l.href}" ${l.download ? 'download' : ''} ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${l.label}</a>`).join('')}
        <button type="button" class="u-line" id="copy-project-link">复制链接</button>
      </div>
    `;
    const briefStripHTML = `
      <section class="brief-strip" aria-label="分工边界与快捷验证">
        <div class="brief-cell">
          <span>分工与边界</span>
          <p>${w.roleSummary}</p>
        </div>
        <div class="brief-cell">
          <span>直接验证</span>
          <p>${w.verifySummary}${Array.isArray(w.verifyActions) && w.verifyActions.length ? `
            <span class="inline-seek-row">
              ${w.verifyActions.map(a => `<button type="button" class="u-line inline-seek-btn" data-inline-seek="${a.seekSec}" data-inline-ch="${a.chapterIdx}" data-inline-code="${a.code}" data-inline-label="${a.label}"><em>${a.code}</em> ${a.label} ▸</button>`).join('')}
            </span>` : ''}</p>
        </div>
      </section>
    `;
    const playerStageHTML = `
      <section class="hero-plate screening-plate" id="hero-plate">
        <div class="cinema-box" id="cinema-box" role="button" tabindex="0" aria-label="点击播放 ${w.title} ${w.videoKind || '实机录屏'}（${w.duration}）">
          <video id="detail-video" data-src="${w.film}" ${opts.handoffFrameUrl ? '' : `poster="${w.cover}"`} playsinline preload="none"></video>
          ${opts.handoffFrameUrl ? `<img class="handoff-still" id="handoff-still" src="${opts.handoffFrameUrl}" alt="" aria-hidden="true">` : ''}
        </div>
        <div class="player-error" id="player-error" hidden role="alert">
          <span>视频加载异常，请检查网络或本地 Range 预览服务。</span>
          <button type="button" class="u-line" id="player-retry-btn">重试加载 ↻</button>
        </div>
      </section>

      <div class="chapter-strip">
        <div class="player-controls-row">
          <div class="player-primary-ops">
            <button type="button" class="u-line play-text-cue" id="cinema-toggle-btn" aria-pressed="false">▶ 播放${w.videoKind || '实机录屏'}（${w.duration}）</button>
            <button type="button" class="u-line replay-text-cue" id="cinema-replay-btn">↻ 从头重播</button>
            ${videoFirst ? `<button type="button" class="u-line jump-brief-cue" id="jump-brief-btn">设计取舍 ↓</button>` : ''}
          </div>
          <span class="player-status" id="player-status" role="status" aria-live="polite">点击章节从此处播放</span>
        </div>
        <div class="chapter-btns" aria-label="视频章节直达">
          ${w.chapters.map(c => `<button type="button" class="u-line chapter-btn" data-seek="${c.t}" aria-pressed="false"><small>${c.code}</small><span>${c.label}</span></button>`).join('')}
        </div>
      </div>
    `;

    const platesGalleryHTML = Array.isArray(w.plates) && w.plates.length ? `
      <section class="plate-gallery" aria-label="${w.title} 高清产品架构与交互图册">
        <div class="plate-gallery-head">
          <span>ARCHITECTURE &amp; MECHANICS · 高清图册</span>
          <small>点击任意图版查看 2× 原图 ↗</small>
        </div>
        <div class="plate-gallery-grid">
          ${w.plates.map(p => `
            <a class="plate-tile" href="${p.src}" target="_blank" rel="noopener noreferrer">
              <div class="plate-tile-media">
                <img src="${p.src}" alt="${p.title}" loading="lazy" decoding="async">
              </div>
              <div class="plate-tile-cap">
                <small>${p.code}</small>
                <strong>${p.title}</strong>
              </div>
            </a>
          `).join('')}
        </div>
      </section>
    ` : '';

    contentEl.innerHTML = `
      <article class="product-spread ${videoFirst ? 'intent-video' : 'intent-summary'}" data-entry-intent="${videoFirst ? 'video' : 'summary'}">
        <div class="opening">
          <div class="introduction">
            <div class="work-type"><i></i>${w.kicker}</div>
            <h1 id="heading">${w.title}</h1>
            <p class="lead">${w.lead}</p>
            <p class="byline">${w.roleChips.join('　/　')}</p>
            ${actionsHTML}
          </div>
          <div class="project-film">${playerStageHTML}</div>
        </div>
        <div id="brief-after-video">
          <p class="product-hook">${w.hookQuestion}</p>
          ${briefStripHTML}
          ${platesGalleryHTML}
        </div>

        <!-- 第二幕：信息型小标题、设计取舍与代价、输入到输出实现链路、可展开技术细节与精准口径 -->
        <section class="spread-columns">
          <div class="brief-col">
            <div class="brief-section">
              <h2 class="brief-h2">${w.decisionHeading}</h2>
              <ul class="qa-list">
                <li>
                  <span class="qa-tag">设计决定</span>
                  <p>${w.tradeoff.decision}</p>
                </li>
                <li>
                  <span class="qa-tag">代价与限制</span>
                  <p>${w.tradeoff.cost}</p>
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
                      <p>${item.detail}</p>
                    </div>
                  </li>
                `).join('')}
              </ol>

              <details class="deep-dive">
                <summary class="u-line"><span class="summary-closed">展开技术边界、分工与核验细节 ↓</span><span class="summary-open">收起技术边界、分工与核验细节 ↑</span></summary>
                <ul class="deep-dive-list">
                  ${w.deepDive.map(line => `<li>${line}</li>`).join('')}
                </ul>
              </details>
            </div>
          </div>

          <aside class="spec-col">
            <div class="ledger-box">
              <div class="ledger-title">KEY EVIDENCE · 可核实口径</div>
              <ul class="scoped-ledger">
                ${w.metrics.map(m => `
                  <li>
                    <div class="sl-top"><span>${m.k}</span><strong>${m.v}</strong></div>
                    <small>${m.scope}</small>
                  </li>
                `).join('')}
              </ul>
            </div>

            <div class="ledger-box spec-box">
              <div class="ledger-title">SOURCE &amp; NOTES · 源码与关联手记</div>
              ${w.isPrivateWorkbench ? `<p class="private-note">私有研究工作台，详见上方 48 秒脱敏录屏与本页完整口径；单页简历聚焦另外三件可公开核验项目。</p>` : ''}
              <div class="side-links">
                ${(w.sideLinks || w.links).map(l => `<a class="u-line ${l.primary ? 'spec-link' : ''}" href="${l.href}" ${l.download ? 'download' : ''} ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${l.label}</a>`).join('')}
                ${w.relatedNoteId ? `<button type="button" class="u-line side-note-btn" data-open-note="${w.relatedNoteId}">体验交互动效 →</button>` : ''}
              </div>
            </div>
          </aside>
        </section>

        <footer class="spread-foot">
          <button type="button" class="u-line foot-prev" data-jump-work="${prevIdx}">← ${num(prevIdx + 1)} ${works[prevIdx].shortTitle}</button>
          <button type="button" class="u-line foot-all" data-jump-page="work">全部 AI 产品</button>
          <button type="button" class="u-line foot-next" data-jump-work="${nextIdx}">${num(nextIdx + 1)} ${works[nextIdx].shortTitle} →</button>
        </footer>
      </article>
    `;

    playerCleanup = mountProductPlayer(w, opts);

    $('jump-brief-btn')?.addEventListener('click', () => {
      $('brief-after-video')?.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
    });

    $('copy-project-link')?.addEventListener('click', () => {
      const shareUrl = `${location.origin}${location.pathname}#work/${w.slug}`;
      const isLocal = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname);
      const msg = isLocal
        ? `已复制本机直达地址：#work/${w.slug}（仅本机预览有效）`
        : `已复制项目直达链接：#work/${w.slug}`;
      copyWithFeedback(shareUrl, msg);
    });

    contentEl.querySelectorAll('[data-jump-work]').forEach(btn => {
      btn.addEventListener('click', () => openDetail(Number(btn.dataset.jumpWork), btn, { keepStack: true }));
    });
    contentEl.querySelectorAll('[data-jump-page]').forEach(btn => {
      btn.addEventListener('click', () => openDetail(btn.dataset.jumpPage, btn));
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

  // 同源收藏室复用完整的抽片、光学与手势实现。主站只管理入口、历史和焦点。
  function renderArchive(page,opts) {
    const frame=document.createElement('iframe');
    frame.id='film-room';
    frame.title='胶卷收藏室';
    albumFrame=opts.startFrame||0;
    const state={keyboard:!!previousFocus?.matches?.(':focus-visible'),indexed:isFinder(page),roll:isPhoto(page)?PHOTO_INDICES.indexOf(page)+1:null,
      frame:albumFrame,...opts.restoreSnap?.archive};
    let playing=false,pushed=false,rewinding=false;
    contentEl.innerHTML='<h1 id="heading" class="sr">胶卷收藏室</h1><div class="film-wait"><button id="film-cancel">← 返回</button><span role="status">正在打开卷架…</span></div>';
    $('film-cancel').onclick=handleBack;
    let timeout=setTimeout(()=>{
      const msg=q('.film-wait span');
      if(msg)msg.innerHTML='卷架暂时未能打开。<button id="film-retry">重试</button>';
      if($('film-retry'))$('film-retry').onclick=()=>openNow(page,null,{...opts,keepStack:true,skipHash:true});
    },8500);
    const live=()=>frame.isConnected && dialog.open && $('film-room')===frame && passage?.entering!==false;
    const host=frame.filmHost={
      state,light:Color.light,
      label:navStack.at(-1)?.source==='direct'?'返回封面':$('close').textContent.replace(/^← */,''),
      dispose(){
        clearTimeout(timeout);
        frame.filmHost=null;
        if(dialog.open&&frame.classList.contains('visible')&&!reduced.matches){
          frame.removeAttribute('id');
          frame.inert=true;
          frame.className='leaving-film';
          frame.animate([{opacity:1},{opacity:0}],{duration:530,easing:'ease-in-out',fill:'forwards'}).finished
            .then(()=>frame.remove(),()=>frame.remove());
        }else frame.remove();
      },
      ready(){
        clearTimeout(timeout);
        if(!live())return;
        q('.film-wait')?.remove();
        frame.classList.add('visible');
      },
      view(indexed){
        if(!live())return;
        activePage=indexed?FINDER_IDX:'photos';
        syncUrlHash(routeHashFor(activePage),true);
      },
      mark(roll,index){
        if(!live()||roll.local||rewinding)return;
        activePage=PHOTO_INDICES[roll.num-1];
        albumFrame=index;
        const push=!playing&&!state.roll;
        if(push)pushed=true;
        playing=true;
        syncUrlHash(routeHashFor(activePage),!push);
      },
      rest(indexed){
        if(!live())return;
        state.roll=null;
        playing=false;
        activePage=indexed?FINDER_IDX:'photos';
        if(pushed&&!rewinding){
          suppressNextPopstate=routeHashFor(activePage);
          history.back();
        }else syncUrlHash(routeHashFor(activePage),true);
        pushed=rewinding=false;
      },
      rewindIfNeeded(route){
        if(!playing||!pushed||!(route.page==='photos'||route.id===FINDER_IDX))return false;
        rewinding=true;
        historyDepth=history.state?.yuguangDepth||0;
        host.rewind();
        return true;
      },
      back(){
        if(!live())return;
        if(navStack.at(-1)?.source==='direct')navStack.pop();
        handleBack();
      },
      projects(archive){
        if(!live())return;
        if(navStack.at(-1)?.source==='work'){handleBack();return}
        if(navStack.at(-1)?.source==='direct')navStack.pop();
        const snap=saveCurrentSnapshot(null);
        snap.archive={...archive,returning:true};
        navStack.push(snap);
        openDetail('work',frame,{keepStack:true});
      }
    };
    frame.src='cabinet-v/?portfolio=5';
    dialog.append(frame);
  }

  function renderCatalog(kind,restoreSnap=null) {
    if(restoreSnap?.viewMode)worksViewMode=restoreSnap.viewMode;
    const subset=works.filter(w=>w.kind==='product');
    const defaultPal=restoreSnap?.entryId??0;
    Color.paint(dialog,defaultPal);
    contentEl.innerHTML=`
      <section class="archive-room">
        <div class="spread-head">
          <div><div class="spread-kicker">DINGGE GU　/　SELECTED WORKS</div><h1 id="heading">AI 产品 <i>Selected Works</i></h1></div>
          <div class="hideaki-toggle" role="group" aria-label="视图模式切换">
            <button type="button" class="u-line ht-btn" data-vmode="grid" aria-pressed="${worksViewMode==='grid'}">图版</button>
            <span class="ht-sep" aria-hidden="true">/</span>
            <button type="button" class="u-line ht-btn" data-vmode="list" aria-pressed="${worksViewMode==='list'}">列表</button>
          </div>
        </div>
        <div id="archive-body"></div>
        <div class="archive-foot-links">
          <a class="u-line" href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button type="button" class="u-line" id="catalog-to-photos">胶卷收藏室 →</button>
          <button type="button" class="u-line" id="catalog-to-about">个人简历与联系 →</button>
        </div>
      </section>`;

    const bodyWrap = $('archive-body');

    function paintArchiveBody() {
      catalogLife?.abort();
      catalogLife = new AbortController();
      const { signal } = catalogLife;

      if (worksViewMode === 'list') {
        bodyWrap.innerHTML = `
          <div class="hideaki-list">
            ${subset.map(w => `
              <button type="button" class="hlist-row" data-entry="${w.id}">
                <span class="mono-note">${num(w.id + 1)}</span>
                <div class="hlist-main">
                  <div class="hlist-title-row"><strong>${w.title}</strong>${w.catLabel ? `<em class="hlist-cat">${w.catLabel}</em>` : ''}</div>
                  <span>${w.desc}</span>
                </div>
                <span class="hlist-proof">${w.listProof || w.metrics.slice(0, 2).map(m => m.v).join(' · ')}</span>
                <span class="hlist-cue">${w.cardCue || '查看详情 →'}</span>
              </button>
            `).join('')}
          </div>
        `;
      } else {
        bodyWrap.innerHTML = `
          <div class="catalog-grid">
            ${subset.map(w => {
              const desktopThumb = w.kind === 'photo' ? thumbSrc(w.pics[0]) : w.cover;
              const mobileThumb = w.kind === 'product' ? w.mobileCover : desktopThumb;
              const metaRight = w.kind === 'photo' ? `${num(w.pics.length)} 张实拍 →` : (w.cardCue || '查看详情 →');
              return `
                <button type="button" class="catalog-card" data-entry="${w.id}">
                  <div class="catalog-tile ${w.kind === 'product' ? 'product-cover-tile' : ''}">
                    <picture>
                      ${w.kind === 'product' ? `<source media="(max-width: 760px)" srcset="${mobileThumb}">` : ''}
                      <img src="${desktopThumb}" alt="${w.title}" loading="lazy">
                    </picture>
                  </div>
                  <div class="catalog-meta"><span>${w.gridMeta || w.kicker}</span><span>${metaRight}</span></div>
                  <h3>${w.title}</h3>
                  <p>${w.desc}</p>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      bindTouch(bodyWrap, dialogTouchKit || controlsKit);

      const bindSingleEntry = btn => {
        const id = Number(btn.dataset.entry);
        const pal = workPalette(id);

        btn.addEventListener('pointerenter', e => {
          if (e.pointerType !== 'mouse') return;
          Color.paint(dialog, pal);
        }, { signal });

        btn.addEventListener('focus', () => {
          if (btn.matches(':focus-visible')) Color.paint(dialog, pal);
        }, { signal });

        btn.addEventListener('pointerleave', () => {
          Color.paint(dialog, defaultPal);
        }, { signal });

        btn.addEventListener('click', () => {
          const snap = saveCurrentSnapshot(id);
          if (snap) navStack.push(snap);
          const tile = q('.catalog-tile', btn);
          openDetail(id, btn, { sourceRect: tile ? Object.assign(tile.getBoundingClientRect(),{cover:tile.querySelector('img').currentSrc}) : null, keepStack: true });
        }, { signal });
      };

      bodyWrap.querySelectorAll('[data-entry]').forEach(bindSingleEntry);

    }

    paintArchiveBody();

    // 恢复滚动位置与键盘焦点（例如从 Autoloop 返回 Works List 时精准还原）
    if (restoreSnap) {
      requestAnimationFrame(() => {
        if (typeof restoreSnap.scrollTop === 'number') {
          dialog.scrollTop = restoreSnap.scrollTop;
        }
        if(restoreSnap.focusSel)contentEl.querySelector(restoreSnap.focusSel)?.focus({preventScroll:true});
        if (restoreSnap.entryId !== null && restoreSnap.entryId !== undefined) {
          const targetBtn = contentEl.querySelector(`[data-entry="${restoreSnap.entryId}"]`);
          targetBtn?.focus({ preventScroll: true });
        }
      });
    }

    contentEl.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        worksViewMode = btn.dataset.vmode;
        contentEl.querySelectorAll('[data-vmode]').forEach(b =>
          b.setAttribute('aria-pressed', String(b.dataset.vmode === worksViewMode))
        );
        syncUrlHash(routeHashFor('work', { viewMode: worksViewMode }), true);
        paintArchiveBody();
      });
    });

    $('catalog-to-craft')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) {snap.focusSel='#'+e.currentTarget.id;navStack.push(snap)}
      openDetail('craft', e.currentTarget, { keepStack: true });
    });
    $('catalog-to-about')?.addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) navStack.push(snap);
      openDetail('about', e.currentTarget, { keepStack: true });
    });
    $('catalog-to-photos')?.addEventListener('click', e => {const snap=saveCurrentSnapshot(null);snap.focusSel='#catalog-to-photos';navStack.push(snap);openDetail('photos',e.currentTarget,{keepStack:true})});
    $('catalog-to-works')?.addEventListener('click', e => openDetail('work', e.currentTarget));
  }

  function renderAboutSpread() {
    Color.paint(dialog, 2.65);
    const out = macroOutlook2027;
    const bioHtml = (profile.bio || []).map(p => `<p class="about-lead">${p}</p>`).join('');
    contentEl.innerHTML = `
      <article>
        <div class="about-spread">
          <figure class="about-figure">
            <img src="${photoSrc(3458)}" alt="通向雪山和赛里木湖的红色跑道 · DSCF3458">
            <figcaption>
              <span>赛里木湖 · 通向雪山的红跑道 · DSCF3458</span>
              <span>XINJIANG · 35MM</span>
            </figcaption>
          </figure>

          <div class="about-bio">
            <div class="spread-kicker">ABOUT · ${profile.city}</div>
            <h1 id="heading">${profile.nameZh}　${profile.nameEn}</h1>
            <div class="about-bio-copy">${bioHtml}</div>
            <ul class="chrono">
              ${profile.chronology.map(c => `<li><strong>${c.year}</strong><span>${c.text}</span></li>`).join('')}
            </ul>
            <p class="about-avail">${profile.availability}</p>
          </div>
        </div>

        ${out ? `
        <section class="outlook-section" aria-labelledby="outlook-title">
          <div class="outlook-head">
            <div class="outlook-kicker">${out.kicker}</div>
            <h2 id="outlook-title">${out.title}</h2>
            <p class="outlook-meta">${out.meta}</p>
          </div>

          <div class="outlook-method">
            <span class="outlook-badge">BUILT WITH AFR 5.0</span>
            <p>${out.toolNote}</p>
          </div>

          <div class="outlook-theses">
            ${out.theses.map(th => `
              <div class="outlook-thesis">
                <span class="outlook-tag">${th.tag}</span>
                <h3>${th.title}</h3>
                <p>${th.summary}</p>
              </div>
            `).join('')}
          </div>

          <div class="outlook-actions">
            <button type="button" class="u-line outlook-toggle-btn" id="outlook-toggle" aria-expanded="false" aria-controls="outlook-body">展开阅读完整研报 ↓</button>
            <button type="button" class="u-line" id="outlook-to-afr">了解制作工具 · AFR 5.0 →</button>
          </div>

          <div class="outlook-body" id="outlook-body" hidden>
            <div class="outlook-chapters">
              ${out.sections.map(sec => `
                <section class="outlook-chapter">
                  <div class="outlook-ch-head">
                    <span class="outlook-ch-num">${sec.num}</span>
                    <h3>${sec.heading}</h3>
                  </div>
                  ${sec.paragraphs.map(p => `<p>${p}</p>`).join('')}
                </section>
              `).join('')}
            </div>

            <div class="outlook-ind-wrap">
              <h4>2027 领先验证指标清单（持续跟踪）</h4>
              <div class="outlook-indicators">
                ${out.indicators.map((ind, idx) => `
                  <div class="outlook-ind">
                    <strong>${num(idx + 1)} · ${ind.k}</strong>
                    <span>${ind.v}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <footer class="outlook-foot">
              <p>${out.disclaimer}</p>
              <div class="outlook-foot-ops">
                <button type="button" class="u-line" id="outlook-collapse">收起研报正文 ↑</button>
                <button type="button" class="u-line" id="outlook-to-afr-foot">查看 AFR 5.0 架构与开源代码 →</button>
              </div>
            </footer>
          </div>
        </section>` : ''}

        <section class="resume-section">
          <div class="doc-col">
            <div class="doc-block">
              <h2>SINGLE-PAGE RESUME · 单页简历</h2>
              ${profile.resumes.map(r => `
                <div class="doc-row">
                  <div><strong>${r.title}</strong><small>${r.sub}</small></div>
                  <div class="doc-ops">
                    <a class="u-line" href="${r.preview || r.pdf}" target="_blank" rel="noopener noreferrer">在线查看 (PDF) ↗</a>
                    <a class="u-line" href="${r.pdf}" download>下载 PDF ↓</a>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="doc-block doc-block-gap">
              <h2>EXPLORE · 交互与摄影</h2>
              <div class="doc-row">
                <div><strong>UI/UX · 交互设计</strong><small>换一张摄影集封面，试试五件交互作品，带走我的动效 Skill</small></div>
                <div class="doc-ops"><button type="button" class="u-line" id="about-to-craft">体验交互设计 →</button></div>
              </div>
              <div class="doc-row">
                <div><strong>Photography · 胶卷收藏室</strong><small>三卷新疆实拍照片，按山野、村落与湖泊编排</small></div>
                <div class="doc-ops"><button type="button" class="u-line" id="about-to-finder">打开卷架 →</button></div>
              </div>
            </div>
          </div>

          <div class="doc-block">
            <h2>CONTACT &amp; LINKS · 联系与主页</h2>
            <div class="doc-row">
              <div><strong>Email</strong><small>点击一键复制邮箱</small></div>
              <div class="doc-ops"><button type="button" class="u-line" id="copy-email">${profile.email}</button></div>
            </div>
            <div class="doc-row">
              <div><strong>Phone</strong><small>深圳 · 点击一键复制号码</small></div>
              <div class="doc-ops"><button type="button" class="u-line" id="copy-phone" style="font-variant-numeric:tabular-nums">${profile.phone}</button></div>
            </div>
            <div class="doc-row">
              <div><strong>GitHub</strong><small>开源与公开项目仓库</small></div>
              <div class="doc-ops"><a class="u-line" href="${profile.github}" target="_blank" rel="noopener noreferrer">github.com/dinggegu-dot ↗</a></div>
            </div>
            <div class="doc-row">
              <div><strong>WearWise 在线试玩</strong><small>12 件实拍白底衣橱免密钥在线体验（GitHub Pages）</small></div>
              <div class="doc-ops"><a class="u-line" href="${profile.wearwise}" target="_blank" rel="noopener noreferrer">打开在线试玩 ↗</a></div>
            </div>
          </div>
        </section>
      </article>
    `;

    $('copy-email').addEventListener('click', () => {
      copyWithFeedback(profile.email, '已复制邮箱：' + profile.email);
    });
    $('copy-phone').addEventListener('click', () => {
      copyWithFeedback(profile.phone, '已复制手机号：' + profile.phone);
    });
    $('about-to-craft').addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) {snap.focusSel='#'+e.currentTarget.id;navStack.push(snap)}
      openDetail('craft', e.currentTarget, { keepStack: true });
    });
    $('about-to-finder').addEventListener('click', e => {
      const snap = saveCurrentSnapshot(null);
      if(snap){snap.focusSel='#about-to-finder';navStack.push(snap)}
      openDetail('photos', e.currentTarget, { keepStack: true });
    });

    const toggleBtn = $('outlook-toggle');
    const bodyBox = $('outlook-body');
    const setOutlookOpen = (open, scrollBack = false) => {
      if (!toggleBtn || !bodyBox) return;
      bodyBox.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.textContent = open ? '收起研报正文 ↑' : '展开阅读完整研报 ↓';
      if (scrollBack) {
        toggleBtn.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
        toggleBtn.focus({ preventScroll: true });
      }
    };
    toggleBtn?.addEventListener('click', () => setOutlookOpen(bodyBox.hidden));
    $('outlook-collapse')?.addEventListener('click', () => setOutlookOpen(false, true));
    const openAfrFromOutlook = e => {
      const snap = saveCurrentSnapshot(null);
      if (snap) { snap.focusSel = '#' + e.currentTarget.id; navStack.push(snap); }
      openDetail(0, e.currentTarget, { keepStack: true });
    };
    $('outlook-to-afr')?.addEventListener('click', openAfrFromOutlook);
    $('outlook-to-afr-foot')?.addEventListener('click', openAfrFromOutlook);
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
    if (!entering && dialog.classList.contains('with-film') && !reduced.matches){
      home.classList.remove('behind-film');
      const out=dialog.animate([{opacity:1},{opacity:0}],{duration:460,easing:'ease-in-out'});
      out.onfinish=()=>{if(dialog.classList.contains('with-film'))closeDialogCleanly()};
      return;
    }
    if (reduced.matches) {
      if (!entering) closeDialogCleanly();
      return;
    }
    const i = activePage;
    const isPlateWork = isProduct(i);
    const fromEl = isPlateWork ? q('.plate-screen',plateFrames[i]) : null;
    const toEl = isPlateWork ? $('cinema-box') : null;
    const first = sourceRect || fromEl?.getBoundingClientRect();
    const end = toEl?.getBoundingClientRect();
    // 退回封面时仅当底层封面确实停在当前同一作品时才执行共享元素反飞，否则平滑淡出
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

    if(!sourceRect){
      const chrome=[q('header',home),listEl,$('controls'),$('hint'),q('.preview-caption',layers[originWork]),q('.mobile-plate-copy',layers[originWork])];
      for(const el of chrome)if(el){
        anim(el,[{opacity:getComputedStyle(el).opacity},{opacity:0,offset:.32},{opacity:0}]);
      }
    }
    anim(stockEl,[{opacity:sourceRect?1:0},{opacity:1,offset:.86},{opacity:1}]);
    anim(q('.bar', dialog), [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1 }]);
    anim(contentEl, [{ opacity: 0 }, { opacity: 0, offset: 0.34 }, { opacity: 1 }]);

    if (canFly) {
      const clone = document.createElement('div');
      clone.className = 'flight';
      clone.setAttribute('aria-hidden', 'true');
      // 只让一张真实画面越过层级，避免复制播放器和拉伸移动端竖版封面。
      const img=new Image();
      img.alt='';
      img.src=handoffFrameUrl || (sourceRect?.cover || fromEl.querySelector('img').currentSrc || works[i].cover);
      img.style.cssText='display:block;width:100%;height:100%;object-fit:cover';
      clone.append(img);
      Object.assign(clone.style, {
        left: `${end.left}px`, top: `${end.top}px`, width: `${end.width}px`, height: `${end.height}px`
      });
      dialog.append(clone);
      p.node = clone;

      if (fromEl && !sourceRect) fromEl.style.visibility = 'hidden';
      toEl.style.visibility = 'hidden';

      const scale=first.width/end.width;
      const dy=first.top-end.top+(first.height-scale*end.height)/2;
      anim(clone,[
        {transform:`translate3d(${first.left-end.left}px,${dy}px,0) scale(${scale})`},
        {transform:'none'}
      ]);
      // 最后一段让实时播放器接过预演停帧。返回时按相反次序退回封面。
      toEl.style.visibility='';
      anim(toEl,[{opacity:0},{opacity:0,offset:.73},{opacity:1}]);
      anim(img,[{opacity:1},{opacity:1,offset:.77},{opacity:0}]);
      if (fromEl&&!sourceRect) {
        fromEl.style.visibility='';
        anim(fromEl,[{opacity:1},{opacity:0,offset:.19},{opacity:0}]);
      }
    }

    effects[0].onfinish = () => {
      if (passage !== p) return;
      clearPassage();
      if (!p.entering) closeDialogCleanly();
    };
  }

  function teardownSubViews() {
    q('.flight.returning',dialog)?.remove();
    catalogLife?.abort();
    if (playerCleanup) {
      playerCleanup();
      playerCleanup = null;
    }
    if (cleanupCraft) {
      cleanupCraft();
      cleanupCraft = null;
    }
    if (dialogTouchKit) {
      dialogTouchKit.destroy();
      dialogTouchKit = null;
    }
    $('film-room')?.filmHost?.dispose();
  }

  function openNow(page, trigger, opts = {}) {
    // 详情返回作品总览时，取可见的播放帧收回原图版，列表视图只恢复焦点。
    const returning = page==='work' && isProduct(activePage) &&
      opts.restoreSnap?.entryId===activePage && opts.restoreSnap.viewMode==='grid' && !reduced.matches;
    const start = returning && (q('.flight',dialog) || $('cinema-box'))?.getBoundingClientRect();
    const still = start && start.bottom>60 && start.top<innerHeight
      ? {rect:start,src:captureDetailVideoFrame()||works[activePage].cover,id:activePage} : null;
    clearPassage();
    teardownSubViews();
    // 保留停帧供 runFlight 克隆，克隆完成后再清理动态预演态
    stopAllMotionPreviews(false, true);

    const initial = !dialog.open;
    if (initial) {
      previousFocus = trigger || document.activeElement;
      originWork = current;
      dialog.showModal();
      if (!opts.keepStack) {
        navStack.length = 0;
        // 仅冷直达单个作品详情时压入 'direct'（展示「← 作品总览 / 封面」）；冷直达顶层栏目直接「← 返回封面」
        if (opts.fromDirect && typeof page === 'number') {
          navStack.push({ source: 'direct', homeWork: DEFAULT_HOME_IDX });
        }
      }
    } else if (!opts.keepStack && !opts.replaceCurrent) {
      navStack.length = 0;
    }

    activePage = page;
    updateBackButtonLabel();

    const single = typeof page === 'number';
    $('pager').hidden = !(single && !isFinder(page));
    let posText = 'DINGGE GU · PHOTOGRAPHY';
    if (single) {
      const w = works[page];
      if (w.kind === 'finder') {
        posText = 'PHOTOGRAPHY · INDEX';
      } else {
        const sameKind = works.filter(item => item.kind === w.kind);
        const kIdx = sameKind.findIndex(item => item.id === w.id);
        posText = `${num(kIdx + 1)} / ${num(sameKind.length)} · ${w.kind === 'product' ? 'AI PRODUCTS' : 'PHOTOGRAPHY'}`;
      }
    } else if (page === 'craft') {
      posText = 'DINGGE GU · UI / UX';
    } else if (page === 'work') {
      posText = 'DINGGE GU · AI PRODUCTS';
    } else if (page === 'about') {
      posText = 'DINGGE GU · ABOUT';
    }
    $('position').textContent = posText;
    dialog.scrollTop = 0;
    reflected.style.opacity='0';

    dialogTouchKit = MotionKit.mount(contentEl);
    dialogTouchKit.setPace(1 / buttonRate);

    const inArchive = page==='photos'||isPhoto(page)||isFinder(page);
    dialog.classList.toggle('with-film',inArchive);
    home.classList.toggle('behind-film',inArchive);
    if (inArchive) {
      dialog.classList.toggle('from-inside',!initial);
      renderArchive(page,opts);
    } else if (single) {
      const w = works[page];
      renderProductSpread(w,opts);
      bindTouch(contentEl, dialogTouchKit);
    } else if (page === 'craft') {
      cleanupCraft=window.YuguangCraft.mount(dialog,contentEl,dialogTouchKit,(workId,button)=>{
        const snap=saveCurrentSnapshot(workId);
        snap.demo=cleanupCraft.snapshot();
        snap.focusSel=`[data-goto-work="${workId}"]`;
        navStack.push(snap);
        openDetail(workId,button,{keepStack:true});
      },{
        anchor:opts.anchor,
        state:opts.restoreSnap?.demo,
        change:key=>syncUrlHash('#'+key,true)
      });
    } else if (page === 'about') {
      renderAboutSpread();
      bindTouch(contentEl, dialogTouchKit);
    } else {
      renderCatalog(page, opts.restoreSnap || null);
      bindTouch(contentEl, dialogTouchKit);
    }

    // 非目录页（Finder / Craft / About / Product）同样支持返回时恢复滚动位置与键盘焦点
    if (opts.restoreSnap && page !== 'work' && page !== 'photos') {
      requestAnimationFrame(() => {
        if (typeof opts.restoreSnap.scrollTop === 'number') {
          dialog.scrollTop = opts.restoreSnap.scrollTop;
        }
        const sel = opts.restoreSnap.focusSel
          || (opts.restoreSnap.entryId != null ? `[data-open-photo="${opts.restoreSnap.entryId}"], [data-goto-work="${opts.restoreSnap.entryId}"]` : null);
        const focusTarget = sel ? contentEl.querySelector(sel) : null;
        focusTarget?.focus({ preventScroll: true });
      });
    } else if (!opts.restoreSnap) {
      // 打开或切换视图时将焦点移至主标题（无障碍播报且避免鼠标点开给左上返回键画生硬焦点框）
      const h = $('heading');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    }

    if (!opts.skipHash) {
      const targetHash = routeHashFor(page, { viewMode: worksViewMode, anchor: opts.anchor, demo: opts.restoreSnap?.demo });
      syncUrlHash(targetHash, Boolean(opts.replaceHash || opts.replaceCurrent));
    }

    if(inArchive)return;
    if(still){
      dialog.scrollTop=opts.restoreSnap.scrollTop||0;
      const tile=q(`[data-entry="${still.id}"] .catalog-tile`,contentEl);
      const dest=tile?.getBoundingClientRect();
      if(dest?.width&&dest.bottom>0&&dest.top<innerHeight){
        const img=new Image();
        img.alt='';img.className='flight returning';img.src=still.src;
        Object.assign(img.style,{left:dest.x+'px',top:dest.y+'px',width:dest.width+'px',height:dest.height+'px',objectFit:'cover'});
        dialog.append(img);
        const {x,y,width}=still.rect;
        const move=img.animate([
          {transform:`translate(${x-dest.x}px,${y-dest.y}px) scale(${width/dest.width})`,opacity:1},
          {transform:'none',opacity:1,offset:.8},{transform:'none',opacity:0}
        ],{duration:660,easing:'cubic-bezier(.25,.64,.26,1)'});
        move.onfinish=()=>img.remove();
        contentEl.animate([{opacity:0},{opacity:1}],{duration:480,easing:'ease-in-out'});
        return;
      }
    }
    if ((initial && !opts.fromDirect) || opts.sourceRect) runFlight(true, opts.sourceRect || null, opts.handoffFrameUrl || null);
    else if (!reduced.matches && !opts.fromDirect) {
      contentEl.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:430,easing:'cubic-bezier(.22,.7,.18,1)'});
    }
    // 克隆完成后清理首页预演层的 playing 态
    stopAllMotionPreviews(false, false);
  }

  function openDetail(page, trigger, opts = {}) {
    clearTimeout(hoverTimer);
    pinHover();
    if (!dialog.open && typeof page === 'number' && page!==current) choose(page);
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
        return c.toDataURL('image/jpeg', 0.88);
      } catch {}
    }
    return liveOnly ? null : lastValidDetailFrameUrl;
  }

  function closeToHome(skipHash = false) {
    openingSeq++;
    navStack.length = 0;
    // 先截取当前播放帧供反飞克隆，立刻暂停防残音，再启动退场飞行并清理视频源
    const exitFrameUrl = captureDetailVideoFrame();
    const curVid = $('detail-video');
    if (curVid && !curVid.paused) {
      try { curVid.pause(); } catch {}
    }

    if (!skipHash) {
      const curDepth = typeof history.state?.yuguangDepth === 'number' ? history.state.yuguangDepth : 0;
      if (curDepth > 0) {
        suppressNextPopstate = startedAtHome ? true : '';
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
    if (playerCleanup) {
      playerCleanup();
      playerCleanup = null;
    }
  }

  // 来源感知返回：优先原生 history.go 回退对应深度（杜绝幽灵历史），冷直达或栈顶无深度时平滑原位恢复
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
    if (top.archive) {openNow(top.source,null,{keepStack:true,restoreSnap:top,replaceHash:true});return}
    if (top.source === 'work' || top.source === 'photos' || top.source === 'craft' || top.source === 'about') {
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
    // HTML <dialog>.close() 的 close 事件异步派发：若极快重新打开弹窗（dialog.open 已为 true），严禁旧事件清空新内容
    if (dialog.open) return;
    clearPassage();
    teardownSubViews();
    lastValidDetailFrameUrl = null;
    contentEl.innerHTML = '';
    dialog.classList.remove('with-film');
    home.classList.remove('behind-film');
    activePage = '';
    previousFocus?.focus({ preventScroll: true });
    choose(originWork);
  });

  $('back').addEventListener('click', () => {
    if (typeof activePage === 'number' && !isFinder(activePage)) {
      openDetail(stepSameKind(activePage, -1), $('back'), { keepStack: true });
    }
  });
  $('forward').addEventListener('click', () => {
    if (typeof activePage === 'number' && !isFinder(activePage)) {
      openDetail(stepSameKind(activePage, 1), $('forward'), { keepStack: true });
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
    if (destPage === 'work' || destPage === 'photos' || destPage === 'craft' || destPage === 'about') {
      navStack.length = 0;
    }
  }

  // 浏览器前进 / 后退与直接输入 Hash 同步
  function applyRouteFromLocation(isInitial = false) {
    if (!isInitial && suppressNextPopstate!==false) {
      const restored=suppressNextPopstate;
      suppressNextPopstate = false;
      if(typeof restored==="string")syncUrlHash(restored,true);
      if (typeof history.state?.yuguangDepth === 'number') historyDepth = history.state.yuguangDepth;
      return;
    }
    if (menuOpen) setMobileMenu(false, false);
    const hasManagedState = typeof history.state?.yuguangDepth === 'number';
    if (hasManagedState) historyDepth = history.state.yuguangDepth;
    const isExternalJump = !isInitial && !hasManagedState;

    const parsed = parseRoute(location.hash);
    if (parsed.legacy) {
      const hash = parsed.type === 'work' ? routeHashFor(parsed.id)
        : '#photo/' + works[parsed.id].slug + (parsed.frame ? '/' + parsed.frame : '');
      syncUrlHash(hash, true);
    }
    const film=$('film-room')?.filmHost;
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
        showToast('未找到对应页面，已为你打开作品总览');
        worksViewMode = 'grid';
        navStack.length = 0;
        suppressHashSync = false;
        openNow('work', null, { fromDirect: isInitial, replaceHash: true });
        return;
      }
      if (dialog.open && activePage==='craft' && parsed.page==='craft') {
        cleanupCraft?.select(parsed.anchor);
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
        openNow(parsed.page, null, {
          fromDirect: isInitial,
          skipHash: true,
          keepStack: !isInitial,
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
          restoreSnap: snap
        });
      }
    } finally {
      suppressHashSync = false;
    }
  }

  window.addEventListener('popstate', () => applyRouteFromLocation(false));

  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (['INPUT', 'TEXTAREA', 'SELECT', 'VIDEO', 'AUDIO'].includes(e.target.tagName) || e.target.closest?.('video, audio')) return;
    if (menuOpen) return;
    if (e.key === 'Escape' && !dialog.open) {
      openingSeq++;
      if (drag) endDrag(true);
      return;
    }
    const d = (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : 0;
    if (!d) return;
    if (dialog.open) {
      if (typeof activePage === 'number') {
        if (isProduct(activePage) && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault();
          openDetail(stepSameKind(activePage, d), null, { keepStack: true });
        }
      }
    } else {
      e.preventDefault();
      pinHover();
      choose(current + d);
      rows[current]?.focus({ preventScroll: true });
    }
  });

  bindTouch(q('.bar', dialog));

  // 启动时解析初始 Hash（支持 #work/autoloop、#work-trading、#works/list、#craft、#check 等直达）
  if (location.hash && location.hash !== '#check') {
    requestAnimationFrame(() => applyRouteFromLocation(true));
  }

  // #check 本地量化验收探针（同时兼容 ?check=1）
  if (location.hash === '#check' || new URLSearchParams(location.search).get('check') === '1') {
    const probe = document.createElement('button');
    probe.id = 'check-probe';
    probe.style.cssText = 'position:fixed;left:24px;top:110px;color:#fff;background:#183040;padding:8px 12px;z-index:30;font:500 12px/1.2 var(--mono);border-radius:2px';
    probe.textContent = '测量八次切换';
    document.body.append(probe);

    probe.addEventListener('click', async () => {
      if (probe.disabled) return;
      probe.disabled = true;
      await Promise.all(readyPromises);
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
