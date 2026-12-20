/**
 * 顾丁阁 Dinge Gu · Quiet Japanese Gallery Portfolio Controller
 * - Hero Archival Stage Switcher (01 AFR 5.0 60fps -> 04 WearWise)
 * - Works Grid / List View Switcher & Quiet Category Filter (hideakihamada.com rhythm)
 * - Hover 8s Silent Loop Previews on Archival Prints (respects prefers-reduced-motion)
 * - Light Gallery Screening Room Modal with Exact Chapter Seek, Keyboard Nav & Focus Restore
 * - Bilingual ZH / EN Toggle & One-Click Email Copy
 */

const REELS = {
  afr: {
    index: '01 / 04',
    spec: '1080P · 60FPS · 52S',
    durationLabelZh: '52s · 60fps',
    durationLabelEn: '52s · 60fps',
    titleZh: 'Atom Flow Research 5.0 · 本地研报与 Obsidian 白板引擎',
    titleEn: 'Atom Flow Research 5.0 · Local Obsidian Research Engine',
    subZh: '研报文件夹 → 4 层 Obsidian 目录 → 跨列分支扇出 → 按月两列时间线 → 固定原文第 11 段',
    subEn: 'Inbox folder → 4-layer Obsidian vault → Branch fanout → Monthly 2-col timeline → Para #11 anchor',
    video: './media/afr-showcase.mp4',
    loop: './media/afr-loop.mp4',
    poster: './media/afr-poster.jpg',
    repoUrl: 'https://github.com/dinggegu-dot/atom-flow-research-public',
    repoLabelZh: '开源仓库：github.com/dinggegu-dot/atom-flow-research-public',
    repoLabelEn: 'Repository: github.com/dinggegu-dot/atom-flow-research-public',
    chapters: [
      { t: 5.5, labelZh: '研报目录与四层结构', labelEn: 'Inbox & 4-Layer Vault', time: '00:05' },
      { t: 14.8, labelZh: '阅读地图与跨列扇出', labelEn: 'Reading Map & Fanout', time: '00:15' },
      { t: 25.8, labelZh: '按月两列与双分论点', labelEn: 'Monthly 2-Col & Branches', time: '00:26' },
      { t: 35.4, labelZh: '纵线论述与原文第 11 段', labelEn: 'Vertical Proof → Para #11', time: '00:35' }
    ]
  },
  trading: {
    index: '02 / 04',
    spec: '1080P · 60FPS · 48S',
    durationLabelZh: '48s · 60fps',
    durationLabelEn: '48s · 60fps',
    titleZh: 'A股实证金融研究中枢 v6.2',
    titleEn: 'A-Share Empirical Research Workbench v6.2',
    subZh: '5,191 只非 ST A 股含 153 只退市股 · 134 板块轮动 · 24 册典籍 · 510300 期权压力台',
    subEn: '5,191 A-shares incl. 153 delisted · 134 sectors · 24-book canon · 510300 ETF options lab',
    video: './media/trading-showcase.mp4',
    loop: './media/trading-loop.mp4',
    poster: './media/trading-poster.jpg',
    repoUrl: '',
    repoLabelZh: '本机日常运行 · 仅公开脱敏实证、板块与 ETF 期权录屏（零个人持仓外泄）',
    repoLabelEn: 'Local production · Sanitized public empirical & ETF options capture only',
    chapters: [
      { t: 5.5, labelZh: '全样本实证与红队', labelEn: '5,191-Stock Proof', time: '00:05' },
      { t: 15.2, labelZh: '134 行业与因子库', labelEn: '134 Sectors & Lab', time: '00:15' },
      { t: 24.3, labelZh: '24 册理论底座 v3.0', labelEn: '24-Book Canon v3.0', time: '00:24' },
      { t: 29.6, labelZh: '510300 期权实验室', labelEn: '510300 Options Lab', time: '00:30' }
    ]
  },
  autoloop: {
    index: '03 / 04',
    spec: '1080P · 60FPS · 48S',
    durationLabelZh: '48s · 60fps',
    durationLabelEn: '48s · 60fps',
    titleZh: 'Autoloop 双 CLI 多 Agent 编排工作台',
    titleEn: 'Autoloop Dual-CLI Multi-Agent Workbench',
    subZh: 'Codex × Antigravity 免 Key 平权 · 独占 git worktree · macOS Seatbelt · 影子交叉核验',
    subEn: 'Codex × Antigravity parity · Isolated git worktrees · macOS Seatbelt · Shadow Verifier',
    video: './media/autoloop-showcase.mp4',
    loop: './media/autoloop-loop.mp4',
    poster: './media/autoloop-poster.jpg',
    repoUrl: 'https://github.com/dinggegu-dot/autoloop-outer-intelligence',
    repoLabelZh: '开源仓库：github.com/dinggegu-dot/autoloop-outer-intelligence',
    repoLabelEn: 'Repository: github.com/dinggegu-dot/autoloop-outer-intelligence',
    chapters: [
      { t: 5.4, labelZh: '双 CLI 运行中枢', labelEn: 'Dual-CLI Hub', time: '00:05' },
      { t: 15.2, labelZh: '动态厂商发送许可', labelEn: 'Vendor Consent', time: '00:15' },
      { t: 20.6, labelZh: '前置决策板与 DAG', labelEn: 'Decision Board & DAG', time: '00:21' },
      { t: 29.9, labelZh: 'Worktree 与影子核验', labelEn: 'Worktree & Shadow QA', time: '00:30' }
    ]
  },
  wearwise: {
    index: '04 / 04',
    spec: '1080P · 60FPS · 48S',
    durationLabelZh: '48s · 60fps',
    durationLabelEn: '48s · 60fps',
    titleZh: 'WearWise 多模态 AI 智能衣橱',
    titleEn: 'WearWise Multimodal AI Wardrobe',
    subZh: '12 件实拍白底胶囊衣橱 · 生活原照一键抠图与诚实识别 · 单件冻结替换 · 三源长期记忆',
    subEn: '12 real studio garments · Raw-photo cutout & honest AI tagging · Frozen swap · 3-source memory',
    video: './media/wearwise-showcase.mp4',
    loop: './media/wearwise-loop.mp4',
    poster: './media/wearwise-poster.jpg',
    repoUrl: 'https://dinggegu-dot.github.io/wearwise/',
    repoLabelZh: '免 Key 在线体验：dinggegu-dot.github.io/wearwise · 源码：github.com/dinggegu-dot/wearwise',
    repoLabelEn: 'Live Zero-Key App: dinggegu-dot.github.io/wearwise · Repo: github.com/dinggegu-dot/wearwise',
    chapters: [
      { t: 5.5, labelZh: '实拍白底平铺与单件换鞋', labelEn: 'Real Flat-Lay & Swap', time: '00:05' },
      { t: 15.4, labelZh: '12 件衣橱与原照白底识别', labelEn: '12 Garments & Cutout', time: '00:15' },
      { t: 25.4, labelZh: '场景叠穿与穿搭灵感拆解', labelEn: 'Scenarios & Inspiration', time: '00:25' },
      { t: 31.9, labelZh: '三源长期审美记忆闭环', labelEn: '3-Source Memory Loop', time: '00:32' }
    ]
  }
};

