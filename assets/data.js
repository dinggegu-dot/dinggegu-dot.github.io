/* 四件产品和个人资料沿用主站定稿。收藏室共 21 张。 */
window.YUGUANG_DATA = (() => {
  const PHOTO_DIR = 'photos/';
  const THUMB_DIR = 'thumbs/';
  const ENV_DIR = 'env/';

  const photoSrc = id => `${PHOTO_DIR}DSCF${id}.JPG`;
  const thumbSrc = id => `${THUMB_DIR}DSCF${id}.jpg`;
  const envPhotoSrc = id => `${ENV_DIR}DSCF${id}.jpg`;
  const envProductSrc = slug => `${ENV_DIR}${slug}.jpg`;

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
  const localIds = new Set(photos.filter(p => p.local).map(p => p.id));

  const works = [
    {
      id: 0,
      kind: 'product',
      slug: 'afr',
      lead: '把跨主题的海量研报拆回最小完整话题，自动重组为可溯源的产业链白板。',
      title: 'Atom Flow Research 5.0',
      shortTitle: 'AFR 5.0',
      mobileTitle: 'Atom Flow Research 5.0',
      catLabel: '本地优先 AI 研报知识库',
      year: '2026',
      kicker: '01 / 本地优先 AI 研报知识库',
      gridMeta: '01 / 本地优先 AI 研报知识库 · 个人独立',
      roleChips: ['个人独立设计研发', '2026.09–12'],
      role: '个人独立设计研发 · 2026.09–12',
      cardCue: '开源项目详情 →',
      desc: '原文件夹统一归档，按最小完整话题跨篇重组产业发展链条，Obsidian 白板点卡直回原文。',
      mobileHook: '个人独立：打破单文档边界重组产业链，Obsidian 白板精准回链原文（233 篇 / 100 活主题）。',
      videoLead: '个人独立研发 · 打破单文档边界重组产业链，Obsidian 白板固定段号回链与护手写批注',
      hookQuestion: '海量研报与政策文件常单篇横跨多个研究主题，随着资料不断增多，按文件归档难以追踪持续演进的产业脉络。我独立设计了 AFR 5.0：统一原文件夹归档分类所有原件，打破单文档边界，以「最小完整话题与论述」拆解每份研报并自动重组为最新的产业发展链条，通过 Obsidian 白板呈现并保证每条信息精准回链原文。',
      cover: 'covers/afr-plate.png',
      mobileCover: 'covers/afr-plate-mobile.png',
      poster: 'covers/afr-poster-v2.jpg',
      loop: 'media/afr-loop.mp4',
      loopSegments: [[0, 11.0], [2.0, 21.6], [4.1, 29.4], [6.1, 35.4]],
      film: 'media/afr-showcase.mp4',
      videoKind: '实机录屏',
      duration: '52s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/atom-flow-research-public',
      repoLabel: 'github.com/dinggegu-dot/atom-flow-research-public',
      craftNote: '由 Python 确定性计算卡片坐标与同链低饱和着墨，让单篇拆解与跨篇时间线安静易读。',
      roleSummary: '个人独立完成全栈架构与日常运行：原件归档、固定段号、最小完整话题重组、Obsidian 白板布局引擎与 16 个只读 MCP；原件留本机，AI 语义研读须经授权调用外部模型。',
      verifySummary: 'MIT 开源源码与 52 秒真实 Obsidian 脱敏录屏，直接看白板拆解与原文回链：',
      verifyActions: [
        { code: '00:19', label: '看单篇白板多列展开', seekSec: 18.5, chapterIdx: 1 },
        { code: '00:35', label: '回到研报原文第 11 段', seekSec: 35.4, chapterIdx: 3 }
      ],
      decisionHeading: '为什么要打破单文档边界按“最小完整话题”重组，并把准确度与布局交回代码',
      tradeoff: {
        decision: '痛点在于一份研报往往横跨多条产业链，只做单篇摘要无法观察趋势演进。因此把职责彻底切开：模型专注语义研判、拆分「最小完整话题与论述」并梳理跨篇分歧；Python 确定性代码兜底原文件夹归档、文档解析、刻入固定段落锚点（#^eN）、计算 Obsidian 白板坐标与跨篇引文按 ID 原文回填——确保白板文字零篡改，后续重排不调模型且检出手写修改即停手保护。',
        cost: '放弃云端多人实时协作，也不让模型替纯扫描图片硬编正文（扫描件直接标为需外部文字识别）；复杂跨页合并表格仍可能存在抽取偏差，已手写批注的白板在重排时会直接停手保护（需人工确认后再更新），口径冲突稿件进入人工复核清单；此外 AI 语义提炼须经本机 0600 授权清单放行后外发文本，并非全流程离线。'
      },
      howHeading: '从统一原文件夹归档、话题跨篇重组到 Obsidian 白板回链，系统如何分工',
      essence: [
        {
          title: '统一原文件夹归档 + 打破单文档边界（痛点与机制）',
          detail: 'PDF、Word、Markdown 放入桌面统一原文件夹后自动去重归档并还原双栏与表格，由 Python 逐段刻入固定段号（^eN）；再以「最小完整话题与论述」为基本单位拆解每份研报，自动重组进持续更新的 6 领域 22 分类产业发展链条。'
        },
        {
          title: 'Obsidian 白板呈现与多层信息准确度保障（呈现与可信）',
          detail: '通过 Obsidian 白板呈现「单篇多列拆解」与「跨篇按月时间线」；单篇落盘前由代码比对引文原文、核对关键数字并经第二轮模型独立校读，跨篇整理时模型只交观点编号、由程序从固定原文回填引文，点卡沿 #^eN 直回原段且重排时严格保护手写批注。'
        },
        {
          title: '模型与代码清晰解耦 + 16 只读 MCP 查库（技术框架与规模）',
          detail: '大模型只做语义理解与观点提炼，Python 确定性代码负责解析、锚点、白板坐标、无模型重排及本地 SQLite FTS5 中文分词检索；向外开放 16 个只读 MCP 工具供其他 AI 助手安全查库（禁写笔记），本机已稳定运行 233 篇研报与 100 个活主题。'
        }
      ],
      deepDive: [
        '本地检索引擎与 5.0 演进：基于本地 SQLite FTS5 全文索引（.afr/search-index.sqlite），自定义中文二元组/单字切分与中英文实体别名表（如自动联动“英伟达 / NVIDIA”），16 个只读工具按文章、知识主题、研究问题与脱敏研报观点信号分组并供下游金融研究中枢日常参考。5.0 历经五次架构演进（从早期单篇摘要、SQLite 索引、跨篇策展到双运行时与统一白板），2026.09–12 为 5.0 重构与日常运行期。',
        '目录细则、授权与无模型重排：文件投放后等待 2 秒写入稳定再按 SHA-256 去重，经 PyMuPDF / python-docx 还原双栏与表格。三入口四层目录为 AFR 阅读首页.canvas，以及资料档案/（总览 → 6 领域 → 单篇目录 → 固定原文.md / 完整阅读 / 文章白板）与知识总结/（总白板 → 22 分类 → 议题主白板 → 单列纵线论述）。固定原文每段段尾刻 ^eN 编号、白板卡片按 #^eN 回链（如 ^e11 / #^e11）；跨篇整理模型仅提交观点编号（viewpoint_id），纯扫描件标记 requires_ocr；本机授权清单采用 0600 仅当前用户可读写权限，未授权文件仅做本机收录与检索；refresh-views 重排白板不调模型，先比对文件哈希与人工编辑记录，若检测到手写改动直接报错停手（user_edit_conflict）保留原文件不覆写。'
      ],
      listProof: '个人独立 · 233 篇研报 / 100 活主题 · 16 只读 MCP',
      metrics: [
        { k: '本机日常整理规模', v: '233 篇 / 100 活主题', scope: '94 篇 5.0 新处理 + 139 篇历史导入（均含固定原文与索引）· 6 领域 22 分类' },
        { k: '只读 MCP 检索接口', v: '16 个只读工具', scope: '基于本地 SQLite FTS5 中文分词索引，供外部 AI 安全查库且禁写笔记' },
        { k: '离线单元测试', v: '238 项通过', scope: '覆盖收录、锚点、白板布局与只读接口（不代表语义抽取零误差）' }
      ],
      chapters: [
        { t: 9.0, code: '00:09', label: '桌面研报归档与三入口目录' },
        { t: 18.5, code: '00:19', label: '单篇白板多列分支展开' },
        { t: 25.8, code: '00:26', label: '跨月主题两列观点对照' },
        { t: 35.4, code: '00:35', label: '点论点卡回到原文第 11 段' }
      ],
      links: [
        { label: '查看源码 (GitHub · MIT) ↗', href: 'https://github.com/dinggegu-dot/atom-flow-research-public', external: true, primary: true },
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true }
      ]
    },
    {
      id: 1,
      kind: 'product',
      slug: 'trading',
      lead: '把退市股放回样本，再看回测结果差多少。',
      title: '金融研究中枢 v6.2',
      shortTitle: '金融研究中枢 v6.2',
      mobileTitle: '金融研究中枢 v6.2',
      catLabel: '量化回测工作台',
      year: '2026',
      kicker: '02 / 量化回测工作台',
      gridMeta: '02 / 量化回测工作台 · 个人独立',
      roleChips: ['个人独立研发', '2026.10–12'],
      role: '个人独立研发 · 2026.10–12',
      cardCue: '闭源实录详情 →',
      desc: '把含退市股的 5,191 只 A 股放回回测，对照查出人工选池的虚高水分。',
      mobileHook: '个人独立：含退市 5,191 股对照选池，核心代码闭源。',
      videoLead: '个人独立研发（核心未公开） · 5,191 股含退市全样本对照人工选池，严苛门禁 0/9 放行',
      hookQuestion: '面向个人量化研究者的策略证伪：只拿事后存续股做回测容易虚高。我独立搭了本地 A 股回测台：同策略 896 日已扣成本，从精选 130 股放进含退市 5,191 股后，区间净收益由 +21.33% 降至 +2.79%（绝非投资收益）；回测全由确定性 Python/NumPy 执行，不让模型猜涨跌。',
      cover: 'covers/trading-plate.png',
      mobileCover: 'covers/trading-plate-mobile.png',
      poster: 'covers/trading-poster-v2.jpg',
      loop: 'media/trading-loop.mp4',
      loopSegments: [[0, 6.4], [2.0, 16.4], [4.0, 25.5], [6.0, 31.0]],
      film: 'media/trading-showcase.mp4',
      videoKind: '实机录屏',
      duration: '48s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot',
      repoLabel: '核心代码与本机授权行情库未公开，仅公开脱敏实录与本页完整口径',
      isPrivateWorkbench: true,
      craftNote: '表格排版与深海暮蓝层级对照，把全样本实证、行业轮动与期权合约收进安静的一屏。',
      roleSummary: '个人独立完成行情与公告日财报对齐、回测引擎、六道反过拟合门禁与日常研究台；因含私有选股因子并直连本机付费 Tushare 行情库，核心代码暂未公开。',
      verifySummary: '48s 脱敏录屏（零持仓；片内“Unbiased/七道门”系旧称，次日录 897 日）：',
      verifyActions: [
        { code: '00:06', label: '看 5,191 股淘汰表', seekSec: 5.5, chapterIdx: 0 },
        { code: '00:30', label: '看沪深 300 期权', seekSec: 29.6, chapterIdx: 3 }
      ],
      decisionHeading: '为什么先对照 5,191 只股票，宁愿把纸面好看的策略直接淘汰',
      tradeoff: {
        decision: '用同一套轮动组合策略（下称 L2R|P3，同仓位控制、已扣双边交易成本与 T+1 开盘成交）对照 2023-04-07 至 2026-12-16（896 交易日）：在事后精选 130 股池上区间净收益达 +21.33%（风险收益比即夏普 +0.42），放进 5,191 只剔除当前风险警示（非 ST）股票（含 153 只退市股按最后交易日收盘价折价 20%、即八折清算）后仅剩 +2.79%（夏普 -0.10），相差 18.54 个百分点——用来揭露选池与幸存者复合水分，绝非投资收益。',
        cost: '矩阵预计算配日频 T+1 撮合虽将单次仿真压到百毫秒级，但牺牲了盘中分时撮合精度；9 套候选策略经过六道反过拟合硬门（共七项检验，末关同时卡两项）后，0 套直接进入模拟实盘（影子实盘）、2 套留作观察、7 套直接淘汰；目前仍保留 3 项已知数据局限（如仅按当前截面剔除 ST 股、缺历史逐日戴帽/摘帽表，因此正文不再称“无偏”）。'
      },
      howHeading: '从公告日财报、六道硬门检验到日常研究台，系统如何运转',
      essence: [
        {
          title: '含退市全样本与公告日财报对齐（输入）',
          detail: '本机 SQLite / Parquet 库收录 5,191 只非 ST A 股（含 153 只已退市股）与 76,144 条季度财报，严格按真实公告日（ann_date <= 交易日）送入回测，防止提前使用尚未披露的财务数据（防前视）。'
        },
        {
          title: '矩阵预计算 + 逐日撮合 + 六道硬门七项检验（处理）',
          detail: '先用 NumPy 二维矩阵预计算全市场指标与公告日财报信号，再逐日模拟买卖、仓位控制、止损与涨跌停约束（已扣佣金、印花税与成交滑点，合计买 0.13% / 卖 0.18%；退市股按退市前最后交易日收盘价再折价 20% 清算）。候选策略先逐一去掉单个选股条件核验是否真有用，再依次卡过六道反过拟合硬门：含退市与财报公告日防提前用未来数据、跑赢双基准、最大回撤 ≤ 12%、邻近参数同样稳健、防时间泄露的交叉验证，以及高置信统计检验与千次随机选股对比（具体门槛与耗时见下方展开）。'
        },
        {
          title: '淘汰裁决与同台日常研究模块（输出与联动）',
          detail: '回测引擎输出放行 / 观察 / 淘汰裁决（当前 0/9 直接放行，绝不自动改实盘权重）；同台另集成日常投研视图——接入上游 AFR 研报工具的行业逻辑信号供人工辅助研判（不写入历史回测引擎，避免文本前视偏差），并整合 134 个申万行业资金轮动台账、24 册交易方法证伪清单与 510300（沪深 300 ETF）期权归档合约表。'
        }
      ],
      deepDive: [
        '18.54 pp 归因边界与天数说明：该差值混杂了“人工事后选池”与“退市幸存者”复合因素（未另拆不含退市全池单独归因），绝不能全部归因于退市股；退市按退市前最后交易日收盘价折价 20% 强制清算属于偏宽松的统一近似（真实退市跌幅往往更大）。选池对照截至 2026-12-16（896 交易日），实机界面录于次日 12-17（897 交易日）。',
        '保留的 3 项数据局限与版本演进：(1) ST 标记取自当前截面，缺历史逐日戴帽/摘帽时间表（仍含反向剔除后期戴帽输家的残余 ST 前视局限）；(2) 历史逐日市净率/市盈率未落盘，估值因子未纳入本轮；(3) 2025-05-07 前缺宽基 ETF 份额，以沪深 300 趋势与全市场宽度近似替代，且 3.7 年跨度偏短。2026.10–12 个人连续完成 6 轮架构重构迭代至 v6.2。',
        '策略规则与门禁 P1–P4：L2R|P3 采用止跌转强或突破回踩入场并配 15%–75% 动态总仓阀门，复用预计算矩阵下单次组合逐日仿真耗时 12–101 毫秒。门禁前四关：P1 含退市与公告日防前视；P2 交易 ≥ 40 笔且跑赢沪深 300 与同仓位等权双基准；P3 最大回撤 ≤ 12%；P4 3×3 止损（6.5/8/10%）× 持仓槽（4/5/7）邻域高原且 ≥ 60% 格点夏普 > 0。',
        '过拟合检验（P5–P6）与自动化单测：P5 采用 15 组切分 Purged CPCV（6 折取 2 组合、构成 5 条完整样本外路径，清洗与隔离窗各 21 交易日），要求过拟合概率 PBO < 0.35 且样本外夏普中位数 > 0；P6 同时卡两项——多重检验修正夏普置信概率 DSR ≥ 0.95（按实际总试验数惩罚）及 1,000 次随机选股置换检验（同实际仓位暴露的年化与夏普、同总仓阀门上限随机选股夏普三项均 p < 0.05）。回测内核 159 项自动化单测 + v6.2 新增 19 项运维稳定性单测（并发抢锁与 Mac 休眠午间 DNS 断连 4 次指数退避）全部通过。'
      ],
      listProof: '个人独立 · 事后选池较全样本高出 18.54 个百分点',
      metrics: [
        { k: '同策略复合选池偏差', v: '+18.54 pp', scope: 'L2R|P3 · 896 交易日：事后 130 股 +21.33% vs 5,191 股含退市 +2.79%（非收益）' },
        { k: '六道硬门（七项检验）', v: '0 / 9 放行', scope: '9 套候选中 0 套直入影子实盘、2 套观察、7 套标记淘汰' },
        { k: '回测内核与稳定性测试', v: '159 + 19 单测', scope: '159 项防前视/撮合内核单测 + 19 项并发/断网稳定性单测通过' }
      ],
      chapters: [
        { t: 5.5, code: '00:06', label: '5,191 股回测与门禁淘汰表' },
        { t: 15.2, code: '00:15', label: '134 行业轮动与因子实验板' },
        { t: 24.3, code: '00:24', label: '24 册方法条目与证伪条件' },
        { t: 29.6, code: '00:30', label: '510300 ETF 期权归档合约' }
      ],
      links: [
        { label: '个人简历（聚焦另三项公开项目 · PDF）↗', href: 'resume/顾丁阁_简历.pdf', external: true, primary: true }
      ],
      sideLinks: [
        { label: '个人简历 (PDF) ↗', href: 'resume/顾丁阁_简历.pdf', external: true, primary: true }
      ]
    },
    {
      id: 2,
      kind: 'product',
      slug: 'threadline',
      lead: '把割裂在多款 AI 软件里的对话线程，穿回同一条上下文与真相主线。',
      title: 'Threadline',
      shortTitle: 'Threadline',
      mobileTitle: 'Threadline',
      catLabel: '多软件原生 AI 协同总线',
      year: '2026',
      kicker: '03 / 多软件原生 AI 协同总线',
      gridMeta: '03 / 多软件原生 AI 协同总线 · 个人独立',
      roleChips: ['个人独立设计研发', '2026.11–12'],
      role: '个人独立设计研发 · 2026.11–12',
      cardCue: '开源项目与四图详解 →',
      desc: '零套壳直连 Antigravity、Codex、Claude Code 与 DeepSeek，支持多轮复核与并发盲审。',
      mobileHook: '个人独立：纯 Python 标准库 MCP 总线直连四软件，6 轮跨端同会话实机闭环（18/18 单测）。',
      videoLead: '个人独立研发 · 60fps 原窗口跨端互审、6 轮同会话复核、冻结盲审与 18/18 CI 实录',
      hookQuestion: '日常同时使用 Antigravity、Codex、Claude Code 与 DeepSeek Harness 时，各软件上下文彼此孤立、手写交接词繁琐，且改完难以在对方原会话继续复核；复盘早期网页工单壳后，我彻底摒弃第三方套壳 UI，以零依赖纯 Python 标准库 MCP 总线打造 Threadline，原生直连四款软件（并支持 harnesses.json 零代码扩展），用 11 项原语打通原地互审、原会话多轮复核、冻结快照并发盲审与隔离试改。',
      cover: 'covers/threadline-plate.png',
      mobileCover: 'covers/threadline-plate-mobile.png',
      poster: 'covers/threadline-poster-v2.jpg',
      loop: 'media/threadline-loop.mp4',
      loopSegments: [[0, 8.6], [2.0, 16.8], [4.0, 22.6], [6.0, 32.2]],
      film: 'media/threadline-showcase.mp4',
      videoKind: '动态交互演示',
      duration: '48s · 60fps',
      plates: [
        { code: '01 · ARCH', title: 'N×N 四软件原生直连架构全景', src: 'covers/threadline-architecture.png', seekSec: 5.4 },
        { code: '02 · FLOW', title: '6 轮原会话复核与冻结快照盲审', src: 'covers/threadline-multiturn-flow.png', seekSec: 15.2 },
        { code: '03 · STATE', title: '共享共识板、异步信箱与隔离', src: 'covers/threadline-shared-state.png', seekSec: 20.6 },
        { code: '04 · CODE', title: '模型智能与确定性代码职责边界', src: 'covers/threadline-ai-vs-code.png', seekSec: 30.5 }
      ],
      repoUrl: 'https://github.com/dinggegu-dot/threadline',
      repoLabel: 'github.com/dinggegu-dot/threadline',
      craftNote: '48 秒 60fps 动态演示全链路交互闭环，下方 4 张 2× Retina 莫兰迪纸墨图版拆解架构与代码边界。',
      relatedNoteId: 'craft-play',
      roleSummary: '个人独立从零设计实现 Threadline 纯 Python 标准库 MCP 协同总线、四引擎驱动与 4 张产品架构图（MIT 开源）；早期网页工单壳实验已完整归档至 archive/v1-workbench 分支。',
      verifySummary: 'MIT 开源（macOS-15 GitHub CI 绿灯），上方 48 秒视频演动态闭环，下方 4 张 2× 图可点开细读架构：',
      verifyActions: [
        { code: '00:15', label: '看 6 轮同会话复核归零', seekSec: 15.2, chapterIdx: 1 },
        { code: '00:21', label: '看冻结快照并发盲审', seekSec: 20.6, chapterIdx: 2 }
      ],
      decisionHeading: '为什么要彻底舍弃网页工单壳，重构为零套壳多软件原生 MCP 总线',
      tradeoff: {
        decision: '复杂研发需求总是在“看结果→微调”中涌现的，早期独立网页外壳不仅破坏用户最顺手的原生桌面端手感，而且会随基础模型变强快速过时。Threadline 彻底做减法：不造第三方 UI、不买中转 API，直接基于标准 MCP JSON-RPC 2.0 挂载进各软件原生入口，做到 Return Here（原地拿结构化 P0/P1/P2 报告）+ Persist There（0600 私有账本全量留痕，随时切端接棒）。',
        cost: '强依赖本机 macOS 与已安装的原生 CLI 客户端（不支持云端托管）；部分引擎能力存在客观差异（例如本机 DeepSeek headless 需用户自配 API 密钥、第三方中转偶发 503 会在 peer_panel 中单端隔离报错而不拖垮全局），且严格遵循只读互审与按需隔离试改边界，不替用户在后台静默直接覆写主工作区。'
      },
      howHeading: '从零交接拉取上下文、原会话多轮复核到确定性安全护栏，系统如何分工',
      essence: [
        {
          title: '四软件原生直连 + harnesses.json 零代码扩展（痛点与核心机制）',
          detail: '内置支持 Antigravity、Codex、Claude Code 与 DeepSeek Harness，并通过声明式 harnesses.json 支持零改核心代码接入未来 CLI；提供 11 项 MCP 原语覆盖一键拉取对端上下文（peer_sync_context）、原地只读互审/优化（peer_audit / peer_optimize）、原会话多轮续聊（peer_reply）、冻结快照并发盲审（peer_panel）、硬约束共识板（peer_pin_memory）与隔离 Git Worktree 试改。'
        },
        {
          title: 'Return Here 原地呈现 × Persist There 跨端透明沉淀（交互与准确度）',
          detail: '发起审计或优化后，结构化 P0/P1/P2 报告与核验文件清单直接回到当前窗口呈现，无需来回复制；peer_panel 在并发派发前先冻结只读快照、剔除宿主自身并按“每引擎每文件至多 1 票”聚合热点，彻底杜绝跟风盲从；所有历史上下文自动脱敏并包裹防注入证据围栏。'
        },
        {
          title: '模型专注研判，纯 Python 标准库兜底直读与沙箱隔离（技术框架与实测）',
          detail: '各端模型只负责代码审计、方案优化与多轮辩论；零第三方依赖的纯 Python 标准库代码硬保障 SQLite WAL / JSONL / 多帧 Zstd 实时直读、Apple 开发者签名核验、macOS S2 Seatbelt 凭据与写权限互锁、规范化 Git 根严格隔离（严防未绑定嵌套独立子仓串读）及 0600 私有账本。'
        }
      ],
      deepDive: [
        '实机多轮闭环与全量 CI 验证：本机实测完成 antigravity → codex 同一原会话连续 6 轮跨端审计闭环（ex-704c9b0633ba 至 ex-202ae4df1dc1，codex exec resume 逐轮核验磁盘源码直至 resolution_status="resolved" 且 remaining_items=[]），以及 2 轮反向 codex → antigravity S2 Seatbelt 只读复核实测；scripts/check.py 18 项离线回归测试在本地与 GitHub Actions macOS-15 Runner 全部绿灯（覆盖 11 项工具 README/MCP 权限一致性、嵌套独立子仓隔离、自定义 CLI 强沙箱、310 条置顶防挤占与多帧 Zstd 解码）。',
        '四端挂载状态与历史归档：scripts/install_local_mcp.py 已在本机一键挂载并自动备份 Antigravity、Codex、Claude Code 与 DeepSeek Harness 四端配置；其中 Antigravity ↔ Codex 已完成双边实机闭环，Claude Code 与 DeepSeek 待外部中转/官方 API 凭证就绪即可并入并发盲审。早期双命令行工单台原型完整保留于 archive/v1-workbench 分支以记录真实产品演进。'
      ],
      listProof: '个人独立 · 四软件原生直连 · 6 轮同会话实机闭环 · 18/18 单测',
      metrics: [
        { k: '多软件直连与扩展', v: '4 内置 + 零代码扩展', scope: 'Antigravity / Codex / Claude Code / DeepSeek + harnesses.json 声明式扩展' },
        { k: '实机跨端多轮复核', v: '6 轮同会话闭环', scope: 'antigravity → codex 原会话连续 6 轮审计归零 + 2 轮反向 S2 沙箱实测' },
        { k: '离线回归与 GitHub CI', v: '18/18 全绿 (macOS-15)', scope: '纯 Python 标准库零依赖，覆盖跨仓隔离、强沙箱、Zstd 解码与权限一致' }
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
      lead: '今天只想换一件单品，不打乱整套，也不写脏长期审美。',
      title: 'WearWise',
      shortTitle: 'WearWise',
      mobileTitle: 'WearWise',
      catLabel: '多模态 AI 智能衣橱',
      year: '2026',
      kicker: '04 / 多模态 AI 智能衣橱',
      gridMeta: '04 / 多模态 AI 智能衣橱 · 7 人硕士课程团队负责人',
      roleChips: ['7 人课程团队负责人 · 12 轮迭代', '2026.11–12'],
      role: '7 人硕士课程团队负责人 · 12 轮迭代 · 2026.11–12',
      cardCue: '详情与免 Key 在线试玩 →',
      desc: '三层记忆隔离状态机配白底平铺依据，只换不满意的单品，免密钥在线试玩 12 件实拍衣橱。',
      mobileHook: '7 人团队负责人：三层记忆隔离 + 12 件实拍白底免 Key 在线试玩，只换一件不改长期喜好。',
      videoLead: '7 人课程团队负责人 · 12 件实拍白底胶囊衣橱与原照抠图实录 · 三层记忆隔离状态机',
      hookQuestion: '针对日常穿衣中“今天不想穿某件”极易触发整套重搭或写脏长期偏好的痛点，我作为 7 人硕士课程团队负责人主导定义三层记忆隔离状态机，并亲手交付免登录免密钥的在线完整体验版（预置 12 件实拍白底胶囊衣橱与 3 张生活原照白底抠图对照）——打开即可只换单品、核对搭配依据，而不破坏整套与长期审美。',
      cover: 'covers/wearwise-plate.png',
      mobileCover: 'covers/wearwise-plate-mobile.png',
      poster: 'covers/wearwise-poster-v2.jpg',
      loop: 'media/wearwise-loop.mp4',
      loopSegments: [[0, 5.5], [2.0, 15.4], [4.0, 25.4], [6.0, 31.9]],
      film: 'media/wearwise-showcase.mp4',
      videoKind: '实机录屏',
      duration: '48s · 60fps',
      repoUrl: 'https://github.com/dinggegu-dot/wearwise',
      repoLabel: 'github.com/dinggegu-dot/wearwise',
      liveUrl: 'https://dinggegu-dot.github.io/wearwise/',
      liveLabel: 'dinggegu-dot.github.io/wearwise',
      craftNote: '画报留白与单品白底平铺配搭配依据卡片，让局部换装与长期记忆来源清晰透明。',
      relatedNoteId: 'craft-space',
      roleSummary: '7 位港中深硕士同学协作完成 5 个页面（07 号同学专责独立验收）；我任负责人统筹 PRD、模块契约与 12 轮合入，亲手提交第 1 轮框架、第 11 轮跨模块修复与第 12 轮免密钥 GitHub Pages 在线版。',
      verifySummary: '点上方「免 Key 在线试玩 ↗」直达 12 件实拍衣橱完整体验（4 分钟云端全流程录屏见右侧链接）：',
      verifyActions: [
        { code: '00:05', label: '看实拍白底平铺与换鞋', seekSec: 5.5, chapterIdx: 0 },
        { code: '00:32', label: '看三源长期审美记忆闭环', seekSec: 31.9, chapterIdx: 3 }
      ],
      decisionHeading: '为什么要把“今天不想穿”和“长期喜好”拆成三层状态机，并用白底卡片交代依据',
      tradeoff: {
        decision: '把状态与记忆严格隔成三层：未提交筛选草稿（未点应用前不动当前搭配）、右侧单件冻结替换与次轮自动清空的本轮临时约束、以及可追溯删除的三源长期偏好（手填、灵感图归纳、带搭配快照的永久反馈）。同时采用单品白底平铺 + 搭配理由卡片确保透明可信，并双轨提供 12 件实拍衣橱免密钥静态试玩版。',
        cost: '需双轨维护本地规则引擎与云端模型接口；浏览器端白底抠图首次加载需下载权重并吃内存算力，低配或移动浏览器耗时较长（本机完整 Next.js 版可改走服务端抠图）；数据全存当前浏览器本地库（免登录免运维，但不支持跨设备同步）；自动识别新传衣物、拆解新参考图或开启云端 AI 推荐均需自填个人 OpenRouter 密钥，且产品只搭自有衣橱、不做电商导购。'
      },
      howHeading: '从三层记忆隔离、透明白底呈现到模型与前端确定性代码分工，系统如何运转',
      essence: [
        {
          title: '三层记忆隔离状态机：局部换件不污染长期偏好（痛点与机制）',
          detail: '未提交筛选草稿、单件冻结替换及次轮清空的本轮临时反馈、与“手填 / 灵感图归纳 / 带快照永久反馈”三源长期偏好各自落入独立状态表并经严格类型校验；单换上衣或鞋履时其余单品纹丝不动，天气或接口异常时保留当前搭配不被清空。'
        },
        {
          title: '单品白底平铺 + 搭配依据卡片：每条推荐可见可改（呈现与可信）',
          detail: '衣物上传后原图与白底图并排核对，识别不确定的属性如实标为“不确定”并允许手改；推荐结果以白底平铺配具体气温与条件依据卡片展示，所有长期记忆均标明来源并支持随时查看、编辑或删除。'
        },
        {
          title: '多模态模型研判 + Next.js/TS/ONNX 确定性兜底（技术框架与交付）',
          detail: '多模态模型专注视觉属性识别、参考图拆解与穿搭推荐；Next.js 16 / TypeScript 确定性执行 IndexedDB（Dexie）存储、三层状态流转、本地气温规则试搭与浏览器端 ONNX（BiRefNet Lite FP16）实时白底抠图，统筹 7 人 12 轮规范交付并上线免密钥 GitHub Pages 体验版。'
        }
      ],
      deepDive: [
        '7 位同学真实协作分工（仓库以 01–07 编号记录交接）：2 个月内按模块拆为 12 轮分支交付——02–06 分责数据层与偏好、我的衣橱、云端 AI 与灵感、穿搭推荐与反馈、首页，07 专责第 10/12 轮独立 Chrome 验收；本人（01）主导规范合入并亲手提交第 1 轮框架、第 11 轮跨模块集成修复（adf4d05，打通多页状态刷新与推荐恢复容错）及第 12 轮静态试搭版（b0e9757）与 12 件实拍白底胶囊衣橱升级。',
        '本地存储、浏览器端抠图与测试口径：数据均存于当前浏览器 IndexedDB（Dexie）。浏览器端白底抠图基于 onnxruntime-web 运行 BiRefNet Lite FP16（512×512 输入），优先 WebGPU，受限回落单线程 WASM（GitHub Pages 无 COOP/COEP 响应头，不启用多线程 WASM）；可选 OpenRouter 密钥仅存 sessionStorage，本机 Next.js 服务端代理与云端抠图需配 .env.local。全库回归用经 SHA-256 校验的本地权重，34 个测试文件共 255+ 项 Vitest 单测 + 65 项 Playwright Chrome 端到端通过（云端 AI 与天气使用模拟返回）。GitHub 公开仓库暂未指定开源许可证。'
      ],
      listProof: '7 人团队负责人 · 12 轮迭代 · 12 件实拍衣橱免 Key 在线试玩',
      metrics: [
        { k: '团队协作与个人代码', v: '7 位同学 · 12 轮', scope: '本人任负责人主导规范合入，并亲手提交第 1 / 11 / 12 轮关键代码' },
        { k: '免密钥在线体验', v: '12 件实拍白底衣橱', scope: '预置 12 件实拍单品与 3 张生活原照抠图对照；自传新衣云端识别需自填密钥' },
        { k: '自动化回归检查', v: '255+ 单测 + 65 端到端', scope: '34 个 Vitest 测试文件与 Chrome 端到端通过（云端 AI 与天气测例使用模拟返回）' }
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
        { label: '观看 4 分钟完整云端 AI 演示 ↗', href: 'https://dinggegu-dot.github.io/wearwise/demo/wearwise.mp4', external: true },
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

  const studioNotes = [
    {
      id: 'note-separation', num: 'NOTE 01 · 穿衣',
      title: '“今天不想穿裙子”，明天呢？',
      observation: '早上下雨，我想把裙子换成长裤。明天出太阳，我可能又想穿那条裙子。',
      decision: '我希望 AI 听懂“今天”这两个字，也别动我已经选好的上衣。',
      change: '在 WearWise 里，可以只换一件。这一次的要求和长期的喜好分开处理。',
      links: [{ label: '看平铺搭配与理由 · 00:25', workId: 3, seekSec: 25, chapterIdx: 2 }]
    },
    {
      id: 'note-reliability', num: 'NOTE 02 · 回放',
      title: '明明点了 00:30，怎么又从头开始？',
      observation: '做这个网站时，我点了演示的最后一章。按钮亮了，视频还在放片头。',
      decision: '按钮可以马上回应，章节的高亮要等画面真的到了再变。',
      change: '现在高亮跟着播放进度走。如果视频无法跳转，页面会说明原因。',
      links: [{ label: '看 Threadline 第四章 · 00:31', workId: 2, seekSec: 30.5, chapterIdx: 3 }]
    }
  ];

  const editComparisons = [
    {
      id: 'threadline', label: 'Threadline',
      beforeTitle: '早期第三方网页工单外壳',
      beforeItems: ['试图替多款 AI 统一建网页工作台，反而破坏各自原生客户端手感且随模型变强过时。'],
      afterTitle: '摒弃套壳 UI，四软件原会话直连互通',
      afterItems: ['留在最顺手的客户端里随时发问，改完直接接力对方原会话多轮复核。', '冻结快照并发盲审 + 纯 Python 标准库跨仓严隔离。']
    },
    {
      id: 'afr', label: 'AFR 5.0',
      beforeTitle: '按文件归档的单篇研报摘要',
      beforeItems: ['一份研报横跨多个主题，文件越多越难追踪产业演进链条。'],
      afterTitle: '按最小完整话题跨篇重组产业发展链条',
      afterItems: ['统一原文件夹归档，Obsidian 白板对照跨篇演进与分歧。', '点卡沿 #^eN 精准回原文，重排检出手写批注立即停手保护。']
    }
  ];

  const profile = {
    nameZh: '顾丁阁',
    nameEn: 'Dingge Gu',
    role: 'AI Builder & Photography',
    email: 'dinggegu@link.cuhk.edu.cn',
    phone: '13984316897',
    city: '深圳 Shenzhen',
    github: 'https://github.com/dinggegu-dot',
    wearwise: 'https://dinggegu-dot.github.io/wearwise/',
    bio: [
      '我是顾丁阁，现居深圳，香港中文大学（深圳）信息管理与商业分析硕士在读。',
      '我很喜欢 AI，也笃定它就是未来。平时热爱宏观与产业观察，越看越能真切感受到 AI 对智力生产力的推进才刚刚起势——先重塑写作、编程与信息整理，再通过 Agent 嵌入真实工作流，往前一步则是物理 AI 与具身智能走进产线和日常空间。因为相信时代会因此改变，我非常愿意拥抱 AI、用 AI 赋能自己，把日常思考直接做成每天真正在用的工具。',
      '我也喜欢摄影、色彩和艺术。在意画面的光线、秩序与留白，也在意界面松手那一刻的手感。所以我做的每一件东西，出发点都很简单——先让自己真正喜欢，也真正好用。'
    ],
    availability: '正在寻找 AI 产品 / AI Builder 方向实习机会（亦欢迎金融科技与商业分析交叉岗位），可全国线下到岗，也欢迎围绕 AI 与摄影交流。',
    chronology: [
      { year: '2026.09–至今', text: '香港中文大学（深圳）· 信息管理与商业分析硕士（全英文）' },
      { year: '2026.11–12', text: '独立设计研发多软件 AI 原生协同总线 Threadline（MIT）；带队 7 人交付智能衣橱 WearWise 并上线在线体验版' },
      { year: '2026.10–12', text: '独立搭建 A 股量化回测与策略证伪工作台（金融研究中枢 v6.2）' },
      { year: '2026.09–12', text: '独立研发本地优先 AI 研报知识库 Atom Flow Research 5.0（MIT）' },
      { year: '2022.09–2026.07', text: '西南财经大学 · 管理科学学士（GPA 3.67 / 5.0 · TOEFL 95）' }
    ],
    resumes: [
      {
        title: '个人简历（PDF）',
        sub: '单页版 · 教育背景、核心项目与开源主页',
        pdf: 'resume/顾丁阁_简历.pdf',
        preview: 'resume/顾丁阁_简历.pdf'
      }
    ]
  };

  const macroOutlook2027 = {
    kicker: '2027 MACRO & AI OUTLOOK · 由本机 AFR 5.0 知识库跨篇合成',
    title: '2027 宏观与 AI 产业展望：从智力生产力到物理 AI 与具身智能',
    meta: '顾丁阁 · 2026 年 12 月 · AFR 5.0 知识库综合（257 篇归档资料 · 100 活主题 · 16 只读 MCP 检索）',
    toolNote: '这份个人年度展望由我独立研发的本地研究知识库 Atom Flow Research 5.0（AFR）协助完成——通过只读 MCP 检索工具跨篇调取 2026 年 10–12 月归档的 257 篇研报、策略会纪要与产业资料（覆盖 100 个持续演进的活主题），按固定原文锚点梳理时间线与正反分歧，再结合我个人的宏观观察归纳成文。',
    theses: [
      {
        tag: '01 · 全球 AI 周期',
        title: '从硬件狂飙走向“应用检验与 Agent 落地”',
        summary: '大模型正从高溢价奢侈品转向高性价比公共品；2027 年真正的胜负手在于 AI Agent 能否在真实工作流中跑通规模化付费，同时需直面表外融资与缺爆款的阶段波动。'
      },
      {
        tag: '02 · 中国 AI 纵深',
        title: '开源普惠、全链推理协同与电力底座',
        summary: '在高端算力约束下，中国 AI 以开源与算法效率持续追赶，借低功耗推理与整链效率突围，并依托电网、光通信与制造业体量将智力生产力铺向实体产业。'
      },
      {
        tag: '03 · 物理 AI 与具身智能',
        title: '逼近“GPT 时刻”，但决胜在数据与良率硬关',
        summary: '2027 年人形机器人将从主题催化跨向工厂与公共场景试点验证；决定能否迈向万台量产的，是真机数据飞轮、灵巧手与传感器一致性良率、专用电池散热及成本寿命大考。'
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
          '这也是我做这组作品的共同底层：用 AFR 5.0 在本地沉淀跨篇演进的产业真相（包括你此刻正在读的这份展望），用 Threadline 把割裂在多款 AI 软件里的协作线程穿回主线，用 WearWise 探索多模态 AI 如何在不打扰长期审美的前提下安静服务日常生活。未来我会继续保持观察，也继续动手创造。'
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

  const lineage = [
    {cat:'停留', author:'濱田英明', work:'hideakihamada.com', url:'https://hideakihamada.com/',
     note:'我喜欢把鼠标停在左下角的片名上，看画面换掉，目录还在手边。于是我的胶卷也把前后两张留在视野里。'},
    {cat:'色彩', author:'奥山由之', work:'y-okuyama.com', url:'https://y-okuyama.com/',
     note:'看他的照片，我常常先注意到颜色之间的距离。做网页时，我会换几张冷暖不同的照片，看周围的白还合不合适。'},
    {cat:'颗粒', author:'FUJIFILM', work:'Classic Neg.', url:'https://www.fujifilm-x.com/en-gb/products/film-simulation/classic-neg/',
     note:'我喜欢富士胶片里偏青的暗部和柔和的亮部。做相册时，我把纸纹留在四周，保留照片里原有的细节。'},
    {cat:'手感', author:'Apple', work:'Designing Fluid Interfaces', url:'https://developer.apple.com/videos/play/wwdc2018/803/',
     note:'照片滑到一半，忽然想回头看上一张。这一刻，手指应该能立刻接住画面。'}
  ];

  const redlines = [
    ['先看见什么', '把标题遮住，照片里的光、研报里的分歧，还找得到吗？'],
    ['慢在哪里', '看一张照片可以停很久。按下按钮，有没有立刻得到回应？'],
    ['能否反悔', '放大一张照片再退回，能不能接着原来的位置往下看？'],
    ['谁来决定', 'AI 记住一个偏好之前，有没有分清这一次和每一次？'],
    ['换种方式呢', '关掉动画、放大文字、只用键盘，能否看完同一卷照片？']
  ];

  return {
    works, photos, profile, macroOutlook2027, lineage, redlines, studioNotes, editComparisons,
    photoSrc, thumbSrc, envPhotoSrc, envProductSrc
  };
})();
