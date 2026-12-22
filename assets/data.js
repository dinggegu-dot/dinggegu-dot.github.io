/* 顾丁阁 Dingge Gu 作品集主数据：四件 AI 工程产品、2027 宏观与 AI 产业展望、三卷 21 张摄影作品与个人资料。 */
window.YUGUANG_DATA = (() => {
  const PHOTO_DIR = 'photos/';
  const THUMB_DIR = 'thumbs/';

  const photoSrc = id => `${PHOTO_DIR}DSCF${id}.JPG`;
  const thumbSrc = id => `${THUMB_DIR}DSCF${id}.jpg`;

  // 按观看顺序排列。分卷、检索和胶卷共用这一份顺序。
  const photos = [
    { id: 3192, album: 4, title: '雪脊最后一束光', place: '阿勒泰 · 黄昏', tags: '日落 雪山 暖光 黄昏 山峰 森林' },
    { id: 2552, album: 4, title: '山口的弯道', place: '山口', tags: '雪山 弯道 路牌 公路 岩石 云 山峰', local: true },
    { id: 2498, album: 4, title: '雪谷深处', place: '雪谷', tags: '雪山 雪地 山峰 山谷 冰雪 蓝天', local: true },
    { id: 2593, album: 4, title: '初露的草甸', place: '山麓', tags: '雪山 草地 山坡 草甸 绿地 残雪 山谷', local: true },
    { id: 2793, album: 4, title: '林线下的浅滩', place: '河岸', tags: '雪山 山谷 河水 水面 松林 树林 石头 森林 蓝天 浅滩', local: true },
    { id: 2867, album: 4, title: '河流拐进松林', place: '河谷', tags: '河流 河水 碧绿 松林 森林 树林 山谷 雪山 河湾', local: true },
    { id: 1022, album: 4, title: '芦苇间的碧水', place: '水边', tags: '河流 河水 树林 芦苇 草丛 青绿 金色 水面 河湾', local: true },
    { id: 3080, album: 5, title: '林间红拖拉机', place: '禾木 · 林荫', tags: '拖拉机 红色 木屋 树林 雪山' },
    { id: 3141, album: 5, title: '松林间的屋檐', place: '阿勒泰 · 林缘', tags: '树林 木屋 村庄 雪山 松林' },
    { id: 3108, album: 5, title: '雪岭下的杉木屋', place: '禾木 · 午后', tags: '雪山 木屋 云 村庄 阳光' },
    { id: 3154, album: 5, title: '山村与远峰', place: '阿勒泰 · 晴日', tags: '木屋 村庄 雪山 汽车 公路' },
    { id: 3033, album: 5, title: '草坡下的屋顶', place: '山脚', tags: '村庄 房屋 草地 屋顶 牧场 草坡 山坡 绿色 云', local: true },
    { id: 2979, album: 5, title: '弯向雪山的公路', place: '山路', tags: '公路 草地 远山 雪山 路面 蓝天 山坡 云 弯道', local: true },
    { id: 3458, album: 5, title: '通向雪山的红跑道', place: '赛里木湖 · 环湖路', tags: '公路 湖边 湖水 红色 雪山 跑道' },
    { id: 3567, album: 6, title: '湖畔橙黄金莲', place: '赛里木湖 · 岸边', tags: '花 湖边 湖水 橙色 山 野花' },
    { id: 3536, album: 6, title: '草坡与冰川湖', place: '赛里木湖 · 西岸', tags: '湖边 湖水 草地 雪山 山坡' },
    { id: 3335, album: 6, title: '雪线下的浅湾', place: '赛里木湖 · 东岸', tags: '湖边 湖水 雪山 草地 浅湾' },
    { id: 3780, album: 6, title: '云影与远舟', place: '赛里木湖 · 午后', tags: '云 船 湖边 湖水 蓝色 远舟' },
    { id: 3615, album: 6, title: '掠过湖面的天鹅', place: '赛里木湖 · 晴空', tags: '飞鸟 海鸥 天鹅 湖边 湖水 山 蓝天' },
    { id: 3444, album: 6, title: '深蓝远岸', place: '赛里木湖 · 远眺', tags: '湖边 湖水 雪山 蓝天 蓝色' },
    { id: 2237, album: 6, title: '云带之上的群峰', place: '远眺', tags: '云 雪山 山峰 群山 蓝色 蓝天 山脊 雪峰', local: true }
  ];

  const works = [
    {
      id: 0,
      kind: 'product',
      slug: 'afr',
      homeTag: '本地研报白板 · 257 篇 / 16 只读 MCP',
      lead: '把跨主题的海量研报拆回最小完整话题，自动重组为可溯源的产业链白板。',
      title: 'Atom Flow Research 5.0',
      shortTitle: 'AFR 5.0',
      mobileTitle: 'Atom Flow Research 5.0',
      catLabel: '本地优先 AI 研报知识库',
      year: '2026',
      kicker: '01 / 本地优先 AI 研报知识库',
      gridMeta: '01 / 本地优先 AI 研报知识库 · MIT 开源',
      roleChips: ['个人独立设计研发', 'MIT 开源', '2026.09–12'],
      role: '个人独立设计研发 · 2026.09–12',
      cardCue: '沙盒体验与开源详情 →',
      desc: '原文件夹统一归档，按最小完整话题跨篇重组产业发展链条，Obsidian 白板点卡直回原文。',
      mobileHook: '257 篇研报 / 100 活主题 · 白板点卡沿 #^eN 精准回链原文，16 只读 MCP。',
      videoLead: '个人独立研发 · 打破单文档边界重组产业链，Obsidian 白板固定段号回链与护手写批注',
      hookQuestion: '海量研报与政策文件常单篇横跨多条产业链，按文件归档难以看清跨月演进与正反分歧。AFR 5.0 打破单文档边界：Python 确定性代码负责归档解析、刻入固定段落锚点（#^eN）与白板布局；大模型专注拆分最小完整话题与交叉分歧；所有观点均以固定 ID 回填原文且重排检出手写批注立即停手保护。',
      cover: 'covers/afr-plate.jpg',
      mobileCover: 'covers/afr-plate-mobile.jpg',
      loop: 'media/afr-loop.mp4',
      loopSegments: [[0, 11.0], [2.0, 21.6], [4.1, 29.4], [6.1, 35.4]],
      film: 'media/afr-showcase.mp4',
      videoKind: '实机录屏',
      duration: '52s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/atom-flow-research-public',
      repoLabel: 'github.com/dinggegu-dot/atom-flow-research-public',
      roleSummary: '个人独立完成原件归档、固定段号锚点、最小完整话题重组、Obsidian 白板布局引擎与 16 只读 MCP；原件留本机，语义提炼经 0600 授权清单放行。',
      verifySummary: 'MIT 开源源码 + 52 秒脱敏实机录屏 + 上方 10 秒交互回链沙盒：',
      verifyActions: [
        { code: '00:19', label: '单篇白板多列展开', seekSec: 18.5, chapterIdx: 1 },
        { code: '00:35', label: '点卡回原文第 11 段', seekSec: 35.4, chapterIdx: 3 }
      ],
      decisionHeading: '为什么要打破单文档边界，把精准回链与白板布局交回确定性代码',
      tradeoff: {
        decision: '模型只做语义研判与最小完整话题拆分，跨篇整理时仅提交观点编号（viewpoint_id）；Python 确定性代码兜底原件去重、双栏与表格还原、刻入 #^eN 段号锚点、计算白板坐标并按 ID 原文回填引文——确保白板零篡改、后续无模型重排且手写批注绝不被覆盖。',
        cost: '主动放弃云端多人实时协作，也不让模型替纯扫描图片硬编正文（直接标为 requires_ocr）；复杂跨页合并表格仍有抽取误差边界，已手写修改的白板重排时强制报 user_edit_conflict 停手保护；此外 AI 语义提炼需经授权外发文本，并非全链路断网。'
      },
      howHeading: '模型语义研判与确定性代码的清晰三层分工',
      essence: [
        {
          title: '统一归档 + 逐段刻入固定段号（^eN）',
          detail: 'PDF / Word / Markdown 投入桌面原文件夹后按 SHA-256 去重，由 PyMuPDF / python-docx 还原双栏表格并逐段刻入 ^eN 锚点，拆入持续演进的 6 领域 22 分类产业链。'
        },
        {
          title: 'Obsidian 白板对照 + 零篡改回链保护',
          detail: '自动生成「单篇多列拆解」与「跨月主题时间线」白板；单篇经代码引文比对 + 第二轮独立校读落盘，点卡沿 #^eN 直回原段，重排前比对哈希遇手写即停手。'
        },
        {
          title: '本地 SQLite FTS5 + 16 只读 MCP 查库',
          detail: '自定义中文二元组分词与中英实体别名联动（如英伟达 / NVIDIA），向外开放 16 个只读 MCP 工具供下游研究系统安全查库（严禁写笔记），已稳定整理 257 篇资料与 100 个活主题。'
        }
      ],
      deepDive: [
        '口径演进与日常实跑：本机 5.0 知识库当前已稳定归档 257 篇资料（118 篇 5.0 新签发材料 + 139 篇历史导入原文，均具固定原文锚点与 FTS5 全文索引），覆盖 6 大领域、22 细分分类与 100 个持续演进的活主题；本站《2027 宏观与 AI 产业展望》即由该 16 只读 MCP 跨篇合成。',
        '文件稳定性、授权边界与重排机制：新文件投放等待 2 秒写入稳定后按 SHA-256 去重；本机授权清单采用 0600 权限，未授权文件仅本机收录与检索；refresh-views 重排白板不调模型，先比对文件哈希与人工编辑记录，发现手写改动立即报 user_edit_conflict 停手保护原文件。'
      ],
      listProof: '个人独立 · 257 篇资料 / 100 活主题 · 16 只读 MCP · 238 单测',
      metrics: [
        { k: '本机稳定整理规模', v: '257 篇 / 100 活主题', scope: '118 篇 5.0 签发 + 139 篇历史原文（均含固定段号与 FTS5 索引）· 6 领域 22 分类' },
        { k: '只读 MCP 检索接口', v: '16 个只读工具', scope: '基于本地 SQLite FTS5 中文分词与实体别名表，供下游 AI 安全查库且禁写笔记' },
        { k: '离线单元测试', v: '238 项通过', scope: '覆盖收录、锚点、白板坐标、手写保护与只读 MCP（不代表语义零误差）' }
      ],
      chapters: [
        { t: 9.0, code: '00:09', label: '桌面研报归档与三入口目录' },
        { t: 18.5, code: '00:19', label: '单篇白板多列分支展开' },
        { t: 25.8, code: '00:26', label: '跨月主题两列观点对照' },
        { t: 35.4, code: '00:35', label: '点论点卡回到原文第 11 段' }
      ],
      links: [
        { label: '查看源码 (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/atom-flow-research-public', external: true, primary: true },
        { label: '2027 展望实证成果 →', internalPage: 'outlook' },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    {
      id: 1,
      kind: 'product',
      slug: 'chainpulse',
      homeTag: 'MIT 开源产业认知 × 实时总线与全样本证伪',
      lead: '先以产业链变迁认知世界增量，再用全样本实证与实时总线连接市场脉搏。',
      title: 'ChainPulse · 链脉',
      shortTitle: 'ChainPulse',
      mobileTitle: 'ChainPulse · 链脉',
      catLabel: '开源产业认知 × 市场观察与证伪架构',
      year: '2026',
      kicker: '02 / 开源产业认知 × 实时观察与证伪架构',
      gridMeta: '02 / MIT 开源 Skills × 本地 v7.2 实证',
      roleChips: ['个人独立设计研发', 'MIT 开源架构 + 本地实证', '2026.10–12'],
      role: '个人独立设计研发 · 2026.10–12',
      cardCue: '开源展厅与证伪沙盒 →',
      desc: 'MIT 开源三项产业链认知 Agent Skills 与双速实时观察架构；本机 v7.2 以含 153 只退市股的 5,191 只 A 股实证淘汰虚高策略。',
      mobileHook: 'MIT 开源 3 项产业链 Skills + 在线展厅；本机 5,191 股含退市实证戳破 +18.54 pp 选池水分。',
      videoLead: '开源产业认知 Skills + 本地 v7.2 实时总线与 5,191 股含退市证伪实录（零资金托管）',
      hookQuestion: '在 AI 重构实体产业的周期里，先看懂产业链主要矛盾与上游瓶颈，才能识别真实增量；但落回市场验证时，只拿事后精选股回测极易虚高。ChainPulse 将两层彻底解耦：公开开源 3 项产业链认知 Agent Skills、JSON Schema 与双速市场观察架构，同时在本机 v7.2 中通过 SignalPlugin 物理隔离私有因子，并用含 153 只退市股的 5,191 股全样本对策略执行严苛证伪（纯本地研究工具，零资金托管、零自动交易，与任何同名投资平台无关）。',
      cover: 'covers/chainpulse-plate.jpg',
      mobileCover: 'covers/chainpulse-plate-mobile.jpg',
      loop: 'media/trading-loop.mp4',
      loopSegments: [[0, 6.4], [2.0, 16.4], [4.0, 25.5], [6.0, 31.0]],
      film: 'media/trading-showcase.mp4',
      videoKind: '本地工作台实录',
      duration: '48s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/chainpulse',
      repoLabel: 'github.com/dinggegu-dot/chainpulse',
      liveUrl: 'https://dinggegu-dot.github.io/chainpulse/',
      liveLabel: 'dinggegu-dot.github.io/chainpulse',
      disclaimer: '声明：ChainPulse（链脉）为个人开源的纯本地产业研究方法论、Agent Skills 与市场观察架构（MIT 协议），零资金托管、零自动交易，与任何同名海外投资平台无关；所有量化对照数字仅用于揭露选池与幸存者偏差，绝不构成投资建议。',
      roleSummary: '个人独立完成开源仓 ChainPulse（3 项产业链 Skills + 3 份 JSON Schema + 交互展厅 + BYOS SignalPlugin 协议）及本机 v7.2 零落盘双速总线与 5,191 股证伪内核。',
      verifySummary: '可直达 ChainPulse 在线交互展厅与 MIT 仓库，或在上方体验 130 股 vs 5,191 股偏差坍塌沙盒（下方 48s 录屏展示本地历史版实机全样本与期权归档）：',
      verifyActions: [
        { code: '00:06', label: '5,191 股淘汰对照表', seekSec: 5.5, chapterIdx: 0 },
        { code: '00:30', label: '沪深 300 期权归档', seekSec: 29.6, chapterIdx: 3 }
      ],
      decisionHeading: '为什么把“公开产业认知 Skills”与“本机私有信号内核”物理切开，并宁愿淘汰纸面高收益策略',
      tradeoff: {
        decision: '真正具备普惠价值的是结构化的产业链拆解框架与防踩坑的工程架构，因此 MIT 开源 3 项 Agent Skills（产业链上游穿刺、六原型活逻辑状态机、S/A/B/N 信源漏斗）与双速实时观察蓝图；而涉及个人择时阀门、私有公式与授权行情的部分通过 SignalPlugin 接口物理隔离于本机。同时用同策略 L2R|P3 对照 896 交易日：事后 130 股池 +21.33%（夏普 +0.42）放进含 153 只退市股的 5,191 只全市场仅剩 +2.79%（夏普 -0.10），直接揭露 +18.54 pp 选池与幸存者复合水分。',
        cost: '坚持“宁缺毋滥”的六道反过拟合硬门（七项检验）后，9 套候选策略 0 套直接放行、2 套观察、7 套淘汰；公开仓库不包含私有选股公式与本机付费行情数据（需接入自有 SignalPlugin）；日频 T+1 矩阵撮合牺牲盘中分时撮合精度，且仍坦诚保留 3 项历史数据边界（如缺历史逐日 ST 戴帽/摘帽表，故严禁自称“完全无偏”）。'
      },
      howHeading: '从产业认知 Skills、零落盘双速总线到六道硬门证伪的三层闭环',
      essence: [
        {
          title: '产业认知层 · MIT 开源 3 项 Agent Skills 与样板拓扑',
          detail: '包含 a-share-industrial-chain-selection（主要矛盾→性能瓶颈→上游两层穿刺 + L1–L5 实锤 + 乘法一票否决）、sector-chain-evolution（六大商业本质原型 × 活逻辑五态状态机，附具身智能 / AI 算力互联 / AIDC 电网脱敏样板）与 policy-news-grading（L1–L4 信源 × S/A/B/N 漏斗拦截 ~90% 噪音并锚定 P→F→B→O→E→C 兑现链）。'
        },
        {
          title: '实时观察层 · v7.2 零落盘双速总线与 BYOS 物理隔离',
          detail: '约 4MB 常驻内存总线支撑 2s 焦点 / 15s 全市场（5,581 股）实时脉冲、标签隐藏 60s 降频、休市 0 CPU，配官方因子 + 昨收双保险前复权与 1m–月K 九周期无缝拼接；上承宏观七大阵营资金份额、链内子环节传棒与买前红队排雷，私有指标经 SignalPlugin 协议物理隔离。'
        },
        {
          title: '量化证伪层 · 5,191 股含退市全样本与六道反过拟合硬门',
          detail: '本机库收录 5,191 只非 ST A 股（含 153 只退市股按末日收盘价八折清算）与 76,144 条公告日 PIT 财报（ann_date <= 交易日）；NumPy 预计算矩阵配逐日撮合（买 0.13% / 卖 0.18% 成本）卡过双基准、MaxDD ≤ 12%、3×3 邻域高原、15 组 Purged CPCV（PBO < 0.35）、DSR ≥ 0.95 及千次随机置换检验。'
        }
      ],
      deepDive: [
        '开源安全审计与三层物理边界：ChainPulse 公开仓（dinggegu-dot/chainpulse）采用洁净室构建并通过 12 项红队审计与自动化防泄漏脚本核验，严格做到零私有公式、零个股持仓、零本机路径、零付费接口密钥；配套 3 份可校验 JSON Schema（board-schema / chain-state / catalyst）与在线交互展厅。',
        '18.54 pp 偏差归因与保留的 3 项局限：L2R|P3 在 2023-04-07 至 2026-12-16（896 交易日，次日录屏为 897 日）测得的 +18.54 pp 差值混杂“人工事后选池”与“退市幸存者”复合因素，退市八折清算偏宽松；现存 3 项已知边界：(1) ST 标记取当前截面缺逐日戴帽/摘帽历史；(2) 未落盘逐日 PE/PB 历史；(3) 2025-05-07 前缺宽基 ETF 份额。',
        '工程测试覆盖：本地回测内核与 v7.2 实时工作台通过 Python 3.12 216+ 项自动化单元测试（覆盖前视防泄漏、复权衔接、双速总线休市休眠、并发抢锁、午间 DNS 指数退避及严格 CSP 0 违例）。'
      ],
      listProof: 'MIT 开源 3 Skills · v7.2 双速实时总线 · 5,191 股揭露 +18.54 pp 水分',
      metrics: [
        { k: 'MIT 开源产业认知资产', v: '3 Skills + 3 Schemas', scope: '产业链上游穿刺 / 活逻辑状态机 / S-A-B-N 噪音漏斗 + 3 条 AI 实体链样板 + 在线展厅' },
        { k: '全样本复合选池偏差', v: '+18.54 pp（0/9 放行）', scope: 'L2R|P3 · 896 日：精选 130 股 +21.33% vs 含 153 退市 5,191 股 +2.79%（非投资收益）' },
        { k: '实时总线与单测验证', v: '2s/15s · 216+ 单测', scope: '~4MB 零落盘内存总线（休市 0 CPU）· 76,144 条 PIT 财报 · Py3.12 全绿 & CSP 0 违例' }
      ],
      chapters: [
        { t: 5.5, code: '00:06', label: '5,191 股回测与门禁淘汰表' },
        { t: 15.2, code: '00:15', label: '134 行业轮动与因子实验板' },
        { t: 24.3, code: '00:24', label: '24 册方法条目与证伪条件' },
        { t: 29.6, code: '00:30', label: '510300 ETF 期权归档合约' }
      ],
      links: [
        { label: 'ChainPulse 在线交互展厅 ↗', href: 'https://dinggegu-dot.github.io/chainpulse/', external: true, primary: true },
        { label: '查看开源仓库 (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/chainpulse', external: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: 'ChainPulse 在线交互展厅 ↗', href: 'https://dinggegu-dot.github.io/chainpulse/', external: true, primary: true },
        { label: '开源仓库 (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/chainpulse', external: true },
        { label: '2027 宏观与产业展望 →', internalPage: 'outlook' },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    {
      id: 2,
      kind: 'product',
      slug: 'threadline',
      homeTag: '四软件原生 MCP 协同 · 零套壳 / 零依赖',
      lead: '把割裂在多款 AI 软件里的对话线程，穿回同一条上下文与真相主线。',
      title: 'Threadline',
      shortTitle: 'Threadline',
      mobileTitle: 'Threadline',
      catLabel: '多软件原生 AI 协同总线',
      year: '2026',
      kicker: '03 / 多软件原生 AI 协同总线',
      gridMeta: '03 / 纯 Python 标准库 MCP 总线 · MIT 开源',
      roleChips: ['个人独立设计研发', 'MIT 开源', '2026.11–12'],
      role: '个人独立设计研发 · 2026.11–12',
      cardCue: '沙盒、四图与开源详情 →',
      desc: '摒弃第三方套壳 UI，以零依赖纯 Python 标准库 MCP 总线直连四款原生 AI 客户端，实现原地多轮复核与冻结快照盲审。',
      mobileHook: '纯 Python 标准库 MCP 总线直连四软件，6 轮同会话实机闭环，18/18 macOS CI 绿灯。',
      videoLead: '个人独立研发 · 60fps 原窗口跨端互审、6 轮同会话复核、冻结盲审与 18/18 CI 实录',
      hookQuestion: '日常同时使用 Antigravity、Codex、Claude Code 与 DeepSeek Harness 时，各客户端上下文彼此孤立、手写交接词繁琐，改完后更难在对方原会话继续复核。复盘早期网页工单壳后，我彻底摒弃第三方套壳 UI，以零依赖纯 Python 标准库 MCP 总线打造 Threadline，提供 11 项原语实现原地结构化互审（Return Here）与跨端透明留痕（Persist There）。',
      cover: 'covers/threadline-plate.jpg',
      mobileCover: 'covers/threadline-plate-mobile.jpg',
      poster: 'covers/threadline-poster-v2.jpg',
      loop: 'media/threadline-loop.mp4',
      loopSegments: [[0, 8.6], [2.0, 16.8], [4.0, 22.6], [6.0, 32.2]],
      film: 'media/threadline-showcase.mp4',
      videoKind: '动态交互演示',
      duration: '48s · 60fps',
      plates: [
        { code: '01 · ARCH', title: 'N×N 四软件原生直连架构全景', src: 'covers/threadline-architecture.jpg', seekSec: 5.4, chapterIdx: 0 },
        { code: '02 · FLOW', title: '6 轮原会话复核与冻结快照盲审', src: 'covers/threadline-multiturn-flow.jpg', seekSec: 15.2, chapterIdx: 1 },
        { code: '03 · STATE', title: '共享共识板、异步信箱与隔离', src: 'covers/threadline-shared-state.jpg', seekSec: 20.6, chapterIdx: 2 },
        { code: '04 · CODE', title: '模型智能与确定性代码职责边界', src: 'covers/threadline-ai-vs-code.jpg', seekSec: 30.5, chapterIdx: 3 }
      ],
      repoUrl: 'https://github.com/dinggegu-dot/threadline',
      repoLabel: 'github.com/dinggegu-dot/threadline',
      relatedNoteId: 'craft-play',
      roleSummary: '个人独立实现零依赖纯 Python 标准库 MCP 总线、四引擎驱动与 4 张产品架构图（MIT 开源）；早期网页壳实验归档于 archive/v1-workbench 分支。',
      verifySummary: 'MIT 开源（macOS-15 GitHub CI 18/18 全绿）+ 上方 6 轮复核互动沙盒 + 下方 4 张可联动跳转视频的架构图版：',
      verifyActions: [
        { code: '00:15', label: '6 轮同会话复核归零', seekSec: 15.2, chapterIdx: 1 },
        { code: '00:21', label: '冻结快照并发盲审', seekSec: 20.6, chapterIdx: 2 }
      ],
      decisionHeading: '为什么要彻底舍弃网页工单壳，重构为零套壳多软件原生 MCP 总线',
      tradeoff: {
        decision: '复杂研发需求总在“看结果→微调”中涌现，独立网页外壳不仅破坏原生桌面端手感，还会随基础模型升级迅速过时。Threadline 基于标准 MCP JSON-RPC 2.0 挂载进各软件原生入口，做到 Return Here（原地收结构化 P0/P1/P2 报告）+ Persist There（0600 私有账本全量留痕，随时切端接棒）。',
        cost: '依赖本机 macOS 与已安装的原生 CLI 客户端（不提供云托管）；当前实测边界透明披露——Antigravity ↔ Codex 已完成双边多轮实机闭环，Claude Code 与 DeepSeek 已完成四端挂载与 18/18 离线协议/CI 验证，填入对应 API 凭证后即可并入并发盲审；此外严格守住只读互审与 Worktree 隔离边界，绝不静默覆写主工作区。'
      },
      howHeading: '从原会话续聊、冻结盲审到纯标准库安全护栏的三层设计',
      essence: [
        {
          title: '四软件原生直连 + harnesses.json 零代码扩展',
          detail: '内置 Antigravity、Codex、Claude Code 与 DeepSeek Harness，声明式 harnesses.json 支持零改代码扩展未来 CLI；11 项原语覆盖 peer_sync_context、peer_audit、peer_reply、peer_panel、peer_pin_memory 与隔离 Git Worktree 试改。'
        },
        {
          title: '冻结快照并发盲审与单端故障隔离',
          detail: 'peer_panel 派发前先冻结只读快照、剔除宿主自身，并按“每引擎每文件至多 1 票”聚合共识热点杜绝跟风；第三方中转偶发 503 单端隔离报错而不拖垮全局；上下文自动脱敏并包裹防注入围栏。'
        },
        {
          title: '零依赖纯 Python 标准库兜底直读与强沙箱',
          detail: '不引入任何第三方 pip 包，纯标准库硬保障 SQLite WAL / JSONL / 多帧 Zstd 实时直读、Apple 开发者签名核验、macOS S2 Seatbelt 凭据与写权限互锁、规范化 Git 根严防嵌套独立子仓串读。'
        }
      ],
      deepDive: [
        '双边实机闭环证据：本机实测完成 antigravity → codex 同一原会话连续 6 轮跨端审计闭环（ex-704c9b0633ba 至 ex-202ae4df1dc1，codex exec resume 逐轮核验磁盘源码直至 resolution_status="resolved" 且 remaining_items=[]），以及 2 轮反向 codex → antigravity S2 Seatbelt 只读复核实测。',
        '四端就绪度与 CI 覆盖：scripts/install_local_mcp.py 已在本机一键挂载四端配置并自动备份；Antigravity ↔ Codex 为实机全闭环验证，Claude Code 与 DeepSeek 为协议与 CI 验证（待配外部 API 凭证即可并入盲审）。scripts/check.py 18 项回归在本地与 GitHub Actions macOS-15 Runner 全部绿灯。'
      ],
      listProof: '个人独立 · 零依赖 Python MCP · 6 轮同会话闭环 · 18/18 macOS CI',
      metrics: [
        { k: '多软件直连与实测边界', v: '2 端实机 + 2 端 CI', scope: 'Antigravity ↔ Codex 双边实机闭环；Claude Code & DeepSeek 协议/CI 绿灯待配凭证 + 零代码扩展' },
        { k: '跨端同会话多轮复核', v: '6 轮实机归零', scope: '原会话连续 6 轮审计直至 remaining_items=[] + 2 轮反向 S2 Seatbelt 只读实测' },
        { k: '离线回归与 GitHub CI', v: '18 / 18 全绿', scope: '纯 Python 标准库零依赖，macOS-15 Runner 验证跨仓隔离、强沙箱与多帧 Zstd 解码' }
      ],
      chapters: [
        { t: 5.4, code: '00:05', label: '原窗口直连四软件与同步' },
        { t: 15.2, code: '00:15', label: '6 轮原会话复核归零实录' },
        { t: 20.6, code: '00:21', label: '冻结盲审与共享共识隔离' },
        { t: 30.5, code: '00:31', label: '18/18 CI 与代码/模型边界' }
      ],
      links: [
        { label: '查看源码 (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/threadline', external: true, primary: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    {
      id: 3,
      kind: 'product',
      slug: 'wearwise',
      homeTag: '三层记忆隔离 AI 衣橱 · 免 Key 在线试玩',
      lead: '今天只想换一件单品，不打乱整套，也不写脏长期审美。',
      title: 'WearWise',
      shortTitle: 'WearWise',
      mobileTitle: 'WearWise',
      catLabel: '多模态 AI 智能衣橱',
      year: '2026',
      kicker: '04 / 多模态 AI 智能衣橱',
      gridMeta: '04 / 7 人团队负责人 · 免 Key 在线试玩',
      roleChips: ['7 人课程团队负责人 · 12 轮迭代', '2026.11–12'],
      role: '7 人硕士课程团队负责人 · 12 轮迭代 · 2026.11–12',
      cardCue: '免 Key 试玩与记忆沙盒 →',
      desc: '三层记忆隔离状态机配白底平铺依据，只换不满意的单品，免密钥在线试玩 12 件实拍衣橱。',
      mobileHook: '7 人团队负责人 · 三层记忆隔离 + 12 件实拍白底免 Key 在线试玩。',
      videoLead: '7 人课程团队负责人 · 12 件实拍白底胶囊衣橱与原照抠图实录 · 三层记忆隔离状态机',
      hookQuestion: '日常穿衣中说一句“今天下雨不想穿白鞋”，普通 AI 极易把整套衣服重搭一遍，甚至写脏长期审美偏好。作为 7 人硕士课程团队负责人，我主导定义三层记忆隔离状态机，并亲手交付免登录免密钥的在线试玩版（预置 12 件实拍白底胶囊衣橱与 3 张生活原照抠图对照）——打开即可锁定其余单品、局部换装并核对每一条搭配依据。',
      cover: 'covers/wearwise-plate.jpg',
      mobileCover: 'covers/wearwise-plate-mobile.jpg',
      loop: 'media/wearwise-loop.mp4',
      loopSegments: [[0, 5.5], [2.0, 15.4], [4.0, 25.4], [6.0, 31.9]],
      film: 'media/wearwise-showcase.mp4',
      videoKind: '实机录屏',
      duration: '48s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/wearwise',
      repoLabel: 'github.com/dinggegu-dot/wearwise',
      liveUrl: 'https://dinggegu-dot.github.io/wearwise/',
      liveLabel: 'dinggegu-dot.github.io/wearwise',
      relatedNoteId: null,
      roleSummary: '7 位港中深硕士同学协作完成 5 个页面（07 号专责独立 Chrome 验收）；我任负责人统筹 PRD、模块契约与 12 轮合入，亲手提交第 1 轮框架、第 11 轮跨模块修复与第 12 轮免密钥 GitHub Pages 在线版。',
      verifySummary: '点上方「免 Key 在线试玩 ↗」直达 12 件实拍衣橱，或在上方 10 秒体验三层记忆隔离沙盒：',
      verifyActions: [
        { code: '00:05', label: '实拍白底平铺与换鞋', seekSec: 5.5, chapterIdx: 0 },
        { code: '00:32', label: '三源长期审美记忆闭环', seekSec: 31.9, chapterIdx: 3 }
      ],
      decisionHeading: '为什么要把“今天不想穿”与“长期喜好”拆成三层状态机，并用白底卡片交代依据',
      tradeoff: {
        decision: '把状态与记忆严格隔成三层：L1 未提交筛选草稿（未应用不动当前搭配）、L2 单件冻结替换与次轮自动清空的临时约束、L3 可追溯删除的三源长期偏好（手填、灵感图归纳、带搭配快照的永久反馈）；配合白底平铺与气温/条件依据卡片，让每次换装透明可控。',
        cost: '需双轨维护本地规则引擎与云端模型接口；浏览器端 ONNX 抠图首次加载权重较吃算力与内存（本机完整 Next.js 版可改走服务端抠图）；数据纯存浏览器 IndexedDB 免登录免运维但不跨设备同步；自传新衣识别或云端 AI 推荐需自填 OpenRouter 密钥，且只搭自有衣橱不做电商导购。'
      },
      howHeading: '三层记忆隔离、透明白底呈现与模型/前端职责边界',
      essence: [
        {
          title: 'L1 / L2 / L3 三层记忆隔离状态机',
          detail: '未提交草稿、单件冻结替换及次轮清空的本轮约束、与三源长期偏好各自落入独立状态表并经严格类型校验；单换鞋履或上衣时其余单品纹丝不动，接口异常保留现有搭配不清空。'
        },
        {
          title: '白底平铺 + 搭配依据卡片：不确定项如实暴露',
          detail: '衣物上传后原图与白底图并排核对，识别不确定的属性如实标为“不确定”供手改；每套推荐附具体气温与场景理由，所有长期记忆标明来源并支持随时编辑删除。'
        },
        {
          title: '多模态研判 + Next.js 16 / TS / ONNX 确定性兜底',
          detail: '多模态模型专注视觉识别与灵感拆解；Next.js 16 / TypeScript 确定性执行 Dexie 存储、状态机流转、气温规则试搭与浏览器端 BiRefNet Lite FP16 抠图，12 轮规范交付上线免密钥在线版。'
        }
      ],
      deepDive: [
        '7 位同学真实协作分工（仓库以 01–07 编号记录交接）：2 个月按模块完成 12 轮分支合入——02–06 分责数据层与偏好、我的衣橱、云端 AI 与灵感、穿搭推荐与反馈、首页，07 专责第 10/12 轮独立 Chrome 验收；本人（01）主导规范合入并亲手提交第 1 轮框架、第 11 轮跨模块修复（adf4d05）与第 12 轮静态试搭版（b0e9757）。',
        '浏览器端抠图与测试口径：基于 onnxruntime-web 运行 BiRefNet Lite FP16（512×512），优先 WebGPU 受限回落单线程 WASM；可选 OpenRouter 密钥仅存 sessionStorage。全库 34 个测试文件共 255+ 项 Vitest 单测 + 65 项 Playwright Chrome 端到端通过（云端 AI 与天气测例使用模拟返回）。GitHub 公开仓库暂未指定开源许可证。'
      ],
      listProof: '7 人团队负责人 · 12 轮迭代 · 免 Key 在线试玩 · 255+ 单测 / 65 E2E',
      metrics: [
        { k: '团队协作与个人提交', v: '7 位同学 · 12 轮', scope: '本人任负责人统筹 PRD 与合入，并亲手提交第 1 / 11 / 12 轮核心代码' },
        { k: '免密钥在线体验', v: '12 件实拍白底衣橱', scope: '预置 12 件实拍单品与 3 张生活原照抠图对照；自传新衣云端识别需自填密钥' },
        { k: '自动化回归检查', v: '255+ 单测 + 65 E2E', scope: '34 个 Vitest 文件与 Chrome E2E 通过（云端 AI 与天气测例使用模拟返回）' }
      ],
      chapters: [
        { t: 5.5, code: '00:05', label: '实拍白底平铺与单件换鞋' },
        { t: 15.4, code: '00:15', label: '12 件衣橱与原照白底识别' },
        { t: 25.4, code: '00:25', label: '场景叠穿与穿搭灵感拆解' },
        { t: 31.9, code: '00:32', label: '三源长期审美记忆闭环' }
      ],
      links: [
        { label: '免 Key 在线试玩 ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: '查看源码 (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: '免 Key 在线试玩 ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: '4 分钟完整云端 AI 演示 ↗', href: 'https://dinggegu-dot.github.io/wearwise/demo/wearwise.mp4', external: true },
        { label: '查看源码 (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    {
      id: 4, kind: 'photo', slug: 'snowmelt',
      title: 'Snowmelt', shortTitle: 'Snowmelt', year: '2025–26',
      kicker: '05 / PHOTOGRAPHY · 07 PLATES',
      desc: '雪线往下',
      note: '雪脊上的橙色慢慢退去。越过山口，草地从积雪下露出来，一道水光落进松林。',
      pics: photos.filter(p => p.album === 4).map(p => p.id)
    },
    {
      id: 5, kind: 'photo', slug: 'village-roads',
      title: 'Village Roads', shortTitle: 'Village Roads', year: '2026',
      kicker: '06 / PHOTOGRAPHY · 07 PLATES',
      desc: '穿过村庄',
      note: '从一辆红拖拉机出发，绕过木屋和草坡。公路上的白线，一直延伸到湖边的红跑道。',
      pics: photos.filter(p => p.album === 5).map(p => p.id)
    },
    {
      id: 6, kind: 'photo', slug: 'into-blue',
      title: 'Into the Blue', shortTitle: 'Into the Blue', year: '2026',
      kicker: '07 / PHOTOGRAPHY · 07 PLATES',
      desc: '湖面以远',
      note: '花还在脚边，船已经离岸。等飞鸟掠过，远处的雪峰又近了。',
      pics: photos.filter(p => p.album === 6).map(p => p.id)
    },
    {
      id: 7,
      kind: 'finder',
      slug: 'finder',
      title: '照片索引',
      shortTitle: '底片索引',
      year: '21',
      kicker: 'PHOTOGRAPHY',
      role: '顾丁阁',
      desc: '按景物或地点找照片',
      summary: '记得那间木屋，却忘了文件名。试试搜「木屋」，再沿着胶卷往前看。'
    }
  ];

  const profile = {
    nameZh: '顾丁阁',
    nameEn: 'Dingge Gu',
    role: 'AI Builder & Photography',
    email: 'dinggegu@link.cuhk.edu.cn',
    city: '深圳 Shenzhen',
    github: 'https://github.com/dinggegu-dot',
    chainpulse: 'https://dinggegu-dot.github.io/chainpulse/',
    wearwise: 'https://dinggegu-dot.github.io/wearwise/',
    bio: [
      '我是顾丁阁，现居深圳，香港中文大学（深圳）信息管理与商业分析硕士在读。',
      '我深信 AI 对智力生产力的重塑才刚刚起势——先改写研究、编程与知识整理，再以 Agent 深入真实工作流，往前一步则是物理 AI 与具身智能走进实体产线。比起停在概念讨论，我更喜欢亲手把思考做成每天在用的系统：用确定性代码守住准确度与隔离边界，把真正需要语义理解的工作交给大模型。',
      '我也热爱摄影、色彩与交互手感。在意画面里的光线与留白，也同样在意界面松手那一瞬间的阻尼与连贯——无论是一套量化证伪引擎，还是一卷新疆胶片，都希望先让自己真心喜欢、且经得起细看。'
    ],
    availability: '正在寻找 AI 产品 / AI Builder / 金融科技与商业分析交叉方向的实习机会，可全国线下到岗，也欢迎围绕 AI 工程与摄影随时邮件交流（完整联系方式见单页简历 PDF）。',
    chronology: [
      { year: '2026.09–至今', text: '香港中文大学（深圳）· 信息管理与商业分析硕士（全英文）' },
      { year: '2026.12', text: '开源产业认知与市场观察系统 ChainPulse · 链脉（MIT 3 Skills + 在线展厅 + 本地 v7.2 实时总线与 5,191 股证伪）' },
      { year: '2026.11–12', text: '独立设计研发四软件原生 MCP 协同总线 Threadline（MIT）；带队 7 人交付智能衣橱 WearWise 并上线免密钥在线版' },
      { year: '2026.09–12', text: '独立研发本地优先 AI 研报知识库 Atom Flow Research 5.0（MIT，257 篇 / 100 活主题 / 16 只读 MCP）' },
      { year: '2022.09–2026.07', text: '西南财经大学 · 管理科学学士（GPA 3.67 / 5.0 · TOEFL 95）' }
    ],
    resumes: [
      {
        title: '顾丁阁 · 个人单页简历（PDF）',
        sub: '教育背景、开源项目、工程实测与完整联系方式',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const macroOutlook2027 = {
    kicker: '2027 MACRO & AI OUTLOOK · 由本机 AFR 5.0 知识库跨篇合成',
    title: '2027 宏观与 AI 产业展望：从智力生产力到物理 AI 与具身智能',
    meta: '顾丁阁 · 2026 年 12 月 · AFR 5.0 知识库综合（257 篇归档资料 · 100 活主题 · 16 只读 MCP 检索）',
    toolNote: '这份个人年度展望由我独立研发的本地研究知识库 Atom Flow Research 5.0（AFR）协助完成——通过 16 个只读 MCP 工具跨篇调取 2026 年 10–12 月归档的 257 篇研报、策略会纪要与产业资料（覆盖 100 个持续演进的活主题），按固定原文锚点梳理时间线与正反分歧，再与 ChainPulse 的三条核心实体产业链样板相互印证而成。',
    theses: [
      {
        tag: '01 · 全球 AI 周期',
        title: '从硬件狂飙走向“应用检验与 Agent 落地”',
        summary: '大模型正从高溢价奢侈品转向高性价比公共品；2027 年真正的胜负手在于 AI Agent 能否在真实工作流中跑通规模化付费，同时需直面表外融资与缺爆款的阶段波动。',
        refLabel: '对应工具 · AFR 5.0 研报库 →',
        refWorkId: 0
      },
      {
        tag: '02 · 中国 AI 纵深',
        title: '开源普惠、全链推理协同与电力底座',
        summary: '在高端算力约束下，中国 AI 以开源与算法效率持续追赶，借低功耗推理与整链效率突围，并依托电网、光通信与制造业体量将智力生产力铺向实体产业。',
        refLabel: '对应链条 · AI 算力互联 & AIDC 电网 →',
        refWorkId: 1
      },
      {
        tag: '03 · 物理 AI 与具身智能',
        title: '逼近“GPT 时刻”，但决胜在数据与良率硬关',
        summary: '2027 年人形机器人将从主题催化跨向工厂与公共场景试点验证；决定能否迈向万台量产的，是真机数据飞轮、灵巧手与传感器一致性良率、专用电池散热及成本寿命大考。',
        refLabel: '对应样板 · ChainPulse 具身智能链 ↗',
        refUrl: 'https://dinggegu-dot.github.io/chainpulse/'
      }
    ],
    sections: [
      {
        num: '一',
        heading: '全球 AI 的 2027：智力生产力起势，进入浪潮交替检验期',
        paragraphs: [
          '从 AFR 知识库收录的 2026 年底多场宏观策略会与产业闭门纪要来看，AI 已经不只是科技板块的主题，而是重塑全球宏观增长的核心变量。兴业证券 2027 年度策略会发言人估算，AI 投资已贡献全球经济增速的 30%–40%（其中美国增长近 66% 由 AI 投资拉动，中国约 30% 通过出口链传导）。与之相伴的深层变化是组织形态的改写：标准化的信息搜集、代码编写与文档整理被迅速压缩，企业开始从“围绕岗位招人”转向“围绕任务与智能体密度调度”。',
          '但在商业化现实层面，2026 年底的产业闭门纪要给出了非常清醒的切片：当下真正跑通规模变现的场景高度集中于四类——AI Coding（据行业嘉宾估算消耗七至八成 Token，头部科技公司代码生成率已达七至九成，但架构判断与上线把关仍高度依赖人）、智能会议纪要（如大型机构日均数千场会议用于管理复核）、AIGC 与 AI for Science。软件的付费逻辑正从“按人头卖席位”不可逆地转向“按 Token 与任务结果计费”。',
          '展望 2027，市场最大的分歧集中在“AI 硬件周期是否见顶”。看空者担忧部分 GPU 租价松动、资本开支边际放缓以及 C 端爆款缺位；看多者则以北美机房空置率低于 1%、字节火山引擎等因自用推理吃紧而停售对外算力为例，指出 7×24 小时运行的 Agent 将把推理算力推向更长的景气周期。更值得警惕的是浪潮交替期的四重现实风险：模型快速平价化压缩溢价、爆款应用青黄不接、海外政策与债务周期扰动，以及部分中小算力主体的表外融资担保链条承压。全面革命仍待全行业 ARR 从数千亿美元级迈向万亿美元门槛。'
        ]
      },
      {
        num: '二',
        heading: '中国人工智能的 2027：开源平权、全链推理与电力底座',
        paragraphs: [
          '客观面对现实约束，中国前沿大模型因高端芯片供给受限，与海外最顶尖闭源模型在局部阶段仍存在半年至一年的窗口差。但 AFR 跨篇追踪呈现了一条极具韧性的中国路径——“以开源生态和算法工程补算力，在推理与产业落地层错位突围”。2026 年下半年以来，国产高性价比开源模型已在金融常规研究、编程辅助与化工/精密制造模拟中达到实用门槛；策略会普遍预期 2027–2028 年国产开源模型有望追平海外当前代际能力，让智力生产力在中小企业与个体创造者中快速平权铺开。',
          '算力硬件的竞争重心同样在发生本质转移。推理时代客户付费看的不再是单卡纸面峰值，而是低功耗成本适配，以及芯片互联、服务器、编译器与模型协同的“整链效率”。摩根大通研究（2026.11）记录，DeepSeek、美团等头部主体已在华为昇腾 NPU 上开展训练与推理探索；同时，工信部等部门 2026 年 11 月印发新一代通信网方案（确立“432”框架并推进 5G-A 与 6G 试点），叠加智算中心扩建，已直接推动光通信与液冷基础设施进入批量交付周期。',
          '更深一层的底座优势在能源与组织落地方式。“Token 的底层本质是算力加电力。”随着 2027 年公用事业改革推进、构网型储能与固态变压器（SST）等新型电网建设加速，中国稳定充沛的电力与制造业体系构成了智算长期护城河。而在企业应用侧，隐性经验归属与数据安全顾虑正推动本地优先部署、私有化隔离与 MCP 协议打通系统孤岛——工业 AI 正在收敛到一个务实共识：不是让概率模型直接接管零容错控制回路，而是用 AI 快速生成并维护确定性的数字化软件。'
        ]
      },
      {
        num: '三',
        heading: '中国物理 AI 与具身智能的 2027：逼近“GPT 时刻”与四大工程硬关',
        paragraphs: [
          '如果说过去两年 AI 改写的是屏幕里的数字世界，那么 2026–2027 年最令人兴奋的跃迁，是 AI 正在获得进入物理世界的身体。2026 年是大模型厂商集体下场布局机器人的元年，国内密集发布多款具身基础模型（如 WALL-OSS-1.0 等）。2026 年 12 月，宇树科技王兴兴直言具身智能的“GPT 时刻”已基本接近临界点、2027 年大概率会带来惊喜；全球侧，特斯拉股东大会给出 Optimus 于 2027Q4 规模化生产与百万台年产能目标，三星与 LG 亦宣布在 CES 2027 集中亮相人形原型。资本市场对整车企业的估值逻辑也开始分化——能否将物理验证与智驾系统溢出至 Robotaxi 与人形机器人，正在成为新的分水岭。',
          '但从实验室演示走到真实世界赚钱，库内观点存在清醒的节奏分歧。乐观视角（如鹏华基金等买方跟踪）认为落地将沿“工厂产线与招工难特种岗位 → 药店、超市、机场、博物馆等公共商业场景 → 2027 年前后探索家庭陪伴型拐点”逐级推进，地方场景清单与“租赁 + 保险”方案正显著降低早期试用门槛；谨慎视角则强调，2027 年行业仍以小批量试点验证为主，复杂非标服务与家庭场景在安全认证与投入产出比上尚需时间磨合。',
          '跨篇产业链证据高度一致指向一条规律：上游核心零部件的技术壁垒与毛利率显著高于整机（行业研究估算核心部件毛利率约 40%–70%，整机约 10%–20%）。2027 年中国物理 AI 能否从“发布惊艳”真正走向“万台级稳定放量”，取决于能否依次跨过四道硬关：① 训练数据飞轮——下一代机器人预训练数据需求达千万至上亿小时级，唯有率先跑通真实部署回流的整机厂才能建立强化学习闭环；② 灵巧手与新型传感器的零漂移量产——灵巧手约占整机价值三成，行星滚柱丝杠、六维力传感器、视触觉与电子皮肤高端国产化率仍低，万只级一致性良率尚未经受过大规模商业检验；③ 高能量密度专用电池与协同散热——300Wh/kg 级半固态电芯已现小批量交付，但轻量化与机身电机热管理仍是首要物理卡口；④ 成本曲线与 3 年质保寿命大考。'
        ]
      },
      {
        num: '四',
        heading: '回到我自己的行动坐标',
        paragraphs: [
          '长期做宏观观察最大的意义，不是在纸上预测涨跌，而是看清时代往哪里走之后，知道自己该把精力押在什么地方。如果 2027 年的主线是“模型能力走向平权、Agent 深入真实工作流、确定性工程守住准确度与边界”，那么个人创作者最值得做的，就是持续用 AI 武装自己，从真实而具体的日常摩擦出发，亲手打造小而扎实的产品。',
          '这也是我做这组作品的共同底层：用 AFR 5.0 在本地沉淀跨篇演进的产业真相（包括你此刻正在读的这份展望），用 ChainPulse · 链脉 把产业链认知拆解与全样本市场证伪打通并开源方法论，用 Threadline 把割裂在多款 AI 软件里的协作线程穿回主线，用 WearWise 探索多模态 AI 如何在不打扰长期审美的前提下安静服务日常生活。未来我会继续保持观察，也继续动手创造。'
        ]
      }
    ],
    indicators: [
      { k: 'Agent 真实留存', v: '关注编码、投研与企业流程中按 Token / 结果计费的真实续费与渗透，而非一次性尝鲜流量。' },
      { k: '算力供需温度计', v: '同步跟踪北美机房空置率、国内推理算力租价与大厂自用缺口，验证硬件周期是否由推理接棒。' },
      { k: '国产开源与非 GPU 落地', v: '观察国产开源模型在复杂长链路推理上的代际追赶，以及在昇腾等自主硬件上的规模化部署进展。' },
      { k: '整机量产兑现度', v: '核验特斯拉 Optimus 2027Q4 及国内头部人形机器人厂商从试点样机向万台级真实交付的兑现节奏。' },
      { k: '核心部件良率与定点', v: '跟踪六维力传感器、行星滚柱丝杠、灵巧手与视触觉硬件的首次大批量定点与零漂移良率表现。' },
      { k: '专用电池与散热收敛', v: '关注 300Wh/kg 级高能量密度机器人专用电芯的批量交付，以及整机续航与散热架构的工程收敛。' }
    ],
    disclaimer: '数据截点：2026 年 12 月 · 由本机 Atom Flow Research 5.0（AFR）跨篇检索 257 篇归档资料（118 篇 5.0 签发材料 + 139 篇历史原文，覆盖兴业证券 2027 年度策略会、他山之石闭门会、摩根大通研究、工信部新一代通信网规划、鹏华基金纪要及多份产业观察）综合整理。文中引述的机构预测与行业估算均保留原始统计边界，仅作为个人宏观研究与作品实践展示，不构成任何投资建议。'
  };

  return {
    works, photos, profile, macroOutlook2027,
    photoSrc, thumbSrc
  };
})();
