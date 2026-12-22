/* 轻量零依赖中英双语切换模块（localStorage 记忆，就地无刷新刷新 UI 与内容投影）。 */
window.PortfolioI18n = (() => {
  const STORAGE_KEY = 'dg_lang';
  let lang = 'zh';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') lang = saved;
  } catch {}

  const UI = {
    zh: {
      'nav.works': 'AI 产品',
      'nav.outlook': '2027 展望',
      'nav.craft': '交互设计',
      'nav.photos': '胶卷收藏室',
      'nav.photosShort': '胶卷',
      'nav.about': '关于与简历',
      'nav.menu': '菜单',
      'nav.close': '关闭 ✕',
      'nav.prevWork': '上一件',
      'nav.nextWork': '下一件',
      'home.wordmarkSub': '顾丁阁　/　AI Builder',
      'home.open': '打开',
      'home.hintProduct': '左右切换作品　·　点击画面看详情',
      'home.hintPhoto': '左右拖动　·　点击看整卷',
      'home.pausePreview': '暂停预演',
      'home.resumePreview': '开启预演',
      'home.secAI': 'AI Products',
      'home.secPhoto': 'Photography',
      'home.openCueDefault': '查看详情 →',
      'home.openFinderCue': '查看底片索引 →',
      'home.tapEnter': '点图进入 →',
      'home.findPhotos': '查找照片 →',
      'menu.works': 'Works · AI 产品',
      'menu.outlook': '2027 Outlook · 宏观与 AI 产业展望',
      'menu.craft': 'UI/UX · 交互设计与动效 Skill',
      'menu.photos': 'Photography · 胶卷收藏室',
      'menu.about': 'About · 关于我与简历',
      'menu.github': 'GitHub 开源主页',
      'menu.viewResume': '查看单页简历（PDF）↗',
      'menu.downloadResume': '下载单页简历（PDF）↓',
      'back.home': '← 返回封面',
      'back.goHome': '封面',
      'back.cabinet': '← 返回收藏室',
      'back.worksList': '← 返回产品列表',
      'back.works': '← 返回 AI 产品',
      'back.outlook': '← 返回 2027 展望',
      'back.photos': '← 返回卷架',
      'back.finder': '← 返回底片索引',
      'back.craft': '← 返回交互设计',
      'back.about': '← 返回关于我',
      'back.photoAll': '← 摄影总览',
      'back.workAll': '← 作品总览',
      'detail.copyLink': '复制链接',
      'detail.playPrefix': '▶ 播放',
      'detail.replay': '↻ 从头重播',
      'detail.replayDone': '▶ 再次播放',
      'detail.resume': '▶ 继续播放',
      'detail.pause': 'Ⅱ 暂停',
      'detail.clickChapter': '点击章节从此处播放',
      'detail.designDecision': '设计决定',
      'detail.tradeoffCost': '代价与限制',
      'detail.deepOpen': '展开技术边界、分工与核验细节 ↓',
      'detail.deepClose': '收起技术边界、分工与核验细节 ↑',
      'detail.evidenceTitle': 'KEY EVIDENCE · 可核实口径',
      'detail.sourceTitle': 'SOURCE & LINKS · 源码与直达',
      'detail.roleTitle': '分工与边界',
      'detail.plateHead': 'ARCHITECTURE & MECHANICS · 高清架构图册',
      'detail.plateSub': '点图跳转对应视频讲解，或点右侧查看原图',
      'detail.plateSeek': '▶ 跳至讲解',
      'detail.plateRaw': '原图 ↗',
      'detail.allWorks': '全部 AI 产品',
      'detail.tryMotion': '体验关联回放动效 →',
      'works.heading': 'AI 产品',
      'works.grid': '图版',
      'works.list': '列表',
      'works.toOutlook': '2027 宏观与 AI 产业展望 →',
      'works.toPhotos': '胶卷收藏室 →',
      'works.toAbout': '个人简历与联系 →',
      'outlook.headingSub': '2027 宏观与 AI 产业展望',
      'outlook.badge': 'BUILT WITH AFR 5.0 · 跨篇锚点合成',
      'outlook.indicatorsTitle': '2027 领先验证指标清单（持续跟踪）',
      'outlook.toAfr': '了解制作工具 · AFR 5.0 →',
      'outlook.toChainPulse': '查看产业追踪架构 · ChainPulse →',
      'outlook.toAbout': '关于顾丁阁与简历 →',
      'about.outlookPromoKicker': 'FEATURED MONOGRAPH · 独立专题',
      'about.outlookPromoTitle': '2027 宏观与 AI 产业展望：从智力生产力到物理 AI 与具身智能',
      'about.outlookPromoDesc': '由本机 AFR 5.0 知识库跨篇综合 257 篇归档资料，梳理全球 AI 周期、中国开源/电力纵深、具身智能四大工程硬关与 6 项领先验证指标。',
      'about.outlookPromoCta': '阅读完整专题报告 →',
      'about.resumeTitle': 'SINGLE-PAGE RESUME · 单页简历',
      'about.exploreTitle': 'EXPLORE · 专题、交互与摄影',
      'about.contactTitle': 'CONTACT & LINKS · 联系与公开主页',
      'about.viewPdf': '在线查看 (PDF) ↗',
      'about.downloadPdf': '下载 PDF ↓',
      'about.copyEmailSub': '点击一键复制邮箱（完整电话见单页简历 PDF）',
      'about.githubSub': 'MIT 开源项目与个人主页',
      'about.chainpulseTitle': 'ChainPulse · 链脉在线展厅',
      'about.chainpulseSub': 'MIT 开源产业认知 Skills × 实时总线架构展厅',
      'about.wearwiseTitle': 'WearWise 免 Key 在线试玩',
      'about.wearwiseSub': '12 件实拍白底衣橱免密钥在线体验',
      'about.openDemo': '打开在线展厅 ↗',
      'about.openPlay': '打开在线试玩 ↗',
      'about.craftTitle': 'UI/UX · 交互设计与 MotionKit',
      'about.craftSub': '五件可上手连续动效习作与可复用动效 Skill',
      'about.craftBtn': '体验交互设计 →',
      'about.filmTitle': 'Photography · 胶卷收藏室',
      'about.filmSub': '三卷新疆 21 张富士 X-T5 实拍胶片',
      'about.filmBtn': '打开卷架 →',
      'craft.title': '交互设计',
      'craft.sub': '五件作品',
      'craft.intro': '零第三方动画库，由自研轻量物理引擎 MotionKit（约 250 行弹簧与打断接续原语）驱动：所有动效遵循同一套阻尼与连续中断规则，并提炼为可直接带走的 AI 动效 Skill。',
      'craft.skillCta': '获取动效 Skill',
      'craft.slow': '放慢动效',
      'craft.slowOn': '慢放 0.4×',
      'craft.reduced': '已减少动效',
      'craft.backToFirst': '回到制册',
      'craft.nextPrefix': '下一件 · ',
      'toast.emailCopied': '已复制邮箱：',
      'toast.langSwitched': '已切换至中文界面'
    },
    en: {
      'nav.works': 'AI Works',
      'nav.outlook': '2027 Outlook',
      'nav.craft': 'Interaction',
      'nav.photos': 'Film Room',
      'nav.photosShort': 'Film',
      'nav.about': 'About & CV',
      'nav.menu': 'Menu',
      'nav.close': 'Close ✕',
      'nav.prevWork': 'Prev',
      'nav.nextWork': 'Next',
      'home.wordmarkSub': 'Dingge Gu · AI Builder',
      'home.open': 'Open',
      'home.hintProduct': 'Drag or use arrow keys · Click frame to inspect',
      'home.hintPhoto': 'Drag horizontally · Click to open roll',
      'home.pausePreview': 'Pause Preview',
      'home.resumePreview': 'Auto Preview',
      'home.secAI': 'AI Products',
      'home.secPhoto': 'Photography',
      'home.openCueDefault': 'Inspect Work →',
      'home.openFinderCue': 'Open Contact Index →',
      'home.tapEnter': 'Open →',
      'home.findPhotos': 'Search →',
      'menu.works': 'Works · AI Engineering Products',
      'menu.outlook': '2027 Outlook · Macro & AI Monograph',
      'menu.craft': 'UI/UX · MotionKit & Motion Skill',
      'menu.photos': 'Photography · Fujifilm Film Room',
      'menu.about': 'About · Bio, Resume & Contact',
      'menu.github': 'GitHub Open-Source Profile',
      'menu.viewResume': 'View Single-Page Resume (PDF) ↗',
      'menu.downloadResume': 'Download Resume (PDF) ↓',
      'back.home': '← Cover',
      'back.goHome': 'Cover',
      'back.cabinet': '← Film Room',
      'back.worksList': '← Works List',
      'back.works': '← AI Works',
      'back.outlook': '← 2027 Outlook',
      'back.photos': '← Film Shelf',
      'back.finder': '← Contact Index',
      'back.craft': '← Interaction',
      'back.about': '← About',
      'back.photoAll': '← Film Room',
      'back.workAll': '← AI Works',
      'detail.copyLink': 'Copy Link',
      'detail.playPrefix': '▶ Play ',
      'detail.replay': '↻ Replay',
      'detail.replayDone': '▶ Play Again',
      'detail.resume': '▶ Resume',
      'detail.pause': 'Ⅱ Pause',
      'detail.clickChapter': 'Select a chapter to jump & play',
      'detail.designDecision': 'Decision',
      'detail.tradeoffCost': 'Cost & Limits',
      'detail.deepOpen': 'Expand technical boundaries & verification details ↓',
      'detail.deepClose': 'Collapse technical boundaries & verification details ↑',
      'detail.evidenceTitle': 'KEY EVIDENCE · VERIFIABLE SCOPE',
      'detail.sourceTitle': 'SOURCE & LINKS',
      'detail.roleTitle': 'Ownership & Scope',
      'detail.plateHead': 'ARCHITECTURE & MECHANICS · HIGH-RES PLATES',
      'detail.plateSub': 'Click plate to seek video demo, or open full-res image',
      'detail.plateSeek': '▶ Jump to Demo',
      'detail.plateRaw': 'Full-Res ↗',
      'detail.allWorks': 'All AI Works',
      'detail.tryMotion': 'Inspect Playback Motion Study →',
      'works.heading': 'AI Works',
      'works.grid': 'Grid',
      'works.list': 'List',
      'works.toOutlook': '2027 Macro & AI Outlook →',
      'works.toPhotos': 'Film Room →',
      'works.toAbout': 'Resume & Contact →',
      'outlook.headingSub': '2027 Macro & AI Outlook',
      'outlook.badge': 'BUILT WITH AFR 5.0 · CROSS-REPORT SYNTHESIS',
      'outlook.indicatorsTitle': '2027 Leading Verification Indicators',
      'outlook.toAfr': 'Built with AFR 5.0 →',
      'outlook.toChainPulse': 'Explore ChainPulse Architecture →',
      'outlook.toAbout': 'About & Resume →',
      'about.outlookPromoKicker': 'FEATURED MONOGRAPH',
      'about.outlookPromoTitle': '2027 Macro & AI Outlook: From Cognitive Productivity to Physical AI',
      'about.outlookPromoDesc': 'Synthesized locally via AFR 5.0 across 257 archived reports & 100 active topics — mapping the global AI cycle, China open-source & grid infrastructure, Physical AI bottlenecks, and 6 leading indicators.',
      'about.outlookPromoCta': 'Read Full 2027 Outlook →',
      'about.resumeTitle': 'SINGLE-PAGE RESUME',
      'about.exploreTitle': 'EXPLORE · MONOGRAPH, CRAFT & FILM',
      'about.contactTitle': 'CONTACT & PUBLIC LINKS',
      'about.viewPdf': 'View PDF ↗',
      'about.downloadPdf': 'Download PDF ↓',
      'about.copyEmailSub': 'Click to copy email (full contact details in PDF resume)',
      'about.githubSub': 'Open-source repositories & profile',
      'about.chainpulseTitle': 'ChainPulse Live Showcase',
      'about.chainpulseSub': 'MIT industrial-chain skills & dual-speed observation blueprint',
      'about.wearwiseTitle': 'WearWise Keyless Live Demo',
      'about.wearwiseSub': '12 real-shot wardrobe items playable without API keys',
      'about.openDemo': 'Open Showcase ↗',
      'about.openPlay': 'Launch Demo ↗',
      'about.craftTitle': 'UI/UX · MotionKit & Motion Skill',
      'about.craftSub': '5 interactive fluid-motion studies & portable AI motion skill',
      'about.craftBtn': 'Explore Craft →',
      'about.filmTitle': 'Photography · Fujifilm Film Room',
      'about.filmSub': '3 Xinjiang rolls (21 X-T5 plates) in leather pouch & lightbox',
      'about.filmBtn': 'Open Film Room →',
      'craft.title': 'Interaction Craft',
      'craft.sub': '5 Studies',
      'craft.intro': 'Zero third-party animation libraries. Powered by custom MotionKit (~250 lines of interruptible spring & velocity handoff primitives) and distilled into a reusable AI Motion Skill you can copy.',
      'craft.skillCta': 'Get Motion Skill',
      'craft.slow': 'Slow Motion',
      'craft.slowOn': '0.4× Slow',
      'craft.reduced': 'Reduced Motion',
      'craft.backToFirst': 'Back to Folio',
      'craft.nextPrefix': 'Next · ',
      'toast.emailCopied': 'Copied email: ',
      'toast.langSwitched': 'Switched to English'
    }
  };

  const WORK_EN = {
    afr: {
      homeTag: 'Local Research Canvas · 257 Reports / 16 MCP',
      lead: 'Decomposes cross-topic research reports into minimal atomic topics and rebuilds traceable Obsidian canvases.',
      catLabel: 'Local-First AI Research Knowledge Base',
      kicker: '01 / LOCAL-FIRST AI RESEARCH KB',
      gridMeta: '01 / Local-First AI Research KB · MIT',
      roleChips: ['Solo Architect & Builder', 'MIT Open Source', '2026.09–12'],
      cardCue: 'Interactive Sandbox & Source →',
      desc: 'Deterministic Python archives reports, stamps fixed #^eN paragraph anchors, and renders Obsidian canvases while LLMs focus solely on semantic synthesis.',
      mobileHook: '257 archived reports / 100 active topics · Fixed #^eN source backlinks & 16 read-only MCP tools.',
      videoKind: 'Live Demo',
      hookQuestion: 'Long financial and policy reports span multiple industries, making folder-by-file filing blind to cross-month evolution. AFR 5.0 breaks the single-document boundary: deterministic Python handles archiving, fixed paragraph anchors (#^eN), and canvas geometry, while LLMs decompose minimal complete topics and track divergence — stopping immediately if manual notes are detected on re-layout.',
      roleSummary: 'Solo end-to-end build: ingestion, fixed paragraph anchors, cross-report synthesis, deterministic Obsidian canvas engine, and 16 read-only MCP tools.',
      verifySummary: 'MIT source code + 52s redacted recording + 10-second interactive #^eN anchor sandbox above:',
      decisionHeading: 'Why split reports into atomic topics and return accuracy & layout to deterministic code',
      tradeoff: {
        decision: 'LLMs only do semantic analysis and emit viewpoint_id references during cross-report curation. Deterministic Python enforces SHA-256 deduplication, table/column parsing, #^eN anchors, canvas coordinates, and verbatim quote backfill — guaranteeing zero hallucinated edits and model-free re-layout.',
        cost: 'Intentionally trades away cloud real-time multiplayer; pure scanned PDFs are marked requires_ocr rather than hallucinated; manually edited canvases abort re-layout with user_edit_conflict to protect hand notes; semantic extraction calls external APIs only via a 0600 local allowlist.'
      },
      howHeading: 'Clean 3-layer separation between LLM semantics and deterministic code',
      essence: [
        { title: 'Unified Archive + Fixed Paragraph Anchors (^eN)', detail: 'Ingests PDF/DOCX/MD with SHA-256 dedup, reconstructs multi-column tables, stamps ^eN per paragraph, and files topics into 6 domains / 22 categories.' },
        { title: 'Traceable Obsidian Canvas + Hand-Edit Guard', detail: 'Generates single-report trees and cross-month divergence timelines; quotes are verified against source text, click-back jumps directly to #^eN, and hash checks protect manual edits.' },
        { title: 'Local SQLite FTS5 + 16 Read-Only MCP Tools', detail: 'Custom Chinese bigram tokenization + bilingual entity aliases (e.g., NVIDIA / 英伟达) power 16 read-only MCP tools across 257 reports and 100 live topics.' }
      ],
      deepDive: [
        'Production Corpus: 257 archived materials (118 v5.0 newly issued + 139 historical verbatim files, all indexed in local SQLite FTS5) across 6 domains, 22 categories, and 100 evolving topics. The 2027 Macro & AI Outlook on this site was synthesized directly via these 16 read-only MCP tools.',
        'Safety & Model-Free Re-layout: Files settle 2s before SHA-256 dedup; local authorization uses chmod 0600; refresh-views recalculates coordinates with zero LLM calls and halts with user_edit_conflict if manual canvas edits are detected.'
      ],
      listProof: 'Solo · 257 Reports / 100 Active Topics · 16 Read-Only MCP · 238 Tests',
      metrics: [
        { k: 'Local Active Corpus', v: '257 Docs / 100 Topics', scope: '118 v5.0 curated + 139 historical verbatim docs with fixed anchors & FTS5 index' },
        { k: 'Read-Only MCP Interface', v: '16 Read-Only Tools', scope: 'Local SQLite FTS5 Chinese tokenizer + alias graph; zero write permissions' },
        { k: 'Offline Unit Tests', v: '238 Passing', scope: 'Covers ingestion, #^eN anchoring, layout engine, hand-edit guard & MCP tools' }
      ],
      chapters: [
        { t: 9.0, code: '00:09', label: 'Unified archive & 3-entry index' },
        { t: 18.5, code: '00:19', label: 'Single-report multi-column canvas' },
        { t: 25.8, code: '00:26', label: 'Cross-month divergence columns' },
        { t: 35.4, code: '00:35', label: 'Card backlink to source paragraph #^e11' }
      ],
      links: [
        { label: 'Source Code (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/atom-flow-research-public', external: true, primary: true },
        { label: 'Read 2027 Outlook Synthesis →', internalPage: 'outlook' },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    chainpulse: {
      title: 'ChainPulse · 链脉',
      shortTitle: 'ChainPulse',
      homeTag: 'MIT Industry Skills × Live Bus & Full-Universe Verification',
      lead: 'Understand structural growth through industrial-chain shifts first, then verify against the live market and full-universe backtests.',
      catLabel: 'Open Industry Cognition × Market Observation & Falsification',
      kicker: '02 / INDUSTRY COGNITION × MARKET OBSERVATION',
      gridMeta: '02 / MIT Skills × Local v7.2 Empirical Proof',
      roleChips: ['Solo Architect & Builder', 'MIT Open Skills + Local Empirical Engine', '2026.10–12'],
      cardCue: 'Live Showcase & Bias Sandbox →',
      desc: 'MIT-licensed 3 industrial-chain Agent Skills & zero-disk dual-speed observation architecture; local v7.2 exposes +18.54 pp selection bias on 5,191 A-shares (153 delisted).',
      mobileHook: 'MIT 3 Industry Skills + Live Showcase; local 5,191-stock backtest exposes +18.54 pp selection bias.',
      videoKind: 'Local Workbench Demo',
      disclaimer: 'Notice: ChainPulse is an open-source, local-first research methodology, Agent Skills suite, and observation architecture (MIT). Non-custodial, zero auto-trading, unrelated to any identically named investment platform; empirical metrics demonstrate survivor/selection bias and are not investment returns.',
      hookQuestion: 'In an AI-restructured economy, understanding upstream industrial bottlenecks precedes market noise — yet validating ideas on curated surviving stocks produces dangerous illusions. ChainPulse physically decouples both layers: it open-sources 3 industrial-chain Agent Skills, JSON Schemas, and a dual-speed market observation blueprint under MIT, while keeping proprietary signal formulas isolated locally via a BYOS SignalPlugin protocol and testing strategies against 5,191 A-shares (including 153 delisted stocks).',
      roleSummary: 'Solo design and build of public ChainPulse (3 MIT Skills, 3 JSON Schemas, interactive showcase, BYOS SignalPlugin protocol) + local v7.2 zero-disk 2s/15s bus & 5,191-stock falsification engine.',
      verifySummary: 'Open the live ChainPulse showcase & MIT repo, or test the 130-stock vs 5,191-stock bias toggle above (48s demo shows the local empirical workbench):',
      decisionHeading: 'Why open-source industry cognition while isolating private signals and rejecting glossy backtests',
      tradeoff: {
        decision: 'Open-sourced the reusable cognition layer (upstream bottleneck tracing, 6-archetype living-logic state machine, L1–L4 / S-A-B-N noise funnel) and observation bus design under MIT, while isolating private formulas via SignalPlugin. On identical strategy L2R|P3 over 896 trading days, curated 130 stocks return +21.33% (Sharpe +0.42), collapsing to +2.79% (Sharpe -0.10) across 5,191 stocks including 153 delisted firms — exposing +18.54 pp of selection & survivorship inflation.',
        cost: 'Strict 6 anti-overfitting hard gates (7 checks) pass 0 of 9 candidates directly (2 watch, 7 rejected); public repo omits proprietary formulas and licensed local market feeds (BYOS); daily T+1 matrix replay trades away intraday tick fill precision and discloses 3 residual data limits (current-snapshot ST exclusion, no daily historical PE/PB, pre-2025-05 ETF share proxy).'
      },
      howHeading: 'Three-layer loop: Industry Skills, Zero-Disk Live Bus & Anti-Overfitting Gates',
      essence: [
        { title: 'Industry Cognition Layer · 3 MIT Agent Skills', detail: 'Ships a-share-industrial-chain-selection (bottleneck tracing + L1–L5 evidence + veto scoring), sector-chain-evolution (6 archetypes × 5-state living logic with 3 AI reference chains), and policy-news-grading (S/A/B/N funnel filtering ~90% noise into P→F→B→O→E→C milestones).' },
        { title: 'Real-Time Observation Layer · v7.2 Zero-Disk Bus & BYOS', detail: '~4MB in-memory bus runs 2s focus / 15s full-market (5,581 stocks) ticks, 60s hidden-tab throttle, 0 CPU off-hours, dual-safe forward adjustment, and 9-timeframe minute stitching; private signals stay strictly local behind SignalPlugin.' },
        { title: 'Empirical Falsification · 5,191 Universe & 6 Hard Gates', detail: '5,191 non-ST A-shares (153 delisted liquidated at 80% last close) + 76,144 PIT financials (ann_date <= trade_date); NumPy matrix replay enforces dual benchmarks, MaxDD ≤ 12%, 3×3 parameter plateau, 15-split Purged CPCV (PBO < 0.35), DSR ≥ 0.95 & 1,000× permutation tests.' }
      ],
      deepDive: [
        'Clean-Room Security Audit: The public repository (dinggegu-dot/chainpulse) passed 12 red-team audit checks and automated anti-leak verification — zero private indicators, zero personal holdings, zero host paths, zero API keys.',
        'Attribution Boundary & Residual Limits: The +18.54 pp gap (2023-04-07 to 2026-12-16, 896 trading days) blends ex-post stock selection and delisting survivorship; 80% delisting liquidation is conservative. Three disclosed limits remain: current-snapshot ST filter, missing daily PE/PB archive, and pre-2025-05 ETF share proxy.',
        'Verification Suite: Local backtest kernel and v7.2 observation workbench pass 216+ Python 3.12 unit tests covering PIT anti-lookahead, adjustment stitching, off-hours sleep, DNS retry backoff, and strict CSP with 0 violations.'
      ],
      listProof: 'MIT 3 Skills · v7.2 Dual-Speed Bus · 5,191-Stock Proof (+18.54 pp Bias)',
      metrics: [
        { k: 'MIT Open-Source Assets', v: '3 Skills + 3 Schemas', scope: 'Chain selection, living-logic evolution, S/A/B/N grading + 3 AI chain examples & live showcase' },
        { k: 'Composite Selection Bias', v: '+18.54 pp (0/9 Pass)', scope: 'L2R|P3 · 896d: curated 130 (+21.33%) vs 5,191 incl. 153 delisted (+2.79%, not investment return)' },
        { k: 'Live Bus & Test Suite', v: '2s/15s · 216+ Tests', scope: '~4MB zero-disk bus (0 CPU off-hours) · 76,144 PIT financials · Py3.12 green & CSP 0 violations' }
      ],
      chapters: [
        { t: 5.5, code: '00:06', label: '5,191-stock backtest & gate rejections' },
        { t: 15.2, code: '00:15', label: '134-sector rotation & factor board' },
        { t: 24.3, code: '00:24', label: '24-book methodology falsification log' },
        { t: 29.6, code: '00:30', label: '510300 ETF options archive' }
      ],
      links: [
        { label: 'ChainPulse Live Showcase ↗', href: 'https://dinggegu-dot.github.io/chainpulse/', external: true, primary: true },
        { label: 'Source Code (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/chainpulse', external: true },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: 'ChainPulse Live Showcase ↗', href: 'https://dinggegu-dot.github.io/chainpulse/', external: true, primary: true },
        { label: 'Source Code (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/chainpulse', external: true },
        { label: '2027 Macro & AI Outlook →', internalPage: 'outlook' },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    threadline: {
      homeTag: 'Native 4-Client MCP Bus · Zero Wrapper / Zero Deps',
      lead: 'Reconnects siloed conversations across AI coding clients into one shared thread of context and truth.',
      catLabel: 'Multi-Client Native AI Collaboration Bus',
      kicker: '03 / NATIVE MULTI-CLIENT MCP BUS',
      gridMeta: '03 / Zero-Dep Python Stdlib MCP Bus · MIT',
      roleChips: ['Solo Architect & Builder', 'MIT Open Source', '2026.11–12'],
      cardCue: 'Audit Sandbox, 4 Plates & Source →',
      desc: 'Zero third-party web wrappers. Pure Python stdlib MCP bus connecting Antigravity, Codex, Claude Code & DeepSeek for multi-round reviews and frozen blind panels.',
      mobileHook: 'Zero-dep Python stdlib MCP bus · 6-round live same-session audit loop · 18/18 macOS CI green.',
      videoKind: 'Interactive Demo',
      hookQuestion: 'Working across Antigravity, Codex, Claude Code, and DeepSeek Harness fragments context and forces manual copy-paste handoffs. After retiring an early web wrapper, I rebuilt Threadline as a zero-dependency Python stdlib MCP bus with 11 primitives — delivering Return Here structured P0/P1/P2 reviews inside your native client plus Persist There 0600 private ledgers.',
      roleSummary: 'Solo build of the pure Python stdlib MCP bus, 4-engine drivers, and 4 architecture plates (MIT); early web wrapper preserved on archive/v1-workbench.',
      verifySummary: 'MIT open source (18/18 macOS-15 CI green) + interactive 6-round audit sandbox above + 4 clickable architecture plates below:',
      decisionHeading: 'Why abandon a custom web wrapper for a native zero-dependency MCP bus',
      tradeoff: {
        decision: 'Complex engineering emerges through iterative feedback inside your preferred native client; external web shells break ergonomics and decay as models improve. Threadline plugs straight into native MCP JSON-RPC 2.0 slots, pairing Return Here reviews with Persist There continuity.',
        cost: 'Requires local macOS and installed native CLIs (no cloud hosting). Verification boundary is explicitly scoped: Antigravity ↔ Codex completed live bilateral multi-round loops; Claude Code & DeepSeek passed local mounting + 18/18 protocol/CI tests and await external API keys to join live panels. Strict read-only & Git worktree boundaries prevent silent main-tree overwrites.'
      },
      howHeading: 'Native session continuity, frozen blind panels, and stdlib security guardrails',
      essence: [
        { title: '4 Built-In Clients + Declarative harnesses.json', detail: 'Supports Antigravity, Codex, Claude Code, and DeepSeek Harness plus zero-code CLI extension via harnesses.json across 11 MCP primitives (peer_sync_context, peer_audit, peer_reply, peer_panel, peer_pin_memory, worktree trials).' },
        { title: 'Frozen-Snapshot Blind Panels & Fault Isolation', detail: 'peer_panel freezes a read-only snapshot before concurrent dispatch, excludes the host, aggregates at max 1 vote per engine per file, and isolates single-engine 503 outages without failing the panel.' },
        { title: 'Pure Python Stdlib Direct Read & macOS Seatbelt', detail: 'Zero pip dependencies; directly decodes SQLite WAL, JSONL, and multi-frame Zstd, enforces Apple code-sign checks, macOS S2 Seatbelt read-only locks, and canonical Git-root isolation against nested sub-repos.' }
      ],
      deepDive: [
        'Live Multi-Round Evidence: Verified 6 consecutive antigravity → codex audit rounds in the same session (ex-704c9b0633ba to ex-202ae4df1dc1 via codex exec resume until resolution_status="resolved" & remaining_items=[]), plus 2 reverse codex → antigravity S2 Seatbelt read-only checks.',
        '4-Client Status & CI: install_local_mcp.py mounts all 4 clients locally with automatic backups; Antigravity ↔ Codex is live-verified end-to-end, while Claude Code & DeepSeek are protocol + CI verified pending API credentials. scripts/check.py passes 18/18 checks on macOS-15 GitHub Actions.'
      ],
      listProof: 'Solo · Zero-Dep Python MCP · 6-Round Live Loop · 18/18 macOS CI',
      metrics: [
        { k: 'Multi-Client Scope', v: '2 Live + 2 CI-Ready', scope: 'Antigravity ↔ Codex live bilateral loop; Claude Code & DeepSeek protocol/CI verified + zero-code extension' },
        { k: 'Same-Session Audit Loop', v: '6 Live Rounds → 0', scope: '6 consecutive rounds to remaining_items=[] + 2 reverse S2 Seatbelt read-only checks' },
        { k: 'Offline & GitHub CI', v: '18 / 18 Passing', scope: 'Pure Python stdlib on macOS-15 Runner covering repo isolation, sandbox locks & Zstd' }
      ],
      plates: [
        { code: '01 · ARCH', title: 'N×N Native 4-Client Bus Architecture', src: 'covers/threadline-architecture.jpg', seekSec: 5.4, chapterIdx: 0 },
        { code: '02 · FLOW', title: '6-Round Session Resume & Frozen Blind Panel', src: 'covers/threadline-multiturn-flow.jpg', seekSec: 15.2, chapterIdx: 1 },
        { code: '03 · STATE', title: 'Shared Consensus Board, Async Mailbox & Isolation', src: 'covers/threadline-shared-state.jpg', seekSec: 20.6, chapterIdx: 2 },
        { code: '04 · CODE', title: 'LLM Judgment vs Deterministic Code Boundaries', src: 'covers/threadline-ai-vs-code.jpg', seekSec: 30.5, chapterIdx: 3 }
      ],
      chapters: [
        { t: 5.4, code: '00:05', label: 'Native 4-client sync in host window' },
        { t: 15.2, code: '00:15', label: '6-round same-session convergence' },
        { t: 20.6, code: '00:21', label: 'Frozen blind panel & shared state' },
        { t: 30.5, code: '00:31', label: '18/18 CI & AI/code boundaries' }
      ],
      links: [
        { label: 'Source Code (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/threadline', external: true, primary: true },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    wearwise: {
      homeTag: '3-Layer Memory AI Wardrobe · Keyless Live Demo',
      lead: 'Swap just one item for today’s weather without scrambling the whole outfit or polluting long-term taste.',
      catLabel: 'Multimodal AI Smart Wardrobe',
      kicker: '04 / MULTIMODAL AI SMART WARDROBE',
      gridMeta: '04 / Led 7-Person Team · Keyless Live Demo',
      roleChips: ['Led 7-Person MSc Team · 12 Rounds', '2026.11–12'],
      cardCue: 'Keyless Demo & Memory Sandbox →',
      desc: 'Three-layer memory isolation state machine with white-background flat-lay rationale cards; 12 real-shot items playable online with zero API keys.',
      mobileHook: 'Led 7-person team · 3-layer memory isolation + 12 real-shot items keyless live demo.',
      videoKind: 'Live Demo',
      hookQuestion: 'Telling a typical AI “no white sneakers today, it’s raining” often scrambles the entire outfit or corrupts long-term style memory. Leading a 7-person MSc team, I specified a three-layer memory isolation state machine and shipped a keyless GitHub Pages live edition with 12 real-shot wardrobe items — letting you lock the rest of an outfit, swap one piece, and inspect every reason.',
      roleSummary: 'Led 7 CUHK-Shenzhen MSc peers across 5 views & 12 merge rounds (member 07 dedicated to independent Chrome QA); authored Round 1 scaffolding, Round 11 cross-module fixes, and Round 12 keyless static demo.',
      verifySummary: 'Launch the keyless 12-item live demo above, or test the 3-layer memory isolation sandbox right on this page:',
      decisionHeading: 'Why separate “not today” from “long-term taste” into 3 isolated state layers',
      tradeoff: {
        decision: 'Split memory into L1 Uncommitted Filter Draft, L2 Per-Round Ephemeral Constraint & Single-Item Lock (auto-clears next round), and L3 Auditable Long-Term Taste Ledger (manual, inspiration-derived, or confirmed snapshot feedback). White-background flat-lays paired with weather rationale cards keep every decision inspectable.',
        cost: 'Requires dual maintenance of local rules and cloud AI adapters; in-browser ONNX cutout downloads weights on first run and uses local memory; browser IndexedDB storage avoids login overhead but has no cross-device sync; uploading custom garments for cloud vision requires your own OpenRouter key.'
      },
      howHeading: 'Three-layer memory isolation, transparent cards, and multimodal/frontend boundaries',
      essence: [
        { title: 'L1 / L2 / L3 Three-Layer Memory State Machine', detail: 'Draft filters, ephemeral item swaps, and long-term preferences live in strictly typed separate stores; swapping shoes locks top/bottom, and network failures never wipe the current outfit.' },
        { title: 'White-BG Flat-Lay + Honest Uncertainty Surfacing', detail: 'Original photo and cutout render side-by-side; low-confidence vision attributes explicitly display as Uncertain for manual correction; every preference traces back to its source and can be deleted.' },
        { title: 'Multimodal Vision + Next.js 16 / TS / ONNX Determinism', detail: 'Vision models classify garments and inspiration; Next.js 16 / TypeScript deterministically runs Dexie storage, state transitions, weather rules, and BiRefNet Lite FP16 cutouts across 12 structured team merges.' }
      ],
      deepDive: [
        '7-Person Collaboration Record (Members 01–07): 12 branch rounds over 2 months covering data/preferences, wardrobe, cloud AI/inspiration, outfit recommendations, home, and independent Chrome QA (07). I owned PRD/contracts and directly committed Round 1, Round 11 integration fixes (adf4d05), and Round 12 keyless GitHub Pages release (b0e9757).',
        'Cutout & Test Suite: Runs BiRefNet Lite FP16 (512×512) via onnxruntime-web (WebGPU with WASM fallback); optional OpenRouter key stays in sessionStorage only. 255+ Vitest unit tests across 34 files + 65 Playwright Chrome E2E checks pass (with mocked cloud AI/weather responses). Public repo currently has no explicit license file.'
      ],
      listProof: 'Led 7-Person Team · 12 Rounds · Keyless Live Demo · 255+ Unit / 65 E2E',
      metrics: [
        { k: 'Team Lead & Direct Code', v: '7 Members · 12 Rounds', scope: 'Owned PRD, contracts & merges; personally shipped Rounds 1, 11 & 12' },
        { k: 'Keyless Live Edition', v: '12 Real-Shot Items', scope: 'Preloaded 12 real-shot pieces & 3 cutout pairs; custom cloud vision uses BYOK' },
        { k: 'Automated Regression', v: '255+ Unit + 65 E2E', scope: '34 Vitest suites + Chrome E2E passing (cloud AI & weather mocked)' }
      ],
      chapters: [
        { t: 5.5, code: '00:05', label: 'White-BG flat-lay & single-shoe swap' },
        { t: 15.4, code: '00:15', label: '12-item wardrobe & cutout verification' },
        { t: 25.4, code: '00:25', label: 'Layering & inspiration decomposition' },
        { t: 31.9, code: '00:32', label: '3-source long-term taste ledger' }
      ],
      links: [
        { label: 'Launch Keyless Live Demo ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: 'Source Code (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: 'Launch Keyless Live Demo ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: '4-Min Full Cloud AI Demo ↗', href: 'https://dinggegu-dot.github.io/wearwise/demo/wearwise.mp4', external: true },
        { label: 'Source Code (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    snowmelt: { desc: 'Below the Snowline', note: 'Warm dusk recedes off the ridge. Past the mountain pass, meadows surface beneath snow and meltwater turns into pine shade.' },
    'village-roads': { desc: 'Across the Village', note: 'Starting from a red tractor past timber eaves and grassy slopes, the road line stretches all the way to the red lakeside track.' },
    'into-blue': { desc: 'Beyond the Shore', note: 'Wildflowers stay underfoot while boats drift away. Once swans skim the water, distant peaks feel close again.' },
    finder: { title: 'Contact Index', shortTitle: 'Contact Index', desc: 'Search 21 plates by subject or place' }
  };

  const PROFILE_EN = {
    bio: [
      'I am Dingge Gu (顾丁阁), based in Shenzhen and pursuing my MSc in Information Management & Business Analytics at The Chinese University of Hong Kong, Shenzhen.',
      'I believe AI’s transformation of cognitive productivity is only at its opening act — reshaping research and coding first, embedding into real workflows via Agents next, and stepping into factories and daily environments through Physical AI. I prefer building tools I rely on every day: letting deterministic code guard accuracy, isolation, and falsification, while reserving LLMs for genuine semantic judgment.',
      'I also love photography, color, and tactile interfaces — caring equally about natural light in a Xinjiang landscape and the damping curve when your finger lets go of a card.'
    ],
    availability: 'Actively seeking AI Product / AI Builder / FinTech & Analytics internships (open to onsite nationwide). Feel free to reach out via email — full contact details are included in the PDF resume.',
    chronology: [
      { year: '2026.09–Now', text: 'CUHK-Shenzhen · MSc in Information Management & Business Analytics (English-taught)' },
      { year: '2026.12', text: 'Open-sourced ChainPulse · 链脉 (MIT 3 Industry Skills + Live Showcase + local v7.2 bus & 5,191-stock falsification)' },
      { year: '2026.11–12', text: 'Solo-built native multi-client MCP bus Threadline (MIT); led 7-person MSc team to ship WearWise keyless live edition' },
      { year: '2026.09–12', text: 'Solo-built local-first AI research knowledge base Atom Flow Research 5.0 (MIT · 257 docs / 100 topics / 16 MCP)' },
      { year: '2022.09–2026.07', text: 'SWUFE · BSc in Management Science (GPA 3.67 / 5.0 · TOEFL 95)' }
    ],
    resumes: [
      {
        title: 'Dingge Gu · Single-Page Resume (PDF)',
        sub: 'Education, open-source builds, verified metrics & contact details',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const OUTLOOK_EN = {
    kicker: '2027 MACRO & AI OUTLOOK · SYNTHESIZED LOCALLY VIA AFR 5.0',
    title: '2027 Macro & AI Industry Outlook: From Cognitive Productivity to Physical AI',
    meta: 'Dingge Gu · Dec 2026 · AFR 5.0 Synthesis (257 Archived Reports · 100 Live Topics · 16 Read-Only MCP Tools)',
    toolNote: 'Synthesized locally using Atom Flow Research 5.0 (AFR): 16 read-only MCP tools retrieved 257 institutional strategy notes, closed-door transcripts, and industry reports (Oct–Dec 2026) via fixed source anchors, cross-checked against ChainPulse’s three industrial-chain blueprints.',
    theses: [
      {
        tag: '01 · Global AI Cycle',
        title: 'From Hardware Surge to Agent Retention & Monetization Proof',
        summary: 'Foundation models are shifting from luxury margin goods to affordable utilities. 2027 hinges on real workflow retention and outcome-based billing while navigating off-balance-sheet financing stress.',
        refLabel: 'Built with · AFR 5.0 Research KB →',
        refWorkId: 0
      },
      {
        tag: '02 · China AI Depth',
        title: 'Open-Source Parity, Full-Stack Inference & Grid Power Moat',
        summary: 'Under high-end chip constraints, China AI closes gaps via open-source ecosystems, full-stack inference efficiency, optical/liquid-cooling buildout, and abundant power infrastructure.',
        refLabel: 'Tracked in · ChainPulse Compute & Grid Chains →',
        refWorkId: 1
      },
      {
        tag: '03 · Physical AI & Embodied Intelligence',
        title: 'Approaching the “GPT Moment” — Decided by Data & Yield Gates',
        summary: 'Humanoid robots move from demos to factory & public pilots in 2027; scaling to 10k+ units depends on real-world data flywheels, dexterous hand/sensor yield, dedicated battery thermals, and cost-life curves.',
        refLabel: 'Reference Blueprint · ChainPulse Showcase ↗',
        refUrl: 'https://dinggegu-dot.github.io/chainpulse/'
      }
    ],
    sections: [
      {
        num: 'I',
        heading: 'Global AI in 2027: Cognitive Productivity Meets the Monetization Test',
        paragraphs: [
          'Across late-2026 macro strategy conferences indexed in AFR 5.0, AI CapEx has shifted from a sector theme into a primary macroeconomic engine (estimated at 30%–40% of global growth contribution, with organizations shifting from headcount-based hiring to task-and-agent density scheduling).',
          'Commercial reality remains sharply concentrated in four scaled arenas: AI Coding (consuming ~70%–80% of tokens while human architects still guard production gates), automated enterprise meeting governance, AIGC, and AI for Science. Software pricing is structurally migrating from per-seat licenses to token and outcome billing.',
          'The core 2027 debate asks whether AI hardware is peaking. Bears flag softening GPU rental pockets and off-balance-sheet credit risks; bulls cite <1% North American data-center vacancy and 24/7 Agent inference tightening. Crossing from hundreds of billions to a trillion-dollar industry ARR remains the decisive milestone.'
        ]
      },
      {
        num: 'II',
        heading: 'China AI in 2027: Open-Source Democratization, Full-Chain Inference & Power',
        paragraphs: [
          'While frontier closed models face a 6–12 month compute window under chip restrictions, AFR’s cross-month timeline reveals a resilient counterweight: cost-efficient Chinese open-source models reaching practical thresholds in coding, routine research, and industrial simulation, democratizing cognitive tools for SMBs and solo builders.',
          'Hardware competition is pivoting from single-chip peak specs to full-stack inference economics — chip interconnect, servers, compilers, optical networking, and liquid cooling entering volume delivery alongside non-GPU NPU exploration.',
          'Beneath tokens lies electricity. Grid-forming energy storage, solid-state transformers (SST), and manufacturing scale form China’s long-term compute moat, while enterprise data security favors local-first deployment, MCP connectors, and AI-maintained deterministic software over handing zero-fault control loops to probabilistic models.'
        ]
      },
      {
        num: 'III',
        heading: 'Physical AI & Embodied Intelligence: Four Engineering Hard Gates',
        paragraphs: [
          '2026 marked foundation model labs entering robotics in force, with industry leaders anticipating an embodied “GPT moment” around 2027 alongside Optimus 2027Q4 mass-production targets and CES 2027 humanoid showcases.',
          'Repo evidence captures healthy pacing divergence: optimistic buy-side trackers map gradual rollouts from factory & hazardous posts → retail/airport/museum pilots via leasing+insurance → early home exploration, whereas cautious voices emphasize small-batch validation and strict ROI/safety certification hurdles.',
          'Upstream core components consistently capture higher barriers and gross margins (~40%–70% vs ~10%–20% assembly). Reaching 10,000-unit mass production requires clearing four hard gates: (1) 10M–100M hour real-deployment data flywheels, (2) zero-drift mass yield in dexterous hands, planetary roller screws, 6-axis force sensors & tactile skin, (3) 300Wh/kg dedicated battery cells & joint thermal convergence, and (4) cost curves plus 3-year reliability.'
        ]
      },
      {
        num: 'IV',
        heading: 'Personal Builder Coordinates',
        paragraphs: [
          'Macro observation matters most when it guides where to invest personal craft. If 2027 rewards democratized models, workflow-native Agents, and deterministic engineering guardrails, the highest-leverage path for an individual builder is crafting sharp, verifiable tools for real daily friction.',
          'That shared thread connects all four builds on this portfolio: AFR 5.0 distills local research truth (producing this very outlook), ChainPulse connects industrial-chain cognition with full-universe market falsification, Threadline unifies multi-client AI sessions without wrappers, and WearWise keeps multimodal assistance respectful of human memory.'
        ]
      }
    ],
    indicators: [
      { k: 'Agent Renewal & Retention', v: 'Track recurring token/outcome billing in coding, research, and enterprise ops rather than novelty traffic.' },
      { k: 'Compute Supply-Demand Pulse', v: 'Monitor NA data-center vacancy, inference rental pricing, and hyperscaler internal capacity deficits.' },
      { k: 'Open-Source & Non-GPU Scale', v: 'Track long-horizon reasoning parity in Chinese open-source models and scaled NPU deployments.' },
      { k: 'Humanoid Delivery Execution', v: 'Verify Optimus 2027Q4 and leading domestic vendors transitioning from prototypes to 10k-unit shipments.' },
      { k: 'Component Design-Wins & Yield', v: 'Follow first mass-production awards and zero-drift yield for 6-axis force sensors, roller screws & dexterous hands.' },
      { k: 'Battery & Thermal Convergence', v: 'Watch volume delivery of 300Wh/kg robotics cells alongside runtime and motor heat-dissipation maturity.' }
    ],
    disclaimer: 'Data cutoff: Dec 2026 · Synthesized locally via Atom Flow Research 5.0 across 257 archived documents (118 v5.0 curated + 139 historical verbatim files). Cited institutional estimates retain original boundaries; presented solely as personal research and engineering practice — not investment advice.'
  };

  function getLang() { return lang; }
  function isEn() { return lang === 'en'; }

  function setLang(next) {
    const clean = next === 'en' ? 'en' : 'zh';
    if (clean === lang) return lang;
    lang = clean;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    window.dispatchEvent(new CustomEvent('dg:langchange', { detail: { lang } }));
    return lang;
  }

  function toggleLang() {
    return setLang(lang === 'en' ? 'zh' : 'en');
  }

  function t(key, fallback = '') {
    return UI[lang]?.[key] ?? UI.zh[key] ?? fallback;
  }

  function work(w) {
    if (!w || lang !== 'en') return w;
    const ov = WORK_EN[w.slug];
    return ov ? { ...w, ...ov } : w;
  }

  function profile(p) {
    if (!p || lang !== 'en') return p;
    return { ...p, ...PROFILE_EN };
  }

  function outlook(o) {
    if (!o || lang !== 'en') return o;
    return { ...o, ...OUTLOOK_EN };
  }

  function applyStaticDOM(root = document) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val) el.textContent = val;
    });
    const sub = document.getElementById('wordmark-sub');
    if (sub) sub.textContent = t('home.wordmarkSub');
    const nextLabel = lang === 'en' ? '中文' : 'EN';
    const aria = lang === 'en' ? '切换为中文' : 'Switch language to English';
    ['lang-toggle', 'mobile-lang-toggle', 'detail-lang-toggle'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.textContent = nextLabel;
        btn.setAttribute('aria-label', aria);
        btn.setAttribute('aria-pressed', String(lang === 'en'));
      }
    });
  }

  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

  return { getLang, isEn, setLang, toggleLang, t, work, profile, outlook, applyStaticDOM };
})();
