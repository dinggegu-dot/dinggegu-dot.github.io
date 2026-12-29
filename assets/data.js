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
      homeTag: '研报变研究图书馆 · 观点可回查原文',
      lead: '把攒在电脑里的几百份 PDF 研报与纪要，整理成一张按时间演进的研究白板——谁支持谁反对一眼看清，每句话都能点回原文核对。',
      title: 'Atom Flow Research 5.0',
      shortTitle: 'AFR 5.0',
      mobileTitle: 'Atom Flow Research 5.0',
      catLabel: '本地 AI 研报知识库',
      year: '2026',
      kicker: '01 / 本地 AI 研报知识库',
      gridMeta: '01 / 本地 AI 研报知识库 · MIT 开源',
      roleChips: ['独立设计与开发', 'MIT 开源', '2026.09–12'],
      role: '独立设计与开发 · 2026.09–12',
      cardCue: '体验研究台与开源详情 →',
      desc: '把桌面研报文件夹变成会随时间长大的本地研究图书馆：自动提炼不同机构的观点分歧，点击卡片直接跳回原文段落，并永久保护你的手写笔记。',
      mobileHook: '桌面研报变时间线白板 · 点卡回原文核对 · 中英文别名防漏搜 · 保护手写批注。',
      videoLead: '独立设计与开发 · 桌面研报自动生成时间线白板、点卡核对原文与保护手写笔记实录',
      hookQuestion: '做长期研究时，电脑里动辄攒下几百份几十页的 PDF 研报和纪要：只按文件夹存放，根本看不出不同机构对同一个问题半年里怎么改口；直接丢进普通 AI 搜索框，又经常断章取义、编造出处。AFR 不另做封闭网页，直接把你的桌面研报文件夹整理成一座本地 Obsidian 研究图书馆：放进新文件就自动理清各家观点的进展、佐证与分歧，每张卡都能一键跳回原文对应段落核对，你在白板上记下的批注也永远不会被系统覆盖。',
      cover: 'covers/afr-plate.jpg',
      mobileCover: 'covers/afr-plate-mobile.jpg',
      loop: 'media/afr-loop.mp4',
      loopSegments: [[0, 11.0], [2.0, 21.6], [4.1, 29.4], [6.1, 35.4]],
      film: 'media/afr-showcase.mp4',
      videoKind: '实机录屏',
      duration: '52s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/atom-flow-research-public',
      repoLabel: 'github.com/dinggegu-dot/atom-flow-research-public',
      roleSummary: '独立完成原件归档、版面还原、引文校读、Obsidian 白板布局引擎与 16 个只读 MCP；原件留存本机，语义提炼经 0600 授权清单放行。',
      verifySummary: 'MIT 开源源码 + 52 秒脱敏实机录屏 + 上方跨篇白板交互演示：',
      verifyActions: [
        { code: '00:19', label: '单篇白板多列展开', seekSec: 18.5, chapterIdx: 1 },
        { code: '00:35', label: '点卡回原文第 11 段', seekSec: 35.4, chapterIdx: 3 }
      ],
      decisionHeading: '为什么不另建独立网页看板，并把引文准确度与批注保护交回确定性代码',
      tradeoff: {
        decision: '长期研究最怕被封闭平台锁死，也怕大模型改写引文或重排时覆盖自己写下的批注。因此把职责清晰切开：大模型只负责语义理解与拆分最小完整话题，跨篇整理时仅提交观点编号；Python 确定性代码负责还原双栏与表格、刻入固定段号（#^eN）、逐条校读引文并在增量更新白板时自动保留人工手写批注。',
        cost: '放弃云端多人实时协作，也不让模型替纯扫描图片硬编正文（直接标为 requires_ocr）；复杂跨页合并表格仍有抽取边界，检出手写修改的白板在重排时会停手保护（user_edit_conflict）；语义提炼须经授权外发文本，并非全链路断网。'
      },
      howHeading: '用起来是什么体验：从拖入文件到随时核对原文',
      essence: [
        {
          title: '拖进桌面文件夹，自动整理成跨月观点白板',
          detail: '把 PDF、Word 或会议纪要直接拖进桌面指定文件夹，系统会自动修正乱码文件名、还原双栏和表格并编号，再把不同研报对同一个主题的判断按月份排上白板，标清哪条是新进展、哪条在唱反调。'
        },
        {
          title: '每句话都能点回原文，手写笔记绝不被覆盖',
          detail: 'AI 提取的结论都要经过逐条原文校读；你看白板时点任意卡片就能直接打开原文对应段落与上下文核对。如果你在白板上自己写了批注，系统再次更新排版前会先检查改动，发现手写痕迹立刻停手保护。'
        },
        {
          title: '接进 AI 助手秒级检索，直接支撑长文写作',
          detail: '内置中英文别名词表，搜「英伟达」不会漏掉「NVIDIA / NVDA」，并支持其他 AI 工具只读检索全部 264 篇归档资料与 100 个演化主题——本站两篇 2027 年度长文专题就是直接基于它跨篇核对写成的。'
        }
      ],
      deepDive: [
        '口径演进与日常实跑：本机 5.0 知识库当前已稳定归档 264 篇资料（125 篇 5.0 新签发材料 + 139 篇历史导入原文，均具固定原文锚点与 FTS5 全文索引），覆盖 6 大领域、22 细分分类与 100 个持续演化主题；本站《算力之后》与《物理 AI 的 2027》两篇年度专题即由该 16 只读 MCP 跨篇检索支撑。',
        '文件稳定性、授权边界与重排机制：新文件投放等待 2 秒写入稳定后按 SHA-256 去重；本机授权清单采用 0600 权限，未授权文件仅本机收录与检索；refresh-views 重排白板不调模型，先比对文件哈希与人工编辑记录，发现手写改动立即报 user_edit_conflict 停手保护原文件。'
      ],
      antiRag: {
        eyebrow: 'BEYOND BASIC RAG · 防 RAG 失效设计',
        heading: '为什么不只套一个“AI 搜索框”',
        plainIntro: '很多人做知识库，习惯把几十页 PDF 切碎后丢进向量库，问的时候再让 AI 碰运气拼凑答案。这种普通 RAG 用来查常识还行，但放在跨月研报研究里经常翻车：同一家公司换个英文简称就漏搜、图表和上下文被切散、更看不出不同机构这半年观点是怎么反转的。AFR 把最费力的整理工作提前到入库时完成，不把准确度赌在查询那一秒。',
        compare: [
          {
            label: '普通 AI 搜索',
            text: '文件硬切碎块，提问时按字面或向量相似度拼凑几段，容易断章取义、漏掉别名，也分不清哪份报告更新、哪两家机构在吵架。'
          },
          {
            label: 'AFR 的做法',
            text: '研报刚放进文件夹就先整理成带固定段号的“活档案”，按同一研究对象串成时间线，直接标出进展、佐证、分歧与更正。'
          },
          {
            label: '你看到的体验',
            text: '搜「英伟达」不会漏掉「NVIDIA / NVDA」，一查直接拿到完整来龙去脉与正反观点，每句话点一下就能跳回原文固定段落核对。'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: '给 HR 与技术面试官：我们是如何用技术做到的',
        hrIntro: '核心工程思路是「写入时预编译 + 确定性精准召回 + 复合打包」，让确定性代码守住事实与边界，大模型只做语义综合：',
        hrPoints: [
          {
            tag: '入库预编译',
            detail: '基于 PyMuPDF / python-docx 还原双栏排版与矢量表格，逐段写入永久锚点 #^eN；知识策展 Agent 按「对象 × 维度」维护时间线账本，落盘时只提交观点编号 viewpoint_id，由 Python 确定性回填原句，杜绝引文改写漂移。'
          },
          {
            tag: '精准混合召回',
            detail: '摒弃高噪音纯向量盲搜，采用本地 SQLite FTS5（ASCII + 中文二元分词）叠加静态与动态共享词表（shared-taxonomy.json）自动扩展中英文实体与简称，再经词组覆盖度与连续词核验剔除散落字伪命中。'
          },
          {
            tag: '一步研究包',
            detail: '通过 MCP 的 build_research_pack 在毫秒级一次组装返回「时间线演进 + 正反分歧/待核 + L1–L5 证据阶段 + 来源胜率/证伪回执 + 原文片段」，替代零散 chunk 堆叠；需细核时再按段号调用 read_article 定点回读前后段。'
          },
          {
            tag: '主动推送变化',
            detail: '本机五栏阅读台直接将已审账本确定性编排为持续演进的专题正文与「上次读后变化」，分歧与数字下修自动置顶，弥补“不知道该搜什么关键词”的被动检索盲区。'
          }
        ]
      },
      listProof: '独立开发 · 264 篇资料 / 100 演化主题 · 16 只读 MCP · 238 单测',
      metrics: [
        { k: '本机归档与演化规模', v: '264 篇 / 100 主题', scope: '覆盖 6 领域 22 分类持续演化主题，支撑两篇年度专题跨篇检索写作' },
        { k: '只读 MCP 检索接口', v: '16 个只读工具', scope: '基于本地 SQLite FTS5 中文分词与中英文别名表，供下游 AI 跨篇检索且禁写笔记' },
        { k: '自动化单元测试', v: '238 项通过', scope: '覆盖资料收录、引文定位、批注保护与跨篇检索（不代表语义零误差）' }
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
      homeTag: '会自己长大的产业链地图 · 异动反查',
      lead: '把杂乱行业消息和静态图谱变成一张“会自己长大的产业链地图”：从终端一路追到上游关键材料，用市场异动反向提醒研究盲区。',
      title: 'ChainPulse · 链脉',
      shortTitle: 'ChainPulse',
      mobileTitle: 'ChainPulse · 链脉',
      catLabel: '产业链与市场动态观察系统',
      year: '2026',
      kicker: '02 / 产业链与市场动态观察系统',
      gridMeta: '02 / 完整产业链方法论（开源）× 本地观察台',
      roleChips: ['独立设计与开发', 'MIT 开源 + 本地工作台', '2026.10–12'],
      role: '独立设计与开发 · 2026.10–12',
      cardCue: '体验完整产业链与开源展厅 →',
      desc: '滤掉 90% 行业水稿，把复杂产业从终端一路拆到上游隐形材料，新证据持续更新判断且保留历史，市场异动时自动提示漏看了哪个环节。',
      mobileHook: '4 级上游穿刺产业链（11/7/7 完整节点）· 四级水稿降噪 · 活逻辑留痕 · 池外异动反查。',
      videoLead: '独立设计与开发 · 完整产业链上游穿刺、实时行业观察与全市场历史校验工作台实录',
      hookQuestion: '研究一个新兴行业时，最常遇到两个痛点：一是网上静态产业链图谱画完几个月就过时了，而且只停在表面大公司，看不到真正卡脖子的上游设备和原材料；二是每天海量行业新闻里 90% 都是水稿和概念炒作，只靠肉眼根本看不过来。我独立做了「链脉」：把行业拆解、四级消息降噪和观点演进整理成开源的 AI 技能包，从终端产品一路向上游追两三层；同时连上本地实时行情观察台，一旦某个不在视野里的上游公司走出反常异动，系统会反向提示你回头核查，补上纯看研报容易漏掉的盲区（纯本地研究工具，零资金托管与自动交易）。',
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
      disclaimer: '声明：ChainPulse（链脉）为个人开源的纯本地产业链观察方法论、Agent Skills 与实时观察架构（MIT 协议），零资金托管、零自动交易，与任何同名投资平台无关；历史校验数据仅用于说明研究口径，不构成投资建议。',
      roleSummary: '独立完成开源仓 ChainPulse（3 个产业链 Agent Skills + 3 份 JSON Schema + 在线交互展厅）及本地双档内存行情与历史校验工作台，已接入日常 AI 工作流高频运行。',
      verifySummary: '上方可切换三条真实产业链体验逻辑演进与池外异动反查，也可直达在线展厅与 MIT 开源仓；下方 48 秒录屏展示本地工作台：',
      verifyActions: [
        { code: '00:15', label: '134 行业轮动看板', seekSec: 15.2, chapterIdx: 1 },
        { code: '00:06', label: '历史样本校验台', seekSec: 5.5, chapterIdx: 0 }
      ],
      decisionHeading: '为什么要把产业链做成“活状态”，并用市场异动反向提示研究盲区',
      tradeoff: {
        decision: '只看研报容易漏掉市场开始定价的新环节，只盯行情又容易被概念噪音带偏。因此公开开源 3 个通用产业链 Skills（按四级标准过滤水稿、用五级证据区分研发与量产，新证据按五态演进而不覆盖旧判断），同时通过 SignalPlugin 物理隔离本机私有信号与行情源，以「核心池 × 池外异动」双轨机制用市场变化反向触发基本面核查。',
        cost: '整套观察规则偏重深度自用，对外部陌生用户有一定门槛；目前输入仍以公开研报、公告与二级市场数据为主，不能替代一手供应链调研；公开仓库不含本机付费行情数据与私有观察清单，历史校验模块亦坦诚保留当前截面 ST 筛选等已知边界。'
      },
      howHeading: '用起来是什么体验：看清完整链条、挡掉水稿、及时补盲',
      essence: [
        {
          title: '从终端一路追到上游隐形材料，不靠概念贴标签',
          detail: '不把所有行业硬套同一张模板，而是从“当下最卡脖子的性能瓶颈”出发向上游连追两到三层——比如从人形机器人关节追到内螺纹磨床、特种轴承钢和氟酮单体，从 AI 光模块追到特种树脂和球形硅微粉，并用五级证据把“实验室研发”和“批量量产”严格分开。'
        },
        {
          title: '自动过滤水稿，新证据只做版本演进不抹掉旧判断',
          detail: '没有金额、没有产品实锤的空泛传闻会被直接挡在门外；真正推动订单或推翻假设的新消息，会让对应环节在「新增 / 强化 / 修正 / 分歧 / 证伪」五种状态间演进，旧判断永久保留方便复盘。'
        },
        {
          title: '池外市场异动反向提醒盲区 + 全市场历史校验防自欺',
          detail: '核心观察池由人锁定不被噪音篡改；一旦池外相关公司出现反常强弱，本地观察台会自动反指对应上游环节触发核查。同时内置覆盖 5,191 只 A 股（含退市股）的历史校验台，专门用来揭穿“只挑好样本回头看”的认知错觉。'
        }
      ],
      deepDive: [
        '开源安全审计与三层物理边界：ChainPulse 公开仓（dinggegu-dot/chainpulse）采用洁净室构建并通过 12 项防泄漏审计，做到零私有公式、零个股持仓、零本机路径、零付费接口密钥；配套 3 份 JSON Schema 与在线交互展厅。',
        '历史样本校验口径与局限：工作台历史校验模块按财报真实公告日（ann_date <= 交易日）防前视，曾在同策略 896 交易日对照中发现精选 130 股池（+21.33%）与 5,191 只全市场样本（+2.79%）存在 18.54 个百分点复合选池偏差（纯数据口径检验，非投资收益），并设六道反过拟合硬门（0/9 直接放行）。现存 3 项已知边界：ST 标记取当前截面、未落盘逐日 PE/PB 历史、2025-05 前缺宽基 ETF 份额。',
        '自动化测试覆盖：本地回测与实时观察工作台通过 Python 3.12 共 216+ 项单元测试（含 159 项核心内核单测与实时总线/并发抢锁/断网退避/CSP 校验）。'
      ],
      antiRag: {
        eyebrow: 'BEYOND BASIC RAG · 防 RAG 失效设计',
        heading: '为什么不用传统 RAG 直接搜方法论（防越检越乱）',
        plainIntro: '在市场研究里，把几十本书和笔记塞进普通 AI 搜索框反而更危险：同样一句“缩量回调”，在上升通道里可能是健康蓄势，在破位下跌时却是无人承接；更糟的是，很多书本上的经典规律经过全市场历史校验其实并不成立。如果靠文本相似度瞎搜，喂给 AI 的资料越多，它越容易顺着情绪帮自己找借口。',
        compare: [
          {
            label: '普通 AI 搜索',
            text: '按字面相似度同时搜出互相打架的经验法则，分不清当下所处市场环境，甚至把早被历史数据证伪的规则拿来当看多理由。'
          },
          {
            label: '链脉的做法',
            text: '先把厚重典籍和专栏提前整理成无冲突的规则与“如果…就…”条件判决树，逐条做全市场历史校验打上真伪标签；看标的时按实时状态精准调出唯一适用的规则，并强制 AI 同时写出正反两种假设和未来 1–3 天怎么算错的红线。'
          },
          {
            label: '你看到的体验',
            text: '被历史校验否定的失效规则绝对不会混进正面理由；每条产业链逻辑按五种状态留痕演进，市场出现池外异动时还会反向提醒研究盲区。'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: '给 HR 与技术面试官：我们是如何用技术做到的',
        hrIntro: '在本地研究工作台中以「K2K（Knowledge-to-Kernel）知识编译内核」替代文本盲搜，全部由零外部依赖的确定性 Python 内核驱动：',
        hrPoints: [
          {
            tag: '知识编译归宗',
            detail: '将 24 册方法论典籍（3,184 条原子记录）与增量专栏离线编译为 167 条结构化法条与条件判决树（FORK），消除跨书语义冲突；仅用 FTS5 中文双字检索作底账溯源辅助，不靠向量相似度决定规则调用。'
          },
          {
            tag: '状态谓词调卷',
            detail: '为全部法条建立结构化状态谓词索引（市场阶段 × 周期轨道 × 位置分位 × 行为传感器标志），实现 100% 规则可寻址、0-Token、0.4ms 内按当前行情精准命中唯一生效规则，彻底根治“同词异义”误召回。'
          },
          {
            tag: '实证钢印隔离',
            detail: '依托跨周期全市场无偏历史校验（含退市股与公告日防前视），为每条规则写入四级实证钢印；代码层硬隔离已证伪规则（EMPIRICAL_FALSIFIED），禁止其进入正面依据，仅允许作为反面排雷警报弹出。'
          },
          {
            tag: '双假设与反查',
            detail: '调用大模型前先由 0-Token 行为序列算子压缩出高密度状态包，强制 Schema 输出「假设 A vs 假设 B + 1–3 日可量化证伪线」，且本地红队硬红牌拥有高于 LLM 的一票否决权；产业链侧叠加五态活逻辑与 B 轨池外异动反查，用市场变化倒逼补盲。'
          }
        ]
      },
      listProof: 'MIT 开源 3 Skills · 核心池×异动双轨 · 2s/15s 内存刷新 · 159+ 核心单测',
      metrics: [
        { k: 'MIT 开源产业 Skills', v: '3 Skills + 3 Schemas', scope: '产业链拆解、四级降噪与活逻辑演化，附算力、具身智能、电力样例与在线展厅' },
        { k: '本地动态观察机制', v: '2s / 15s 双档刷新', scope: '~4MB 纯内存总线（休市 0 CPU），以「核心池 × 池外异动」反向提示研究盲区' },
        { k: '自动化测试与高频使用', v: '159+ 核心单测', scope: '工作台含实时总线与历史校验全套 216+ 单测通过，已接入日常 AI 工作流运行' }
      ],
      chapters: [
        { t: 5.5, code: '00:06', label: '全市场历史样本校验台' },
        { t: 15.2, code: '00:15', label: '134 行业轮动与观察板' },
        { t: 24.3, code: '00:24', label: '24 册方法与证伪清单' },
        { t: 29.6, code: '00:30', label: '510300 ETF 期权归档' }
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
      homeTag: '多款 AI 同窗协作 · 隔离试改可撤回',
      lead: '平时写代码用 Codex、改界面和润色用 Antigravity、审方案用 Claude——不用切窗口复制粘贴，在当前对话就能分工协作，改坏还能一键复原。',
      title: 'Threadline',
      shortTitle: 'Threadline',
      mobileTitle: 'Threadline',
      catLabel: '多 AI 助手原生协同引擎',
      year: '2026',
      kicker: '03 / 多 AI 助手原生协同引擎',
      gridMeta: '03 / 多 AI 同窗协作与隔离安全引擎 · MIT 开源',
      roleChips: ['独立设计与开发', 'MIT 开源', '2026.11–12'],
      role: '独立设计与开发 · 2026.11–12',
      cardCue: '体验协作现场、四图与源码 →',
      desc: '把多款不同特长的 AI 助手接进同一个安全协作流：留在原窗口直接派单，所有修改先在隔离副本试改验证，满意再合入且随时一键撤回。',
      mobileHook: '不用切窗口复制粘贴 · 共享记忆防遗忘 · 隔离副本试改 · 一键无损撤回。',
      videoLead: '独立设计与开发 · 原窗口派单多款 AI 分工协作、连续 6 轮审查归零与一键撤回实录',
      hookQuestion: '现在做复杂软件或写作，几乎没人只靠一款 AI：有的擅长严谨写后端代码，有的擅长做审美排版和润色文案，还有的适合独立挑错审查。但每天在四五个 AI 软件间来回切窗复制粘贴，不仅打断思路，前面定好的规矩也很容易在交接中丢掉，更怕某个 AI 一不小心改坏主目录里还没保存的草稿。Threadline 把这些 AI 原生接进了同一个“安全会议室”：你留在最顺手的窗口里直接把活派给最擅长的对端 AI，关键红线写在共享记忆板上绝不遗忘，所有改动都在独立的“影印副本”里跑通测试后再经你确认合入，不满意随时一键复原。',
      cover: 'covers/threadline-plate.jpg',
      mobileCover: 'covers/threadline-plate-mobile.jpg',
      poster: 'covers/threadline-poster-v2.jpg',
      loop: 'media/threadline-loop.mp4',
      loopSegments: [[0, 8.6], [2.0, 16.8], [4.0, 22.6], [6.0, 32.2]],
      film: 'media/threadline-showcase.mp4',
      videoKind: '动态交互演示',
      duration: '48s · 60fps',
      plates: [
        { code: '01 · ARCH', title: '四软件原生直连架构全景', src: 'covers/threadline-architecture.jpg', seekSec: 5.4, chapterIdx: 0 },
        { code: '02 · FLOW', title: '6 轮原会话复核与并发盲审', src: 'covers/threadline-multiturn-flow.jpg', seekSec: 15.2, chapterIdx: 1 },
        { code: '03 · STATE', title: '共享记忆板、信箱与隔离边界', src: 'covers/threadline-shared-state.jpg', seekSec: 20.6, chapterIdx: 2 },
        { code: '04 · CODE', title: '模型判断与确定性代码边界', src: 'covers/threadline-ai-vs-code.jpg', seekSec: 30.5, chapterIdx: 3 }
      ],
      repoUrl: 'https://github.com/dinggegu-dot/threadline',
      repoLabel: 'github.com/dinggegu-dot/threadline',
      relatedNoteId: 'craft-play',
      roleSummary: '独立实现零依赖 Python 标准库本机 MCP 协同引擎、四引擎适配与 4 张架构图（MIT 开源）；早期网页工作台实验归档于 archive/v1-workbench 分支。',
      verifySummary: 'MIT 开源（macOS-15 GitHub CI 全绿）+ 上方原窗口隔离协作与一键撤回演示 + 下方 4 张可联动跳转视频的架构图版：',
      verifyActions: [
        { code: '00:15', label: '6 轮同会话复核归零', seekSec: 15.2, chapterIdx: 1 },
        { code: '00:21', label: '冻结快照并发盲审', seekSec: 20.6, chapterIdx: 2 }
      ],
      decisionHeading: '为什么要放弃早期独立网页工作台，改以本机 MCP 原生嵌入',
      tradeoff: {
        decision: '复杂开发与写作是在“看结果 → 微调”中动态推进的，早期独立网页壳会把人拽离最顺手的原生桌面端手感。改用标准 MCP 原生嵌入后，在当前会话就能直接调用对端长板（如派 Codex 写码审查、唤 Antigravity 改界面或润色文稿），并通过共享记忆板和隔离副本让协作可控、可撤回。',
        cost: '依赖本机 macOS 与已安装的原生 CLI 客户端（不提供云托管）；当前实测边界透明披露——Antigravity ↔ Codex 已完成双边多轮实机闭环，Claude Code 与 DeepSeek 已完成四端挂载与 18/18 离线协议/CI 验证，填入对应 API 凭证后即可并入并发盲审；所有写操作均需经冲突校验与人工确认合入，不在后台静默覆写主工作区。'
      },
      howHeading: '用起来是什么体验：同窗分工、隔离试改、互不串稿盲审',
      essence: [
        {
          title: '留在当前窗口各展所长，共享记忆板锁死红线',
          detail: '不用离开正在聊的软件，一句话就能把写后端与跑单测交给 Codex，把改排版和打磨文案交给 Antigravity；定好的文案口径和禁止修改的文件锁在共享记忆板里，多轮来回也不会被长对话挤丢。'
        },
        {
          title: '先在影印副本里改完验绿，再决定合不合入',
          detail: '对端 AI 绝不直接动你的主目录文件，而是在独立影印副本里修改并跑通测试；等你看过改动摘要点头确认，系统会先校验有没有冲突、自动备份原件再落盘，事后后悔点一下就能完整还原。'
        },
        {
          title: '发版前多款 AI 冻结快照并发盲审，拒绝自己查自己',
          detail: '重要改动上线前可以锁死同一份只读代码快照，同时派多款不同厂商的 AI 独立挑错，彼此看不见对方的结论，按文件汇总高危问题；就算其中某家模型临时断线，也不会拖垮整场审查。'
        }
      ],
      deepDive: [
        '双边实机闭环证据：本机实测完成 Antigravity → Codex 同一原会话连续 6 轮跨端审查修复闭环（直至已记录问题全部解决），以及 2 轮反向 Codex → Antigravity S2 Seatbelt 只读复核实测。',
        '四端就绪度与 CI 覆盖：install_local_mcp.py 已在本机一键挂载四端配置并自动备份；Antigravity ↔ Codex 为实机全闭环验证，Claude Code 与 DeepSeek 为协议与 CI 验证（待配外部 API 凭证即可并入并发盲审）。scripts/check.py 18 项回归在本地与 GitHub Actions macOS-15 Runner 全部绿灯。'
      ],
      antiRag: {
        eyebrow: 'WHY NATIVE BUS · 多 AI 协同防失控设计',
        heading: '为什么放弃花哨的“多 AI 套壳网页”，改成原生嵌入与隔离副本',
        plainIntro: '市面上不少多 Agent 工具喜欢做一个独立网页壳，把几个对话框拼在一起。但在真实干活时这反而最别扭：离开原生软件后快捷键、文件树和顺手交互全丢了，更危险的是几个 AI 同时往同一个文件夹乱写，改坏了根本不知道哪一行是谁改的。Threadline 换了完全不同的思路——不抢你的主界面，只当底层“安全传话筒和隔离试验台”。',
        compare: [
          {
            label: '常见套壳网页',
            text: '被迫离开顺手的原生桌面软件，长对话切换后上下文和红线约束经常丢失；多个 AI 直改主目录，出冲突只能手动救火。'
          },
          {
            label: 'Threadline 做法',
            text: '原生嵌入你本来就在用的四款 AI 客户端，共享记忆板固定红线，所有写操作都在隔离副本里验绿后再经你确认合入。'
          },
          {
            label: '你看到的体验',
            text: '像在原窗口里带了一支分工明确的团队：该谁擅长的事直接交过去、连续多轮修到 0 漏洞，不满意一键无损撤回。'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: '给 HR 与技术面试官：我们是如何用技术做到的',
        hrIntro: '全套总线坚持「零第三方依赖纯 Python 标准库 + 操作系统级安全边界」，确保轻量、稳定且可审计：',
        hrPoints: [
          {
            tag: '标准 MCP 协议嵌入',
            detail: '基于 JSON-RPC 2.0 封装 11 个标准本机 MCP 原语（同步上下文、委派修改、多轮复核、并发盲审、共享记忆板与隔离合入/撤回），原生直连 Antigravity、Codex、Claude Code 与 DeepSeek，并可通过声明式 harnesses.json 零代码接入新 CLI。'
          },
          {
            tag: '隔离副本与一键撤回',
            detail: 'Git 仓库自动创建独占 Git Worktree、非 Git 目录使用写时复制（CoW）隔离副本；peer_apply 合入前执行三方哈希冲突校验并自动备份原件，支持 peer_apply(action="undo") 逐字节回滚并自动清理沙箱。'
          },
          {
            tag: '只读沙箱与冻结盲审',
            detail: '利用 macOS Seatbelt（S2 策略）与 Apple 代码签名核验锁死只读权限；并发盲审（peer_panel）先冻结同一快照并隔离单端 503/超时故障，每引擎每文件最多投 1 票防止互相附和。'
          },
          {
            tag: '零依赖直读与 CI 验证',
            detail: '零第三方 pip 依赖，纯标准库直接解析 SQLite WAL、JSONL 与多帧 Zstd 本地会话流；通过本机与 GitHub Actions macOS-15 Runner 全部 18/18 自动化回归与 6 轮跨端同会话实机闭环。'
          }
        ]
      },
      listProof: '独立开发 · 本机 MCP 原生嵌入 · 6 轮跨端复核 · 18/18 macOS CI',
      metrics: [
        { k: '多软件原生接入', v: '4 款 AI + 可扩展', scope: 'Antigravity ↔ Codex 实机闭环；Claude Code & DeepSeek 协议/CI 绿灯待配凭证' },
        { k: '跨端同会话多轮复核', v: '6 轮审查 + 2 轮复核', scope: '原会话连续 6 轮修复闭环 + 2 轮反向只读复核，支持隔离副本与一键撤回' },
        { k: '自动化测试与开源', v: '18 / 18 全绿 (MIT)', scope: '纯 Python 标准库零依赖，已接入日常开发与写作高频使用' }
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
      homeTag: '真实衣橱穿搭 · 唤醒闲置与免密钥入库',
      lead: '围绕你自己的真实衣橱和近 30 天“实际穿过什么”生成每日搭配——帮你唤醒压箱底的衣服，拍照免密钥在手机本地就能入库。',
      title: 'WearWise',
      shortTitle: 'WearWise',
      mobileTitle: 'WearWise',
      catLabel: 'AI 智能衣橱与穿搭推荐',
      year: '2026',
      kicker: '04 / AI 智能衣橱与穿搭推荐',
      gridMeta: '04 / 7 人团队负责人 · 实穿轮换与在线直玩版',
      roleChips: ['7 人团队负责人 · 持续独立演进', '2026.11–12'],
      role: '7 人团队负责人 · 12 轮团队交付 + 持续独立演进 · 2026.11–12',
      cardCue: '体验三步衣橱闭环与在线试玩 →',
      desc: '用近 30 天真实穿着记录替代一次性看图盲推：区分“计划”与“实际穿过”、主动唤醒压箱底的闲置衣服、拍照在浏览器本机免密钥抠白底入库。',
      mobileHook: '拍照本机免密钥入库 · 实穿轮换唤醒闲置 · 雨天单换鞋不脏记忆 · 弱网首屏 0.38 秒。',
      videoLead: '7 人团队负责人 + 持续独立演进 · 60 秒实机演示：本机免密钥入库、补记实穿、唤醒闲置与四季衣志试搭',
      hookQuestion: '大多数 AI 穿搭应用只会在你传照片时随手给一套搭配，根本不管你平时到底穿了什么，结果永远反复推那几件，衣橱里一大半衣服还是压箱底；而且刚想试用，往往就被“请先配置云端 API 密钥”挡在门外。我带领 7 人团队从零做出 WearWise 并持续独立打磨：打开网页免密钥就能直接用，拍衣服在浏览器本地就能自动抠白底并识别款式（看不准就诚实标“不确定”）；系统围绕近 30 天“实际穿过”而非“随手看过”来驱动每日轮换、主动帮你唤醒闲置单品，雨天临时只想换双鞋时上衣裤子锁住不动，也绝不会把一次临时决定错记成你的长期喜好。',
      cover: 'covers/wearwise-four-seasons.jpg',
      mobileCover: 'covers/wearwise-four-seasons.jpg',
      loop: '',
      loopSegments: [[0, 6.8], [2.0, 16.0], [4.0, 26.5], [6.0, 38.2]],
      film: 'media/wearwise-60s.mp4',
      videoKind: '60 秒实机演示',
      duration: '60s · 1080p',
      repoUrl: 'https://github.com/dinggegu-dot/wearwise',
      repoLabel: 'github.com/dinggegu-dot/wearwise',
      liveUrl: 'https://dinggegu-dot.github.io/wearwise/',
      liveLabel: 'dinggegu-dot.github.io/wearwise',
      relatedNoteId: null,
      roleSummary: '前期作为 7 人团队负责人统筹 12 轮跨模块交付，后期独立持续演进实穿轮换、四季衣志、浏览器端侧断线续传识别与 0.38 秒首屏直出优化。',
      verifySummary: '上方可切换体验「唤醒闲置与实穿记录」和「局部换装与记忆分流」，也可直达公开站、四季衣志与 60 秒实机演示：',
      verifyActions: [
        { code: '00:07', label: '拍照入库与本机识别', seekSec: 6.8, chapterIdx: 0 },
        { code: '00:27', label: '唤醒 52 天闲置与确认实穿', seekSec: 26.5, chapterIdx: 2 },
        { code: '00:38', label: '四季衣志 8 套男装试搭', seekSec: 38.2, chapterIdx: 3 }
      ],
      decisionHeading: '为什么要区分“计划”与“实际穿过”，并把拍照识别与首屏打开压到最低摩擦',
      tradeoff: {
        decision: '看一眼推荐不等于真的穿出门，“今天下雨不想穿白鞋”也不代表以后都不喜欢。因此把「就穿这套（计划）」与「按这套穿了（计入实穿）」、以及「仅本轮」与「永久可查改删记忆」严格分开；拍照入库改为浏览器本机免密钥完成白底抠图与款式识别，慢网支持断线续传或抠图后先转手填，存疑属性默认标“不确定”；首屏静态直出首套男装，打开即看无需等待。',
        cost: '端侧白底与图文识别模型首次完整下载约 188 MB，弱网依赖断点续传与手填降级；数据存于当前浏览器 IndexedDB（支持 256 MB 内 `.wearwise` 导出与空库恢复），无登录但不跨设备同步；可选云端 OpenRouter 推荐/识别需自填密钥，且实穿仅传排序提示不外发穿着日历；公开仓库暂未指定开源许可证。'
      },
      howHeading: '用起来是什么体验：免密钥入库、唤醒闲置、只换一件与四季衣志',
      essence: [
        {
          title: '拍照在手机/浏览器本机直接抠白底，看不准就诚实说不确定',
          detail: '不用填任何云端密钥，也不把生活照上传外部服务器：本机自动抠出干净白底并识别品类颜色，光线看不清面料厚薄时标“不确定”让你确认；弱网下支持断点续传，赶时间还能抠完白底直接转手填。'
        },
        {
          title: '分清“计划”和“真正穿出门”，按近 30 天实穿唤醒压箱底衣物',
          detail: '随手刷新和点“就穿这套”只算计划、不计入穿着次数；只有确认“按这套穿了”才记账（每天最多一套）。提供均衡轮换、常穿优先、唤醒 ≥30 天未穿闲置与不参考记录四种方式，每套都讲清排序理由。'
        },
        {
          title: '雨天只换一双鞋不脏长期记忆，还有「四季衣志」8 套男装灵感',
          detail: '对上衣裤子满意时一键锁定，只换鞋履；临时偏好明早自动清空，长期偏好带快照记录且随时可查改删。「四季衣志」收录 8 套季节实拍示范，可直接换回你自己衣橱里的相似单品微调。'
        }
      ],
      deepDive: [
        '团队交付与持续独立演进：前期以 7 人团队负责人统筹 12 轮跨模块交付（01–07 编号交接，亲手提交第 1 轮框架、第 11 轮跨模块修复与第 12 轮免 Key 静态版）；随后围绕真实试穿与首次访客体验独立推进 PR #48 / #50 / #52 / #54，补齐实穿轮换、四季衣志与实穿复用、188 MB 端侧模型断点续传及首页打开即见穿搭。',
        '慢网空缓存首屏实测（Chrome 159 · 390×844 · 下行 1.6 Mbps / 150ms RTT，三轮独立空缓存中位数）：首屏三件实拍成图 9.998s（含线稿）→ 0.378s（全实拍）；LCP 12.200s → 0.364s；CLS 0.203 → 0；「换一套」可点击 9.985s → 3.386s；首轮传输 581 KB。',
        '端侧模型与测试口径：浏览器端经 ONNX Runtime Web 运行 BiRefNet 白底与 CLIP 款式匹配（共约 188 MB 公开权重，可按字节续传与校验）；全库通过 367 项 Vitest 单测（2 项按环境跳过）、正式 Chrome 生产/开发各 87 项 E2E、静态站 24 项 E2E 及 10 项进度测试（自动化使用模拟相机与故障注入，未调付费云端）。'
      ],
      antiRag: {
        eyebrow: 'PRODUCT CRAFT · 真实衣橱体验与防记忆污染设计',
        heading: '为什么市面上多数 AI 穿搭用三天就弃用，WearWise 怎么解决',
        plainIntro: '很多 AI 穿搭做着做着就变成了“一次性看图玩具”：一是上传衣服麻烦、还要用户自己找 API 密钥；二是把“随手点开看一眼”和“今天下雨临时避开白鞋”一股脑塞进长期记忆，越用推荐越偏；三是打开慢、等半天转圈圈。WearWise 把这三个真实生活里的摩擦点逐一拆掉。',
        compare: [
          {
            label: '常见 AI 穿搭',
            text: '需要配置密钥或上传照片到云端；只看图不管你衣橱真实穿着频次，临时改主意也容易把长期喜好记脏。'
          },
          {
            label: 'WearWise 做法',
            text: '浏览器本机免密钥抠白底与识别；严格隔离「计划 vs 实穿」和「仅本轮 vs 永久可删记忆」；首屏静态直出 0.38 秒即见穿搭。'
          },
          {
            label: '你看到的体验',
            text: '打开网页就能试玩，52 天没穿的夹克会被自然搭回日常；换双雨靴不会毁掉晴天推荐，每条记忆都能自己查改删。'
          }
        ],
        hrEyebrow: 'FOR RECRUITERS & TECHNICAL INTERVIEWERS',
        hrHeading: '给 HR 与技术面试官：我们是如何用技术做到的',
        hrIntro: 'Next.js 16 + TypeScript 全栈架构配合端侧推理与严格状态机，保证弱网快、隐私稳、可测试：',
        hrPoints: [
          {
            tag: '端侧免密钥推理',
            detail: '基于 ONNX Runtime Web 在浏览器本地运行 BiRefNet（白底抠图）与 CLIP（款式属性匹配），自研按字节断点续传与 SHA-256 校验下载器；低置信度属性显式输出“不确定”并支持随时中断转手填降级。'
          },
          {
            tag: '三层状态隔离机',
            detail: '以独立状态机严格物理隔离「未应用草稿」「仅本轮临时约束」与「带搭配快照的永久偏好账本」，并按北京时间一日一计把计划与真实穿着分开存储于 IndexedDB（支持 256 MB 内 .wearwise 导出恢复）。'
          },
          {
            tag: '0.38 秒首屏直出',
            detail: '通过静态预渲染首套实拍男装、按需延迟加载端侧模型权重与固定尺寸占位，在 1.6 Mbps / 150ms 弱网空缓存实测中将首屏成图从 10 秒压至 0.38 秒、CLS 降至 0（首轮传输 581 KB）。'
          },
          {
            tag: '团队工程与全量回归',
            detail: '带领 7 人团队按编号交接跑完 12 轮迭代并持续独立演进 4 个版本；全链路落地 367 项 Vitest 单测 + 正式 Chrome 87 项 E2E + 24 项静态站 E2E（含故障注入与慢网回归），CI 14 步全绿部署。'
          }
        ]
      },
      listProof: '7 人负责人 + 独立演进 · 实穿轮换 / 四季衣志 · 慢网首屏 0.38s · 367 单测 / 87 E2E',
      metrics: [
        { k: '慢网空缓存首屏成图', v: '10s → 0.38s · CLS 0', scope: '1.6 Mbps / 390×844 实测中位数：LCP 12.2s → 0.36s，首轮传输 581 KB' },
        { k: '实穿轮换与端侧入库', v: '4 种轮换 · 本机免 Key', scope: '区分计划/实穿与唤醒闲置，浏览器端侧白底/识别支持断点续传与转手填' },
        { k: '自动化回归验收', v: '367 单测 + 87 E2E', scope: '含生产/开发各 87 项 Chrome E2E 与 24 项静态站测试（模拟相机与故障注入）' }
      ],
      chapters: [
        { t: 6.8, code: '00:07', label: '拍照入库与本机白底识别' },
        { t: 16.0, code: '00:16', label: '筛闲置与补记昨天实穿' },
        { t: 26.5, code: '00:27', label: '唤醒 52 天闲置与确认实穿' },
        { t: 38.2, code: '00:38', label: '四季衣志 8 套男装试搭' }
      ],
      links: [
        { label: '打开 WearWise 试玩 ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: '四季衣志 ↗', href: 'https://dinggegu-dot.github.io/wearwise/journal/', external: true },
        { label: '查看源码 (GitHub) ↗', href: 'https://github.com/dinggegu-dot/wearwise', external: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ],
      sideLinks: [
        { label: '打开 WearWise 试玩 ↗', href: 'https://dinggegu-dot.github.io/wearwise/', external: true, primary: true },
        { label: '四季衣志 · 8 套男装 ↗', href: 'https://dinggegu-dot.github.io/wearwise/journal/', external: true },
        { label: '60 秒实机演示片 ↗', href: 'https://dinggegu-dot.github.io/wearwise/demo/wearwise-60s.mp4', external: true },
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
      '我是顾丁阁，香港中文大学（深圳）信息管理与商业分析硕士在读，现居深圳。',
      '我相信人工智能正在深刻重塑这个世界。我热爱这个领域里正在发生的一切，会主动钻研新的模型、工具与开源项目，再亲手把想法做成每天都会用的软件。对我而言，学习和动手从来是同一件事。',
      '技术最终要走进真实世界，接受商业与时间的检验。工程之外，我长期做宏观与产业研究，关注资本流向与产业链演进，看一项新技术如何成长为真正成立的商业模式。我也把这些思考写成了对 2027 年 AI 应用与具身智能的观察。',
      '闲暇时，我热爱摄影。光线与构图是我看世界的方式，也是我做 UI 设计时最在意的东西。好的产品需要扎实的工程，也需要属于自己的审美。'
    ],
    availability: '正在寻找 AI 产品经理实习机会（重点关注 AI 应用与具身智能软件/交互方向，深圳现居、可全国线下到岗）。欢迎随时邮件交流 AI 产品、物理 AI 观察或摄影；完整项目细节与联系方式见单页简历 PDF。',
    chronology: [
      { year: '2026.09–至今', text: '香港中文大学（深圳）· 深圳高等金融研究院 · 信息管理与商业分析理学硕士（全英文）' },
      { year: '2026.12', text: '开源产业链与市场动态观察系统 ChainPulse · 链脉（MIT 3 个 Agent Skills + 在线展厅 + 本地动态观察台）；发布《算力之后》与《物理 AI 的 2027》两篇年度专题' },
      { year: '2026.11–12', text: '独立开发多 AI 助手原生协同引擎 Threadline（MIT）；统筹 7 人团队完成智能衣橱 WearWise 12 轮交付并持续独立演进实穿轮换、四季衣志与 0.38 秒首屏公开版' },
      { year: '2026.09–12', text: '独立开发本地 AI 研报知识库 Atom Flow Research 5.0（MIT，本机归档 264 篇资料 / 100 个演化主题 / 16 只读 MCP）' },
      { year: '2022.09–2026.07', text: '西南财经大学 · 管理科学学士（GPA 3.67 / 5.0 · TOEFL 95）' }
    ],
    resumes: [
      {
        title: '顾丁阁 · AI 产品经理单页简历（PDF）',
        sub: '四项 AI 产品与开源交付、860+ 项自动化回归验收、教育背景与完整联系方式',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const macroOutlooks2027 = [
    {
      id: 'ai',
      tabEyebrow: '专题 01 · AI 应用与算力',
      tabTitle: '算力之后：2027 年 AI 应用与商业化',
      kicker: '2027 MONOGRAPH 01 · AI APPLICATIONS & COMPUTE · AFR 5.0 跨篇综合',
      title: '算力之后：2027 年 AI 应用与商业化',
      meta: '顾丁阁 · 2026 年 12 月 · AFR 5.0 知识库综合（264 篇归档资料 · 100 活主题 · 16 只读 MCP 检索）',
      badge: 'BUILT WITH AFR 5.0 · 264 篇跨篇锚点合成',
      toolNote: '这份专题依托我独立研发的本地研究知识库 Atom Flow Research 5.0（AFR）完成——通过 16 个只读 MCP 工具跨篇调取 2026 年 10–12 月归档的 264 篇研报、策略会纪要与产业资料，按固定原文锚点梳理时间线与正反分歧，并与 ChainPulse 的算力互联及电网产业链框架相互印证。站在 2026 年底，数字世界的 AI 硬件投入已接近阶段阈值：模型能力早已跨过可用线并进入平价周期，2027 年真正的胜负手，在于 AI 应用能否跳出按量卖 Token 的价格战，在真实工作流中跑通成立的商业模式。',
      theses: [
        {
          tag: '01 · 宏观与算力拐点',
          title: '硬件狂飙接近阈值，资本开支进入回报大考',
          summary: 'AI 投资已贡献全球经济增速三至四成、英伟达标普权重升至 8.5%；当模型平价化与表外融资压力浮现，硬件周期的延续必须由下游应用跨向万亿美元 ARR 门槛来买单。',
          refLabel: '对应工具 · AFR 5.0 研报库 →',
          refWorkId: 0
        },
        {
          tag: '02 · 中国 AI 纵深',
          title: '开源平权、全链推理协同与电力底座',
          summary: '在高端算力约束下，中国 AI 以开源生态和算法工程降本追赶，借低功耗整链推理、自主硬件探索，以及充沛电网、光通信与液冷基建构筑长期纵深。',
          refLabel: '对应链条 · AI 算力互联 & AIDC 电网 →',
          refWorkId: 1
        },
        {
          tag: '03 · 应用商业模式重构',
          title: '告别廉价卖 Token，决胜 Agent 集群与真实留存',
          summary: '大企业路由降级正压平单纯调用量账单；2027 年能留住高毛利的软件，正收敛向百智能体集群按结果/保费收费、零数据留存合规溢价，以及实时多模态操作存量界面。',
          refLabel: '工程实践 · Threadline 多智能体协同 →',
          refWorkId: 2
        }
      ],
      sections: [
        {
          num: '一',
          heading: '算力之后：宏观权重触及阈值，硬件周期进入浪潮交替检验期',
          paragraphs: [
            '从 AFR 知识库收录的 2026 年底多场宏观策略会与机构深度报告来看，AI 已经不只是科技板块的主题，而是重塑全球宏观增长的核心变量。兴业证券 2027 年度策略会发言人估算，AI 投资已贡献全球经济增速的 30%–40%（其中美国增长近 66% 由 AI 投资拉动，中国约 30% 通过出口链传导）；摩根大通《伊卡洛斯档案》统计，英伟达在标普 500 中的市值权重已从 2022 年底的 1% 飙升至 2026 年 5 月的 8.5%。与之相伴的深层变化是组织形态的改写：标准化的信息搜集、代码编写与文档整理被迅速压缩，企业开始从“围绕岗位招人”转向“围绕任务与智能体密度调度”。',
            '但当单一硬件链条占到如此极端的宏观比重，资本市场的定价尺子正在切换——从“明年还能多买多少张卡”转向严苛审视 2027–2028 年资本开支的二阶导与商业回报。供给侧的微观账本已经亮出降温信号：拾象讨论纪要指出，纯基础模型至今是一门护城河偏脆的生意，单个前沿模型的领先窗口仅约 6 个月，用户切换几乎零忠诚度，国内部分 API 渠道价甚至压至成本价两折；同时芯片垄断溢价也在收窄——摩根大通引述 Epoch AI 与 SemiAnalysis 2026 年底测试显示，AMD MI455X 与谷歌 TPU7x 在多项推理每美元产出上已追平甚至局部反超英伟达，前沿实验室借助最新大模型做工程开发，更把 AMD GPU 适配新模型的周期从 6–12 个月压缩至 3 天。',
            '展望 2027，市场最大的分歧集中在“AI 硬件周期是否见顶”。看空者担忧局部二线 GPU 租价松动、资本开支边际放缓、C 端爆款缺位，以及部分中小算力主体的表外融资担保链条承压；看多者则以北美机房空置率低于 1%、旧款 A100/H100 租金坚挺、字节火山引擎因自用推理吃紧而停售对外算力为例，指出 7×24 小时运行的 Agent 将把推理算力推向更长的景气周期。但多空证据共同指向同一个现实：单靠囤卡推高硬件估值的阶段已接近阈值，全面革命仍待下游应用将全行业 ARR 从两千亿美元级推向万亿美元门槛。'
          ]
        },
        {
          num: '二',
          heading: '中国人工智能的 2027：开源平权、全链推理与电力底座',
          paragraphs: [
            '客观面对现实约束，中国前沿大模型因高端芯片供给受限与外部预训练蒸馏窗口收紧（Anthropic 于 2026 年 12 月宣布下一代旗舰模型将默认拦截外部模型预训练相关请求），与海外最顶尖闭源模型在局部阶段仍存在窗口差。但 AFR 跨篇追踪呈现了一条极具韧性的中国路径——“以开源生态和算法工程补算力，在推理与产业落地层错位突围”。过去半年，国内多家团队通过 Infra、算法与组织协同，已将特定强化学习训练成本压降至原来的十分之一；国产高性价比开源模型在金融常规研究、编程辅助与化工/精密制造模拟中达到实用门槛，策略会普遍预期 2027–2028 年国产开源模型将让智力生产力在中小企业与个体创造者中快速平权铺开。',
            '算力硬件的竞争重心同样在发生本质转移。推理时代客户付费看的不再是单卡纸面峰值，而是低功耗成本适配，以及芯片互联、服务器、编译器与模型协同的“整链效率”。摩根大通研究（2026.11）记录，DeepSeek、美团等头部主体已在华为昇腾 NPU 上开展训练与推理探索；同时，工信部等部门 2026 年 11 月印发新一代通信网方案（确立“432”框架并推进 5G-A 与 6G 试点），叠加智算中心扩建，已直接推动高速光通信与液冷基础设施进入批量交付周期。',
            '更深一层的底座优势在能源与组织落地方式。“Token 的底层本质是算力加电力。”随着 2027 年公用事业改革推进、构网型储能与固态变压器（SST）等新型电网建设加速，中国稳定充沛的电力与制造业体系构成了智算长期护城河。而在企业应用侧，隐性经验归属与数据安全顾虑正推动本地优先部署、私有化隔离与 MCP 协议打通系统孤岛——工业与金融软件正在收敛到一个务实共识：不是让概率模型直接接管零容错控制回路，而是用 AI 快速生成并维护确定性的数字化软件。'
          ]
        },
        {
          num: '三',
          heading: 'AI 应用的 2027：跨过卖 Token 陷阱，跑通三类真实商业模式',
          paragraphs: [
            '在商业化现实层面，2026 年底的产业闭门纪要给出了非常清醒的切片：当下真正跑通规模变现的场景高度集中于四类——AI Coding（据行业嘉宾估算消耗七至八成高价值 Token，头部科技公司代码生成率已达七至九成，但架构判断与上线把关仍高度依赖人）、智能会议纪要（如大型机构日均数千场会议用于管理复核）、AIGC 与 AI for Science。与此同时，企业正在主动压低调用账单：Vercel 数据显示大团队请求量增长 40% 而总账单基本没涨，国内一线反馈八至九成的简单任务已由万亿旗舰模型降级分流至轻量小模型。过去一年的实践也排除了两条难赚钱的弯路：C 端泛娱乐薄壳应用利润大多被买量成本吃掉；而直接深入非标传统工厂做重度驻厂定制，又受困于缺乏标准化语料与多智能体串联后的误差级联放大（一线闭门会嘉宾复盘指出，复杂业务一旦串联多个 Agent，端到端偏差往往迅速放大至两成以上），这也是飞书等头部平台坚持只卖标准产品的根本原因。',
            '跳出“廉价转售 Token”之后，2027 年能够留住高毛利的 AI 应用正在收敛向三条清晰路径。第一是 Agent 集群交付与按结果/保费计费：Anthropic 2026 年 10 月内部报告记录了陡峭的形态迁移——其主平台并发活跃 Agent 两个月内从 3 万增至 4.3 万，单兵作业占比从 3 月的 53% 骤降至 8%，10 个以上协同集群飙升至 72%，其中 100 个以上的超大集群从 5 月前的 0% 跃升至 38%；当集群能在编程、AI 制药、IC 设计和数据库等领域交付完整产出，软件收费逻辑便不可逆地跳出“按人头卖席位”，网络安全等高价值领域甚至开始探索按年收取固定保费、直接对结果负责的商业模式。',
            '第二是为数据合规与确定性护栏付溢价：北美实地调研表明，大企业之所以愿意为高毛利企业级 API 买单，核心支付的是零数据留存（ZDR）与审计合规溢价，而非榜单上多出的两三分。第三是以实时多模态成为存量软件的“数字灵巧手”：以 Skydive 为代表的连续有状态推理无需重写后端即可直接看屏幕操作既有界面；实时全双工音视频交互更在打开意料之外的新人群——既已落地配摄像头实时指导新人做生化实验，也让大批毫无技术背景的 60–70 岁银发族开始在日常自然使用个人助手，把 AI 的真实用户边界从开发者推向更广阔的普通大众。'
          ]
        },
        {
          num: '四',
          heading: '回到我自己的行动坐标',
          paragraphs: [
            '长期做宏观观察最大的意义，不是在纸上预测涨跌，而是看清时代往哪里走之后，知道自己该把精力押在什么地方。如果 2027 年数字世界的主线是“算力之后，模型走向平权、Agent 集群深入真实工作流、确定性工程守住准确度与信任边界”，那么个人创作者最值得做的，就是持续用 AI 武装自己，从真实而具体的日常摩擦出发，亲手打造小而扎实的产品。',
            '这也是我做这组软件作品的共同底层：用 AFR 5.0 在本地沉淀跨篇演进的产业真相（包括你此刻正在读的这份专题），用 ChainPulse · 链脉 把产业链认知拆解与全样本市场证伪打通并开源方法论，用 Threadline 把割裂在多款 AI 软件里的协作线程穿回原窗口闭环复核，用 WearWise 探索多模态 AI 如何在不打扰长期审美的前提下安静服务日常生活。未来我会继续保持观察，也继续动手创造。'
          ]
        }
      ],
      indicatorsTitle: '2027 领先验证指标清单（AI 应用与算力）',
      indicators: [
        { k: 'Agent 集群留存与结果计费', v: '关注编程之外的企业工作流中，百智能体集群与按结果/固定保费计费的真实续费与渗透，而非一次性尝鲜流量。' },
        { k: '企业路由降级后的净支出增速', v: '跟踪大企业将常规任务分流至小模型后，实际美元账单是否随调用量同步增长，验证行业能否向万亿美元 ARR 靠近。' },
        { k: '算力供需温度计与信用利差', v: '同步跟踪北美机房空置率、旧卡及推理算力租价、大厂自用缺口与中小算力主体表外融资链条，核验硬件周期是否由推理接棒。' },
        { k: '国产开源与非 GPU 规模落地', v: '观察国产开源模型在复杂长链路推理上的代际追赶，以及在昇腾等自主硬件上的规模化训练与推理部署进展。' },
        { k: '存量系统“数字灵巧手”周留存', v: '验证连续有状态 GUI 操控与实时全双工音视频指导，在企业办公、实验作业及非技术大众中的真实周留存与完单率。' },
        { k: '光通信、液冷与新型电网底座兑现', v: '跟踪新一代通信网建设、智算液冷批量交付，以及构网型储能与固态变压器（SST）在智算电力侧的落地进度。' }
      ],
      disclaimer: '数据截点：2026 年 12 月 22 日 · 由本机 Atom Flow Research 5.0（AFR）跨篇检索 264 篇归档资料（125 篇 5.0 签发材料 + 139 篇历史原文，覆盖兴业证券 2027 年度策略会、摩根大通《伊卡洛斯档案》、拾象 Best Ideas 讨论纪要、他山之石闭门会及工信部新一代通信网规划等）综合整理。文中引述的机构预测与行业估算均保留原始统计边界，仅作为个人宏观研究与作品实践展示，不构成任何投资建议。',
      nextTopicId: 'embodied',
      nextTopicLabel: '继续阅读专题二：物理 AI 的 2027 →'
    },
    {
      id: 'embodied',
      tabEyebrow: '专题 02 · 物理 AI 与具身智能',
      tabTitle: '物理 AI 的 2027：具身智能与四大工程硬关',
      kicker: '2027 MONOGRAPH 02 · PHYSICAL & EMBODIED AI · AFR 5.0 跨篇综合',
      title: '物理 AI 的 2027：具身智能与四大工程硬关',
      meta: '顾丁阁 · 2026 年 12 月 · AFR 5.0 知识库综合（264 篇归档资料 · 具身智能三主题 94 条事件 · 16 只读 MCP 检索）',
      badge: 'BUILT WITH AFR 5.0 · 具身智能三主题 94 条事件合成',
      toolNote: '这份专题同样由我独立研发的本地研究知识库 Atom Flow Research 5.0（AFR）跨篇合成——聚焦 AFR 中具身智能技术投入、核心零部件与现场部署三大活主题，并与 ChainPulse 的具身智能开源产业链样板相互印证。2027 年的具身智能正处在从实验室演示迈向真实环境交付的临界点，核心考题集中在三件事：可复制的大脑泛化范式、万台级量产的工程收敛，以及能完成安全认证与数据回流的第一批真实场景入口。',
      theses: [
        {
          tag: '01 · 临界点与产业节奏',
          title: '逼近“GPT 时刻”，2027 从发布惊艳转向工程大考',
          summary: '2026 年大模型厂商集体下场造机器人，特斯拉锚定 Optimus 2027Q4 量产、九部门印发百项国标规划；行业正从舞台演示走向泛化能力与可靠交付的工程大考。',
          refLabel: '对应工具 · AFR 5.0 研报库 →',
          refWorkId: 0
        },
        {
          tag: '02 · 大脑泛化核心分歧',
          title: '千万小时真机数据飞轮 vs 纯仿真强化学习破壁',
          summary: '下一代具身预训练数据需求近 1,970 万小时，海外大厂正加码采购真机硬件；但慢思考基模直控刚体与 MIT PEAR 纯仿真 60% 零样本成功率，正在重估整机壁垒归属。',
          refLabel: '方法论框架 · ChainPulse 产业链演进 →',
          refWorkId: 1
        },
        {
          tag: '03 · 四大硬关与利润分布',
          title: '决胜上游 40%–70% 高毛利卡口与实景数据闭环',
          summary: '灵巧手、丝杠、六维力与视触觉零漂移良率、300Wh/kg+ 专用固态电芯与 3 年质保决定万台放量；利润更容易沉淀在上游瓶颈部件与掌握现场验证闭环的运营两端。',
          refLabel: '对应样板 · ChainPulse 具身智能链 ↗',
          refUrl: 'https://dinggegu-dot.github.io/chainpulse/'
        }
      ],
      sections: [
        {
          num: '一',
          heading: '走出屏幕：2027，物理 AI 逼近“GPT 时刻”',
          paragraphs: [
            '如果说过去两年 AI 改写的是屏幕里的数字世界，那么 2026–2027 年最令人兴奋的跃迁，是 AI 正在获得进入物理世界的身体。从 AFR 追踪的时间线看，2026 年底的产业节奏已明显提速：这一年是大模型厂商集体下场布局机器人的元年，国内在 11 月底密集发布 WALL-OSS-1.0（将动作数据前置进预训练）、WorldGPT 与 EngineAI-BFM 等具身基础模型，海外亦在通用大模型延伸控制、VLA（视觉-语言-动作）与世界模型多条技术路线上同步推进。',
            '2026 年 12 月，宇树科技王兴兴直言具身智能的“GPT 时刻”已基本接近临界点、2027 年大概率会带来惊喜；全球侧，特斯拉 2026 年度股东大会给出 Optimus 于 2027Q4 规模化生产与弗里蒙特工厂百万台年产能目标，三星与 LG 亦宣布在 CES 2027 集中亮相双足人形原型；政策侧，工信部等九部门印发《国家人形机器人产业标准体系建设指南（2026 版）》，提出到 2028 年完成至少 100 项关键标准制定。资本市场对整车企业的估值逻辑也开始分化——能否将三电、精密制造与物理验证体系平稳溢出至 Robotaxi 与人形机器人，正在成为新的分水岭。'
          ]
        },
        {
          num: '二',
          heading: '大脑的路线分歧：千万小时真机数据飞轮，还是纯仿真强化学习？',
          paragraphs: [
            '决定具身智能能否跨过“GPT 时刻”的第一道分水岭，在于大脑的训练范式与数据来源。AFR 知识库在 2026 年底记录了一组极具张力的技术分歧。主张“真机数据飞轮”的一派认为，物理世界的接触力、摩擦力与形变反馈无法单靠互联网视频补齐：鹏华基金买方交流纪要指出，下一代机器人任务的数据需求接近 1,970 万小时，而现阶段用于预训练的仅有约 240 万小时，部署端能否率先跑通数万台真机数据回流、叠加强化学习后训练，是整机厂建立护城河的关键；拾象 12 月纪要同样观察到，美国头部大模型实验室近期正加大真机硬件与数据采购力度，由于第一视角视频已基本买完且缺乏物理力反馈、Sim-to-Real 标定仍需真机支撑，加之美国本土缺乏高可靠低成本灵巧手，短期大概率仍绕不开亚洲的灵巧手与机械臂制造供应链。',
            '然而 2026 年 12 月同期出现的另一组实验结果，正在直接冲击“非真机数据不可”的前提。拾象纪要记录，已有未具名团队实测将通用慢思考基模直接接入机器人本体，即可迅速习得低频刚体控制并直接对齐语言空间，正在改写传统主打底层运动控制（System 1）公司的竞争位置；更具标志性的是 MIT HAN Lab 开源的 PEAR 研究——基于几乎不含真机或第一视角机器人数据的开源基模，仅靠纯仿真课程强化学习，就在双臂机器人上将零样本成功率从 0% 拉升至 60.0%。',
            '这场路线之争对产业格局的推论非常深刻。如果真机数据仍是不可替代的稀缺壁垒，率先完成大批量现场部署的头部整机厂将享受极强的数据复利；但倘若强基模叠加纯仿真强化学习快速打通跨本体泛化，用户就能按便宜耐用随时切换硬件本体，缺乏现场闭环的纯整机组装厂在 2027 年放量期极易陷入残酷的制造业同质化价格战。'
          ]
        },
        {
          num: '三',
          heading: '从样机到万台量产：四大工程硬关与产业链利润锚点',
          paragraphs: [
            '从实验室样机走向规模量产，具身智能必须一步步闯过制造、良率与成本的物理硬关。跨篇产业链证据高度一致指向一条规律：上游核心零部件的技术壁垒与毛利率显著高于整机（行业研究估算核心部件毛利率约 40%–70%，整机约 10%–20%）。2027 年行业能否从实验室演示跨向万台级（乃至买方乐观情景讨论的 20 万至 30 万台）稳定放量，取决于能否依次跨过四道工程硬关：',
            '① 灵巧手与精密执行器的批量化：灵巧手约占整机价值三成，行星滚柱丝杠、精密减速器、轴承与关节模组正从样机验证走向产线备货；具备精密制造、规模化生产与客户协同开发能力的汽车零部件企业，正把既有产线积累顺畅延伸至机器人产业链。② 未经规模检验的新型感知硬件良率：鹏华基金纪要特别提示，相比端侧已经成熟出货的 SoC，六维力传感器、视触觉与电子皮肤等新型硬件此前从未成熟大批量交付给客户，万只级一致性良率与零漂移可靠性将是 2027 年最容易暴露交付风险的卡口。③ 高能量密度专用电池与协同散热：机器人在紧凑机身内同时面临高倍率持续放电、快充循环与电机关节热管理约束，当前 300–430Wh/kg 级半固态/全固态机器人专用电芯已现头部客户送样、产线建设与小批量测试交付，但轻量化与整机热管理架构收敛仍是首要物理卡口。④ 成本曲线与 3 年质保寿命大考：只有把单机采购与运维成本压到工业与商业客户算得过账的区间，规模化放量才会真正具备可持续性。',
            '放在中国制造业的宏大纵深里看，智能电动汽车过去十年沉淀下来的三电系统、传感视觉、精密装配与规模降本体系，正自然成为通往物理 AI 的产业桥梁。这也意味着，在整机格局尚未完全落定之前，卡住上游高壁垒核心零部件的供应环节，拥有更清晰的技术护城河与利润确定性。'
          ]
        },
        {
          num: '四',
          heading: '真实世界的验证阶梯：先建标准与数据闭环，再谈规模放量',
          paragraphs: [
            '从实验室走到真实世界稳定运行，行业不会一夜之间跳进普通家庭，而是遵循“先建标准与安全验证接口，再分场景梯次验证”的务实路径。工信部与国务院国资委 2026 年度专项行动明确部署工业、特种与服务真实场景的实景实训空间建设与真机数据积累，同步推进整机安全认证、数据集规范与全链条检验检测，目标形成百个以上高价值应用场景和万台级规模落地能力。这释放的信号非常明确：2027 年首批机器人进入真实工作场地，首要使命是完成安全验证、打磨可靠性并回流高质量物理数据，而不是指望首批几千台样机立刻跑出消费电子级的暴利模型。',
            '在具体场景排序上，库内多空观点共同勾勒出清晰的三级验证阶梯。乐观视角（如鹏华基金等买方跟踪）认为，落地将沿“工厂产线固定工位、招工难特种岗位与能源/算力设施结构化巡检 → 药店、超市、机场、博物馆等公共商业场景（如银河通用等厂商已切入药店与商超试点）→ 2027 年前后探索家庭陪伴型早期拐点”逐级推进；地方场景清单叠加“租赁 + 商业责任险”的机制，正把买方沉重的一次性采购风险拆成可按期核算的试用支出，显著降低早期验证门槛。谨慎视角则强调，2027 年行业整体仍以小批量试点验证为主，复杂非标服务与家庭场景在安全认证、责任界定和投入产出比上尚需时间磨合。',
            '回到我自己的研究与工程观察，持续追踪具身智能让我更加确信：一项前沿技术能否真正走出主题催化，最终要看它能否通过物理约束、产线良率与真实场景数据的严苛检验。这也是我在 ChainPulse · 链脉 中专门开源具身智能脱敏产业链样板、坚持按上游性能瓶颈与 L1–L5 产线实锤（而非概念标签）追踪每一环演进的原因。2027 年，我会继续沿着下面六项客观路标，持续核验物理 AI 走向真实世界的真实进度。'
          ]
        }
      ],
      indicatorsTitle: '2027 领先验证指标清单（物理 AI 与具身智能）',
      indicators: [
        { k: '整机量产兑现度（剔除演示样机）', v: '核验特斯拉 Optimus 2027Q4 及国内头部人形机器人厂商，从展会试点样机向万台级真实商业交付的兑现节奏。' },
        { k: '大脑泛化边界：纯仿真 vs 真机飞轮', v: '追踪纯仿真强化学习（如 PEAR 类路线）在柔性物体与精密装配上的成功率上限，并同步对照海外头部实验室真机硬件采购节奏。' },
        { k: '灵巧手与丝杠首次大批量定点', v: '跟踪占整机价值约三成的灵巧手与行星滚柱丝杠获得明确量产订单、从送样验证转向稳定收入贡献的节点。' },
        { k: '六维力、视触觉与电子皮肤零漂移良率', v: '重点核查此前从未大规模交付的新型感知硬件，在万只级产线爬坡中的一致性良率与寿命稳定性。' },
        { k: '300Wh/kg+ 专用固态电芯与散热收敛', v: '关注高能量密度机器人专用电芯从送样测试迈向批量装机的进度，以及整机续航、快充与关节热管理架构的工程定型。' },
        { k: '实景实训认证与“租赁 + 保险”续约率', v: '观察百个高价值实景实训空间的安全认证与数据沉淀进展，以及工厂、药店与商超试点中租赁模式的真实续约与回款表现。' }
      ],
      disclaimer: '数据截点：2026 年 12 月 22 日 · 由本机 Atom Flow Research 5.0（AFR）跨篇检索 264 篇归档资料（重点覆盖具身智能技术投入、核心零部件与现场部署三大主题，来源包括鹏华基金机器人板块交流纪要、拾象 Best Ideas 讨论纪要、MIT HAN Lab PEAR 开源报告、方正/浙商证券研报、特斯拉 2026 股东大会公开纪要、电池与机器人协同核验研究及工信部等九部门人形机器人标准体系文件等）综合整理。文中引述的机构预测与行业估算均保留原始统计边界，仅作为个人产业研究与作品实践展示，不构成任何投资建议。',
      nextTopicId: 'ai',
      nextTopicLabel: '切换到专题一：算力之后 →'
    }
  ];

  const macroOutlook2027 = macroOutlooks2027[0];

  return {
    works, photos, profile, macroOutlook2027, macroOutlooks2027,
    photoSrc, thumbSrc
  };
})();
