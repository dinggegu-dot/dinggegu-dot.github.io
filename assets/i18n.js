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
      'nav.outlook': '2027 研报',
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
      'menu.outlook': '2027 Monograph · 算力之后 × 物理 AI 双专题',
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
      'back.outlook': '← 返回 2027 研报',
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
      'works.toOutlook': '2027 AI 应用与具身智能研报 →',
      'works.toPhotos': '胶卷收藏室 →',
      'works.toAbout': '个人简历与联系 →',
      'outlook.headingSub': '2027 宏观与产业双专题',
      'outlook.badge': 'BUILT WITH AFR 5.0 · 264 篇跨篇锚点合成',
      'outlook.indicatorsTitle': '2027 六项领先验证指标清单（持续跟踪）',
      'outlook.switcherLabel': '切换 2027 年度独立专题',
      'outlook.toAfr': '了解制作工具 · AFR 5.0 →',
      'outlook.toChainPulse': '查看产业追踪架构 · ChainPulse →',
      'outlook.toAbout': '关于顾丁阁与单页简历 →',
      'about.outlookPromoKicker': '2027 RESEARCH MONOGRAPHS · 两篇独立年度专题',
      'about.outlookPromoTitle': '《算力之后：2027 年 AI 应用与商业化》 × 《物理 AI 的 2027：具身智能与四大工程硬关》',
      'about.outlookPromoDesc': '基于本机 AFR 5.0 跨篇调取 264 份公开与机构研究资料，分两篇独立专题呈现：一篇拆解算力阈值、中国开源与电力底座及 AI 应用商业化，一篇深潜物理 AI 泛化分歧、四大工程硬关与实景验证阶梯。',
      'about.outlookPromoCta': '阅读两篇 2027 专题 →',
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
      'nav.outlook': '2027 Report',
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
      'menu.outlook': '2027 Monographs · After Compute × Physical AI',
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
      'back.outlook': '← 2027 Report',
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
      'works.toOutlook': '2027 AI Apps & Embodied AI Report →',
      'works.toPhotos': 'Film Room →',
      'works.toAbout': 'Resume & Contact →',
      'outlook.headingSub': '2027 Macro & Industry Monographs',
      'outlook.badge': 'BUILT WITH AFR 5.0 · 264-REPORT CROSS-SYNTHESIS',
      'outlook.indicatorsTitle': 'Six 2027 Leading Verification Indicators',
      'outlook.switcherLabel': 'Switch 2027 standalone monograph',
      'outlook.toAfr': 'Built With · AFR 5.0 →',
      'outlook.toChainPulse': 'Industry Framework · ChainPulse →',
      'outlook.toAbout': 'About & Single-Page CV →',
      'about.outlookPromoKicker': '2027 RESEARCH MONOGRAPHS · TWO STANDALONE STUDIES',
      'about.outlookPromoTitle': 'After Compute (AI Applications) × Physical AI in 2027 (Embodied Intelligence)',
      'about.outlookPromoDesc': 'Synthesized locally via AFR 5.0 across 264 archived reports as two standalone studies: one on compute ROI thresholds, China’s open-source & power moat, and AI application monetization; the other on physical AI generalization, four engineering gates, and real-scene verification.',
      'about.outlookPromoCta': 'Read Both 2027 Monographs →',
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
      homeTag: 'Local Research Canvas · 264 Reports / 16 MCP',
      lead: 'Breaks hundreds of cross-topic reports into atomic arguments you can trace back to exact source paragraphs on a local canvas.',
      catLabel: 'Local-First AI Research Knowledge Base',
      kicker: '01 / LOCAL-FIRST AI RESEARCH KB',
      gridMeta: '01 / Local-First AI Research KB · MIT',
      roleChips: ['Solo Architect & Builder', 'MIT Open Source', '2026.09–12'],
      cardCue: 'Interactive Sandbox & Source →',
      desc: 'Deterministic Python archives reports, stamps fixed #^eN paragraph anchors, and renders Obsidian canvases while LLMs focus solely on semantic synthesis.',
      mobileHook: '264 archived reports / 100 active topics · Fixed #^eN source backlinks & 16 read-only MCP tools.',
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
        { title: 'Local SQLite FTS5 + 16 Read-Only MCP Tools', detail: 'Custom Chinese bigram tokenization + bilingual entity aliases (e.g., NVIDIA / 英伟达) power 16 read-only MCP tools across 264 reports and 100 live topics.' }
      ],
      deepDive: [
        'Production Corpus: 264 archived materials (125 v5.0 newly curated + 139 historical verbatim files, all indexed in local SQLite FTS5) across 6 domains, 22 categories, and 100 evolving topics. Both 2027 monographs on this site (After Compute & Physical AI in 2027) were researched directly via these 16 read-only MCP tools.',
        'Safety & Model-Free Re-layout: Files settle 2s before SHA-256 dedup; local authorization uses chmod 0600; refresh-views recalculates coordinates with zero LLM calls and halts with user_edit_conflict if manual canvas edits are detected.'
      ],
      listProof: 'Solo · 264 Reports / 100 Active Topics · 16 Read-Only MCP · 238 Tests',
      metrics: [
        { k: 'Local Active Corpus', v: '264 Docs / 100 Topics', scope: '125 v5.0 curated + 139 historical verbatim docs with fixed anchors & FTS5 index' },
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
      lead: 'Trace upstream industrial bottlenecks to find real structural growth, then test ideas on a zero-disk live bus and full-universe backtests.',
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
      lead: 'No third-party web wrappers — connect four native AI coding clients over one shared context for in-place multi-round reviews.',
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
      'I’m Dingge Gu, an MSc student in Information Management & Business Analytics at CUHK-Shenzhen, based in Shenzhen.',
      'I believe AI is profoundly reshaping the world. I love everything happening in this field. I actively study new models, tools, and open-source projects, then turn my ideas into software I use every day. For me, learning and building have always been the same thing.',
      'Technology ultimately has to enter the real world and stand the test of business and time. Beyond engineering, I do long-term macro and industry research, following capital flows and the evolution of industrial chains, and watching how a new technology grows into a business model that truly works. I have also written these thoughts up as my observations on AI applications and embodied intelligence in 2027.',
      'In my spare time, I love photography. Light and composition are how I see the world, and they are also what I care about most in UI design. Good products need solid engineering, and an aesthetic of their own.'
    ],
    availability: 'Actively seeking AI Product / AI Native Builder / Agent Engineering & Business Analytics internships (based in Shenzhen, open to onsite nationwide). Always happy to talk AI products, macro research, or photography via email — full contact details and 4-project verification metrics are in my single-page PDF resume.',
    chronology: [
      { year: '2026.09–Now', text: 'CUHK-Shenzhen · Shenzhen Finance Institute · MSc in Information Management & Business Analytics (English-taught)' },
      { year: '2026.12', text: 'Open-sourced ChainPulse · 链脉 (MIT 3 Industry Skills + Live Showcase + local v7.2 bus & 5,191-stock falsification); published 2027 standalone monographs After Compute & Physical AI in 2027' },
      { year: '2026.11–12', text: 'Solo-built native 4-client MCP bus Threadline (MIT); led 7-person MSc team to ship WearWise keyless live edition' },
      { year: '2026.09–12', text: 'Solo-built local-first AI research engine Atom Flow Research 5.0 (MIT · 264 docs / 100 topics / 16 read-only MCP tools)' },
      { year: '2022.09–2026.07', text: 'SWUFE · BSc in Management Science (GPA 3.67 / 5.0 · TOEFL 95)' }
    ],
    resumes: [
      {
        title: 'Dingge Gu · AI Native Single-Page Resume (PDF)',
        sub: '4 shipped AI systems, 725+ automated tests, education & full contact details',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const OUTLOOKS_EN = {
    ai: {
      tabEyebrow: 'MONOGRAPH 01 · AI APPS & COMPUTE',
      tabTitle: 'After Compute: 2027 AI Applications & Commercialization',
      kicker: '2027 MONOGRAPH 01 · AI APPLICATIONS & COMPUTE · AFR 5.0 SYNTHESIS',
      title: 'After Compute: 2027 AI Applications & Commercialization',
      meta: 'Dingge Gu · Dec 2026 · AFR 5.0 Knowledge Base Synthesis (264 Archived Docs · 100 Active Topics · 16 Read-Only MCP Tools)',
      badge: 'BUILT WITH AFR 5.0 · 264-REPORT ANCHOR SYNTHESIS',
      toolNote: 'This monograph was synthesized using my local-first research engine Atom Flow Research 5.0 (AFR) — querying 264 archived reports, strategy notes, and industry transcripts (Oct–Dec 2026) via 16 read-only MCP tools, cross-checking timelines and bull/bear divergences against fixed source anchors, and pairing them with ChainPulse’s compute-interconnect and power-grid frameworks. Standing at the end of 2026, AI hardware spending in the digital world is nearing a cyclical threshold: model capability has crossed the usability bar into rapid price deflation, and the decisive test of 2027 is whether AI applications escape raw token-resale price wars to build durable business models inside real workflows.',
      theses: [
        {
          tag: '01 · Macro & Compute Inflection',
          title: 'Hardware CapEx Nears a Threshold as Returns Enter the Audit Phase',
          summary: 'AI investment already drives 30%–40% of global GDP growth and NVIDIA reached an 8.5% S&P 500 weight; with model deflation and off-balance-sheet credit pressure emerging, downstream applications must carry ARR toward the $1T threshold.',
          refLabel: 'Research Tool · AFR 5.0 Knowledge Base →',
          refWorkId: 0
        },
        {
          tag: '02 · China AI Depth',
          title: 'Open-Source Democratization, Full-Stack Inference & Power Grid Moat',
          summary: 'Under high-end chip constraints, China AI competes through open-source ecosystems and algorithmic efficiency — pairing low-power full-stack inference and domestic NPU trials with abundant power, optical interconnects, and liquid cooling.',
          refLabel: 'Industry Chain · AI Interconnect & AIDC Power →',
          refWorkId: 1
        },
        {
          tag: '03 · Application Monetization',
          title: 'Leaving Cheap Token Resale Behind for Agent Swarms & Real Retention',
          summary: 'Enterprise down-routing is flattening raw usage bills; high-margin software in 2027 converges on 100+ Agent Swarms billed on outcomes or fixed premiums, Zero Data Retention (ZDR) compliance, and real-time multimodal GUI hands.',
          refLabel: 'Engineering Proof · Threadline Multi-Agent Bus →',
          refWorkId: 2
        }
      ],
      sections: [
        {
          num: 'I',
          heading: 'After Compute: Macro Weight Hits a Threshold as Hardware Enters Its Handoff Audit',
          paragraphs: [
            'Across late-2026 macro strategy briefings and institutional research archived in AFR, AI is no longer a narrow technology theme — it has become a primary variable reshaping global growth. Speakers at Industrial Securities’ 2027 Annual Strategy Conference estimated that AI investment accounts for 30%–40% of global economic growth (~66% of US growth and ~30% in China via export chains), while J.P. Morgan’s Icarus Dossier tracks NVIDIA’s S&P 500 market-cap weight climbing from 1% at end-2022 to 8.5% in May 2026. Beneath those headline numbers sits an organizational rewrite: standardized information gathering, coding, and documentation are compressing rapidly as companies shift from hiring around static roles to dispatching tasks and agent density.',
            'Once a single hardware chain carries that much macro weight, market pricing shifts from “how many more GPUs next year” to scrutinizing the second derivative of 2027–2028 CapEx and commercial ROI. Micro supply-side ledgers are already flashing cooling signals: Best Ideas discussion notes point out that standalone foundation models remain a brittle business, with frontier leads lasting roughly 6 months, near-zero switching loyalty, and some domestic API channels discounted to ~20% of cost. Silicon monopoly rents are narrowing as well — J.P. Morgan cites late-2026 Epoch AI and SemiAnalysis testing showing AMD MI455X and Google TPU7x matching or beating NVIDIA on $/Token across parts of inference, while frontier labs using latest-generation models cut AMD GPU adaptation to new models from 6–12 months down to 3 days.',
            'Heading into 2027, the sharpest market divergence asks whether the AI hardware cycle has peaked. Bears point to softening secondary GPU rentals, decelerating CapEx growth, missing breakout consumer apps, and stress across off-balance-sheet financing chains at smaller compute providers. Bulls counter with North American data-center vacancy below 1%, resilient legacy A100/H100 rentals, and ByteDance Volcano Engine halting external inference sales due to internal tightness, arguing that 24/7 Agents will extend inference demand. Both sides converge on one reality: multiple expansion driven purely by GPU accumulation is nearing a threshold, and a full revolution requires downstream applications to lift industry ARR from the $200B scale toward $1T.'
          ]
        },
        {
          num: 'II',
          heading: 'China’s AI in 2027: Open-Source Democratization, Full-Stack Inference & Power Base',
          paragraphs: [
            'Facing high-end chip constraints and tighter external pretraining distillation gates — Anthropic announced in December 2026 that its next flagship model will default-block external pretraining requests — Chinese frontier labs still face localized timing gaps against top overseas closed models. Yet cross-report tracking in AFR surfaces a resilient alternative path: compensating for raw compute with open-source ecosystems and algorithmic engineering while competing at inference and industrial deployment. Over the past six months, multiple domestic teams combined infrastructure, algorithm, and workflow tuning to cut specific reinforcement-learning training costs to one-tenth; cost-effective domestic open-source models have crossed practical thresholds in routine financial research, coding assistance, and chemical or precision-manufacturing simulation, with strategy briefings expecting 2027–2028 open-source parity to democratize intelligence across SMEs and solo builders.',
            'Hardware competition is shifting in parallel. In the inference era, buyers no longer pay for single-chip peak specs alone — they buy low-power cost fit and full-stack efficiency across interconnects, servers, compilers, and models. J.P. Morgan (Nov 2026) noted that leaders including DeepSeek and Meituan have begun exploring training and inference on Huawei Ascend NPUs; meanwhile, MIIT’s November 2026 next-generation telecom plan (establishing the “432” framework alongside 5G-A and 6G pilots), paired with data-center buildouts, has pushed high-speed optical interconnects and liquid cooling into volume delivery.',
            'An even deeper structural foundation lies in energy and enterprise deployment architecture. “At bottom, tokens are compute plus electricity.” As 2027 utility reforms, grid-forming storage, and solid-state transformers (SST) accelerate, China’s abundant power grid and manufacturing base form a durable moat for intelligent compute. Inside enterprises, concerns over tacit know-how ownership and data security are driving local-first deployment, private isolation, and MCP protocols bridging siloed systems — converging industrial and financial software onto a pragmatic consensus: never hand zero-fault control loops directly to probabilistic models; use AI to generate and maintain deterministic digital software.'
          ]
        },
        {
          num: 'III',
          heading: 'AI Applications in 2027: Escaping Token Resale Through Three Real Business Models',
          paragraphs: [
            'Late-2026 closed-door industry notes offer a sobering commercial snapshot: scaled monetization today remains heavily concentrated in four areas — AI Coding (estimated by practitioners to consume 70%–80% of high-value tokens, with leading tech firms generating 70%–90% of code via AI while keeping architecture judgment and release sign-off firmly human), intelligent meeting governance (large organizations auditing thousands of daily meetings), AIGC, and AI for Science. Meanwhile, enterprises are actively compressing API spend: Vercel telemetry shows large teams grew request volume 40% while total bills stayed nearly flat, and domestic frontline feedback indicates 80%–90% of routine tasks have been down-routed from trillion-parameter flagships to lightweight models. The past year also ruled out two low-margin detours: thin consumer entertainment wrappers whose margins vanish into user-acquisition costs, and heavy on-site custom builds inside unstandardized traditional factories — blocked by sparse digital corpora and cascading multi-agent drift (closed-door practitioners noted that chaining multiple Agents across complex offline workflows often pushes end-to-end error rates past 20%), which is why platforms like Feishu insist on selling standardized products only.',
            'Beyond reselling cheap tokens, high-margin AI applications in 2027 are converging onto three clear paths. First is Agent Swarm delivery with outcome or fixed-premium billing: Anthropic’s October 2026 internal report documented a steep shift — concurrent active Agents on its main platform rose from 30k to 43k in two months, solo-agent share plunged from 53% in March to 8% in October, 10+ Agent clusters surged to 72%, and 100+ mega-swarms jumped from 0% before May to 38%. Once swarms deliver complete outcomes across coding, AI pharma, IC design, and databases, software breaks past per-seat pricing — with high-stakes verticals like cybersecurity even exploring fixed annual underwriting premiums directly accountable for outcomes.',
            'Second is charging high-margin premiums for data compliance and deterministic guardrails: North American field checks confirm that large enterprises pay premium enterprise API margins primarily for Zero Data Retention (ZDR) and audit compliance rather than two extra leaderboard points. Third is real-time multimodal AI acting as a “digital dexterous hand” over legacy software: continuous stateful reasoning such as Skydive operates existing GUIs directly by watching the screen without backend rewrites, while full-duplex live audio-video is unlocking unexpected audiences — from camera-guided wet-lab SOP coaching for newcomers to non-technical 60–70-year-old seniors naturally using daily personal assistants, expanding AI’s real user boundary far beyond developers.'
          ]
        },
        {
          num: 'IV',
          heading: 'Returning to My Own Builder Coordinates',
          paragraphs: [
            'The real value of long-term macro research is not predicting market swings on paper, but seeing where an era is heading so you know where to place your engineering energy. If 2027’s digital main line is “after compute, models democratize, Agent Swarms enter real workflows, and deterministic engineering guards accuracy and trust boundaries,” the highest-leverage move for an individual builder is to arm yourself with AI and turn concrete daily friction into small, solid software.',
            'That is the shared foundation behind the four systems in this portfolio: AFR 5.0 preserves cross-report industrial truth locally (including the monograph you are reading now); ChainPulse connects industrial-chain cognition with full-universe market falsification and open-sources its methodology; Threadline threads fragmented multi-client AI sessions back into the native host window for closed-loop verification; and WearWise explores how multimodal AI can serve daily life quietly without polluting long-term aesthetic memory. I will keep observing — and keep building.'
          ]
        }
      ],
      indicatorsTitle: '2027 Leading Verification Indicators (AI Applications & Compute)',
      indicators: [
        { k: 'Agent Swarm Retention & Outcome Billing', v: 'Track real renewals and penetration of 100+ Agent Swarms and outcome/fixed-premium pricing inside enterprise workflows beyond coding, rather than novelty traffic.' },
        { k: 'Net Enterprise Spend After Down-Routing', v: 'Monitor whether actual enterprise dollar bills grow alongside request volume after routine tasks route to smaller models, testing the path toward $1T ARR.' },
        { k: 'Compute Supply-Demand & Credit Spreads', v: 'Track NA data-center vacancy, legacy GPU & inference rentals, hyperscaler internal capacity squeeze, and off-balance-sheet financing stress at smaller compute operators.' },
        { k: 'Domestic Open-Source & Non-GPU Scale', v: 'Observe generational catch-up of domestic open-source models on long-horizon reasoning and scaled training/inference deployments on Ascend and other domestic silicon.' },
        { k: 'Legacy-System “Digital Hand” Weekly Retention', v: 'Verify real weekly retention and task completion for continuous stateful GUI control and full-duplex live audio-video across offices, labs, and non-technical consumers.' },
        { k: 'Optical, Liquid Cooling & New Grid Delivery', v: 'Track next-gen telecom rollout, volume liquid-cooling shipments, and grid-forming storage plus solid-state transformer (SST) deployments on the AI power side.' }
      ],
      disclaimer: 'Data cutoff: Dec 22, 2026 · Synthesized via local Atom Flow Research 5.0 (AFR) across 264 archived documents (125 v5.0 curated notes + 139 historical texts, covering Industrial Securities 2027 Strategy, J.P. Morgan Icarus Dossier, Best Ideas notes, Tashanzhishi closed-door transcripts, and MIIT next-gen telecom guidelines). Institutional estimates retain their original statistical scope; presented strictly as personal macro research and portfolio practice — not investment advice.',
      nextTopicId: 'embodied',
      nextTopicLabel: 'Continue to Monograph 02: Physical AI in 2027 →'
    },
    embodied: {
      tabEyebrow: 'MONOGRAPH 02 · PHYSICAL & EMBODIED AI',
      tabTitle: 'Physical AI in 2027: Embodied Intelligence & Four Engineering Gates',
      kicker: '2027 MONOGRAPH 02 · PHYSICAL & EMBODIED AI · AFR 5.0 SYNTHESIS',
      title: 'Physical AI in 2027: Embodied Intelligence & Four Engineering Gates',
      meta: 'Dingge Gu · Dec 2026 · AFR 5.0 Knowledge Base Synthesis (264 Archived Docs · 3 Embodied Topics / 94 Events · 16 Read-Only MCP Tools)',
      badge: 'BUILT WITH AFR 5.0 · 3 EMBODIED TOPICS / 94 EVENTS SYNTHESIS',
      toolNote: 'This standalone monograph was also synthesized locally with Atom Flow Research 5.0 (AFR) — focusing on AFR’s three active embodied-intelligence topics (technology investment, core components, and field deployment) alongside ChainPulse’s open-source embodied-chain blueprint. Embodied intelligence in 2027 stands at the inflection between laboratory demonstrations and real-world delivery, revolving around three core tests: a replicable brain generalization paradigm, hardware engineering convergence at 10,000-unit scale, and initial real-scene deployments that establish safety certification and physical data feedback.',
      theses: [
        {
          tag: '01 · Inflection & Cadence',
          title: 'Approaching the “GPT Moment” as 2027 Shifts to Engineering Audits',
          summary: 'Foundation labs entered robotics en masse in 2026, Tesla anchored Optimus mass production for 2027Q4, and China’s nine ministries mapped 100+ standards — moving the sector from stage demos to generalization and reliable delivery.',
          refLabel: 'Research Tool · AFR 5.0 Knowledge Base →',
          refWorkId: 0
        },
        {
          tag: '02 · Brain Generalization Divergence',
          title: '20M-Hour Real-Robot Data Flywheel vs. Pure-Simulation RL Breakthrough',
          summary: 'Next-gen embodied pretraining demands ~19.7M hours, driving US labs to buy real hardware; yet slow-thinking models controlling rigid bodies and MIT PEAR’s 60% zero-shot pure-sim RL are repricing where OEM moats reside.',
          refLabel: 'Methodology · ChainPulse Chain Evolution →',
          refWorkId: 1
        },
        {
          tag: '03 · Four Hard Gates & Value Pool',
          title: '40%–70% GM Upstream Bottlenecks & Real-Scene Data Loops Decide Scale',
          summary: 'Dexterous hands, roller screws, zero-drift 6-axis & tactile sensor yield, 300Wh/kg+ dedicated solid-state cells, and 3-year warranty life govern 10k-unit scale — concentrating profits at upstream bottlenecks and field-loop operators.',
          refLabel: 'Chain Blueprint · ChainPulse Embodied Chain ↗',
          refUrl: 'https://dinggegu-dot.github.io/chainpulse/'
        }
      ],
      sections: [
        {
          num: 'I',
          heading: 'Stepping Beyond the Screen: 2027 and Physical AI’s Approaching “GPT Moment”',
          paragraphs: [
            'If the past two years of AI rewrote the digital world behind glass screens, the defining leap of 2026–2027 is AI acquiring a body to enter the physical world. AFR’s timeline shows industrial momentum accelerating sharply into late 2026: 2026 marked the first year foundation-model labs entered robotics en masse, with domestic releases in late November including WALL-OSS-1.0 (bringing action data directly into pretraining), WorldGPT, and EngineAI-BFM, while overseas teams advanced simultaneously across general-model control extension, Vision-Language-Action (VLA), and world models.',
            'In December 2026, Unitree founder Wang Xingxing stated that embodied intelligence is approaching its “GPT moment” and is likely to deliver surprises in 2027. Globally, Tesla’s 2026 AGM outlined Optimus mass production targeting 2027Q4 alongside a one-million-unit annual capacity goal at Fremont, while Samsung and LG announced bipedal humanoid prototypes for CES 2027. On the policy side, MIIT and eight other ministries issued the 2026 National Humanoid Robot Standards Guidelines targeting at least 100 core standards by 2028. Capital markets are also repricing automakers along a new fault line: whether their EV powertrain, precision manufacturing, and physical validation systems can spill over cleanly into Robotaxi and humanoid robotics.'
          ]
        },
        {
          num: 'II',
          heading: 'The Brain Divergence: 20-Million-Hour Real-Robot Flywheels or Pure-Simulation RL?',
          paragraphs: [
            'The first watershed deciding whether embodied intelligence crosses its “GPT moment” lies in brain training paradigms and data sources. AFR recorded a sharp technical divergence in late 2026. Proponents of the “real-robot data flywheel” argue that physical contact force, friction, and deformation cannot be learned from internet video alone: Penghua Fund’s buy-side notes cite roughly 19.7 million hours of pretraining data needed for next-generation robotic tasks versus only ~2.4 million hours currently available, making real-world deployment flywheels plus post-training RL the core OEM moat. Best Ideas’ December notes similarly observed top US foundation labs stepping up physical hardware and data procurement — since ego-centric video is largely exhausted, lacks force feedback, and Sim-to-Real calibration still needs real hardware, while the US lacks low-cost reliable dexterous hands, keeping Asian hand and arm supply chains indispensable in the near term.',
            'Yet a parallel set of December 2026 experiments directly challenges the assumption that real-robot data is non-negotiable. Best Ideas documented unnamed teams wiring general slow-thinking foundation models straight onto robot bodies to acquire low-frequency rigid-body control aligned with language space, reshaping the competitive footing of legacy low-level motion-control (System 1) specialists. Even more striking is MIT HAN Lab’s open-source PEAR study: starting from an open foundation model containing virtually no real-robot or first-person robotics data, pure-simulation curriculum RL lifted bimanual zero-shot task success from 0% to 60.0%.',
            'The industry implications of this divergence are profound. If real-world physical data remains an irreplaceable bottleneck, early OEMs that deploy tens of thousands of units into live sites will enjoy compounding data advantages. Conversely, if strong foundation brains plus pure-simulation RL unlock fast cross-embodiment generalization, buyers can swap bodies based purely on cost and durability — leaving pure assemblers without field-data loops exposed to brutal manufacturing price wars during 2027’s volume ramp.'
          ]
        },
        {
          num: 'III',
          heading: 'From Prototypes to 10,000-Unit Scale: Four Engineering Gates & Profit Anchors',
          paragraphs: [
            'Moving from lab prototypes to volume production forces embodied intelligence through unforgiving manufacturing, yield, and cost gates. Cross-report supply-chain evidence points consistently to one structural rule: upstream core components carry far higher technical barriers and gross margins (~40%–70%) than whole-body assembly (~10%–20%). Whether 2027 scales from stage demonstrations to 10,000-unit stability — or the 200k–300k bullish buy-side scenarios under discussion — hinges on clearing four engineering gates in sequence:',
            '(1) Volume production of dexterous hands and precision actuators: dexterous hands represent roughly 30% of BOM, while planetary roller screws, precision reducers, bearings, and joint modules are transitioning from prototyping to line preparation, with precision auto-parts suppliers smoothly extending existing tooling and customer co-development into robotics. (2) Unproven mass-production yield in novel sensors: Penghua’s notes warn that unlike mature edge SoCs, 6-axis force sensors, visuo-tactile sensors, and electronic skin have never been mass-delivered at commercial scale, making 10,000-unit consistency and zero-drift reliability the sharpest delivery risk of 2027. (3) High-energy-density dedicated batteries and coupled thermals: compact bodies must balance high-rate discharge, fast cycling, and joint-motor heat dissipation; 300–430Wh/kg semi-solid and all-solid robotics cells have entered lead-customer sampling, pilot lines, and small-batch tests, yet lightweighting and full-body thermal convergence remain primary physical constraints. (4) Cost curves and 3-year warranty durability: scale becomes self-sustaining only when total acquisition and maintenance costs clear industrial and commercial payback math.',
            'Viewed within China’s manufacturing depth, a decade of smart EV investment — electric powertrains, visual sensing, precision assembly, and scale cost reduction — serves as a natural industrial bridge into Physical AI. Before whole-machine winners settle, upstream suppliers holding high-barrier bottleneck components command far clearer technical moats and earnings visibility.'
          ]
        },
        {
          num: 'IV',
          heading: 'The Real-World Verification Ladder: Standards & Data Loops Before Mass Scale',
          paragraphs: [
            'Moving from laboratories to reliable field operation will not leap straight into private living rooms; it follows a pragmatic path of standards, safety certification, and tiered scene verification. The 2026 MIIT and SASAC joint action plan explicitly deploys real-scene training arenas across industrial, specialized, and service domains to accumulate real-machine data alongside safety certification, dataset standards, and full-chain testing — targeting 100+ high-value scenarios and 10,000-unit deployment readiness. The signal is clear: the primary mission of 2027’s first deployed units is passing safety validation, hardening reliability, and returning high-value physical data rather than chasing consumer-electronics margins on the initial few thousand units.',
            'Across scenario sequencing, bull and bear views in AFR map a clear three-rung ladder. Optimistic tracking (such as Penghua Fund) sees deployment progressing from fixed factory stations, hard-to-hire specialized roles, and structured energy/compute facility inspection → public commercial venues such as pharmacies, supermarkets, airports, and museums (where players like Galbot have already entered pilots) → early household companionship exploration around 2027. Municipal scenario lists combined with “leasing + commercial liability insurance” convert heavy upfront CapEx into auditable periodic trial spend, sharply lowering adoption friction. Cautious observers emphasize that 2027 remains primarily a small-batch pilot year, with unstructured services and home settings requiring longer seasoning on safety certification, liability allocation, and ROI.',
            'Returning to my own research and engineering work, tracking embodied intelligence reinforces one conviction: whether a frontier technology moves beyond thematic hype depends on surviving physical constraints, line yield, and real-scene data audits. That is why I open-sourced a clean-room embodied-intelligence chain blueprint inside ChainPulse, tracking each tier by upstream bottlenecks and L1–L5 production evidence rather than concept labels. Throughout 2027, I will continue auditing Physical AI’s real progress against the six objective signposts below.'
          ]
        }
      ],
      indicatorsTitle: '2027 Leading Verification Indicators (Physical & Embodied AI)',
      indicators: [
        { k: 'Verified Whole-Unit Delivery (Ex-Demos)', v: 'Audit Tesla Optimus 2027Q4 and leading domestic humanoid OEMs transitioning from trade-show prototypes to 10k-unit real commercial shipments.' },
        { k: 'Brain Boundary: Pure-Sim RL vs. Real Flywheels', v: 'Track pure-simulation RL (e.g., PEAR-class approaches) success ceilings on deformable objects and precision assembly against US labs’ real-hardware buying cadence.' },
        { k: 'First Volume Design Wins in Hands & Screws', v: 'Watch dexterous hands (~30% of BOM) and planetary roller screws moving from sample validation to confirmed mass-production orders and revenue.' },
        { k: 'Zero-Drift Yield in 6-Axis & Tactile Sensors', v: 'Audit consistency yield and lifetime drift stability during 10k-unit ramp-up for novel force, visuo-tactile, and electronic-skin sensors never previously mass-shipped.' },
        { k: '300Wh/kg+ Robotics Solid Cells & Thermals', v: 'Track dedicated high-energy-density cells moving from sampling to batch installation alongside engineering convergence in runtime, fast charging, and joint heat dissipation.' },
        { k: 'Real-Scene Certification & Leasing Renewals', v: 'Monitor safety certification and data accumulation across 100+ real-scene training arenas, plus actual renewals and cash collections in factory, pharmacy, and retail leasing pilots.' }
      ],
      disclaimer: 'Data cutoff: Dec 22, 2026 · Synthesized via local Atom Flow Research 5.0 (AFR) across 264 archived documents (focusing on embodied tech investment, core components, and field deployment across Penghua robotics notes, Best Ideas notes, MIT HAN Lab PEAR, Founder/Zheshang Securities reports, Tesla 2026 AGM public summary, battery-robotics cross-checks, and China’s 9-Ministry Humanoid Standards Guidelines). Institutional estimates retain their original boundaries; presented solely as personal industry research and portfolio practice — not investment advice.',
      nextTopicId: 'ai',
      nextTopicLabel: 'Switch to Monograph 01: After Compute →'
    }
  };

  const OUTLOOK_EN = OUTLOOKS_EN.ai;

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
    const ov = (o.id && OUTLOOKS_EN[o.id]) || OUTLOOK_EN;
    return { ...o, ...ov };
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