const REEL_ORDER = ['afr', 'trading', 'autoloop', 'wearwise'];

let currentLang = 'zh';
let currentStageKey = 'afr';
let activeModalKey = null;
let lastFocusedEl = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* 1. Hero Archival Stage Switcher */
function selectStageReel(key) {
  const reel = REELS[key];
  if (!reel) return;
  currentStageKey = key;

  const video = document.getElementById('stage-video');
  const titleEl = document.getElementById('stage-title');
  const subEl = document.getElementById('stage-sub');
  const cueEl = document.getElementById('stage-cue');

  if (titleEl) titleEl.textContent = currentLang === 'en' ? reel.titleEn : reel.titleZh;
  if (subEl) subEl.textContent = currentLang === 'en' ? reel.subEn : reel.subZh;
  if (cueEl) {
    cueEl.textContent = currentLang === 'en'
      ? `▶ Watch Film (${reel.durationLabelEn})`
      : `▶ 放映短片（${reel.durationLabelZh}）`;
  }

  if (video) {
    video.poster = reel.poster;
    if (video.getAttribute('src') !== reel.loop) {
      video.setAttribute('src', reel.loop);
      video.load();
    }
    if (!prefersReducedMotion) {
      video.play().catch(() => {});
    }
  }

  document.querySelectorAll('.reel-tab').forEach(tab => {
    const active = tab.dataset.stage === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

/* 2. Works Grid / List View Switcher */
function setWorksView(view) {
  const isList = view === 'list';
  document.body.classList.toggle('view-list', isList);
  document.querySelectorAll('.view-btn').forEach(btn => {
    const active = btn.dataset.view === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/* 3. Quiet Category Filter */
function setCategory(cat) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-work-cat]').forEach(el => {
    const match = cat === 'all' || el.dataset.workCat === cat;
    el.classList.toggle('is-hidden', !match);
  });
}

/* 4. Hover 8s Silent Loop Preview on Exhibition Prints */
function bindHoverLoops() {
  document.querySelectorAll('.work-print').forEach(print => {
    const vid = print.querySelector('video.work-loop');
    if (!vid) return;

    const startPreview = () => {
      if (prefersReducedMotion) return;
      if (!vid.getAttribute('src') && vid.dataset.src) {
        vid.setAttribute('src', vid.dataset.src);
      }
      print.classList.add('is-previewing');
      vid.play().catch(() => {});
    };

    const stopPreview = () => {
      print.classList.remove('is-previewing');
      vid.pause();
    };

    print.addEventListener('mouseenter', startPreview);
    print.addEventListener('mouseleave', stopPreview);
    print.addEventListener('focusin', startPreview);
    print.addEventListener('focusout', stopPreview);
  });
}

/* 5. Light Gallery Screening Room Modal */
function openScreeningModal(key, seekTime = 0) {
  const reel = REELS[key];
  if (!reel) return;
  if (!activeModalKey) {
    lastFocusedEl = document.activeElement;
  }
  activeModalKey = key;

  const modal = document.getElementById('screening-modal');
  const metaEl = document.getElementById('sc-meta');
  const titleEl = document.getElementById('sc-title');
  const video = document.getElementById('sc-video');
  const chapWrap = document.getElementById('sc-chapters');
  const sourceEl = document.getElementById('sc-source');
  const repoLink = document.getElementById('sc-repo-link');

  if (metaEl) metaEl.textContent = `${reel.index} · ${reel.spec}`;
  if (titleEl) titleEl.textContent = currentLang === 'en' ? reel.titleEn : reel.titleZh;
  if (sourceEl) sourceEl.textContent = currentLang === 'en' ? reel.repoLabelEn : reel.repoLabelZh;

  if (repoLink) {
    if (reel.repoUrl) {
      repoLink.href = reel.repoUrl;
      repoLink.style.display = 'inline-flex';
    } else {
      repoLink.style.display = 'none';
    }
  }

  if (chapWrap) {
    chapWrap.innerHTML = '';
    reel.chapters.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-chap-btn';
      btn.dataset.time = String(ch.t);
      btn.innerHTML = `<small>0${idx + 1} · ${ch.time}</small><strong>${currentLang === 'en' ? ch.labelEn : ch.labelZh}</strong>`;
      btn.addEventListener('click', () => {
        if (!video) return;
        video.currentTime = ch.t;
        video.play().catch(() => {});
        highlightChapter(ch.t);
      });
      chapWrap.appendChild(btn);
    });
  }

  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('sc-close')?.focus();
  }

  if (video) {
    video.poster = reel.poster;
    const needLoad = video.getAttribute('src') !== reel.video;
    if (needLoad) {
      video.setAttribute('src', reel.video);
      video.load();
    }
    const startAt = () => {
      if (seekTime > 0) {
        try { video.currentTime = seekTime; } catch {}
      }
      highlightChapter(seekTime);
      video.play().catch(() => {});
    };
    if (needLoad) {
      video.addEventListener('loadedmetadata', startAt, { once: true });
    } else {
      startAt();
    }
  }
}

