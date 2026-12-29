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
      'nav.craft': 'UI 设计',
      'notes.kind': 'UI 设计与开发',
      'notes.title': '界面手记',
      'notes.explore': '看 8 件作品',
      'notes.rail': '海岸电车',
      'nav.photos': '胶卷收藏室',
      'nav.photosShort': '胶卷',
      'nav.about': '关于我',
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
      'menu.craft': '界面手记 · 8 件 UI 交互作品',
      'menu.photos': 'Photography · 胶卷收藏室',
      'menu.about': 'About · 关于我',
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
      'about.wearwiseTitle': 'WearWise 实穿衣橱与四季衣志',
      'about.wearwiseSub': '实穿驱动轮换、端侧免密钥识别与 0.38 秒首屏在线体验',
      'about.openDemo': '打开在线展厅 ↗',
      'about.openPlay': '打开在线试玩 ↗',
      'about.craftTitle': '界面手记 · UI 设计与前端实现',
      'about.craftSub': '从海岸电车到新疆摄影布展，体验 8 件交互作品，浏览 24 项设计手记。',
      'about.craftBtn': '看交互作品 →',
      'about.filmTitle': 'Photography · 胶卷收藏室',
      'about.filmSub': '三卷新疆 21 张富士 X-T5 实拍胶片',
      'about.filmBtn': '打开卷架 →',
      'craft.title': '交互设计',
      'craft.sub': '六件作品',
      'craft.intro': '试着在动作还没结束时改变主意。',
      'craft.skillCta': '设计手记与 Skill',
      'craft.slow': '放慢动效',
      'craft.slowOn': '慢放 0.4×',
      'craft.reduced': '已减少动效',
      'craft.backToFirst': '回到布展',
      'craft.nextPrefix': '下一件 · ',
      'toast.emailCopied': '已复制邮箱：',
      'toast.langSwitched': '已切换至中文界面'
    },
    en: {
      'nav.works': 'AI Works',
      'nav.outlook': '2027 Report',
      'nav.craft': 'UI Design',
      'notes.kind': 'DESIGN & CODE',
      'notes.title': 'Interface Notes',
      'notes.explore': '8 live studies',
      'notes.rail': 'Railway',
      'nav.photos': 'Film Room',
      'nav.photosShort': 'Film',
      'nav.about': 'About',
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
      'menu.craft': 'Interface Notes · 8 live UI studies',
      'menu.photos': 'Photography · Fujifilm Film Room',
      'menu.about': 'About · About Me',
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
      'about.wearwiseTitle': 'WearWise Live Wardrobe & Journal',
      'about.wearwiseSub': 'Wear-log rotation, keyless in-browser vision & 0.38s instant first look',
      'about.openDemo': 'Open Showcase ↗',
      'about.openPlay': 'Launch Demo ↗',
      'about.craftTitle': 'Interface Notes · 8 live UI studies',
      'about.craftSub': 'Try a coastal railway ticket, curate a photo wall and browse 24 interactive design notes.',
      'about.craftBtn': 'View UI studies →',
      'about.filmTitle': 'Photography · Fujifilm Film Room',
      'about.filmSub': '3 Xinjiang rolls (21 X-T5 plates) in leather pouch & lightbox',
      'about.filmBtn': 'Open Film Room →',
      'craft.title': 'Interaction',
      'craft.sub': '6 studies',
      'craft.intro': 'Try changing your mind mid-movement.',
      'craft.skillCta': 'Notes & Skill',
      'craft.slow': 'Slow down',
      'craft.slowOn': 'Slow 0.4×',
      'craft.reduced': 'Reduced Motion',
      'craft.backToFirst': 'Back to Gallery',
      'craft.nextPrefix': 'Next · ',
      'toast.emailCopied': 'Copied email: ',
      'toast.langSwitched': 'Switched to English'
    }
  };

  const WORK_EN = {
    afr: {
      homeTag: 'Reports → Traceable Library · Exact Backlinks',
      lead: 'Turns hundreds of desktop PDFs into a living local research library — see how institutional views evolve and clash over time, with one-click jumps to exact source paragraphs.',
      catLabel: 'Local-First AI Research Knowledge Base',
      kicker: '01 / LOCAL-FIRST AI RESEARCH KB',
      gridMeta: '01 / Local-First AI Research KB · MIT',
      roleChips: ['Solo Architect & Builder', 'MIT Open Source', '2026.09–12'],
      cardCue: 'Try Full Workbench & Source →',
      desc: 'Turns a desktop report folder into a living Obsidian library: surfaces cross-month agreements and disagreements, jumps back to exact source paragraphs, and protects hand notes.',
      mobileHook: 'Desktop PDFs → Timeline Canvas · Exact Paragraph Backlinks · Alias Search · Hand-Note Guard.',
      videoKind: 'Live Demo',
      hookQuestion: 'Serious research quickly piles up hundreds of dense PDF reports and call transcripts: filing by folder hides how different analysts changed their minds over six months, while dumping files into a generic AI search box leads to cherry-picked snippets and hallucinated citations. AFR turns your local desktop folder directly into a living Obsidian research library — organizing progress, corroboration, and counter-views on a timeline, linking every claim back to exact source paragraphs, and automatically stopping before touching your handwritten notes.',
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
      antiRag: {
        eyebrow: 'BEYOND BASIC RAG · ANTI-FAILURE DESIGN',
        heading: 'Why not just wrap PDFs in a standard AI search box',
        plainIntro: 'A typical RAG setup chops long PDFs into chunks and hopes similarity search stitches the right answer at query time. That breaks down fast in serious multi-month research: the same company under an English ticker gets missed, tables lose context, and you cannot see how institutional views shifted or clashed over time. AFR moves the heavy lifting up front when files arrive instead of gambling at search time.',
        compare: [
          {
            label: 'Standard AI Search',
            text: 'Splits reports into flat chunks and retrieves isolated snippets by similarity — easily losing context, missing aliases, and hiding which view is newer or contested.'
          },
          {
            label: 'AFR Approach',
            text: 'Compiles incoming reports into anchored, living records organized by research subject and timeline, explicitly marking progress, corroboration, disagreement, and corrections.'
          },
          {
            label: 'What You Get',
            text: 'Searching “NVIDIA” automatically captures “英伟达 / NVDA”; every query returns a structured timeline with pros, cons, and one-click jumps back to exact source paragraphs.'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: 'How It Works Under the Hood (Technical Breakdown)',
        hrIntro: 'Built around “ingest-time compilation + deterministic precision recall + composite research packs” so code guards facts while LLMs focus purely on synthesis:',
        hrPoints: [
          {
            tag: 'Ingest Compilation',
            detail: 'PyMuPDF / python-docx reconstructs multi-column layouts and vector tables while stamping permanent #^eN anchors; the Curator Agent tracks timelines by subject × dimension and submits only viewpoint_id references so Python deterministically backfills exact quotes with zero drift.'
          },
          {
            tag: 'Hybrid Precision Recall',
            detail: 'Replaces noisy pure-vector retrieval with local SQLite FTS5 (ASCII + Chinese bigram tokenization) plus a shared bilingual alias graph (shared-taxonomy.json), followed by term-group coverage and contiguous-phrase verification to filter scattered false hits.'
          },
          {
            tag: 'One-Shot Research Pack',
            detail: 'MCP tool build_research_pack assembles timeline evolution, contested points, L1–L5 evidence stages, source accuracy/falsification feedback, and #^eN excerpts in milliseconds; read_article fetches surrounding paragraphs on demand.'
          },
          {
            tag: 'Proactive Delta Push',
            detail: 'A local 5-column reading workbench deterministically surfaces “changes since last read,” putting numeric revisions and disagreements up front to eliminate passive blind spots.'
          }
        ]
      },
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
      homeTag: 'Living Supply-Chain Maps · Anomaly Radar',
      lead: 'Turns noisy news and stale static maps into a living 4-tier supply-chain system — tracing bottlenecks upstream to hidden raw materials while flagging blind spots via market anomalies.',
      catLabel: 'Dynamic Industry & Market Observation System',
      kicker: '02 / DYNAMIC INDUSTRY & MARKET OBSERVATION',
      gridMeta: '02 / Complete Chain Methodology (MIT) × Local Workbench',
      roleChips: ['Solo Design & Build', 'MIT Open Skills + Local Workbench', '2026.10–12'],
      cardCue: 'Explore Complete Chains & Showcase →',
      desc: 'Filters out 90% rumor noise, traces industries 3–4 tiers upstream to hidden bottlenecks, evolves theses across 5 tracked states, and flags blind spots when off-core tickers move.',
      mobileHook: 'Complete 4-Tier Upstream Chains (11/7/7 Nodes) · 4-Tier Noise Filter · Living Logic · Anomaly Radar.',
      videoKind: 'Local Workbench Demo',
      disclaimer: 'Notice: ChainPulse is an open-source, local-first industry research methodology, Agent Skills suite, and observation architecture (MIT). Non-custodial, zero auto-trading, unrelated to any identically named investment platform; historical verification metrics are purely methodological and not investment advice.',
      hookQuestion: 'Tracking fast-moving industries breaks in two ways: static supply-chain maps go stale in months and stop at headline assemblers instead of hidden upstream bottlenecks, while daily news is 90% hype and rumors. I built ChainPulse to package 4-tier upstream chain tracing, strict rumor filtering, and 5-state living thesis tracking into open-source AI Skills — paired with a local real-time workbench that alerts you to check upstream blind spots whenever off-core stocks move abnormally (pure local research tool, zero custody or auto-trading).',
      roleSummary: 'Solo design and build of public ChainPulse (3 MIT Skills, 3 JSON Schemas, interactive showcase) + local dual-speed in-memory market observation & historical verification workbench.',
      verifySummary: 'Explore 3 industrial chains, living-logic updates & anomaly checks above, or open the live ChainPulse showcase & MIT repo:',
      decisionHeading: 'Why treat industrial chains as living state and use market anomalies to catch research blind spots',
      tradeoff: {
        decision: 'Reading only reports misses emerging supply-chain branches the market starts pricing early, while watching only prices invites hype. ChainPulse open-sources 3 reusable Skills (4-tier noise filter, L1–L5 commercialization evidence, 5-state thesis evolution without overwriting history) while keeping private signals isolated locally behind SignalPlugin and using a Core Pool × Off-Core Anomaly radar to trigger fresh fundamental checks.',
        cost: 'The rule set is built for high-frequency personal research and has a learning curve for casual users; inputs rely on public reports, filings, and market data rather than primary supply-chain field interviews; public repo omits local licensed market feeds and private watchlists, and historical checks disclose current-snapshot ST limits.'
      },
      howHeading: 'Three-layer structure: Open Industry Skills, Dual-Speed Observation & Historical Checks',
      essence: [
        { title: '3 MIT Agent Skills · Noise Filtering & Living Logic', detail: 'Ships a-share-industrial-chain-selection, sector-chain-evolution (with Compute, Embodied AI & Power examples), and policy-news-grading; distinguishes R&D from mass production via L1–L5 evidence and evolves theses across proposed/strengthened/revised/contested/invalidated states.' },
        { title: 'Dual-Speed In-Memory Watch & Core × Anomaly Radar', detail: '~4MB pure in-memory bus refreshes focus tickers every 2s and full market every 15s (0 CPU off-hours); Core Pool locks the baseline while off-core anomalies prompt blind-spot checks, keeping private signals isolated behind SignalPlugin.' },
        { title: 'Daily Workflow Integration & Full-Market Verification', detail: 'Runs daily inside my AI research workflow alongside a local 5,191-stock (incl. 153 delisted) PIT historical verification engine to guard against local sample bias; core engine passes 159+ automated unit tests.' }
      ],
      deepDive: [
        'Clean-Room Security Audit: The public repository (dinggegu-dot/chainpulse) passed 12 red-team audit checks and automated anti-leak verification — zero private indicators, zero personal holdings, zero host paths, zero API keys.',
        'Historical Verification & Disclosed Limits: On identical strategy L2R|P3 over 896 trading days, the local historical check exposed +18.54 pp selection/survivorship bias between curated 130 stocks (+21.33%) and 5,191 full-market stocks (+2.79%, not investment returns), with 6 anti-overfitting hard gates (0/9 pass). Three disclosed limits remain: current-snapshot ST filter, missing daily PE/PB archive, and pre-2025-05 ETF share proxy.',
        'Verification Suite: Local backtest kernel and v7.2 observation workbench pass 216+ Python 3.12 unit tests (159 core kernel tests plus live bus, lock-contention, DNS retry backoff & CSP checks).'
      ],
      antiRag: {
        eyebrow: 'BEYOND BASIC RAG · ANTI-FAILURE DESIGN',
        heading: 'Why not use standard RAG to search trading & research rules',
        plainIntro: 'Dumping dozens of books and notes into a naive AI search box backfires in market research: identical phrasing means opposite things in different regimes (a low-volume pullback can be healthy consolidation in an uptrend or dead demand after a breakdown), and many textbook rules fail full-market historical checks. Feeding more raw text via similarity search only helps the model rationalize biases.',
        compare: [
          {
            label: 'Standard AI Search',
            text: 'Retrieves conflicting heuristics by wording similarity, ignores current market regime, and happily cites historically falsified patterns as bullish evidence.'
          },
          {
            label: 'ChainPulse Approach',
            text: 'Compiles books and notes offline into conflict-free rules and If-Then decision trees stamped with full-market historical verification; routes only the regime-valid rules at runtime and forces two-sided hypotheses with 1–3 day falsification lines.'
          },
          {
            label: 'What You Get',
            text: 'Historically falsified rules are hard-blocked from bullish rationales; every industrial thesis evolves across five tracked states while off-core market anomalies actively flag blind spots.'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: 'How It Works Under the Hood (Technical Breakdown)',
        hrIntro: 'Replaces blind text RAG in the local research workbench with a zero-dependency deterministic “Knowledge-to-Kernel (K2K)” compiler:',
        hrPoints: [
          {
            tag: 'Knowledge Compilation',
            detail: 'Compiles 24 methodology volumes (3,184 atomic records) and incremental notes into 167 structured rules and If-Then conflict forks offline; SQLite FTS5 bigram search serves strictly as audit lookup rather than rule selection.'
          },
          {
            tag: 'State-Predicate Routing',
            detail: 'Indexes all rules by structured state predicates (market regime × cycle track × price percentile × behavioral sensor flags), lifting addressable coverage to 100% with 0-Token, ~0.4ms deterministic lookup — eliminating context-blind synonym collisions.'
          },
          {
            tag: 'Empirical Hard Guard',
            detail: 'Stamps every rule with a 4-tier empirical badge from survivorship-free, point-in-time full-market checks; rules marked EMPIRICAL_FALSIFIED are hard-blocked in code from bullish evidence and surfaced solely as risk warnings.'
          },
          {
            tag: 'Two-Sided & Reverse Radar',
            detail: '0-Token behavioral sequence sensors compress objective diagnostics before invoking any LLM, enforcing a JSON Schema with Hypothesis A vs. B and 1–3 day numeric falsification triggers (with local hard vetoes overriding LLM output); paired with 5-state living logic and an off-core anomaly radar.'
          }
        ]
      },
      listProof: 'MIT 3 Skills · Core × Anomaly Dual-Track · 2s/15s In-Memory · 159+ Core Tests',
      metrics: [
        { k: 'MIT Open-Source Skills', v: '3 Skills + 3 Schemas', scope: 'Chain decomposition, 4-tier noise filter & living-logic evolution with Compute / Embodied AI / Power examples' },
        { k: 'Live Observation Engine', v: '2s / 15s Dual-Speed', scope: '~4MB in-memory bus (0 CPU off-hours) with Core Pool × Off-Core Anomaly blind-spot radar' },
        { k: 'Automated Tests & Usage', v: '159+ Core Unit Tests', scope: '216+ total workbench tests green in Python 3.12; actively running in daily AI workflows' }
      ],
      chapters: [
        { t: 5.5, code: '00:06', label: 'Full-market historical verification' },
        { t: 15.2, code: '00:15', label: '134-sector rotation & watch board' },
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
      homeTag: 'In-Window Multi-AI Team · Isolated & Undoable',
      lead: 'Use Codex for backend rigor, Antigravity for UI craft, and Claude for reviews inside one window — zero copy-paste, isolated trial edits, and one-click rollback.',
      catLabel: 'Multi-Client Native AI Collaboration Bus',
      kicker: '03 / NATIVE MULTI-CLIENT MCP BUS',
      gridMeta: '03 / Native Multi-AI Collaboration & Sandbox Engine · MIT',
      roleChips: ['Solo Architect & Builder', 'MIT Open Source', '2026.11–12'],
      cardCue: 'Try Collaboration Desk, 4 Plates & Source →',
      desc: 'Connects your native AI apps into one safe workspace: delegate to each model’s strengths without switching windows, verify edits in an isolated copy, and undo byte-for-byte.',
      mobileHook: 'Zero copy-paste across AI apps · Shared memory pins · Isolated sandbox · One-click undo.',
      videoKind: 'Interactive Demo',
      hookQuestion: 'Real engineering and writing rarely rely on one AI alone — one excels at strict code & tests, another at UI polish & prose, and a third at independent critique. Copy-pasting between windows breaks flow, drops shared constraints, and risks corrupting uncommitted drafts. Threadline connects your native AI apps into one safe studio: delegate tasks straight from your current window, pin hard rules on a shared board, test every edit inside an isolated copy before merging, and roll back cleanly in one click.',
      roleSummary: 'Solo build of the pure Python stdlib MCP bus, 4-engine drivers, and 4 architecture plates (MIT); early web wrapper preserved on archive/v1-workbench.',
      verifySummary: 'MIT open source (18/18 macOS-15 CI green) + interactive in-window isolation & undo demo above + 4 clickable architecture plates below:',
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
      antiRag: {
        eyebrow: 'WHY NATIVE BUS · SAFE MULTI-AI DESIGN',
        heading: 'Why abandon a custom multi-AI web wrapper for native embedding & isolated copies',
        plainIntro: 'Many multi-agent tools build a flashy web shell that pulls you out of the native apps you already love — losing shortcuts, file trees, and ergonomics, while risking messy concurrent writes to the same workspace. Threadline stays invisible inside your native clients and acts strictly as a safe dispatch bus and isolated trial bench.',
        compare: [
          {
            label: 'Typical Web Wrapper',
            text: 'Pulls you out of native workflows, drops constraints across long chats, and lets multiple models overwrite the same workspace unpredictably.'
          },
          {
            label: 'Threadline Approach',
            text: 'Plugs natively into four AI clients via local MCP, pins shared rules, runs every edit inside an isolated copy, and merges only after conflict checks.'
          },
          {
            label: 'What You Get',
            text: 'A coordinated specialist team inside one window: multi-round reviews converge to zero open defects, and every merge stays one-click undoable.'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: 'How It Works Under the Hood (Technical Breakdown)',
        hrIntro: 'Engineered with zero third-party Python dependencies plus OS-level isolation for reliability and auditability:',
        hrPoints: [
          {
            tag: 'Native MCP Primitives',
            detail: 'Exposes 11 local JSON-RPC 2.0 MCP primitives (sync, delegate, multi-round iterate, frozen blind panel, shared memory pins, apply/undo) natively across Antigravity, Codex, Claude Code & DeepSeek, plus declarative harnesses.json extensibility.'
          },
          {
            tag: 'Isolated Copy & Undo',
            detail: 'Spawns isolated Git Worktrees (or CoW copies for non-Git folders); peer_apply runs pre-merge hash conflict checks, backs up original files automatically, supports byte-exact undo, and cleans up temp sandboxes.'
          },
          {
            tag: 'OS Sandbox & Panels',
            detail: 'Enforces macOS S2 Seatbelt read-only locks and Apple code-sign verification; peer_panel freezes one identical snapshot across peers, caps at 1 vote per engine per file, and isolates single-engine outages.'
          },
          {
            tag: 'Zero-Dep & Verified',
            detail: 'Zero pip dependencies — pure Python stdlib reads SQLite WAL, JSONL & multi-frame Zstd sessions directly; passes 18/18 tests on macOS-15 GitHub Actions plus 6 consecutive live cross-engine review rounds.'
          }
        ]
      },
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
      homeTag: 'Real Wardrobe AI · Wake Idle & Keyless Vision',
      lead: 'Plans daily outfits from your real closet and 30-day wear diary — wakes forgotten pieces, cuts garment photos locally with zero API keys, and keeps temporary swaps out of long-term taste.',
      catLabel: 'Multimodal AI Smart Wardrobe',
      kicker: '04 / MULTIMODAL AI SMART WARDROBE',
      gridMeta: '04 / Led 7-Person Team + Solo Evolution · Live Demo',
      roleChips: ['Led 7-Person Team · Solo Evolution', '2026.11–12'],
      cardCue: 'Try 3-Step Wardrobe Flow & Live Demo →',
      desc: 'Uses real 30-day wear logs instead of one-off prompts: wakes unworn pieces, cuts & tags photos in-browser with zero API keys, and keeps rainy-day swaps out of permanent taste.',
      mobileHook: 'Keyless local cutout · 30-day wear log wakes idle clothes · Frozen shoe swap · 0.38s first look.',
      videoKind: '60s Live Demo',
      hookQuestion: 'Most AI outfit apps feel like one-off toys: they ask for cloud API keys before you even start, ignore what you actually wore all month, and let one rainy-day compromise pollute your long-term preferences. Leading a 7-person team and continuing solo iteration, I built WearWise to work directly in your browser with zero keys — cutting clean white backgrounds locally while honestly marking unsure fabrics “Uncertain”, separating “planned” from “actually worn” to wake unworn pieces, and isolating single-piece rainy-day swaps from your auditable taste ledger.',
      roleSummary: 'Led 7 CUHK-Shenzhen MSc peers through 12 cross-module rounds, then solo-shipped wear-log rotation, Four Seasons Journal & outfit reuse, resumable local vision models, and 0.38s instant-home loading.',
      verifySummary: 'Switch between “Idle Rotation & Wear Log” and “Swap & Memory Split” above, or open the live site, Four Seasons Journal & 60s demo:',
      decisionHeading: 'Why separate “planned” from “actually worn”, and strip friction from intake & first load',
      tradeoff: {
        decision: 'Viewing or planning an outfit is not wearing it, and avoiding white sneakers in today’s rain does not change long-term taste. WearWise isolates Plan vs Confirmed Wear and This-Round vs Auditable Long-Term Memory; photo intake runs keyless BiRefNet cutout + CLIP matching in-browser with byte-range resume, stop-to-manual fallback, and Uncertain tags; static HTML renders the first menswear look immediately.',
        cost: 'Full local vision weights (~188 MB) download on first real-wardrobe intake and rely on resumable transfer + manual fallback on slow networks; browser IndexedDB keeps data local without login (exportable up to 256 MB `.wearwise` backup) without cross-device sync; optional cloud OpenRouter calls require your own key and receive only ranking hints, never wear calendars; public repo has no explicit license yet.'
      },
      howHeading: 'Wear-log rotation, keyless local intake, Four Seasons Journal & 0.38s instant open',
      essence: [
        { title: 'Wear-Log Rotation & Plan vs Confirmed Wear', detail: 'Max one confirmed wear per day (Beijing time), counting the final worn version after swaps while plans and generations never inflate stats; 4 rotation modes (Balanced, Favorites, Wake Idle ≥30d, Ignore History) explain every rank.' },
        { title: 'Keyless In-Browser Vision + Graceful Fallback & Auditable Memory', detail: 'Photos cut to white-BG and match style locally in-browser with zero API keys, supporting byte-range resume, stop-after-cutout manual fill, and Uncertain labels; single-item freeze swap pairs with temporary vs deletable long-term memory.' },
        { title: 'Four Seasons Journal + 0.38s Instant First Look', detail: '8 menswear editorial looks across 12 items with source comparisons and one-click reuse from recent 30 wear logs (with undo); throttled empty-cache first look dropped from 10s to 0.38s (LCP 0.36s, CLS 0) with 367 unit + 87 Chrome E2E + 24 static E2E tests.' }
      ],
      deepDive: [
        'Team Delivery + Solo Evolution: Led 7 members (01–07) across 12 branch rounds, directly authoring Rounds 1, 11 & 12; followed with solo PRs #48, #50, #52 & #54 covering wear-log rotation, Four Seasons menswear journal & history reuse, resumable 188 MB local vision weights, and instant-open first screen.',
        'Throttled Empty-Cache Benchmark (Chrome 159 · 390×844 · 1.6 Mbps / 150ms RTT, median of 3 runs): First 3 real garment photos 9.998s (with wireframes) → 0.378s; LCP 12.200s → 0.364s; CLS 0.203 → 0; Swap interactive 9.985s → 3.386s; initial transfer 581 KB.',
        'Local Models & Verification Suite: Browser runs BiRefNet + CLIP via ONNX Runtime Web (~188 MB verified weights); 367 Vitest unit tests (2 env-skipped) + 87 prod & 87 dev Chrome E2E + 24 static Pages E2E + 10 progress tests pass (simulated camera & fault injection, no paid cloud calls).'
      ],
      antiRag: {
        eyebrow: 'PRODUCT CRAFT · HONEST VISION & MEMORY ISOLATION',
        heading: 'Why most AI wardrobe apps get abandoned in 3 days — and how WearWise fixes it',
        plainIntro: 'Outfit apps fail in daily life for three mundane reasons: onboarding asks for API keys or slow uploads, browsing or rainy-day tweaks accidentally corrupt long-term taste, and slow mobile loading kills the morning habit. WearWise removes all three points of friction.',
        compare: [
          {
            label: 'Typical Outfit Apps',
            text: 'Require keys or cloud uploads, repeat the same items regardless of wear history, and mix temporary weather tweaks into permanent taste.'
          },
          {
            label: 'WearWise Approach',
            text: 'Runs white-BG cutout & recognition locally with zero keys, separates Plan vs Worn and Temporary vs Permanent memory, and opens in 0.38s.'
          },
          {
            label: 'What You Get',
            text: 'Zero-setup live demo, a 52-day unworn jacket naturally rotated back in, and auditable memory entries you can delete anytime.'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: 'How It Works Under the Hood (Technical Breakdown)',
        hrIntro: 'Next.js 16 + TypeScript stack combining on-device inference, strict state isolation, and full automated testing:',
        hrPoints: [
          {
            tag: 'On-Device Vision',
            detail: 'Runs BiRefNet cutout and CLIP style matching locally via ONNX Runtime Web with byte-range resumable downloads and SHA-256 checks; low-confidence fabric attributes default to “Uncertain” with instant stop-to-manual fallback.'
          },
          {
            tag: '3-State Memory Guard',
            detail: 'Explicit state machine isolates unapplied filter drafts, single-round constraints, and snapshot-backed permanent preferences; separates planned vs confirmed wears (max 1/day) inside local IndexedDB with .wearwise export.'
          },
          {
            tag: '0.38s Instant Load',
            detail: 'Static pre-rendering of the first real-photo look, deferred model loading, and reserved geometry cut throttled (1.6 Mbps) empty-cache first-look time from 10s to 0.38s with CLS 0 (581 KB initial transfer).'
          },
          {
            tag: 'Team Lead & CI Rigor',
            detail: 'Led a 7-person team across 12 structured GitHub iterations plus 4 solo follow-up releases; covered by 367 Vitest unit tests, 87 Chrome E2E tests, and 24 static-site E2E checks (including fault injection).'
          }
        ]
      },
      listProof: '7-Member Lead + Solo Evolution · Wear-Log / Journal · 0.38s First Look · 367 Unit / 87 E2E',
      metrics: [
        { k: 'Throttled First Look', v: '10s → 0.38s · CLS 0', scope: '1.6 Mbps / 390×844 empty-cache median: LCP 12.2s → 0.36s, 581 KB initial transfer' },
        { k: 'Wear-Log & Local Vision', v: '4 Modes · Keyless', scope: 'Plan vs Confirmed Wear + Wake Idle; in-browser cutout & recognition with resume/manual fallback' },
        { k: 'Automated Regression', v: '367 Unit + 87 E2E', scope: '367 Vitest + 87 prod/dev Chrome E2E + 24 static Pages E2E (simulated camera & faults)' }
      ],
      chapters: [
        { t: 6.8, code: '00:07', label: 'Photo intake & local white-BG recognition' },
        { t: 16.0, code: '00:16', label: 'Idle filter & backfill yesterday’s wear' },
        { t: 26.5, code: '00:27', label: 'Wake 52-day idle jacket & confirm wear' },
        { t: 38.2, code: '00:38', label: 'Four Seasons Journal · 8 menswear looks' }
      ],
      links: [
        { label: 'Launch WearWise Demo ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: 'Four Seasons Journal ↗', href: 'https://dinggegu-dot.github.io/wearwise/journal/', external: true },
        { label: 'Source Code (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: 'Resume (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: 'Launch WearWise Demo ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: 'Four Seasons Journal ↗', href: 'https://dinggegu-dot.github.io/wearwise/journal/', external: true },
        { label: '60s Live Demo Film ↗', href: 'https://dinggegu-dot.github.io/wearwise/demo/wearwise-60s.mp4', external: true },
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
    availability: 'Actively seeking AI Product Manager internships (focused on AI applications and embodied AI software/interaction; based in Shenzhen, open to onsite nationwide). Always happy to discuss AI products, physical AI, or photography via email — full details in my single-page PDF resume.',
    chronology: [
      { year: '2026.09–Now', text: 'CUHK-Shenzhen · Shenzhen Finance Institute · MSc in Information Management & Business Analytics (English-taught)' },
      { year: '2026.12', text: 'Open-sourced ChainPulse · 链脉 dynamic industry & market observation system (3 MIT Skills + Live Showcase + local workbench); published 2027 monographs After Compute & Physical AI in 2027' },
      { year: '2026.11–12', text: 'Solo-built native multi-AI collaboration engine Threadline (MIT); led 7-person team through 12 WearWise rounds and solo-evolved wear-log rotation, Four Seasons Journal & 0.38s instant-open edition' },
      { year: '2026.09–12', text: 'Solo-built local AI research knowledge base Atom Flow Research 5.0 (MIT · 264 docs / 100 topics / 16 read-only MCP tools)' },
      { year: '2022.09–2026.07', text: 'SWUFE · BSc in Management Science (GPA 3.67 / 5.0 · TOEFL 95)' }
    ],
    resumes: [
      {
        title: 'Dingge Gu · AI Product Manager Resume (PDF)',
        sub: '4 shipped AI products, 860+ automated tests, education & full contact details',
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
