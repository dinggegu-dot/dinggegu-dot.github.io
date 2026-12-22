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
      homeTag: '本地研报白板 · 264 篇 / 16 只读 MCP',
      lead: '把散落在几百份跨主题研报里的线索拆成最小完整话题，在本地白板上随时点回原文核对。',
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
      mobileHook: '264 篇研报 / 100 活主题 · 白板点卡沿 #^eN 精准回链原文，16 只读 MCP。',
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
          detail: '自定义中文二元组分词与中英实体别名联动（如英伟达 / NVIDIA），向外开放 16 个只读 MCP 工具供下游研究系统安全查库（严禁写笔记），已稳定整理 264 篇资料与 100 个活主题。'
        }
      ],
      deepDive: [
        '口径演进与日常实跑：本机 5.0 知识库当前已稳定归档 264 篇资料（125 篇 5.0 新签发材料 + 139 篇历史导入原文，均具固定原文锚点与 FTS5 全文索引），覆盖 6 大领域、22 细分分类与 100 个持续演进的活主题；本站《跨越硬件资本开支阈值：2027 AI 应用与具身智能观察》即由该 16 只读 MCP 跨篇检索支撑。',
        '文件稳定性、授权边界与重排机制：新文件投放等待 2 秒写入稳定后按 SHA-256 去重；本机授权清单采用 0600 权限，未授权文件仅本机收录与检索；refresh-views 重排白板不调模型，先比对文件哈希与人工编辑记录，发现手写改动立即报 user_edit_conflict 停手保护原文件。'
      ],
      listProof: '个人独立 · 264 篇资料 / 100 活主题 · 16 只读 MCP · 238 单测',
      metrics: [
        { k: '本机稳定整理规模', v: '264 篇 / 100 活主题', scope: '125 篇 5.0 签发 + 139 篇历史原文（均含固定段号与 FTS5 索引）· 6 领域 22 分类' },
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
      lead: '先顺着产业链瓶颈看清真实增量，再用零落盘实时总线与含退市全样本回测淘汰纸面幻觉。',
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
      lead: '不套第三方网页壳，让四款原生 AI 编程软件共享同一份上下文并原地多轮互审。',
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
      '我是顾丁阁，目前在深圳读香港中文大学（深圳）信息管理与商业分析硕士。我对 AI 有着近乎本能的好奇心，几乎每天都在追新的模型论文、Agent 协议与开源工具。对我来说，学透一项新技术最快的方式，就是拿它去解决自己手头最烦人的真问题：研报读不完且跨月容易忘，就动手写一套带段号溯源的本地知识库；同时开着三四款 AI 编程软件来回贴上下文太割裂，就用标准库搭一条不套壳的原生协同总线。',
      '除了写代码，我也把很大一部分业余精力花在宏观与产业研究上。技术跑得再快，最终都要落回资本开支、产业链瓶颈与真实的商业账本里接受检验。这也是我持续维护两百多篇产业研报图谱、开源 ChainPulse 产业链方法论，并写下《2027 宏观观察：跨越硬件资本开支阈值，走向 AI 应用与具身智能》的原因——看清周期处在哪个位置，才知道手里的工程力气该往哪里使。',
      '不看屏幕的时候，我喜欢背着富士相机去旷野、雪线和湖岸等光线变化。摄影教会我克制与留白，也养成了我对软件审美的挑剔：我不喜欢千篇一律的模板套壳，在意文字排版的呼吸感，也在意指尖松开卡片那一刻阻尼收束是否自然。把工具做得准确可靠，同时在视觉和手感上经得起细看，是我给自己定的标准。'
    ],
    availability: '正在寻找 AI 产品 / AI Native Builder / Agent 工程与商业分析方向的实习机会（深圳现居，可全国线下到岗）。欢迎随时邮件交流 AI 产品、宏观产业或摄影；完整联系方式与四项目实测口径见单页简历 PDF。',
    chronology: [
      { year: '2026.09–至今', text: '香港中文大学（深圳）· 深圳高等金融研究院 · 信息管理与商业分析理学硕士（全英文）' },
      { year: '2026.12', text: '开源产业认知与市场观察架构 ChainPulse · 链脉（MIT 3 Skills + 在线展厅 + 本地 v7.2 总线与 5,191 股证伪）；发布《2027 AI 应用与具身智能宏观观察》' },
      { year: '2026.11–12', text: '独立研发四软件原生 MCP 协同总线 Threadline（MIT）；作为负责人带领 7 人团队交付智能衣橱 WearWise 并上线免密钥在线版' },
      { year: '2026.09–12', text: '独立研发本地优先 AI 研报知识库 Atom Flow Research 5.0（MIT，本机稳定归档 264 篇 / 100 活主题 / 16 只读 MCP）' },
      { year: '2022.09–2026.07', text: '西南财经大学 · 管理科学学士（GPA 3.67 / 5.0 · TOEFL 95）' }
    ],
    resumes: [
      {
        title: '顾丁阁 · AI Native 单页简历（PDF）',
        sub: '四项 AI 开源与团队交付成果、自动化评测口径、教育背景与完整联系方式',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const macroOutlook2027 = {
    kicker: '2027 MACRO & INDUSTRY MONOGRAPH · 基于本机 AFR 5.0（264 篇资料）跨篇实证',
    title: '跨越硬件资本开支阈值：2027 AI 应用与具身智能的商业模式突围',
    meta: '顾丁阁 · 2026 年 12 月 · 数据底座：Atom Flow Research 5.0（264 篇归档研报与产业纪要 · 16 只读 MCP 跨篇检索）',
    toolNote: '过去三年，全球 AI 叙事的主角一直是算力军备竞赛；但站在 2026 年底回看，我认为纯硬件投资的宏观回报率与估值扩张已触及阶段阈值。接下来决定 AI 周期纵深的，不再是谁囤了更多显卡，而是 AI 应用与具身智能能否跑通健康的商业模式，把 AI 真正带进复杂的商业流程与物理世界。本文依托我自研的本地研报知识库 AFR 5.0（通过 16 个只读 MCP 工具跨篇调取摩根大通、兴业策略、拾象、他山之石、鹏华及工信部等 264 份公开与机构研究资料），按固定原文锚点交叉比对多空分歧，梳理 2027 年最具确定性的商业化路径与证伪路标。',
    theses: [
      {
        tag: '01 · 宏观拐点：硬件投资触及阈值',
        title: '算力扩张从“拼总量”撞上“算账期”，只卖 Token 撑不起两年 CapEx',
        summary: '英伟达标普权重升至 8.5%、AI 投资贡献全球经济增速三至四成后，智能快速通缩与大企业模型降级路由使“量增账单平”显现；2,000 亿美元级行业 ARR 与万亿回报门槛间的剪刀差，倒逼主角向应用与物理落地切换。',
        refLabel: '研究底座 · AFR 5.0 研报知识库 →',
        refWorkId: 0
      },
      {
        tag: '02 · 数字破局：AI 应用三种真商业模式',
        title: '告别薄壳套利：集群交付结果、零留存合规溢价与存量系统“数字灵巧手”',
        summary: '纯模型生意困于约 6 个月保质期的存量价格战；2027 年能留住利润的应用正收敛向三条路：百智能体集群（Agent Swarm）按结果或固定保费计费、企业零数据留存（ZDR）高毛利溢价，以及实时多模态接管存量软件。',
        refLabel: '工程印证 · Threadline 多智能体协同 →',
        refWorkId: 2
      },
      {
        tag: '03 · 物理拓界：具身智能打开实体账本',
        title: '从演示样机走向刚需巡检与 RaaS 租赁破冰，决胜上游卡口与场景闭环',
        summary: '数字屏幕时长有上限，物理劳动力缺口无边界。2027 年机器人沿“工业与电网巡检刚需 → 商超公共租赁+保险 → 家庭探索”逐级放量；仿真 RL 突破加剧整机成本战，40%–70% 毛利核心部件与现场数据闭环更具壁垒。',
        refLabel: '产业样板 · ChainPulse 具身智能链 ↗',
        refUrl: 'https://dinggegu-dot.github.io/chainpulse/'
      }
    ],
    matrixTitle: 'AFR 5.0 跨篇证据对照：多空分歧与 2027 商业模式收敛矩阵',
    matrixCols: ['核心命题', 'AFR 跨篇支撑信号（多方实据）', '现实约束与反方分歧（证伪边界）', '2027 胜出商业模式判断'],
    matrixRows: [
      {
        topic: 'AI 硬件资本开支阈值',
        bull: '北美数据中心空置率低于 1%，A100/H100 旧卡租金坚挺；字节火山引擎等因内部推理吃紧停售对外算力，7×24 Agent 集群拉动长尾推理消耗。',
        bear: '英伟达标普权重达 8.5% 历史极值；AMD MI455X 与谷歌 TPU7x 缩小每美元 Token 差距且新卡适配缩至 3 天；局部二线租赁松动且中小算力表外担保承压。',
        model: '硬件从“估值扩张”转入“推理效率与电力成本比拼”；下游应用与具身智能必须跑出真现金流才能接棒下一轮 CapEx。'
      },
      {
        topic: 'B 端 / C 端 AI 应用变现',
        bull: 'Anthropic 主平台并发活跃 Agent 升至 4.3 万，10+ 集群占比从 1% 飙至 72%（100+ 超大集群占 38%）；AI Coding 贡献头部模型厂千亿级 ARR 主力。',
        bear: 'Ramp 与 Vercel 账单显示大企业将 80%–90% 常规任务路由至轻量模型致“量涨支出平”；多 Agent 串联误差累积（5 步衰减超 20%）限制工业零容错闭环。',
        model: '放弃按次倒卖廉价 Token：转向 ① 结果交付/年度固定保费制（如网安兜底）；② 零数据留存（ZDR）合规溢价；③ 确定性代码护栏 + 模型语义分工。'
      },
      {
        topic: '存量软件与新交互入口',
        bull: 'Skydive 式连续有状态推理无需改造旧系统即可操作既有 GUI；全双工实时音视频交互已让大批 60–70 岁银发族无门槛使用 Personal Agent 并落地实验指导。',
        bear: '传统制造与线下零售缺乏类似代码的密集标准化数据，深入工厂做重度定制实施毛利低、难复制；C 端纯内容应用易陷入买量挤压利润怪圈。',
        model: '数据密集垂直域（编程、AI 制药、IC 设计、数据库）直接长出原生高毛利软件；传统行业靠“免改造数字灵巧手 + 标准连接器（MCP）”轻装切入。'
      },
      {
        topic: '具身智能与物理 AI 落地',
        bull: '特斯拉锚定 2027Q4 Optimus 量产，九部门印发人形标准体系指南；电力/算力机房刚性巡检已签单，商超药店借“租赁+保险”破冰；MIT PEAR 纯仿真 RL 达 60% 零样本双臂成功率。',
        bear: '下一代具身预训练需近 1,970 万小时数据（现仅约 240 万小时）；若强基模跨本体泛化削弱真机数据壁垒，整机厂（毛利 10%–20%）恐陷入制造业同质化价格战。',
        model: '利润向哑铃两端集中：上游卡住 40%–70% 高毛利硬件瓶颈（灵巧手、丝杠、六维力/视触觉、300Wh/kg+ 固态电芯），下游靠“RaaS 租赁 + 场景 SLA + 部署后 RL 飞轮”锁客。'
      }
    ],
    sections: [
      {
        num: '一',
        heading: '为什么说 AI 硬件投资走到了阈值：不是算力没用了，而是回报方程变了',
        paragraphs: [
          '把 AFR 5.0 知识库里 2026 年四季度的宏观策略会、摩根大通深度报告与一线产业纪要放在同一条时间线上比对，一个结构性拐点非常清晰：过去三年靠“资本开支军备竞赛”单边驱动的 AI 硬件投资，已经触及阶段性阈值。从宏观权重看，AI 投资已贡献全球经济增速的 30%–40%（拉动美国近三分之二增长），英伟达在标普 500 中的市值权重更从 2022 年底的 1% 飙升至 2026 年中的 8.5%。当单一硬件链条占到如此极端的宏观比重，资本市场的定价锚必然从“明年还能多买多少张卡”，切换为严苛审视 2027–2028 年资本开支的二阶导与商业投资回报率（ROI）。',
          '更深层的阈值来自微观账本里的“智能通缩剪刀差”。供给端，纯基础模型至今是一门护城河偏脆的生意：单个领先模型的保质期只有约 6 个月，用户切换几乎零忠诚度，国内 API 渠道价甚至打到成本价两折，本土团队半年内已将特定强化学习训练成本压降至原来的十分之一；同时硬件垄断溢价也在松动——摩根大通引述 Epoch AI 与 SemiAnalysis 2026 年底实测指出，AMD MI455X 与谷歌 TPU7x 在多项推理性价比指标上已追平甚至局部反超，且前沿实验室借助最新大模型做内核迁移，已把新芯片适配周期从一年前的 6–12 个月压缩到惊人的 3 天。',
          '需求端的数据同样发人深省。Ramp 与 Vercel 汇总的 2026 年下半年企业账单呈现出鲜明的“量涨支出平”：大企业最有动力与工程能力搭建模型路由，将 80%–90% 的常规任务从万亿参数旗舰模型降级分流至 500B MoE 或轻量 Flash 模型，请求量涨了四成，总账单却几乎不涨。目前全行业约七八成的高价值 Token 消耗仍高度集中在 AI Coding，行业整体约 2,000 亿美元量级的年化收入（ARR），距离支撑未来两年巨额 CapEx 所需的“万亿美元 ARR 门槛”横亘着巨大鸿沟。即便北美数据中心空置率仍低于 1%、火山引擎等大厂因内部推理吃紧停售对外算力，硬件景气能否延续，也已完全取决于下游能否探索出卖廉价 Token 之外的新商业模式。'
        ]
      },
      {
        num: '二',
        heading: 'AI 应用的 2027：跨过“薄壳卖 Token”陷阱，跑通三种真商业模式',
        paragraphs: [
          '如果单纯按调用量转售 API 撑不起下一阶段的商业账本，2027 年的 AI 应用靠什么赚钱？AFR 跨篇追踪首先帮我们排除了两条伪路：一是 C 端泛娱乐薄壳应用，买量获客成本居高不下，极易陷入“有流水无留存利润”的消耗战；二是盲目深入非标传统工厂做重度定制开发——一线产业闭门会复盘指出，传统制造与线下零售缺乏像代码那样高密度、标准化的语料，且概率模型串联存在指数级误差累积（单步衰减 1%，五个 Agent 串联后整体失误率便超过 20%），这也是为什么飞书等头部平台坚持只卖标准产品而不下场做重度驻厂实施。',
          '剔除伪需求后，真正能拓展商业边界、留住高毛利的 AI 应用正在收敛向三种清晰模式。第一种是“大规模智能体集群（Agent Swarm）+ 按结果或保费定价”。Anthropic 2026 年 10 月内部运行报告揭示了陡峭的范式迁移：主平台并发活跃 Agent 两个月内从 3 万增至 4.3 万；2026 年 3 月仍有 53% 的 Agent 在单兵干活，到 10 月单兵占比骤降至 8%，10 个以上协同集群飙升至 72%，其中“100 个以上 Agent”超大集群从年初的 0% 跃升至 38% 成为第一大主力形态。当集群能在软件工程、AI 制药、IC 设计与数据库等数据密集行业独立交付完整项目时，收费逻辑便突破了“软件按人头卖席位”的天花板，甚至在网络安全等领域演化出“每年收取固定保费、为安全结果兜底”的高阶商业模式。',
          '第二种模式是“为确定性护栏与零数据留存（ZDR）付溢价”。北美实地调研显示，大型企业之所以愿意为高毛利企业级 API 买单，买的不只是多几个百分点的榜单分数，更是严苛的数据合规与零数据留存承诺；落到企业软件架构上，最具生命力的做法并非让概率模型直接接管零容错控制回路，而是用本地优先部署、MCP 标准连接器加确定性代码守住状态与安全边界。第三种模式则是接管存量世界的“数字灵巧手”：以连续有状态音视频推理（如 Skydive 范式）直接操作既有软件界面，配合实时全双工多模态视觉指导——不仅能在生化实验室对着摄像头实时纠正新人操作步骤，甚至已经让大批毫无技术背景的 60–70 岁银发族自然上手日常 Personal Agent，把 AI 的真实用户边界从程序员彻底推向了普通大众。'
        ]
      },
      {
        num: '三',
        heading: '具身智能与物理 AI：当数字屏幕触及上限，去物理世界开辟百倍商业疆域',
        paragraphs: [
          '人类每天盯着手机和电脑屏幕的时间是有物理上限的，数字世界的公开文本语料也已接近充分挖掘；但一旦 AI 长出身体走进物理世界，面对的是单机数据流百倍于纯文本大模型的交互增量，以及全球老龄化、电网扩建与制造业招工难留下的数万亿美元真实劳动力缺口。2026 年底，海内外头部大模型实验室集体下场造机器人、特斯拉在年度股东大会锚定 Optimus 2027Q4 规模化量产、工信部等九部门印发《国家人形机器人产业标准体系建设指南（2026 版）》并联合推进百个高价值实景实训专项行动，标志着 2027 年将是具身智能从“发布会翻跟头”跨入“真实商业账本验证”的分水岭。',
          '在商业模式落地上，AFR 交叉核验指向一条务实的三级商业阶梯，而非一蹴而就进入普通家庭。第一级现金流滩头阵地是“高刚需结构化巡检与特种工位”——例如电网与大型智算中心固定资产投资持续攀升而运维用工编制刚性收缩，机器人在结构化巡检场景已率先签下双场景商业合同，汽车总装与高危搬运工位紧随其后；第二级破冰机制是公共商业场景的“RaaS（机器人即服务）租赁 + 地方场景清单 + 商业责任险”——在药店、商超、机场与博物馆（如银河通用等已切入试点），用按班次付费与保险兜底把买方沉重的固定资产采购转化为可随时核算 ROI 的运营支出；第三级才是 2027 年底前后逐步试水的家庭陪伴型拐点。',
          '更值得深思的是 AFR 在 2026 年 12 月捕捉到的一组前沿路线分歧：一派观点强调下一代机器人任务预训练需要近 1,970 万小时数据（目前仅约 240 万小时），驱动海外前沿实验室大举采购真机硬件且短期根本绕不开亚洲灵巧手与机械臂供应链；另一派最新实验则显示，慢思考基模直连刚体本体即可快速习得低频控制，MIT HAN Lab 开源的 PEAR 更在完全不使用任何真机数据的条件下，仅靠纯仿真课程强化学习就把双臂机器人零样本成功率从 0% 拉升至 60.0%。这场分歧背后的商业推论极其深刻：倘若强基模跨本体迁移能力快速成熟，缺乏场景闭环的单纯整机组装厂（毛利率仅约 10%–20%）极易在放量期陷入制造业同质化价格战；真正稳固的利润池将向哑铃两端收敛——一端是毛利率高达 40%–70% 的上游核心硬件卡口（占整机价值约三成的灵巧手、行星滚柱丝杠、零漂移六维力与视触觉电子皮肤、300–430Wh/kg 半固态/全固态机器人专用电芯及关节散热，且与我国成熟的智能电车三电精密制造供应链天然接棒），另一端则是握有行业现场工作流 SLA 与部署后强化学习飞轮的场景运营商。'
        ]
      },
      {
        num: '四',
        heading: '把宏观观察落回我自己的工程坐标',
        paragraphs: [
          '我之所以持续做宏观与产业研究，不是为了在纸面上预测指数高低，而是为了在技术浪潮剧烈换挡的时候，看清一个年轻的 AI Builder 应该把时间和手艺投向哪里。当算力堆砌越过盲目扩张的阈值、纯套壳调 API 的薄利空间被模型自身快速通缩抹平之后，最有生命力的方向恰恰在于：深入具体而微的真实工作流，用扎实的工程护栏去解决概率模型落地的“最后一公里”信任难题。',
          '回看我在这份作品集里交付的四件系统，它们其实都在回答同一个时代命题：用 AFR 5.0 守住两百多篇研报跨月演进的原文证据链（你此刻读到的这篇研报正是它的日常产出），用 ChainPulse · 链脉 把产业链瓶颈推演沉淀为开源 Agent Skills 并用 5,191 只全样本股票刺破回测幻觉，用 Threadline 让多款 AI 编程智能体在同一原窗口里交叉盲审直至缺陷归零，再用 WearWise 验证多模态 AI 如何在不污染长期记忆的前提下体面地服务日常生活。2027 年，我会继续紧盯应用商业化与具身智能在真实世界里的每一次边界拓展，也继续亲手把思考写成跑得通、经得起检验的产品。'
        ]
      }
    ],
    indicators: [
      { k: '企业 AI 账单净留存与结果计费占比', v: '跟踪大企业模型路由降级后的真实美元支出增速，观察百智能体集群（Agent Swarm）与结果/固定保费模式能否推动行业 ARR 向万亿美元靠近。' },
      { k: '算力 CapEx 二阶导与推理接棒健康度', v: '交叉核对北美及国内智算中心空置率、推理租价、云厂自用挤出比例，以及二线算力租赁主体表外融资链条的信用压力。' },
      { k: '存量系统“数字灵巧手”周留存与完单率', v: '验证连续有状态 GUI 操控与实时全双工多模态在企业办公、实验作业指导及非技术大众（如银发人群）中的真实周留存。' },
      { k: '具身整机真实交付与 RaaS 租赁续约率', v: '剔除展会演示样机，核验 2027 年工业/电网巡检、汽车总装及商超药店“租赁+保险”模式下的万台级商业交付与现金回款。' },
      { k: '纯仿真 RL 泛化上限与真机数据溢价', v: '追踪 Sim-to-Real 纯仿真强化学习在柔性物体与精密装配上的成功率上限，判断整机厂护城河归属真机数据飞轮还是制造降本。' },
      { k: '核心部件万只级良率与专用固态电芯放量', v: '紧盯灵巧手、行星滚柱丝杠、六维力与视触觉传感器的批量定点及零漂移一致性良率，以及 300Wh/kg+ 机器人电芯与散热收敛进度。' }
    ],
    disclaimer: '研究截点：2026 年 12 月 22 日 · 本文由作者依托本机 Atom Flow Research 5.0（AFR）跨篇检索 264 篇归档资料（125 篇 5.0 签发研报纪要 + 139 篇历史导入资料，涵盖摩根大通《伊卡洛斯档案》、兴业证券 2027 年度策略会、拾象 Best Ideas 讨论纪要、他山之石 AI 商业化闭门会、鹏华基金机器人交流纪要、MIT HAN Lab 公开报告及工信部等九部门人形机器人标准体系文件等公开及机构研究）独立撰写。文中引述的机构测算与行业数据均保留原始适用前提，仅代表个人宏观产业思考与工具实践展示，不构成任何投资建议。'
  };

  return {
    works, photos, profile, macroOutlook2027,
    photoSrc, thumbSrc
  };
})();