function highlightChapter(curTime) {
  const buttons = Array.from(document.querySelectorAll('#sc-chapters .sc-chap-btn'));
  let activeIdx = -1;
  buttons.forEach((b, i) => {
    const t = Number(b.dataset.time || 0);
    if (curTime >= t - 0.35) activeIdx = i;
  });
  buttons.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
}

function closeScreeningModal() {
  const modal = document.getElementById('screening-modal');
  const video = document.getElementById('sc-video');
  if (video) video.pause();
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  document.body.style.overflow = '';
  activeModalKey = null;
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
  lastFocusedEl = null;
}

function stepModalReel(delta) {
  if (!activeModalKey) return;
  const idx = REEL_ORDER.indexOf(activeModalKey);
  const next = REEL_ORDER[(idx + delta + REEL_ORDER.length) % REEL_ORDER.length];
  openScreeningModal(next, 0);
}

/* 6. Bilingual ZH / EN Toggle */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-zh][data-en]').forEach(el => {
    const val = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh');
    if (val !== null) el.textContent = val;
  });
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'en' ? '中文' : 'EN';
  selectStageReel(currentStageKey);
  if (activeModalKey) {
    openScreeningModal(activeModalKey, document.getElementById('sc-video')?.currentTime || 0);
  }
}

/* Initialize */
document.addEventListener('DOMContentLoaded', () => {
  // Subtle header hairline on scroll
  const header = document.getElementById('site-header');
  const syncHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // Hero stage switcher
  document.querySelectorAll('.reel-tab').forEach(tab => {
    tab.addEventListener('click', () => selectStageReel(tab.dataset.stage));
  });
  const stageViewport = document.getElementById('stage-viewport');
  stageViewport?.addEventListener('click', () => openScreeningModal(currentStageKey, 0));
  stageViewport?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openScreeningModal(currentStageKey, 0);
    }
  });
  selectStageReel('afr');

  // Works Grid / List view switcher
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => setWorksView(btn.dataset.view));
  });

  // Works quiet category filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat));
  });

  // Play triggers (prints, chapter links, list buttons, hero CTA)
  document.querySelectorAll('[data-play-roll]').forEach(el => {
    const trigger = e => {
      e.preventDefault();
      const key = el.getAttribute('data-play-roll');
      const seek = Number(el.getAttribute('data-seek') || 0);
      openScreeningModal(key, seek);
    };
    el.addEventListener('click', trigger);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') trigger(e);
      });
    }
  });

  // Screening Room modal controls
  document.getElementById('sc-close')?.addEventListener('click', closeScreeningModal);
  document.getElementById('sc-prev')?.addEventListener('click', () => stepModalReel(-1));
  document.getElementById('sc-next')?.addEventListener('click', () => stepModalReel(1));
  document.getElementById('screening-modal')?.addEventListener('click', e => {
    if (e.target.id === 'screening-modal') closeScreeningModal();
  });
  document.getElementById('sc-video')?.addEventListener('timeupdate', e => {
    highlightChapter(e.target.currentTime);
  });

  document.addEventListener('keydown', e => {
    if (!activeModalKey) return;
    if (e.key === 'Escape') closeScreeningModal();
    if (e.key === 'ArrowRight') stepModalReel(1);
    if (e.key === 'ArrowLeft') stepModalReel(-1);
  });

  // Bilingual toggle
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });

  // One-click email copy
  document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
    const email = 'dinggegu@link.cuhk.edu.cn';
    try {
      await navigator.clipboard.writeText(email);
      showToast(currentLang === 'en' ? 'Copied: dinggegu@link.cuhk.edu.cn' : '已复制邮箱：dinggegu@link.cuhk.edu.cn');
    } catch {
      showToast(email);
    }
  });

  bindHoverLoops();
});
