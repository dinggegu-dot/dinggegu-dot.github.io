/* 四大 AI 产品完整工作流交互演示（竹尾棉纸视觉 × contact.js 闭式弹簧 × outcome.js 物理联动 × typography.css 排版角色） */
window.PortfolioSandboxes = (() => {
  const isEn = () => window.PortfolioI18n?.isEn?.() === true;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function switcher(host, selector, kit, drag = true) {
    const items = [...host.querySelectorAll(selector)];
    if (!kit || !items.length) return () => {};
    const group = items[0].parentElement;
    const selected = () => Math.max(0, items.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
    const rail = kit.rail(group, items, selected(), { drag, ink: drag, frequency: 34, radius: 4 });
    return () => rail.set(selected());
  }

  function setFace(btn, text) {
    if (!btn) return;
    const face = btn.querySelector('[data-face-label]') || btn.querySelector(':scope > [data-press-face]') || btn;
    if (face.textContent !== text) face.textContent = text;
  }

  function setFeelRole(btn, isPrimary) {
    if (!btn) return;
    btn.classList.toggle('primary', !!isPrimary);
    btn.setAttribute('data-feel', isPrimary ? 'solid' : 'quiet');
  }

  // 创建纯展示、脱离文档且无 ID 的轻量 SVG 副本供 MotionKit.outcome.flight 使用
  function makeFlightSvg(kind, accent = '#985032') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 44');
    svg.setAttribute('fill', 'none');
    if (kind === 'anchor') {
      svg.innerHTML = `<rect x="2" y="2" width="60" height="40" rx="5" fill="#fffaf1" stroke="${accent}" stroke-width="2.2"/><rect x="9" y="10" width="24" height="8" rx="2" fill="${accent}"/><path d="M9 26h44M9 33h32" stroke="#4a5e67" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (kind === 'radar') {
      svg.innerHTML = `<rect x="2" y="2" width="60" height="40" rx="5" fill="#fff5f2" stroke="#9a3412" stroke-width="2.2"/><circle cx="32" cy="22" r="12" stroke="#9a3412" stroke-width="2" stroke-dasharray="4 3"/><circle cx="32" cy="22" r="4.5" fill="#9a3412"/>`;
    } else if (kind === 'patch') {
      svg.innerHTML = `<rect x="2" y="2" width="60" height="40" rx="5" fill="#18242b" stroke="#0e7490" stroke-width="2.2"/><path d="M12 14h22M12 22h36M12 30h28" stroke="#8fd3e8" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (kind === 'jacket') {
      svg.setAttribute('viewBox', '0 0 100 86');
      svg.innerHTML = `<rect x="2" y="2" width="96" height="82" rx="6" fill="#fff" stroke="#0e7490" stroke-width="2"/><path d="M36 12 21 19 11 60l12 4 7-25-2 37h44l-2-37 7 25 12-4-10-41-15-7-14 9Z" fill="#5b738c" stroke="#2b3a4a" stroke-width="1.6"/>`;
    } else {
      svg.innerHTML = `<rect x="2" y="2" width="60" height="40" rx="5" fill="#fffaf1" stroke="${accent}" stroke-width="2"/><path d="M12 14h40M12 23h34M12 32h24" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    return svg;
  }

  /* =====================================================================
     1. Atom Flow Research 5.0 · 别名过滤 (fx.filter) + 跨月白板 + 锚点飞入原文 (fx.flight) + 批注保护
     ===================================================================== */
  function mountAFR(host, kit, fx, saved) {
    const en = isEn();
    const topics = en ? {
      compute: {
        tab: '2027 AI Compute Cycle',
        title: 'Topic Board: 2027 AI Inference & Hardware Cycle',
        aliases: [
          { q: 'NVIDIA / 英伟达 / NVDA', matched: ['e11', 'e24', 'e39', 'e47'], note: 'Bilingual alias expansion matched 4 cross-month views (no missed English ticker)' },
          { q: '1.6T Optical / 光互联', matched: ['e24', 'e52'], note: 'Phrase verification hit optical cluster upgrade evidence directly' },
          { q: 'Divergence / 分歧', matched: ['e39', 'e47'], note: 'Surfaces contested bear arguments & revisions side-by-side' }
        ],
        cards: [
          {
            id: 'e11', badge: '2026-10 · BASELINE', tone: 'muted', doc: '2027 Macro Strategy Briefing',
            title: 'Inference demand begins extending the hardware CapEx cycle',
            note: 'Condition: North American DC vacancy <1%; cloud CapEx shifts from training spikes to continuous inference.',
            prevId: 'e10', prevText: 'Macro team reviewed 2023–2026 cloud CapEx ratios across top four hyperscalers before isolating utilization signals.',
            src: 'Multiple strategy briefings show North American data-center vacancy has fallen below 1%, pushing hardware demand from one-off training bursts toward sustained 24/7 inference loads.',
            nextId: 'e12', nextText: 'Table reconstructed from PDF: North America DC Vacancy 0.9% | A100/H100 Lease YoY +4% | CapEx Mix: Inference 54%.'
          },
          {
            id: 'e24', badge: '2026-11 · CORROBORATED', tone: 'pass', doc: 'Hyperscaler Cloud Channel Check',
            title: '24/7 coding & research agents tighten internal GPU supply',
            note: 'Independent check: leading domestic cloud paused external GPU leasing to keep capacity for internal agents.',
            prevId: 'e23', prevText: 'Channel checks compared token consumption across chat apps versus autonomous coding workflows.',
            src: 'Corroborated by independent cloud briefings: 24/7 coding and research agents (NVIDIA & domestic clusters) lifted inference utilization enough that top vendors suspended external GPU rentals.',
            nextId: 'e25', nextText: 'Follow-up check required: verify whether enterprise routing to smaller models flattens total dollar spend.'
          },
          {
            id: 'e39', badge: '2026-12 · DIVERGENCE', tone: 'warn', doc: 'Closed-Door Industry Call',
            title: 'Counter-view: secondary GPU lease softness & SPV debt pressure',
            note: 'Bear constraint: secondary cluster rentals eased QoQ; off-balance-sheet SPVs need real app ARR to refinance.',
            prevId: 'e38', prevText: 'Panelists separated tier-1 hyperscaler internal demand from leveraged regional GPU leasing pools.',
            src: 'A closed-door call raises a sharp divergence: secondary NVIDIA cluster rental rates softened QoQ, and off-balance-sheet compute SPVs face refinancing scrutiny unless downstream application ARR scales.',
            nextId: 'e40', nextText: 'To verify in Q1 2027: compare hyperscaler CapEx guidance against secondary rental spreads.'
          },
          {
            id: 'e47', badge: '2026-12 · REVISION', tone: 'warn', doc: 'Inference Cost Benchmark Note',
            title: 'Condition revised: software engineering cuts non-NVIDIA porting to 3 days',
            note: 'Revises earlier monopoly assumption without erasing prior reports; competitive hardware narrows margins.',
            prevId: 'e46', prevText: 'Benchmark team tested inference tokens-per-dollar on MI455X and TPU7x clusters across 12 workloads.',
            src: 'Updated benchmark revises the hardware moat timeline: frontier coding agents cut porting latency for non-NVIDIA accelerators from 6–12 months down to 3 days, narrowing single-vendor inference premiums.',
            nextId: 'e48', nextText: 'Original Oct/Nov cards stay linked below for full audit trail.'
          }
        ],
        incoming: {
          id: 'e52', badge: '2026-12 · NEW FILING', tone: 'pass', doc: 'Optical Interconnect Supply Check',
          title: '1.6T optical transceiver orders enter batch delivery',
          note: 'Appended to timeline via deterministic viewpoint_id backfill; zero edits to prior anchors.',
          prevId: 'e51', prevText: 'Checked lead times on 224G SerDes backplanes and silicon-photonics laser wafers.',
          src: 'Late-December supply-chain tracking confirms 1.6T optical modules transitioning from qualification into batch delivery, corroborating ongoing inference cluster interconnect upgrades.',
          nextId: 'e53', nextText: 'Upstream watchpoint: InP laser chip and M8 low-Df resin lead times remain 12–18 months.'
        },
        handNote: 'My handwritten note: track Q1 hyperscaler CapEx vs secondary lease spread before assuming cycle extension.'
      },
      physical: {
        tab: 'Physical AI & Robotics',
        title: 'Topic Board: Embodied AI & Humanoid Mass Production',
        aliases: [
          { q: 'Physical AI / 具身智能 / Humanoid', matched: ['e14', 'e28', 'e41', 'e49'], note: 'Bilingual alias expansion links “Embodied AI”, “Physical AI” & “Humanoid” into one pack' },
          { q: 'Dexterous Hand / 灵巧手', matched: ['e28', 'e41'], note: 'Exact phrase check surfaces both margin pool & yield risk together' },
          { q: 'Solid-State Battery / 半固态电芯', matched: ['e55'], note: 'Newly ingested report becomes searchable immediately after filing' }
        ],
        cards: [
          {
            id: 'e14', badge: '2026-10 · BASELINE', tone: 'muted', doc: 'Embodied Foundation Model Review',
            title: 'Foundation models move humanoids from demos into factory pilots',
            note: 'Condition: structured industrial stations first; unstructured home scenes still distant.',
            prevId: 'e13', prevText: 'Reviewed 2026 VLA model releases across major US and Chinese robotics labs.',
            src: '2026 marks broad entry of foundation-model teams into Physical AI, moving humanoid units from exhibition halls into structured factory pilot lines and public commercial venues.',
            nextId: 'e15', nextText: 'Key validation gap: real-world continuous operating hours vs staged demo videos.'
          },
          {
            id: 'e28', badge: '2026-11 · CORROBORATED', tone: 'pass', doc: 'Buy-Side Robotics Supply Track',
            title: 'Upstream precision parts capture 40%–70% gross margin vs assembly',
            note: 'Value concentrates in dexterous hands (~30% BOM), planetary roller screws & 6-axis force sensors.',
            prevId: 'e27', prevText: 'Compared unit BOM breakdowns across three leading humanoid platforms.',
            src: 'Cross-supply-chain filings consistently confirm higher barriers upstream: dexterous hands, roller screws, and force sensors carry 40%–70% gross margins versus 10%–20% for body assembly.',
            nextId: 'e29', nextText: 'Table reconstructed from PDF: Dexterous Hand ~30% BOM | Actuators ~35% | Sensors & Power ~20%.'
          },
          {
            id: 'e41', badge: '2026-12 · DIVERGENCE', tone: 'warn', doc: 'Manufacturing Yield & Endurance Audit',
            title: 'Counter-view: 10k-unit scale gated by sensor yield & 3-year durability',
            note: 'Bear constraint: 6-axis & tactile sensors have never been mass-shipped at 10k zero-drift scale.',
            prevId: 'e40', prevText: 'Audited fatigue failure rates in micro-tendons and force-sensor drift after 1,000-hour runs.',
            src: 'Manufacturing audits temper near-term shipment forecasts: crossing from pilots to 10k-unit volume requires solving zero-drift yield in dexterous hands, 6-axis force sensors, and joint thermal limits.',
            nextId: 'e42', nextText: 'To verify: track actual 2027 commercial leasing renewals instead of prototype announcements.'
          },
          {
            id: 'e49', badge: '2026-12 · PROGRESS', tone: 'pass', doc: 'National Real-Scene Training Guidelines',
            title: 'Standards & leasing+insurance model lower early deployment friction',
            note: 'Policy & commercial milestone: 100+ real-scene training arenas targeted for safety certification.',
            prevId: 'e48', prevText: 'Compared upfront CapEx barriers against monthly leasing budgets in logistics & retail.',
            src: 'Joint industry guidelines target 100+ real-scene training arenas for safety certification and real-machine data collection, while “leasing + liability insurance” lowers customer trial friction.',
            nextId: 'e50', nextText: 'Watchpoint: distinguish government pilot subsidies from self-sustaining commercial renewals.'
          }
        ],
        incoming: {
          id: 'e55', badge: '2026-12 · NEW FILING', tone: 'pass', doc: 'High-Density Robotics Cell Update',
          title: '300Wh/kg semi-solid battery cells enter small-batch pilot trials',
          note: 'Appended with permanent anchor #^e55; thermal packaging remains flagged for verification.',
          prevId: 'e54', prevText: 'Evaluated runtime constraints of compact humanoid torso packs under peak actuator loads.',
          src: 'Latest supply checks confirm 300Wh/kg semi-solid battery cells starting small-batch deliveries for pilot humanoids, easing runtime limits while joint-motor thermal dissipation stays under test.',
          nextId: 'e56', nextText: 'Next verification gate: cycle life after 500 fast-charge cycles at high discharge rates.'
        },
        handNote: 'My handwritten note: compare zero-drift endurance quotes across two dexterous-hand suppliers.'
      }
    } : {
      compute: {
        tab: '2027 算力周期',
        title: '议题白板：2027 算力需求与推理硬件周期',
        aliases: [
          { q: '英伟达 / NVIDIA / NVDA', matched: ['e11', 'e24', 'e39', 'e47'], note: '中英文别名自动扩展，一次命中 4 篇跨月正反观点（不漏英文简称）' },
          { q: '1.6T 光互联 / 光模块', matched: ['e24', 'e52'], note: '连续词核验直接命中高速互联证据，排除散落字词误匹配' },
          { q: '反面分歧 / 租价松动', matched: ['e39', 'e47'], note: '自动把反方约束与条件修正并列置顶，不做单边报喜' }
        ],
        cards: [
          {
            id: 'e11', badge: '2026-10 · 初始判断', tone: 'muted', doc: '《2027 宏观年度策略会纪要》',
            title: '推理需求接棒训练，拉长 AI 硬件景气周期',
            note: '成立前提：北美智算机房空置率 <1%，投资重心正由一次性训练转向 7×24 推理承载。',
            prevId: 'e10', prevText: '【前段上下文】宏观组复盘 2023–2026 年北美四大云厂资本开支占比，先剔除一次性囤卡扰动再核对利用率。',
            src: '多场年度策略会纪要指出，北美智算机房空置率已低于 1%，AI 硬件投资正由早期一次性训练冲高转向长期推理承载（覆盖英伟达与自研集群）。',
            nextId: 'e12', nextText: '【还原表格摘要】北美机房空置率 0.9% ｜ 旧卡 A100/H100 租金同比 +4% ｜ 推理算力资本开支占比 54%。'
          },
          {
            id: 'e24', badge: '2026-11 · 独立佐证', tone: 'pass', doc: '《头部云厂算力跟踪纪要》',
            title: '7×24 Agent 吞吐吃紧，大厂暂停对外租卡',
            note: '独立信源印证：编码与研究类智能体显著推高自用推理负载，头部云厂优先保内部需求。',
            prevId: 'e23', prevText: '【前段上下文】调研对比普通聊天问答与多步编码 Agent 的单任务 Token 消耗倍数。',
            src: '独立云厂调研交叉印证：7×24 运行的编码与研究智能体显著拉高推理利用率，部分头部云厂（含 NVIDIA 集群与国产算力池）因自用吃紧已暂停对外出租。',
            nextId: 'e25', nextText: '【待核实缺口】需同步跟踪大企业将简单任务路由至小模型后，总美元账单增速是否放缓。'
          },
          {
            id: 'e39', badge: '2026-12 · 反面分歧', tone: 'warn', doc: '《他山之石产业闭门会》',
            title: '反方警示：二线 GPU 租价松动与表外担保链承压',
            note: '分歧焦点：C 端爆款尚未放量，部分中小算力租赁主体的表外融资担保面临现金流大考。',
            prevId: 'e38', prevText: '【前段上下文】闭门嘉宾明确区分“一线大厂自用推理”与“加杠杆的二线算力租赁池”。',
            src: '闭门产业纪要提出明显分歧：部分二线 NVIDIA 算力池租价环比松动，叠加中小算力主体表外担保链条承压，硬件全面周期仍待下游应用 ARR 跨过更高门槛。',
            nextId: 'e40', nextText: '【下一步验证】2027Q1 重点对照一线云厂 CapEx 指引与二线租价剪刀差。'
          },
          {
            id: 'e47', badge: '2026-12 · 条件修正', tone: 'warn', doc: '《推理算力性价比实测纪要》',
            title: '条件修正：AI 工程把非英伟达卡适配压至 3 天',
            note: '修正“单卡软件生态绝对垄断”的旧前提（旧卡保留不覆盖），推理每美元产出竞争加剧。',
            prevId: 'e46', prevText: '【前段上下文】评测团队在 12 组真实推理负载上对比不同芯片架构的每美元产出效率。',
            src: '最新评测修正了早期硬件护城河假设：前沿实验室借助大模型做底层适配，已把非英伟达 GPU 适配新模型的周期从 6–12 个月压缩至 3 天，单家垄断溢价收窄。',
            nextId: 'e48', nextText: '【历史留痕】10–11 月既有观点卡与原句锚点保持完整可回溯。'
          }
        ],
        incoming: {
          id: 'e52', badge: '2026-12 · 新入库补充', tone: 'pass', doc: '《光互联产业链跟踪》',
          title: '1.6T 高速光模块交付印证推理集群升级',
          note: '通过 viewpoint_id 确定性回填原句排入白板，既有观点与段号零改动。',
          prevId: 'e51', prevText: '【前段上下文】上游核查 224G 高速背板与硅光 CW 激光器芯片的交期变化。',
          src: '12 月下旬光通信供应链跟踪确认，1.6T 高速光模块认证逐步切入批量交付，从上游印证推理集群互联升级仍在实质推进。',
          nextId: 'e53', nextText: '【上游延伸】上游磷化铟光芯片与 M8 低介电树脂认证周期仍长达 12–18 个月。'
        },
        handNote: '我的手写批注：下季度重点核对头部云厂资本开支指引与二线租价剪刀差。'
      },
      physical: {
        tab: '物理 AI 放量节奏',
        title: '议题白板：物理 AI 与具身智能量产节奏',
        aliases: [
          { q: '具身智能 / Physical AI / 人形机器人', matched: ['e14', 'e28', 'e41', 'e49'], note: '中英文实体别名自动归并，跨篇召回 4 份不同日期研报' },
          { q: '灵巧手 / 良率', matched: ['e28', 'e41'], note: '同时拉出“高毛利壁垒”与“万只级良率卡点”正反两组证据' },
          { q: '半固态电芯 / 300Wh/kg', matched: ['e55'], note: '新研报入库即建立固定锚点，秒级进入研究包' }
        ],
        cards: [
          {
            id: 'e14', badge: '2026-10 · 初始判断', tone: 'muted', doc: '《具身基础模型年度梳理》',
            title: '大模型厂商集体下场，机器人进入场景试点',
            note: '成立前提：优先在结构化工业工位和公共商业场景试点，家庭非标场景仍需时间。',
            prevId: 'e13', prevText: '【前段上下文】梳理 2026 年海内外头部模型实验室发布的视觉-语言-动作（VLA）架构进展。',
            src: '2026 年成为大模型厂商集体布局具身智能（Physical AI）的元年，人形机器人正从展厅演示逐步走向结构化工厂产线与公共商业试点。',
            nextId: 'e15', nextText: '【核查口径】区分“展厅预设脚本演示”与“真实产线连续运行小时数”。'
          },
          {
            id: 'e28', badge: '2026-11 · 独立佐证', tone: 'pass', doc: '《买方供应链跟踪纪要》',
            title: '上游核心部件毛利 40%–70%，远高于整机集成',
            note: '利润池集中在灵巧手（约占整机成本 30%）、行星滚柱丝杠与六维力传感器。',
            prevId: 'e27', prevText: '【前段上下文】拆解三家头部人形机器人整机 BOM 成本与各环节国产化率。',
            src: '多份买方供应链纪要一致印证：上游核心零部件毛利率约 40%–70%，显著高于整机集成（约 10%–20%），壁垒集中在灵巧手、精密传动与力控感知。',
            nextId: 'e29', nextText: '【还原表格摘要】灵巧手 ~30% BOM ｜ 线性/旋转执行器 ~35% ｜ 传感与电池 ~20%。'
          },
          {
            id: 'e41', badge: '2026-12 · 反面分歧', tone: 'warn', doc: '《制造良率与商业化复盘》',
            title: '反方修正：万台级放量卡在灵巧手良率与 3 年质保',
            note: '谨慎约束：六维力与电子皮肤此前从未经历商业化万只级零漂移量产考验。',
            prevId: 'e40', prevText: '【前段上下文】调研复盘微型腱绳与力传感器在连续 1,000 小时高负载测试后的漂移数据。',
            src: '制造端复盘对短期放量节奏提出冷静修正：从试点迈向万台稳定交付，必须先跨过灵巧手与传感器万只级零漂移良率、高密电池散热及成本寿命硬关。',
            nextId: 'e42', nextText: '【待验证指标】跟踪 2027 年真实商业租赁续约率，而非发布会的意向订单数。'
          },
          {
            id: 'e49', badge: '2026-12 · 实质进展', tone: 'pass', doc: '《实景训练场与标准建设方案》',
            title: '百个实景训练场 +「租赁+保险」降低试用门槛',
            note: '把高昂一次性采购变成可核算的月度试用费，同时沉淀真实物理交互数据。',
            prevId: 'e48', prevText: '【前段上下文】对比终端工厂直接购买整机的回本周期与月租方案的现金流压力。',
            src: '多部门联合方案提出建设 100+ 高价值实景训练场以完成安全认证与真机数据回流，叠加“租赁 + 商业责任险”模式显著降低早期商业客户导入阻力。',
            nextId: 'e50', nextText: '【观察重点】区分财政示范补贴项目与企业自发复购的真实商业化付费。'
          }
        ],
        incoming: {
          id: 'e55', badge: '2026-12 · 新入库补充', tone: 'pass', doc: '《机器人高密电池跟踪》',
          title: '300Wh/kg 半固态电芯进入小批量试装',
          note: '新研报已按固定段号 #^e55 排入白板，热管理收敛仍标为待核。',
          prevId: 'e54', prevText: '【前段上下文】测算人形机身紧凑空间在高倍率放电下的关节温升曲线。',
          src: '最新供应链信息显示，300Wh/kg 级半固态电芯已开始面向试点人形机型小批量交付，缓解续航瓶颈，但轻量化与机身电机热管理仍待整机验证。',
          nextId: 'e56', nextText: '【下一步核查】关注 500 次高倍率快充后的容量保持率与整机温控测试。'
        },
        handNote: '我的手写批注：重点对比两家头部灵巧手厂商的 1,000 小时耐久测试反馈。'
      }
    };

    let topicKey = topics[saved.topicKey] ? saved.topicKey : 'compute';
    let activeId = saved.activeId || topics[topicKey].cards[0].id;
    let aliasIdx = typeof saved.aliasIdx === 'number' ? saved.aliasIdx : -1;
    let prevAliasIdx = aliasIdx;
    let hasHandNote = !!saved.hasHandNote;
    let updatedBoard = !!saved.updatedBoard;
    let blockedUpdate = !!saved.blockedUpdate;

    const longestStatus = en
      ? 'Protected your hand note: manual edit hash mismatch detected, so auto-relayout paused without overwriting anything.'
      : '已保护你的手写笔记：检测到白板含人工批注（user_edit_conflict），暂停自动重排，原有笔记完好保留。';

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'AFR 5.0 Full Research Workbench Demo' : 'AFR 5.0 完整研究工作台演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow ut-caption">AFR 5.0　/　${en ? 'FULL WORKFLOW DEMO' : '完整工作流体验'}</span>
            <h2 class="ut-section">${en ? 'Search aliases without misses, trace cross-month debates, verify source context & protect hand notes' : '试搜中英文别名不漏检，在白板对照跨月分歧，点卡回看带上下文的原文'}</h2>
            <p class="sb-sub ut-summary">${en ? 'Try the alias search chips first, click any timeline card to inspect its exact paragraph + surrounding context, then pin a hand note before ingesting a new report.' : '先点一下检索词体验“别名防漏搜”，再点选时间线任意卡片核对原文前后段与还原表格；最后贴一条手写笔记再入库新研报，看系统如何保护你的笔记。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select topic' : '切换研究议题'}">
            <button type="button" class="sb-tab" data-feel="off" data-afr-topic="compute" aria-pressed="${topicKey === 'compute'}">${topics.compute.tab}</button>
            <button type="button" class="sb-tab" data-feel="off" data-afr-topic="physical" aria-pressed="${topicKey === 'physical'}">${topics.physical.tab}</button>
          </div>
        </div>

        <div class="afr-search-bar">
          <span class="afr-search-label ut-caption">${en ? 'ONE-SHOT RESEARCH PACK · ALIAS FILTER' : '防 RAG 漏检试搜（中英文别名自动扩展）'}</span>
          <div class="afr-alias-chips" id="sb-afr-aliases"></div>
          <div data-feel-slot>
            <div class="afr-search-note ut-summary" id="sb-afr-search-note"></div>
            <div class="afr-search-note ut-summary" aria-hidden="true" inert data-feel-space>${en
              ? 'Bilingual alias expansion matched 4 cross-month views (no missed English ticker)'
              : '自动识别中英文别名与公司简称，一次性召回全部 4 份跨月纪要，不因英文代号漏检。'}</div>
          </div>
        </div>

        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title">
              <span id="sb-afr-board-title"></span>
              <span class="ut-unit">${en ? 'MATCHED ' : '显示 '}<span class="m-total"><span id="sb-afr-count-num">4</span></span>${en ? ' DOCS' : ' 份研报'}</span>
            </div>
            <div class="sb-card-list" id="sb-afr-cards" data-m-filter></div>
            <div class="sb-hand-note" id="sb-afr-hand-box" hidden>
              <div class="sb-hand-note-head"><span>${en ? 'YOUR HANDWRITTEN NOTE' : '你的手写批注'}</span><span>${en ? 'HASH PROTECTED' : '哈希受保护'}</span></div>
              <div id="sb-afr-hand-text"></div>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'FIXED SOURCE READER · PARAGRAPH + CONTEXT' : '固定原文核对抽屉 · 命中段与前后上下文'}</span><span class="ut-number ut-unit" id="sb-afr-hit"></span></div>
            <div class="afr-reader" id="sb-afr-reader"></div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="add" id="sb-afr-note-btn" aria-pressed="false"><span data-press-face><span data-feel-slot><span data-face-label></span><span aria-hidden="true" inert data-feel-space>${en ? '1. Pin my handwritten note' : '1. 贴一条我的手写笔记'}</span></span></span></button>
            <button type="button" class="sb-btn primary" data-feel="solid" data-intent="next" id="sb-afr-update-btn"><span data-press-face><span data-feel-slot><span data-face-label></span><span aria-hidden="true" inert data-feel-space>${en ? '2. Ingest new Dec filing (auto-update)' : '2. 入库 12 月新研报（自动更新）'}</span></span></span></button>
          </div>
          <div class="sb-status-slot" data-feel-slot>
            <div class="sb-status" aria-hidden="true" inert data-feel-space>${longestStatus}</div>
            <div class="sb-status is-ok" id="sb-afr-status" role="status"></div>
          </div>
        </div>
      </section>
    `;

    const aliasesEl = host.querySelector('#sb-afr-aliases');
    const searchNoteEl = host.querySelector('#sb-afr-search-note');
    const boardTitleEl = host.querySelector('#sb-afr-board-title');
    const countNumEl = host.querySelector('#sb-afr-count-num');
    const cardsEl = host.querySelector('#sb-afr-cards');
    const readerEl = host.querySelector('#sb-afr-reader');
    const handBox = host.querySelector('#sb-afr-hand-box');
    const handText = host.querySelector('#sb-afr-hand-text');
    const hitEl = host.querySelector('#sb-afr-hit');
    const noteBtn = host.querySelector('#sb-afr-note-btn');
    const updateBtn = host.querySelector('#sb-afr-update-btn');
    const statusEl = host.querySelector('#sb-afr-status');

    const syncTabs = switcher(host, '[data-afr-topic]', kit);

    function allTopicCards() {
      const t = topics[topicKey];
      return [...t.cards, t.incoming];
    }

    function buildTopicDOM() {
      const t = topics[topicKey];
      aliasesEl.innerHTML = [
        `<button type="button" class="ww-mode-pill" data-feel="item" data-intent="select" data-afr-alias="-1" aria-pressed="false"><span data-press-face>${en ? 'All Timeline' : '全部时间线'}</span></button>`,
        ...t.aliases.map((a, idx) => `<button type="button" class="ww-mode-pill" data-feel="item" data-intent="select" data-afr-alias="${idx}" aria-pressed="false"><span data-press-face>${a.q}</span></button>`)
      ].join('');

      aliasesEl.querySelectorAll('[data-afr-alias]').forEach(btn => {
        btn.addEventListener('click', () => {
          prevAliasIdx = aliasIdx;
          aliasIdx = Number(btn.dataset.afrAlias);
          const nextAlias = aliasIdx >= 0 ? topics[topicKey].aliases[aliasIdx] : null;
          if (nextAlias && nextAlias.matched.includes(topics[topicKey].incoming.id) && !updatedBoard && !hasHandNote) {
            updatedBoard = true;
          }
          render('alias', btn);
        });
      });

      const all = allTopicCards();
      cardsEl.innerHTML = all.map((c, idx) => `
        <div class="sb-arg-slot" data-id="${c.id}">
          <button type="button" class="sb-arg-card ${idx === all.length - 1 ? 'is-incoming' : ''}" data-feel="item" data-intent="select" data-sb-arg="${c.id}" aria-pressed="false">
            <span class="sb-arg-face" data-press-face>
              <span class="sb-arg-top"><span class="sb-badge ${c.tone}">${c.badge}</span><span class="ut-number ut-unit">#^${c.id} →</span></span>
              <strong>${c.title}</strong>
              <small>${c.note}</small>
            </span>
          </button>
        </div>
      `).join('');

      cardsEl.querySelectorAll('[data-sb-arg]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.sbArg;
          blockedUpdate = false;
          render('jump', btn);
        });
      });
    }

    function render(eventType, triggerEl) {
      const t = topics[topicKey];
      const all = allTopicCards();
      const availableIds = new Set(updatedBoard ? all.map(c => c.id) : t.cards.map(c => c.id));
      const activeAlias = aliasIdx >= 0 && aliasIdx < t.aliases.length ? t.aliases[aliasIdx] : null;
      const visibleIds = new Set(
        [...availableIds].filter(id => !activeAlias || activeAlias.matched.includes(id))
      );
      if (!visibleIds.size) visibleIds.add(t.cards[0].id);
      if (!visibleIds.has(activeId)) activeId = [...visibleIds][0];

      host.querySelectorAll('[data-afr-topic]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.afrTopic === topicKey)));
      syncTabs();

      aliasesEl.querySelectorAll('[data-afr-alias]').forEach(b => {
        b.setAttribute('aria-pressed', String(Number(b.dataset.afrAlias) === aliasIdx));
      });
      searchNoteEl.textContent = activeAlias
        ? activeAlias.note
        : (en ? 'Showing full chronological timeline across all archived reports on this topic.' : '当前展示本议题完整跨月时间线；点上方检索词测试中英文别名扩展与分歧召回。');

      boardTitleEl.textContent = t.title;
      const dir = aliasIdx >= prevAliasIdx ? 1 : -1;
      if (eventType === 'init' || eventType === 'topic') {
        fx.finishFilter(cardsEl);
        for (const slot of cardsEl.children) slot.hidden = !visibleIds.has(slot.dataset.id);
        fx.total(countNumEl, visibleIds.size, { instant: true });
      } else {
        fx.filter(cardsEl, el => visibleIds.has(el.dataset.id), {
          direction: dir,
          focus: () => aliasesEl.querySelector(`[data-afr-alias="${aliasIdx}"]`) || updateBtn
        });
        fx.total(countNumEl, visibleIds.size);
      }

      cardsEl.querySelectorAll('[data-sb-arg]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.sbArg === activeId));
      });

      const active = all.find(c => c.id === activeId) || t.cards[0];
      hitEl.textContent = `#^${active.id}`;
      readerEl.innerHTML = `
        <div class="afr-doc-banner">
          <strong>${active.doc}</strong>
          <span class="ut-caption">${en ? 'Fixed Verbatim Markdown' : '固定原文.md · 只读核对'}</span>
        </div>
        <div class="sb-source-para afr-ctx-para">
          <div class="sb-source-meta"><span class="sb-anchor-tag ut-number">^${active.prevId}</span><span>${en ? 'Previous paragraph (context)' : '上一段上下文'}</span></div>
          <div>${active.prevText}</div>
        </div>
        <div class="sb-source-para is-hit" id="sb-afr-hit-box">
          <div class="sb-source-meta"><span class="sb-anchor-tag ut-number" id="sb-afr-dest-anchor">^${active.id}</span><span>${en ? 'Exact anchored evidence' : '当前卡片绑定原句（逐字核对）'}</span></div>
          <div>${active.src}</div>
        </div>
        <div class="sb-source-para afr-ctx-para">
          <div class="sb-source-meta"><span class="sb-anchor-tag ut-number">^${active.nextId}</span><span>${en ? 'Next paragraph / extracted table' : '下一段 / 表格与待核备注'}</span></div>
          <div>${active.nextText}</div>
        </div>
      `;

      handBox.hidden = !hasHandNote;
      handText.textContent = t.handNote;

      noteBtn.setAttribute('aria-pressed', String(hasHandNote));
      setFace(noteBtn, hasHandNote
        ? (en ? 'Remove my hand note' : '撕下我的手写笔记')
        : (en ? 'Pin a handwritten note' : '在白板贴一条手写笔记'));
      setFace(updateBtn, updatedBoard
        ? (en ? 'Reset to 4 reports ↻' : '恢复 4 份研报初始态 ↻')
        : (en ? 'Ingest new report & update canvas' : '入库新研报并更新白板'));

      if (eventType === 'blocked') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? 'Protected your hand note: manual edit hash mismatch detected, so auto-relayout paused without overwriting anything.'
          : '已保护你的手写笔记：检测到白板含人工批注（user_edit_conflict），暂停自动重排，原有笔记完好保留。';
        fx.pulse(handBox, 1.15);
      } else if (eventType === 'updated') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? `New report filed into timeline (#^${t.incoming.id}) with zero changes to prior anchors.`
          : `新研报已排入时间线（#^${t.incoming.id}），既有观点与原文锚点保持不变。`;
        fx.flight({
          key: 'afr-ingest',
          from: updateBtn,
          to: () => cardsEl.querySelector(`[data-id="${t.incoming.id}"]`),
          art: () => makeFlightSvg('anchor'),
          valid: () => updatedBoard
        });
      } else if (eventType === 'alias') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = activeAlias
          ? (en ? `Alias query "${activeAlias.q}" matched ${visibleIds.size} report(s) with exact anchors.` : `别名检索「${activeAlias.q}」精准命中 ${visibleIds.size} 份研报并定位原文段落。`)
          : (en ? 'Cleared search filter — showing full cross-month timeline.' : '已恢复显示本议题全部跨月时间线。');
      } else if (eventType === 'note') {
        statusEl.className = hasHandNote ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = hasHandNote
          ? (en ? 'Handwritten note pinned. Click “Ingest new report” now to see how AFR protects it.' : '已贴上手写笔记。现在点“入库新研报并更新白板”，看看系统如何保护你的批注不被覆盖。')
          : (en ? 'Handwritten note removed. Canvas is clean for automatic updates.' : '已移除手写笔记，白板可自动排入新研报。');
        if (hasHandNote) fx.pulse(handBox, .95);
      } else {
        statusEl.className = hasHandNote ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = en
          ? `Verified ${active.doc} · paragraph #^${active.id} with surrounding context`
          : `已定位至 ${active.doc} 原文 #^${active.id} 及前后上下文`;
        if (eventType === 'jump' && triggerEl) {
          fx.flight({
            key: `afr-jump-${active.id}`,
            from: triggerEl.querySelector('.sb-arg-top span:last-child') || triggerEl,
            fallback: triggerEl,
            to: () => readerEl.querySelector('#sb-afr-dest-anchor'),
            art: () => makeFlightSvg('anchor'),
            valid: () => activeId === active.id
          });
        }
      }
      fx.reconcile();
    }

    host.querySelectorAll('[data-afr-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        topicKey = btn.dataset.afrTopic;
        activeId = topics[topicKey].cards[0].id;
        aliasIdx = -1;
        prevAliasIdx = -1;
        updatedBoard = false;
        blockedUpdate = false;
        buildTopicDOM();
        render('topic');
      });
    });

    noteBtn.addEventListener('click', () => {
      hasHandNote = !hasHandNote;
      blockedUpdate = false;
      render('note');
    });

    updateBtn.addEventListener('click', () => {
      if (updatedBoard) {
        updatedBoard = false;
        blockedUpdate = false;
        activeId = topics[topicKey].cards[0].id;
        render('reset');
        return;
      }
      if (hasHandNote) {
        blockedUpdate = true;
        render('blocked');
      } else {
        updatedBoard = true;
        blockedUpdate = false;
        activeId = topics[topicKey].incoming.id;
        render('updated');
      }
    });

    buildTopicDOM();
    render(blockedUpdate ? 'blocked' : (updatedBoard ? 'updated' : 'init'));
    return () => ({ topicKey, activeId, aliasIdx, hasHandNote, updatedBoard, blockedUpdate });
  }

  /* =====================================================================
     2. ChainPulse · 链脉 · 完整四级产业链穿刺（contact.js dense 弹簧 × outcome.js 飞入与版本滚动）
     ===================================================================== */
  function mountChainPulse(host, kit, fx, saved) {
    const en = isEn();
    const chains = en ? {
      embodied: {
        tab: 'Embodied AI (11 Nodes · 4 Tiers)',
        shortTab: 'Embodied AI',
        archetype: 'Hard-Tech & Precision Manufacturing',
        contradiction: 'Primary Contradiction: High-precision actuator cost & mass-production yield vs commercial payback BOM',
        shift: 'Shift Condition: Once roller screws, micro-drives & 6-axis sensors achieve automated grinding & calibration, the bottleneck shifts to real-world data flywheels.',
        indicator: 'Leading Indicators: OEM annual shipment count · Domestic thread-grinder deliveries · Dexterous hand BOM curve',
        branches: [
          { title: 'Branch A · Actuation → Screws → Grinders → Bearing Steel (4-Tier Upstream Trace)', nodes: ['ea_l1_actuation', 'ea_l2_screw', 'ea_l3_grinder', 'ea_l4_bearing_steel'] },
          { title: 'Branch B · Lightweighting → PEEK Resin → DFBP Monomer (Hidden Upstream Trace)', nodes: ['ea_l2_lightweight', 'ea_l3_peek', 'ea_l4_dfbp'] },
          { title: 'Branch C · Dexterous Hand & Force / Tactile Sensing', nodes: ['ea_l1_hand', 'ea_l2_micro_drive', 'ea_l2_tactile', 'ea_l1_sensing'] }
        ],
        nodes: {
          ea_l1_actuation: { depth: 1, tier: 'L1 MAIN SYSTEM', name: 'Joint Actuators (Linear & Rotary)', stage: 'L4 Small Batch', state: 'Advancing', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Balancing high force-to-weight ratio, impact resistance & cost curve at scale.', localization: 'Rotary reducers localize fast; precision linear screws & grinders are the key frontier.', role: 'Core Tier · Integrated actuator module', falsification: 'Falsified if top OEMs shift away from planetary roller-screw linear joints.', history: [{ tag: 'Baseline · 2026-11', text: 'Anchored torso & limb actuators as ~35% of humanoid BOM.' }] },
          ea_l2_screw: { depth: 2, tier: 'L2 BOTTLENECK', name: 'Planetary Roller Screws', stage: 'L3–L4 Cert/Small Batch', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Micron-level internal thread accuracy, heat-treatment consistency & cycle time per screw.', localization: 'Overseas leaders dominate high-end; domestic firms crossing from L3 certification to L4 small batch.', role: 'Tier B (0→1 High-Odds) · Precision linear transmission leader', falsification: 'Falsified if internal thread yield misses target for two straight quarters.', history: [{ tag: 'Baseline · 2026-11', text: 'Key linear-joint bottleneck; tracked domestic grinding & sampling milestones.' }], update: { state: 'Revised / Contested', stateTone: 'warn', entryTag: 'A-Grade Filing · Condition Revised', entryText: 'OEM endurance testing flagged yield variance in small-batch roller screw trials; volume schedule pushed back 1 quarter while long-term barrier thesis stays archived below.', bottleneck: 'Micron internal-thread yield remains the gating factor; near-term ramp revised outward pending next endurance batch.' } },
          ea_l3_grinder: { depth: 3, tier: 'L3 UPSTREAM EQUIP', name: 'Internal Thread Grinders & Whirling Machines', stage: 'L3–L4 Cert/Small Batch', state: 'Advancing', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Imported grinders carry long lead times & high CapEx, capping screw capacity expansion.', localization: 'Domestic high-precision grinding equipment in accelerated qualification.', role: 'Upstream Equipment · Determines screw factory CapEx & throughput', falsification: 'Falsified if cold-rolling/alternative forming replaces high-end grinding at required precision.', history: [{ tag: 'Baseline · 2026-11', text: 'Traced one tier upstream from screws to the machine tools gating capacity.' }] },
          ea_l4_bearing_steel: { depth: 4, tier: 'L4 RAW MATERIAL', name: 'Ultra-Pure Bearing Steel & Superabrasive Wheels', stage: 'L4 Small Batch', state: 'Watching', stateTone: 'muted', profit: 'Medium Retention', bottleneck: 'Metallurgical purity & microstructure uniformity decide high-load contact fatigue life.', localization: 'Specialty steel progressing steadily; ultra-precision dressing wheels keep high barriers.', role: 'Tier C (Hidden Upstream) · Low BOM share, high impact on fatigue life', falsification: 'Falsified if standard bearing steel passes 3-year humanoid load endurance tests.', history: [{ tag: 'Baseline · 2026-11', text: 'Traced two tiers upstream to fatigue-critical metallurgy & consumables.' }] },
          ea_l2_lightweight: { depth: 2, tier: 'L2 SUBSYSTEM', name: 'Lightweight Structural & Transmission Parts', stage: 'L4 Small Batch', state: 'Advancing', stateTone: 'pass', profit: 'Medium Retention', bottleneck: 'Cutting joint self-weight to extend battery runtime without sacrificing stiffness or wear life.', localization: 'Engineering plastics & Mg-Al alloys entering engineering freeze.', role: 'Midstream Module · Weight reduction directly lifts battery life', falsification: 'Falsified if metal-only housings win on cost and thermal dissipation.', history: [{ tag: 'Baseline · 2026-11', text: 'Tracked weight reduction as direct lever for compact actuator heat & runtime.' }] },
          ea_l3_peek: { depth: 3, tier: 'L3 UPSTREAM MAT', name: 'PEEK Lightweight Resin & Gear Compounds', stage: 'L4–L5 Volume', state: 'Strengthened', stateTone: 'pass', profit: 'Medium Retention', bottleneck: 'High strength-to-weight ratio, self-lubrication & thermal stability inside compact joints.', localization: 'Domestic polymerization scaled; true supply choke sits one layer further up in DFBP monomer.', role: 'Upstream Material · Multi-sector resonance (robotics + EV + aero)', falsification: 'Falsified if cheaper PA/PPS blends meet fatigue requirements.', history: [{ tag: 'Baseline · 2026-11', text: 'Followed lightweighting upstream into specialty engineering polymers.' }] },
          ea_l4_dfbp: { depth: 4, tier: 'L4 HIDDEN MONOMER', name: 'High-Purity DFBP Chemical Monomer', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Core synthesis monomer for PEEK; purification yields & environmental permits restrict new supply.', localization: 'Domestic leaders hold global cost & scale leadership across EV, aerospace & robotics.', role: 'Tier C (Hidden Winner) · Multi-demand upstream chemical bottleneck', falsification: 'Falsified if concentrated industry capacity expansion collapses processing spreads.', history: [{ tag: 'Baseline · 2026-11', text: 'Two-tier upstream trace uncovered DFBP as shared profit pool across EV/Aero/Robotics.' }] },
          ea_l1_hand: { depth: 1, tier: 'L1 END-EFFECTOR', name: 'Multi-DOF Dexterous Hand Assembly', stage: 'L3–L4 Cert/Small Batch', state: 'Contested', stateTone: 'warn', profit: 'High Retention', bottleneck: 'Packing grasp force, speed, tactile feedback & 3-year durability into palm-sized volume.', localization: 'Linkage / tendon / direct-drive routes still competing rapidly (~30% of total BOM).', role: 'Core Tier · Highest complexity end-effector subsystem', falsification: 'Falsified if industrial deployments stick to simple 2-finger grippers long-term.', history: [{ tag: 'Baseline · 2026-11', text: 'Tracked dexterous hand BOM (~30%) and route convergence.' }] },
          ea_l2_micro_drive: { depth: 2, tier: 'L2 BOTTLENECK', name: 'Coreless Motors, Micro-Gearboxes & Tendons', stage: 'L4 Small Batch', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Ultra-small coil winding, low-noise torque density & anti-creep tendon endurance.', localization: 'Domestic leaders entering top-OEM qualification and small-batch delivery.', role: 'Tier A/B · Precision micro-transmission bottleneck inside hands', falsification: 'Falsified if tendon fatigue fails industrial 24/7 duty cycles.', history: [{ tag: 'Baseline · 2026-11', text: 'Core micro-actuation inside dexterous hands.' }] },
          ea_l2_tactile: { depth: 2, tier: 'L2 EMERGING', name: 'Electronic Skin & Flexible Tactile Arrays', stage: 'L2–L3 Sampling', state: 'Proposed', stateTone: 'muted', profit: 'High Retention', bottleneck: 'Multi-axis force/slip decoupling, bend-drift stability & real-time VLA fusion.', localization: 'Greenfield race with domestic and global teams starting close together.', role: 'Watch Pool (L2–L3) · High upside, unverified mass-yield', falsification: 'Falsified if pure vision + wrist torque proves sufficient for target tasks.', history: [{ tag: 'Baseline · 2026-11', text: 'Placed in L2–L3 watch pool pending durability & drift data.' }] },
          ea_l1_sensing: { depth: 1, tier: 'L1 FORCE SENSING', name: '6-Axis Force/Torque Sensors (Wrist & Ankle)', stage: 'L3 Certification', state: 'Advancing', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Cross-talk decoupling, strain-gauge yield & automated 6-axis calibration throughput.', localization: 'Automated calibration is the decisive 0→1 domestic cost lever.', role: 'Tier B (0→1) · High gross margin, calibration-gated supply', falsification: 'Falsified if current-loop estimation replaces physical 6-axis wrist sensors.', history: [{ tag: 'Baseline · 2026-11', text: 'Zero-drift 10k-unit calibration tracked as gating milestone.' }] }
        },
        updateTarget: 'ea_l2_screw',
        anomalyTarget: 'ea_l4_dfbp',
        noiseSample: 'N-Grade Noise Blocked: Rumor post claiming “Company X signed strategic robotics framework” with zero product specs, zero revenue & zero customer verification — filtered out before entering the chain.',
        anomalyTitle: 'Off-Core Market Anomaly Radar → Triggered on L4 Hidden Monomer',
        anomalyText: 'While core robotics assembly traded flat, an off-core specialty fluorochemical monomer supplier broke out of its 60-day range on heavy volume — automatically mapped to L4 DFBP Monomer for fundamental & L5 capacity verification (Core Pool stays human-locked).'
      },
      compute: {
        tab: 'AI Compute Interconnect (7 Nodes · 4 Tiers)',
        shortTab: 'AI Compute',
        archetype: 'Hard-Tech & Compute Infrastructure',
        contradiction: 'Primary Contradiction: Cluster interconnect bandwidth, signal loss & 100kW+ rack thermal limits',
        shift: 'Shift Condition: As 1.6T optics & full liquid cooling become standard, supply elasticity in upstream low-Df materials & laser chips captures the margin pool.',
        indicator: 'Leading Indicators: Cloud CapEx guidance · 1.6T shipment share · M8 resin & quartz cloth lead times',
        branches: [
          { title: 'Branch A · 1.6T Interconnect → M8 PCB → Specialty Resin/Foil → Spherical Silica (4-Tier Trace)', nodes: ['ac_l1_interconnect', 'ac_l2_pcb', 'ac_l3_resin_foil', 'ac_l4_silica'] },
          { title: 'Branch B · Optical Laser Chips & Full Liquid Cooling', nodes: ['ac_l2_opt_chip', 'ac_l1_cooling', 'ac_l2_qd_cdu'] }
        ],
        nodes: {
          ac_l1_interconnect: { depth: 1, tier: 'L1 MAIN SYSTEM', name: '1.6T Optical Interconnect & High-Speed Backplanes', stage: 'L4–L5 Volume', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'At 224G SerDes speeds, signal attenuation & power budgets spike sharply.', localization: 'Module packaging leads globally; upstream laser chips & substrates hold the widest gap.', role: 'Tier A · Volume cluster interconnect backbone', falsification: 'Falsified if cloud inference clusters pause 1.6T upgrades.', history: [{ tag: 'Baseline · 2026-10', text: 'Cluster scale shifted primary constraint from single chip to interconnect.' }] },
          ac_l2_pcb: { depth: 2, tier: 'L2 BOTTLENECK', name: 'Ultra-High-Layer AI PCB & M8 Copper Clad Laminate', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Ultra-low dielectric loss (Df), high-aspect drilling & layer alignment yield.', localization: 'Midstream PCB/CCL competition is clear; tightest chokepoint sits upstream in resins & cloth.', role: 'Tier A · High-margin confirmed volume delivery', falsification: 'Falsified if cable-only backplanes materially shrink PCB layer counts.', history: [{ tag: 'Baseline · 2026-10', text: 'Confirmed L5 delivery; traced upstream to M8 material stack.' }] },
          ac_l3_resin_foil: { depth: 3, tier: 'L3 UPSTREAM MAT', name: 'Hydrocarbon/PPO Resin, HVLP Foil & Low-Dk Glass Cloth', stage: 'L3–L4 Cert/Small Batch', state: 'Advancing', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Ultra-smooth copper surface treatment & low-Df resin formulas face 12–18 month qualification.', localization: 'Japanese/US incumbents dominate; domestic leaders entering 0→1 to 1→N inflection.', role: 'Tier C (Hidden Winner) · Low cost share, decisive high-frequency impact', falsification: 'Falsified if CCL leader qualification slips >2 quarters or overseas rivals slash prices.', history: [{ tag: 'Baseline · 2026-11', text: 'Traced one layer above M8 CCL to identify 12–18m certified material barrier.' }], update: { state: 'Strengthened', stateTone: 'pass', entryTag: 'S-Grade Supply Check · Strengthened', entryText: 'Top M8 CCL vendor confirmed domestic HVLP foil & low-Dk cloth passing reliability trials with tight overseas lead times — thesis upgraded from Advancing to Strengthened.', bottleneck: 'Qualification cycle crossed key milestone; supply tightness shifts spotlight to capacity ramp.' } },
          ac_l4_silica: { depth: 4, tier: 'L4 RAW FILLER', name: 'Low-Alpha Spherical Silica & Quartz Fiber Feedstock', stage: 'L4 Small Batch', state: 'Advancing', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Ultra-low radioactive impurities & particle distribution control thermal expansion & signal loss.', localization: 'Tiny BOM cost share but critical for high-frequency reliability.', role: 'Tier C (Hidden Upstream) · High switching cost specialty filler', falsification: 'Falsified if alternative fillers meet M8 Df & CTE targets at lower cost.', history: [{ tag: 'Baseline · 2026-11', text: 'Two-tier upstream trace located spherical silica & quartz feedstock.' }] },
          ac_l2_opt_chip: { depth: 2, tier: 'L2 BOTTLENECK', name: 'High-End EML / Silicon-Photonics CW Laser Chips', stage: 'L3–L4 Cert/Small Batch', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'InP epitaxial wafer yield & high-speed modulation bandwidth; multi-year fab expansion.', localization: 'Concentrated overseas supply; leading domestic laser suppliers accelerating qualification.', role: 'Tier B · Tightest optical supply choke', falsification: 'Falsified if rapid overseas InP fab expansion eases shortage ahead of schedule.', history: [{ tag: 'Baseline · 2026-11', text: 'Tracked optical laser chip capacity as primary 1.6T supply constraint.' }] },
          ac_l1_cooling: { depth: 1, tier: 'L1 THERMAL INFRA', name: 'Full Liquid Cooling (Cold-Plate & Immersion)', stage: 'L4–L5 Volume', state: 'Strengthened', stateTone: 'pass', profit: 'Medium Retention', bottleneck: 'Racks crossing 100kW+ break air-cooling limits; zero-leak reliability becomes mandatory.', localization: 'Shifted from optional upgrade to baseline requirement; sharp value jump per rack.', role: 'Tier A · Mandatory high-density rack infrastructure', falsification: 'Falsified if next-gen inference racks drop below air-cooling thresholds.', history: [{ tag: 'Baseline · 2026-10', text: 'Liquid cooling crossed from L3 pilot into L5 batch tenders.' }] },
          ac_l2_qd_cdu: { depth: 2, tier: 'L2 BOTTLENECK', name: 'Blind-Mate Quick Disconnects (UQD), CDUs & Micro-Plates', stage: 'L4 Small Batch', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Zero-drip reliability over 1,000+ pressurized cycles — one leak destroys million-dollar nodes.', localization: 'Overseas UQDs hold high premiums; certified domestic suppliers breaking into racks.', role: 'Tier B/C · Tiny cost share, catastrophic failure penalty', falsification: 'Falsified if price competition erodes certified UQD gross margins.', history: [{ tag: 'Baseline · 2026-11', text: 'Highlighted UQD quick-disconnects as highest-margin sub-component inside liquid cooling.' }] }
        },
        updateTarget: 'ac_l3_resin_foil',
        anomalyTarget: 'ac_l4_silica',
        noiseSample: 'N-Grade Noise Blocked: Recycled social-media headline repeating last quarter’s GPU shipment rumor with no primary source — intercepted and dropped.',
        anomalyTitle: 'Off-Core Market Anomaly Radar → Triggered on L4 Spherical Silica',
        anomalyText: 'An off-core quartz fiber & spherical silica supplier outperformed the core compute pool for 5 sessions on volume — automatically linked to L4 Raw Filler for customer certification check (Core Pool stays locked).'
      },
      power: {
        tab: 'AIDC Power & Grid (7 Nodes · 3 Tiers)',
        shortTab: 'AIDC Power',
        archetype: 'Resource & Power Infrastructure',
        contradiction: 'Primary Contradiction: Surging global AI grid expansion vs 2–3 year lead times in transformers & key parts',
        shift: 'Shift Condition: Once global transformer capacity catches up, value migrates toward 800V HVDC/SST rack power & grid-forming storage.',
        indicator: 'Leading Indicators: Transformer export backlog · UHV approvals · 800V HVDC / SST tender share',
        branches: [
          { title: 'Branch A · Main Transformers → Tap Changers / Core Assembly → HiB Silicon Steel (3-Tier Trace)', nodes: ['gp_l1_transformer', 'gp_l2_tap_changer', 'gp_l2_core_assembly', 'gp_l3_silicon_steel'] },
          { title: 'Branch B · UHV Flexible DC Transmission & AIDC 800V HVDC / SST Distribution', nodes: ['gp_l1_uhv', 'gp_l2_valve', 'gp_l1_aidc_power'] }
        ],
        nodes: {
          gp_l1_transformer: { depth: 1, tier: 'L1 GLOBAL SHORTAGE', name: 'Main Grid Transformers & Overseas Exports', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Aging Western grids + AI data centers stretched delivery queues to 2–3 years.', localization: 'Certified domestic exporters capture strong volume & price tailwinds.', role: 'Tier A · Confirmed export order backlog', falsification: 'Falsified if overseas trade barriers block export deliveries or grid CapEx rolls over.', history: [{ tag: 'Baseline · 2026-10', text: 'Confirmed 2–3 year transformer backlog via export data & utility filings.' }] },
          gp_l2_tap_changer: { depth: 2, tier: 'L2 BOTTLENECK', name: 'UHV On-Load Tap Changers & High-Voltage Bushings', stage: 'L4–L5 Volume', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Arc-quenching reliability under live load; failure shuts down the entire transformer.', localization: 'Global duopoly moat; domestic champion achieved 0→1 breakthrough at UHV grade.', role: 'Tier A · Small cost share, critical grid qualification moat', falsification: 'Falsified if global grid CapEx slows sharply or export approvals stall.', history: [{ tag: 'Baseline · 2026-10', text: 'Flagged tap changers as highest profit-retention node inside transformers.' }] },
          gp_l2_core_assembly: { depth: 2, tier: 'L2 SUBSYSTEM', name: 'Low-Loss Transformer Cores & Winding Assemblies', stage: 'L5 Volume Delivery', state: 'Advancing', stateTone: 'pass', profit: 'Medium Retention', bottleneck: 'Strict overseas efficiency & noise standards rely heavily on lamination precision & steel grade.', localization: 'Strong domestic manufacturing; constrained upstream by HiB silicon steel supply.', role: 'Midstream Manufacturing · Links main equipment to specialty steel', falsification: 'Falsified if amorphous-alloy alternatives rapidly displace core demand.', history: [{ tag: 'Baseline · 2026-11', text: 'Mapped core assembly dependence on high-grade electrical steel.' }] },
          gp_l3_silicon_steel: { depth: 3, tier: 'L3 UPSTREAM MAT', name: 'HiB Grain-Oriented Silicon Steel & Specialty Insulation Paper', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'Medium Retention', bottleneck: 'Determines no-load iron loss; cold-rolling & high-temp annealing barriers keep supply rigid.', localization: 'Top-grade capacity is highly concentrated with inelastic supply.', role: 'Tier C (Upstream Base) · Rigid supply curve underpins pricing', falsification: 'Falsified if large new HiB lines flood supply faster than grid demand.', history: [{ tag: 'Baseline · 2026-11', text: 'Traced transformer bottleneck upstream to HiB silicon steel & insulation paper.' }] },
          gp_l1_uhv: { depth: 1, tier: 'L1 BACKBONE', name: 'UHV Flexible DC Transmission Systems', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'Long-distance green-power delivery & millisecond grid stability for western compute hubs.', localization: 'Full-chain domestic global leadership with high oligopoly concentration.', role: 'Tier A · Long-cycle national grid CapEx anchor', falsification: 'Falsified if annual UHV line approvals fall materially below plan.', history: [{ tag: 'Baseline · 2026-10', text: 'Anchored UHV lines as compute-power co-location backbone.' }] },
          gp_l2_valve: { depth: 2, tier: 'L2 BOTTLENECK', name: 'Flexible DC Converter Valves, Protection & HV IGBTs', stage: 'L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass', profit: 'High Retention', bottleneck: 'High-voltage IGBT reliability & millisecond fault-protection control systems.', localization: 'Extremely concentrated domestic oligopoly with durable margins.', role: 'Tier A · Highest technical barrier inside UHV projects', falsification: 'Falsified if flexible-DC share drops in newly approved transmission corridors.', history: [{ tag: 'Baseline · 2026-10', text: 'Converter valves & protection hold top margin share in UHV tenders.' }] },
          gp_l1_aidc_power: { depth: 1, tier: 'L1 RACK POWER', name: 'AIDC 800V HVDC, Solid-State Transformers (SST) & Backup', stage: 'L3–L4 Cert/Small Batch', state: 'Proposed', stateTone: 'muted', profit: 'High Retention', bottleneck: 'AI clusters cause millisecond load spikes demanding higher efficiency & smaller footprint.', localization: 'Transitioning from legacy UPS to HVDC/SST — major value-per-MW jump.', role: 'Tier B (0→1) · Next-gen data-center rack power shift', falsification: 'Falsified if hyperscalers stick with upgraded legacy UPS architectures.', history: [{ tag: 'Baseline · 2026-11', text: 'Proposed thesis: high-density racks force shift from UPS to HVDC/SST.' }], update: { state: 'Strengthened', stateTone: 'pass', entryTag: 'S-Grade Tender · Strengthened', entryText: 'New regional AIDC tenders explicitly mandate 800V HVDC & grid-forming storage specs — thesis upgraded from Proposed to Strengthened with formal bidding evidence.', bottleneck: 'Formal tender adoption confirmed; focus moves to SiC power device cost & delivery lead times.' } }
        },
        updateTarget: 'gp_l1_aidc_power',
        anomalyTarget: 'gp_l3_silicon_steel',
        noiseSample: 'N-Grade Noise Blocked: Generic commentary stating “AI needs more electricity” with zero tender, capacity, or pricing data — blocked at N-tier.',
        anomalyTitle: 'Off-Core Market Anomaly Radar → Triggered on L3 Specialty Insulation',
        anomalyText: 'An off-core transformer insulation-paper & HiB steel supplier surged on volume against a flat sector — linked directly to L3 Upstream Base for export order & utilization check (Core Pool stays locked).'
      }
    } : {
      embodied: {
        tab: '具身智能（11 节点 · 4 级穿刺）',
        shortTab: '具身智能',
        archetype: '硬科技与精密制造型',
        contradiction: '当前主要矛盾：高精度执行器/灵巧手的量产良率与成本，必须压进商业化可回收区间',
        shift: '矛盾转化条件：当丝杠磨削、微传动与六维力标定实现自动化降本，主矛盾将转向真机数据闭环与泛化能力。',
        indicator: '领先指标：头部整机厂年度交付台数 · 国产内螺纹磨床进度 · 灵巧手单手成本降幅',
        branches: [
          { title: '主线 A · 关节执行器 → 丝杠 → 磨床母机 → 特种轴承钢（向上游连追 4 层）', nodes: ['ea_l1_actuation', 'ea_l2_screw', 'ea_l3_grinder', 'ea_l4_bearing_steel'] },
          { title: '主线 B · 整机轻量化 → PEEK 树脂 → 氟酮 DFBP 单体（挖出隐藏上游材料）', nodes: ['ea_l2_lightweight', 'ea_l3_peek', 'ea_l4_dfbp'] },
          { title: '主线 C · 灵巧手总成、微传动与力/触觉感知', nodes: ['ea_l1_hand', 'ea_l2_micro_drive', 'ea_l2_tactile', 'ea_l1_sensing'] }
        ],
        nodes: {
          ea_l1_actuation: { depth: 1, tier: 'L1 核心系统', name: '躯干与四肢高精度关节执行器', stage: 'L4 小批量', state: '推进', stateTone: 'pass', profit: '利润留存高', bottleneck: '高推重比、抗冲击与规模化降本的工程平衡。', localization: '旋转减速器国产化较快，高端线性丝杠与精密母机仍是核心突破口。', role: '核心主环节 · 占整机硬件成本约 35%', falsification: '若主流本体厂大幅放弃线性丝杠路线，执行器结构逻辑需重写。', history: [{ tag: '基准判断 · 2026-11', text: '将线性与旋转关节执行器列为整机硬件核心主线。' }] },
          ea_l2_screw: { depth: 2, tier: 'L2 核心卡点', name: '行星滚柱丝杠（线性关节核心）', stage: 'L3–L4 认证小批', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '螺母内螺纹微米级加工精度、热处理一致性与单根加工节拍。', localization: '高端海外仍占主导，国内正处于 L3 送样认证向 L4 小批量跨越阶段。', role: 'B 类（0→1 高赔率）· 精密线性传动与磨削工艺代表', falsification: '若内螺纹加工良率连续两季无法达标，或被低成本方案替代则证伪。', history: [{ tag: '基准判断 · 2026-11', text: '锁定行星滚柱丝杠为线性关节最大卡点，持续跟踪送样与节拍。' }], update: { state: '条件修正', stateTone: 'warn', entryTag: 'A 级新证据 · 条件修正', entryText: '头部整机厂小批耐久测试反馈内螺纹一致性良率仍需打磨，规模定点延后一季；原有长期壁垒判断完整保留在下方，不作覆盖。', bottleneck: '微米级内螺纹批量一致性良率成为短期兑现卡点，放量节奏向后修正一季等待复测。' } },
          ea_l3_grinder: { depth: 3, tier: 'L3 一级上游母机', name: '高精度内螺纹磨床与旋风铣设备', stage: 'L3–L4 认证小批', state: '推进', stateTone: 'pass', profit: '利润留存高', bottleneck: '海外顶级磨床交期长、单价极高，直接卡住丝杠产能扩张速度与单位折旧。', localization: '国产高端内螺纹磨床处于加速验证替代窗口。', role: '上游卖铲人 · 决定丝杠扩产节拍与资本开支天花板', falsification: '若冷轧等非磨削工艺在不降精度前提下跑通量产则逻辑削弱。', history: [{ tag: '基准判断 · 2026-11', text: '沿丝杠向上游追一层设备，锁定决定扩产上限的内螺纹磨床。' }] },
          ea_l4_bearing_steel: { depth: 4, tier: 'L4 二级上游材料', name: '高纯净度特种轴承钢与超硬砂轮', stage: 'L4 小批量', state: '观察', stateTone: 'muted', profit: '利润留存中', bottleneck: '冶金纯净度与金相均匀性直接决定高负载丝杠的接触疲劳寿命。', localization: '特钢国产稳步推进，高端精密修整砂轮耗材仍具高壁垒。', role: 'C 类（隐形上游）· 成本占比低但直接决定耐久寿命', falsification: '若普通轴承钢可满足三年高负载寿命要求则溢价证伪。', history: [{ tag: '基准判断 · 2026-11', text: '继续向上游追第二层，定位决定疲劳寿命的特钢与耗材。' }] },
          ea_l2_lightweight: { depth: 2, tier: 'L2 核心卡点', name: '整机轻量化结构件与传动减重模块', stage: 'L4 小批量', state: '推进', stateTone: 'pass', profit: '利润留存中', bottleneck: '在不牺牲刚度与耐磨性的前提下压降关节自重，延长续航与动态响应。', localization: '工程塑料与镁铝合金替代方案处于工程定型期。', role: '中游减重模块 · 直接改善续航与电机热负荷', falsification: '若整机出于成本/散热回归全金属结构则轻量化渗透放缓。', history: [{ tag: '基准判断 · 2026-11', text: '从续航与散热约束切入，追踪关节轻量化减重方案。' }] },
          ea_l3_peek: { depth: 3, tier: 'L3 一级上游材料', name: 'PEEK 轻量化树脂与齿轮改性料', stage: 'L4–L5 批量', state: '强化', stateTone: 'pass', profit: '利润留存中', bottleneck: '兼顾高比强度、耐磨自润滑与耐高温，显著降低关节能耗。', localization: '国内已实现树脂聚合量产，更上游卡点在氟酮（DFBP）核心单体。', role: '上游特种材料 · 兼具新能源、航空与具身多主线需求', falsification: '若更低价工程塑料满足齿轮耐磨要求则单机用量承压。', history: [{ tag: '基准判断 · 2026-11', text: '沿轻量化向上追至 PEEK 树脂，并继续下钻单体供给格局。' }] },
          ea_l4_dfbp: { depth: 4, tier: 'L4 二级上游单体', name: '氟酮（DFBP）高纯化学单体', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '合成 PEEK 的关键上游单体，高纯提纯工艺与环保审批构成供给硬壁垒。', localization: '国内龙头具备全球成本与规模竞争力，享受多下游共振弹性。', role: 'C 类（隐形材料冠军）· 跨行业共振的高壁垒上游单体', falsification: '若行业新增单体产能集中释放导致加工费大幅下行则利润弹性证伪。', history: [{ tag: '基准判断 · 2026-11', text: '向上游连追两层挖出氟酮单体，规避下游概念内卷。' }] },
          ea_l1_hand: { depth: 1, tier: 'L1 末端执行', name: '多自由度灵巧手总成', stage: 'L3–L4 认证小批', state: '分歧', stateTone: 'warn', profit: '利润留存高', bottleneck: '在手掌极小体积内兼顾抓取力、响应速度、触觉反馈与三年寿命。', localization: '连杆/腱绳/直驱路线并行迭代极快，单手约占整机 BOM 的 30%。', role: '核心主环节 · 复杂度最高、迭代最快', falsification: '若工业落地长期停留在简单二指夹爪，灵巧手渗透曲线将拉长。', history: [{ tag: '基准判断 · 2026-11', text: '重点追踪灵巧手方案收敛与单手成本曲线。' }] },
          ea_l2_micro_drive: { depth: 2, tier: 'L2 核心卡点', name: '灵巧手微传动（空心杯 / 微型齿轮箱 / 腱绳）', stage: 'L4 小批量', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '极小口径绕线工艺、低噪声高扭矩密度与长周期弯折抗蠕变。', localization: '国内空心杯与微型行星齿轮箱已切入头部验证与小批交付。', role: 'A/B 类 · 灵巧手内部确定性最高的核心驱动件', falsification: '若腱绳疲劳寿命无法通过工业 24 小时连续作业测试则路线承压。', history: [{ tag: '基准判断 · 2026-11', text: '无论连杆还是腱绳，微型高精度驱动均是必选硬部件。' }] },
          ea_l2_tactile: { depth: 2, tier: 'L2 新兴增量', name: '电子皮肤与柔性触觉传感阵列', stage: 'L2–L3 送样认证', state: '新增', stateTone: 'muted', profit: '利润留存高', bottleneck: '多维力/滑移信号解耦、耐弯折漂移控制及与视觉-动作模型实时融合。', localization: '新兴增量赛道，国内外几乎同一起跑线，暂归观察池等待良率验证。', role: '观察池（L2–L3）· 赔率高但量产漂移尚未过关', falsification: '若纯视觉+腕部力控即可满足主流抓取任务则标配进度推迟。', history: [{ tag: '基准判断 · 2026-11', text: '严格按 L2–L3 观察池管理，不把早期送样等同批量供货。' }] },
          ea_l1_sensing: { depth: 1, tier: 'L1 力控感知', name: '六维力/力矩传感器（手腕与脚踝）', stage: 'L3 客户认证', state: '推进', stateTone: 'pass', profit: '利润留存高', bottleneck: '高维串扰解耦算法、微应变片贴片良率与六维联合标定效率。', localization: '自动化标定设备是当前国产降本 0→1 的决定性卡点。', role: 'B 类（0→1）· 毛利极高但产能受制于标定节拍', falsification: '若纯电流环力估计替代手腕物理六维力传感器则单机用量下降。', history: [{ tag: '基准判断 · 2026-11', text: '跟踪六维力自动化标定降本与零漂移批量一致性。' }] }
        },
        updateTarget: 'ea_l2_screw',
        anomalyTarget: 'ea_l4_dfbp',
        noiseSample: 'N 级水稿已自动拦截：某匿名帖子宣称“某公司签下机器人战略合作框架协议”，无具体产品、无金额、无送样实锤——在进入产业链前已被过滤，不污染主视图。',
        anomalyTitle: '池外市场异动雷达 → 反向命中 L4 隐藏上游单体',
        anomalyText: '核心池整机与部件横盘期间，某池外含氟化工单体标的逆势放量突破 60 日平台——雷达自动将其关联至「L4 氟酮 DFBP 单体」，提醒反查多行业需求与产能利用率（A 轨核心池未经人工确认保持冻结）。'
      },
      compute: {
        tab: 'AI 算力互联（7 节点 · 4 级穿刺）',
        shortTab: 'AI 算力互联',
        archetype: '硬科技与算力基建型',
        contradiction: '当前主要矛盾：万卡/十万卡集群下的高速互联信号损耗，与 100kW+ 高密机柜液冷散热物理极限',
        shift: '矛盾转化条件：1.6T 光模块与全液冷成为标配后，利润焦点将向更上游低介电特种材料与激光器芯片转移。',
        indicator: '领先指标：云厂资本开支指引 · 1.6T 光互联占比 · M8 特种树脂与低介电电子布交期',
        branches: [
          { title: '主线 A · 1.6T 光互联 → M8 高速覆铜板 → 特种树脂/铜箔/电子布 → 球形硅微粉（4 级穿刺）', nodes: ['ac_l1_interconnect', 'ac_l2_pcb', 'ac_l3_resin_foil', 'ac_l4_silica'] },
          { title: '主线 B · 高端光芯片与全液冷高密机柜热管理', nodes: ['ac_l2_opt_chip', 'ac_l1_cooling', 'ac_l2_qd_cdu'] }
        ],
        nodes: {
          ac_l1_interconnect: { depth: 1, tier: 'L1 互联主线', name: '1.6T 光互联与高速铜缆/背板系统', stage: 'L4–L5 批量', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '224G 速率下信号衰减急剧放大，功耗、误码率与成本平衡难度跃升。', localization: '光模块封装全球领先，真正高弹性替代在更上游的光芯片与高速基材。', role: 'A 类（核心确定性）· 万卡推理集群刚需主干', falsification: '若头部云厂放缓 1.6T 迭代节奏则景气斜率下修。', history: [{ tag: '基准判断 · 2026-10', text: '单卡制程逼近边际，集群效率瓶颈转向柜间高速互联。' }] },
          ac_l2_pcb: { depth: 2, tier: 'L2 核心卡点', name: 'AI 服务器超高多层高速 PCB / 覆铜板（M8 级）', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '超低介电损耗（Df）、高频信号完整性、高厚径比钻孔与层间对准良率。', localization: 'PCB 与覆铜板中游格局清晰，更紧的卡脖子环节在再往上一层的特种材料。', role: 'A 类 · 已进入批量交付与业绩兑现阶段', falsification: '若无背板纯铜缆方案大幅压缩 PCB 层数则单机价值量承压。', history: [{ tag: '基准判断 · 2026-10', text: '中游进入 L5 放量期，研究重心沿供应链向上游追两层。' }] },
          ac_l3_resin_foil: { depth: 3, tier: 'L3 一级上游材料', name: '碳氢/PPO 特种树脂、HVLP 铜箔与低介电电子布', stage: 'L3–L4 认证小批', state: '推进', stateTone: 'pass', profit: '利润留存高', bottleneck: '极低粗糙度铜箔表面处理与低 Df 树脂配方长期被日美龙头垄断，认证长达 12–18 个月。', localization: '正处 0→1 向 1→N 突破的关键窗口期，预期差显著大于中游组装。', role: 'C 类（隐藏材料冠军）· 成本占比低、性能影响大、认证周期长', falsification: '若覆铜板头部客户验证延期超两季，或海外龙头大幅降价扩产则预期差收窄。', history: [{ tag: '基准判断 · 2026-11', text: '从 M8 覆铜板向上追一层，定位日美垄断且认证极长的特种材料。' }], update: { state: '强化确认', stateTone: 'pass', entryTag: 'S 级供应链实锤 · 强化确认', entryText: '头部覆铜板厂确认国产 HVLP 铜箔与低介电电子布通过高温高湿可靠性验证，且海外材料交期继续拉长——逻辑由「推进」升格为「强化确认」。', bottleneck: '关键可靠性认证过关，下一步看产能爬坡与二线客户批量导入进度。' } },
          ac_l4_silica: { depth: 4, tier: 'L4 二级上游填料', name: '低 α 球形硅微粉与特种石英纤维原料', stage: 'L4 小批量', state: '推进', stateTone: 'pass', profit: '利润留存高', bottleneck: '极低放射性杂质与粒度一致性，直接决定高频覆铜板热膨胀系数与信号损耗。', localization: '成本占比极低但不可替代，属于典型的“上游两层隐形卡点”。', role: 'C 类（隐形上游）· 切换风险高、客户粘性极强', falsification: '若替代填料能以更低成本满足 M8 级热膨胀与损耗指标则逻辑修正。', history: [{ tag: '基准判断 · 2026-11', text: '继续向上追第二层填料原料，完成完整四级穿刺。' }] },
          ac_l2_opt_chip: { depth: 2, tier: 'L2 核心卡点', name: '高端 EML / 硅光 CW 激光器芯片与耦合设备', stage: 'L3–L4 认证小批', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '磷化铟外延生长良率与高速调制带宽，扩产周期长导致长期紧平衡。', localization: '海外龙头份额集中，国产头部光芯片厂加速验证导入。', role: 'B 类 · 光模块内部最紧缺的上游芯片', falsification: '若海外光芯片巨头产能提前大幅释放则紧缺预期缓解。', history: [{ tag: '基准判断 · 2026-11', text: '紧盯磷化铟激光器芯片扩产节奏与良率拐点。' }] },
          ac_l1_cooling: { depth: 1, tier: 'L1 热管理主线', name: '全液冷散热架构（冷板式 / 浸没式）', stage: 'L4–L5 批量', state: '强化', stateTone: 'pass', profit: '利润留存中', bottleneck: '单机柜功耗跨越 100kW+ 后风冷触及物理天花板，零泄漏成为刚性门槛。', localization: '从可选升级为刚需，单机柜散热价值量实现非线性跃升。', role: 'A 类 · 已进入招标与批量交付周期', falsification: '若新一代推理机柜功耗回落至风冷区间则渗透放缓。', history: [{ tag: '基准判断 · 2026-10', text: '液冷由试点验证正式跨入批量招采交付。' }] },
          ac_l2_qd_cdu: { depth: 2, tier: 'L2 核心卡点', name: '盲插快接头（UQD）、CDU 分配单元与微通道冷板', stage: 'L4 小批量', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '千次带压插拔零滴漏——失效一次即损毁百万元级算力节点，验证代价极高。', localization: '海外快接头长期高溢价，通过严苛认证的国内厂商开始切入。', role: 'B/C 类 · 价值占比小但失效代价极大，毛利显著高于整机壳体', falsification: '若行业降本引发快接头价格战则高毛利假设修正。', history: [{ tag: '基准判断 · 2026-11', text: '在液冷内部精准锁定利润留存最高的盲插快接头卡点。' }] }
        },
        updateTarget: 'ac_l3_resin_foil',
        anomalyTarget: 'ac_l4_silica',
        noiseSample: 'N 级水稿已自动拦截：二手自媒体翻炒上季度 GPU 出货旧传闻，无新信源与新口径——在入库前已被自动挡在门外。',
        anomalyTitle: '池外市场异动雷达 → 反向命中 L4 球形硅微粉/石英纤维',
        anomalyText: '核心算力股高位震荡期间，某池外特种石英纤维与低 α 球形硅微粉标的连续 5 日逆势放量走强——雷达自动挂接至「L4 二级上游填料」并触发下游客户认证反查（A 轨核心池保持冻结）。'
      },
      power: {
        tab: 'AIDC 电力与电网（7 节点 · 3 级穿刺）',
        shortTab: 'AIDC 电力',
        archetype: '周期资源与电力基建型',
        contradiction: '当前主要矛盾：全球 AI 数据中心爆发式用电需求 vs 变压器及上游核心器件 2–3 年的刚性扩产周期',
        shift: '矛盾转化条件：传统主变产能补齐后，利润焦点将从一次设备向 AIDC 800V 高压直流/固态变压器与构网型储能迁移。',
        indicator: '领先指标：电力设备出口订单排期 · 特高压核准线路数 · AIDC 800V 直流招采占比',
        branches: [
          { title: '主线 A · 主网变压器出海 → 分接开关 / 铁芯总成 → 高磁感取向硅钢（3 级穿刺）', nodes: ['gp_l1_transformer', 'gp_l2_tap_changer', 'gp_l2_core_assembly', 'gp_l3_silicon_steel'] },
          { title: '主线 B · 特高压柔直主干与 AIDC 机柜末端 800V 供电革命', nodes: ['gp_l1_uhv', 'gp_l2_valve', 'gp_l1_aidc_power'] }
        ],
        nodes: {
          gp_l1_transformer: { depth: 1, tier: 'L1 全球紧缺', name: '主网变压器与海外电网出海', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '欧美老旧电网改造叠加 AI 数据中心新建，交付周期拉长至 2–3 年，海外认证门槛极高。', localization: '具备海外准入认证与产能布局的国内龙头享有显著量价红利。', role: 'A 类（核心确定性）· 订单排期饱满、出海业绩兑现', falsification: '若海外贸易壁垒受阻或全球电网资本开支增速显著回落则景气修正。', history: [{ tag: '基准判断 · 2026-10', text: '海关出口数据与海外电网指引相互印证，确认长交付周期。' }] },
          gp_l2_tap_changer: { depth: 2, tier: 'L2 核心卡点', name: '特高压有载分接开关与高压套管', stage: 'L4–L5 批量', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '带负载切档的机械与灭弧可靠性——失效即导致整台主变停运，更换代价极高。', localization: '全球双寡头格局极稳固，国内龙头在超高压/特高压级实现 0→1 突破。', role: 'A 类 · 单台成本占比不高但利润留存度最高的核心卡点', falsification: '若特高压核准节奏放缓或海外市场拓展不及预期则弹性下修。', history: [{ tag: '基准判断 · 2026-10', text: '锁定分接开关为变压器整机中壁垒最厚、毛利最高的单环节。' }] },
          gp_l2_core_assembly: { depth: 2, tier: 'L2 中游组件', name: '高能效低损耗变压器铁芯与绕组总成', stage: 'L5 批量量产', state: '推进', stateTone: 'pass', profit: '利润留存中', bottleneck: '满足海外严苛能效与低噪声标准，叠片工艺与绝缘可靠性决定设备运行寿命。', localization: '国内高端制造具备全球交付力，上游强依赖高等级取向硅钢。', role: '中游核心制造 · 承接整机产能并向上游传导材料需求', falsification: '若非晶合金等替代铁芯快速普及则传统硅钢铁芯需求受影响。', history: [{ tag: '基准判断 · 2026-11', text: '顺着能效标准继续向上游追问核心基材。' }] },
          gp_l3_silicon_steel: { depth: 3, tier: 'L3 一级上游基材', name: '高磁感取向硅钢（HiB 级）与特种绝缘纸', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存中', bottleneck: '直接决定变压器空载铁损，冶炼冷轧与高温退火工艺门槛极高、扩产慢。', localization: '高等级产能高度集中，供给刚性强。', role: 'C 类（上游刚性基材）· 产能壁垒支撑高景气价格', falsification: '若高等级取向硅钢新增产线集中投放导致加工费下滑则逻辑削弱。', history: [{ tag: '基准判断 · 2026-11', text: '沿主变向上游穿刺至 HiB 硅钢与特种绝缘纸。' }] },
          gp_l1_uhv: { depth: 1, tier: 'L1 输电主干', name: '特高压柔性直流输电系统', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '跨区域绿电远距离外送，以及西部算力枢纽的电网稳定性支撑。', localization: '国内全链条技术全球领先，高集中度寡头格局。', role: 'A 类 · 国家能源主干网长周期确定性底座', falsification: '若年度核准开工线路数明显低于规划则景气周期延后。', history: [{ tag: '基准判断 · 2026-10', text: '“算力的尽头是电力”，特高压承载跨区算电协同。' }] },
          gp_l2_valve: { depth: 2, tier: 'L2 核心卡点', name: '柔直换流阀、直流控保与高压功率半导体', stage: 'L5 批量量产', state: '强化', stateTone: 'pass', profit: '利润留存高', bottleneck: '大功率高压 IGBT 长期可靠性与毫秒级故障保护算法。', localization: '控保与换流阀壁垒极高、竞争格局极度集中。', role: 'A 类 · 特高压项目内技术壁垒最高的利润核心', falsification: '若柔直线路在新批特高压中占比下滑则价值量预期修正。', history: [{ tag: '基准判断 · 2026-10', text: '确认柔直换流阀与控保占据特高压核心利润池。' }] },
          gp_l1_aidc_power: { depth: 1, tier: 'L1 末端配电革命', name: 'AIDC 800V 高压直流（HVDC）/ 固态变压器（SST）', stage: 'L3–L4 认证小批', state: '新增', stateTone: 'muted', profit: '利润留存高', bottleneck: 'AI 集群引发毫秒级阶跃功率波动，要求更高供电效率、更小占地与极速备电。', localization: '从传统 UPS 向 800V HVDC / SST 升级，单兆瓦价值量跃迁。', role: 'B 类（0→1 新趋势）· 数据中心机柜末端配电架构迭代', falsification: '若主流云厂维持改良型传统 UPS 而不切换直流架构则进展延后。', history: [{ tag: '基准判断 · 2026-11', text: '新提出因果链：高密 AI 机柜倒逼末端供电向高压直流升级。' }], update: { state: '强化确认', stateTone: 'pass', entryTag: 'S 级招采实锤 · 强化确认', entryText: '多地新批次智算中心正式招标文件明确要求 800V 高压直流与构网型储能配套——逻辑由「新增」跃迁为「强化确认」，兑现锚点推进至招采落地。', bottleneck: '招采细则落地印证架构迭代提速，焦点转向碳化硅功率器件成本与交付周期。' } }
        },
        updateTarget: 'gp_l1_aidc_power',
        anomalyTarget: 'gp_l3_silicon_steel',
        noiseSample: 'N 级水稿已自动拦截：空泛评论“AI 时代一定缺电”，无具体招采、无产能缺口、无产品口径——四级漏斗直接拦截，不推入研究视图。',
        anomalyTitle: '池外市场异动雷达 → 反向命中 L3 上游特种基材',
        anomalyText: '主网设备平稳期间，某池外出口变压器绝缘纸与 HiB 硅钢配套标的逆势放量走强——雷达自动挂接至「L3 上游核心基材」并提示反查出口订单与产能利用率（A 轨核心池保持冻结）。'
      }
    };

    let chainKey = chains[saved.chainKey] ? saved.chainKey : 'embodied';
    let nodeId = (saved.nodeId && chains[chainKey].nodes[saved.nodeId]) ? saved.nodeId : chains[chainKey].branches[0].nodes[0];
    let appliedUpdate = !!saved.appliedUpdate;
    let noiseBlocked = !!saved.noiseBlocked;
    let anomalyOn = !!saved.anomalyOn;

    const longestStatus = en
      ? 'Off-core anomaly mapped directly to High-Purity DFBP Chemical Monomer — prompts blind-spot check while Core Pool stays locked.'
      : '池外异动已反向定位至「氟酮（DFBP）高纯化学单体」，提示补盲核查且不擅改 A 轨核心池。';

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'ChainPulse Complete Industrial Chain Workbench' : 'ChainPulse 完整产业链与动态演化演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow ut-caption">ChainPulse　/　${en ? 'COMPLETE CHAIN WORKFLOW' : '完整产业链工作台体验'}</span>
            <h2 class="ut-section">${en ? 'Trace complete 4-tier supply chains upstream, filter noise, evolve living logic & catch market blind spots' : '浏览完整 4 级上游穿刺产业链，体验四级降噪、活逻辑演化与池外异动反查'}</h2>
            <p class="sb-sub ut-summary">${en ? 'Switch between 3 complete open-source chains (11 / 7 / 7 real nodes). Click any node down to L4 hidden raw materials, try feeding noise vs real evidence, or trigger an off-core market anomaly.' : '切换三条完整开源产业链（具身智能 11 节点 / 算力 7 节点 / 电力 7 节点），从终端一路点到 L4 隐形上游原料；试投一条水稿看如何拦截，再投实锤证据与池外异动。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select industrial chain' : '切换产业链'}">
            <button type="button" class="sb-tab" data-feel="off" data-cp-chain="embodied" aria-pressed="${chainKey === 'embodied'}">${chains.embodied.shortTab}</button>
            <button type="button" class="sb-tab" data-feel="off" data-cp-chain="compute" aria-pressed="${chainKey === 'compute'}">${chains.compute.shortTab}</button>
            <button type="button" class="sb-tab" data-feel="off" data-cp-chain="power" aria-pressed="${chainKey === 'power'}">${chains.power.shortTab}</button>
          </div>
        </div>

        <div class="cp-macro-banner" id="sb-cp-macro"></div>

        <div class="cp-workbench-grid">
          <div class="sb-panel cp-tree-panel">
            <div class="sb-panel-title"><span id="sb-cp-tree-title"></span><span id="sb-cp-arch-tag"></span></div>
            <div class="cp-branches" id="sb-cp-branches"></div>
          </div>

          <div class="cp-inspector-col">
            <div class="sb-panel" id="sb-cp-node-panel">
              <div class="sb-panel-title"><span id="sb-cp-node-title"></span><span class="ut-number ut-unit" id="sb-cp-node-stage"></span></div>
              <div class="cp-node-meta-row" id="sb-cp-node-meta"></div>
              <div class="cp-thesis-box">
                <p class="cp-thesis-main" id="sb-cp-bottleneck"></p>
                <div class="cp-evidence" id="sb-cp-localization"></div>
                <div class="cp-falsify" id="sb-cp-falsify"></div>
              </div>
            </div>

            <div class="sb-panel" id="sb-cp-hist-panel">
              <div class="sb-panel-title">
                <span>${en ? 'LIVING LOGIC HISTORY · NEVER OVERWRITTEN' : '活逻辑演化记录（留痕不覆盖旧判断）'}</span>
                <span class="ut-unit"><span class="m-total"><span id="sb-cp-hist-num">1</span></span>${en ? ' VER' : ' 条留痕'}</span>
              </div>
              <ul class="cp-history-list" id="sb-cp-history"></ul>
              <div class="cp-noise-box" id="sb-cp-noise" hidden></div>
              <div class="cp-radar-box" id="sb-cp-radar">
                <div class="cp-radar-head"><span id="sb-cp-radar-title"></span><span class="sb-badge muted" id="sb-cp-radar-badge"></span></div>
                <div id="sb-cp-radar-body"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="select" id="sb-cp-noise-btn" aria-pressed="false"><span data-press-face><span data-feel-slot><span data-face-label></span><span aria-hidden="true" inert data-feel-space>${en ? '1. Feed N-tier noise (filter test)' : '1. 投一条 N 级水稿（测试降噪）'}</span></span></span></button>
            <button type="button" class="sb-btn primary" data-feel="solid" data-intent="add" id="sb-cp-feed"><span data-press-face><span data-feel-slot><span data-face-label></span><span aria-hidden="true" inert data-feel-space>${en ? '2. Feed S/A real evidence (evolve)' : '2. 投入 S/A 级实锤证据（演进留痕）'}</span></span></span></button>
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="select" id="sb-cp-anomaly" aria-pressed="false"><span data-press-face><span data-feel-slot><span data-face-label></span><span aria-hidden="true" inert data-feel-space>${en ? '3. Trigger off-core anomaly (B-track)' : '3. 触发池外异动反查（B轨雷达）'}</span></span></span></button>
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="back" id="sb-cp-reset"><span data-press-face>${en ? 'Reset ↻' : '重置 ↻'}</span></button>
          </div>
          <div class="sb-status-slot" data-feel-slot>
            <div class="sb-status" aria-hidden="true" inert data-feel-space>${longestStatus}</div>
            <div class="sb-status is-ok" id="sb-cp-status" role="status"></div>
          </div>
        </div>
      </section>
    `;

    const macroEl = host.querySelector('#sb-cp-macro');
    const treeTitleEl = host.querySelector('#sb-cp-tree-title');
    const archTagEl = host.querySelector('#sb-cp-arch-tag');
    const branchesEl = host.querySelector('#sb-cp-branches');
    const nodePanelEl = host.querySelector('#sb-cp-node-panel');
    const histPanelEl = host.querySelector('#sb-cp-hist-panel');
    const titleEl = host.querySelector('#sb-cp-node-title');
    const stageEl = host.querySelector('#sb-cp-node-stage');
    const metaEl = host.querySelector('#sb-cp-node-meta');
    const bottleneckEl = host.querySelector('#sb-cp-bottleneck');
    const localizationEl = host.querySelector('#sb-cp-localization');
    const falsifyEl = host.querySelector('#sb-cp-falsify');
    const histNumEl = host.querySelector('#sb-cp-hist-num');
    const histEl = host.querySelector('#sb-cp-history');
    const noiseEl = host.querySelector('#sb-cp-noise');
    const radarEl = host.querySelector('#sb-cp-radar');
    const radarTitleEl = host.querySelector('#sb-cp-radar-title');
    const radarBadgeEl = host.querySelector('#sb-cp-radar-badge');
    const radarBodyEl = host.querySelector('#sb-cp-radar-body');
    const noiseBtn = host.querySelector('#sb-cp-noise-btn');
    const feedBtn = host.querySelector('#sb-cp-feed');
    const anomalyBtn = host.querySelector('#sb-cp-anomaly');
    const resetBtn = host.querySelector('#sb-cp-reset');
    const statusEl = host.querySelector('#sb-cp-status');

    const syncTabs = switcher(host, '[data-cp-chain]', kit);

    function buildBranchesDOM() {
      const chain = chains[chainKey];
      branchesEl.innerHTML = chain.branches.map(br => `
        <div class="cp-branch">
          <div class="cp-branch-head">${br.title}</div>
          <div class="cp-branch-nodes">
            ${br.nodes.map(id => {
              const n = chain.nodes[id];
              return `
                <button type="button" class="cp-tree-node depth-${n.depth}" data-feel="item" data-intent="select" data-cp-node="${id}" aria-pressed="false">
                  <span class="cp-node-face" data-press-face>
                    <span class="cp-tree-left">
                      <span class="cp-tier ut-caption">${n.tier}</span>
                      <strong>${n.name}</strong>
                    </span>
                    <span class="cp-tree-right">
                      <span class="cp-stage-chip ut-number ut-unit">${n.stage}</span>
                      <span class="sb-badge" data-node-badge></span>
                    </span>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');

      branchesEl.querySelectorAll('[data-cp-node]').forEach(btn => {
        btn.addEventListener('click', () => {
          nodeId = btn.dataset.cpNode;
          render('node');
        });
      });
    }

    function render(eventType) {
      const chain = chains[chainKey];
      if (!chain.nodes[nodeId]) nodeId = chain.branches[0].nodes[0];

      host.querySelectorAll('[data-cp-chain]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cpChain === chainKey)));
      syncTabs();

      macroEl.innerHTML = `
        <div class="cp-macro-main"><strong>${chain.contradiction}</strong></div>
        <div class="cp-macro-sub"><span>${chain.shift}</span><span>${chain.indicator}</span></div>
      `;
      treeTitleEl.textContent = chain.tab;
      archTagEl.textContent = chain.archetype;

      branchesEl.querySelectorAll('[data-cp-node]').forEach(btn => {
        const id = btn.dataset.cpNode;
        const n = chain.nodes[id];
        const evolved = appliedUpdate && id === chain.updateTarget && n.update;
        const alerted = anomalyOn && id === chain.anomalyTarget;
        const stText = evolved ? n.update.state : n.state;
        const stTone = evolved ? n.update.stateTone : n.stateTone;
        btn.setAttribute('aria-pressed', String(id === nodeId));
        btn.classList.toggle('is-alert', alerted);
        const badge = btn.querySelector('[data-node-badge]');
        if (badge) {
          badge.className = `sb-badge ${alerted ? 'fail' : stTone}`;
          badge.textContent = alerted ? (en ? 'Anomaly' : '池外异动') : stText;
        }
      });

      const active = chain.nodes[nodeId];
      const activeEvolved = appliedUpdate && nodeId === chain.updateTarget && active.update;

      titleEl.textContent = `${active.tier} · ${active.name}`;
      stageEl.textContent = active.stage;
      metaEl.innerHTML = `
        <span class="sb-badge ${activeEvolved ? active.update.stateTone : active.stateTone}">${activeEvolved ? active.update.state : active.state}</span>
        <span class="sb-badge muted">${active.profit}</span>
        <span class="cp-role-note">${active.role}</span>
      `;
      bottleneckEl.textContent = (en ? 'Core Bottleneck: ' : '核心瓶颈：') + (activeEvolved ? active.update.bottleneck : active.bottleneck);
      localizationEl.textContent = (en ? 'Competition & Localization: ' : '格局与国产替代：') + active.localization;
      falsifyEl.textContent = (en ? 'Falsification Line: ' : '证伪红线：') + active.falsification;

      const historyItems = activeEvolved
        ? [{ tag: active.update.entryTag, text: active.update.entryText, isNew: true }, ...active.history.map(h => ({ ...h, isArchived: true }))]
        : active.history.map(h => ({ ...h, isNew: false }));

      fx.total(histNumEl, historyItems.length, { instant: eventType === 'init' || eventType === 'chain' });
      histEl.innerHTML = historyItems.map(h => `
        <li class="cp-history-item ${h.isNew ? 'is-new' : ''} ${h.isArchived ? 'is-archived' : ''}">
          <div class="cp-history-head"><span>${h.tag}</span><span>${h.isArchived ? (en ? 'Archived' : '旧判断留痕') : (en ? 'Active' : '当前生效')}</span></div>
          <div>${h.text}</div>
        </li>
      `).join('');

      noiseEl.hidden = !noiseBlocked;
      noiseEl.textContent = chain.noiseSample;

      radarEl.classList.toggle('is-triggered', anomalyOn);
      radarTitleEl.textContent = anomalyOn
        ? chain.anomalyTitle
        : (en ? 'Off-Core Market Anomaly Radar · Standby' : '「核心池 × 池外异动」双轨反查 · 待命');
      radarBadgeEl.textContent = anomalyOn ? (en ? 'CHECK BLIND SPOT' : '命中上游盲区') : (en ? '2s / 15s LIVE' : '2s / 15s 监控');
      radarBadgeEl.className = `sb-badge ${anomalyOn ? 'fail' : 'muted'}`;
      radarBodyEl.textContent = anomalyOn
        ? chain.anomalyText
        : (en ? 'Core Pool stays human-locked. When an off-core stock moves abnormally, ChainPulse maps it back to the matching upstream tier for verification.' : 'A 轨核心池由人工锁定；当池外标的走出反常强弱时，系统自动定位到对应上游卡点并提示核查基本面。');

      noiseBtn.setAttribute('aria-pressed', String(noiseBlocked));
      setFace(noiseBtn, noiseBlocked
        ? (en ? 'Noise blocked (N-Tier) ✓' : '水稿已拦截（N 级）✓')
        : (en ? 'Test noise rumor (N-Tier)' : '试投一条水稿（测试降噪）'));

      feedBtn.disabled = appliedUpdate;
      setFace(feedBtn, appliedUpdate
        ? (en ? 'Real evidence evolved ✓' : '实锤证据已演化 ✓')
        : (en ? 'Feed S/A-Tier real evidence' : '投递 S/A 级实锤证据'));

      anomalyBtn.setAttribute('aria-pressed', String(anomalyOn));
      setFace(anomalyBtn, anomalyOn
        ? (en ? 'Clear market anomaly' : '清除池外异动')
        : (en ? 'Trigger off-core anomaly' : '触发池外异动反查'));

      resetBtn.disabled = !appliedUpdate && !anomalyOn && !noiseBlocked;

      if (eventType === 'noise') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? '4-tier filter intercepted an N-grade rumor with zero specs — chain nodes stayed clean.'
          : '四级降噪漏斗拦截了无金额无产品的 N 级水稿，产业链主视图零污染。';
        if (noiseBlocked) fx.pulse(noiseEl, .9);
      } else if (eventType === 'feed') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? `Real evidence evolved "${active.name}" — previous baseline stays archived below.`
          : `实锤证据已驱动「${active.name}」状态演化，旧基准完整保留在历史轨中。`;
        fx.flight({
          key: 'cp-feed',
          from: feedBtn,
          to: () => histEl.querySelector('.is-new') || histPanelEl,
          art: () => makeFlightSvg('doc'),
          valid: () => appliedUpdate
        });
      } else if (eventType === 'anomaly') {
        statusEl.className = anomalyOn ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = anomalyOn
          ? (en ? `Off-core anomaly mapped directly to "${active.name}" — prompts blind-spot check while Core Pool stays locked.` : `池外异动已反向定位至「${active.name}」，提示补盲核查且不擅改 A 轨核心池。`)
          : (en ? 'Market anomaly cleared.' : '已清除池外异动信号，恢复常规监控。');
        if (anomalyOn) {
          fx.flight({
            key: 'cp-anomaly',
            from: anomalyBtn,
            to: () => branchesEl.querySelector(`[data-cp-node="${chain.anomalyTarget}"]`),
            art: () => makeFlightSvg('radar'),
            valid: () => anomalyOn
          });
          fx.pulse(radarEl, 1);
        }
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? `Inspecting ${active.tier}: ${active.name} (${active.stage})`
          : `当前查看 ${active.tier}：${active.name}（${active.stage}）`;
        if (eventType === 'node') fx.pulse(nodePanelEl, .65);
      }
      fx.reconcile();
    }

    host.querySelectorAll('[data-cp-chain]').forEach(btn => {
      btn.addEventListener('click', () => {
        chainKey = btn.dataset.cpChain;
        nodeId = chains[chainKey].branches[0].nodes[0];
        appliedUpdate = false;
        noiseBlocked = false;
        anomalyOn = false;
        buildBranchesDOM();
        render('chain');
      });
    });

    noiseBtn.addEventListener('click', () => { noiseBlocked = !noiseBlocked; render('noise'); });
    feedBtn.addEventListener('click', () => { appliedUpdate = true; nodeId = chains[chainKey].updateTarget; render('feed'); });
    anomalyBtn.addEventListener('click', () => {
      anomalyOn = !anomalyOn;
      if (anomalyOn) nodeId = chains[chainKey].anomalyTarget;
      render('anomaly');
    });
    resetBtn.addEventListener('click', () => {
      appliedUpdate = false;
      noiseBlocked = false;
      anomalyOn = false;
      render('reset');
    });

    buildBranchesDOM();
    render('init');
    return () => ({ chainKey, nodeId, appliedUpdate, noiseBlocked, anomalyOn });
  }

  /* =====================================================================
     3. Threadline · 完整多 AI 协同现场（合入沙箱→主目录 / 撤回反向物理去向 fx.flight + contact.js）
     ===================================================================== */
  function mountThreadline(host, kit, fx, saved) {
    const en = isEn();
    const scenarios = en ? {
      backend: {
        tab: '1. Code & Review',
        hostApp: 'Antigravity (Current Window)',
        peerApp: 'Codex (Native Local MCP)',
        prompt: '“We finalized the memory split rules. Have Codex implement the state machine in an isolated copy and iterate until zero edge-case bugs remain.”',
        pins: [
          'Never write to uncommitted drafts in main workspace',
          'Keep finalized UI copy & API field names verbatim',
          'Verify all state transitions with unit tests before merge'
        ],
        rounds: [
          { tag: 'Round 1 · Sandbox', note: 'Codex implemented state machine; auto-review caught 1 race condition on rapid undo.' },
          { tag: 'Round 2 · Converged', note: 'Fixed undo lock in same Codex session; 18/18 regression tests green with 0 remaining items.' }
        ],
        diffLines: [
          '+ src/memory/stateMachine.ts  (+64 / -8)  isolated temp vs permanent ledger',
          '+ tests/memory.spec.ts        (+42 / -0)  covers rapid undo & draft isolation',
          '✓ Regression suite: 18 / 18 PASS inside isolated Git worktree'
        ],
        mainMerged: 'Conflict check passed and original files backed up automatically. Edits applied to main workspace; isolated worktree cleaned up.'
      },
      ui: {
        tab: '2. UI Polish',
        hostApp: 'Codex (Current Window)',
        peerApp: 'Antigravity (Native Local MCP)',
        prompt: '“Backend tests are green, but the page still reads like an engineer’s log. Call Antigravity in-place to refine layout rhythm and plain-language copy.”',
        pins: [
          'Preserve all data-test hooks & API keys unchanged',
          'Zero horizontal overflow at 390px mobile viewport',
          'Follow 0.75× motion pacing & reduced-motion fallback'
        ],
        rounds: [
          { tag: 'Round 1 · Sandbox', note: 'Antigravity rewrote copy & layout in isolated copy; mobile audit caught narrow label wrap.' },
          { tag: 'Round 2 · Converged', note: 'Widened label track to 9.6rem; 1280px & 390px Chrome checks passed with 0 console errors.' }
        ],
        diffLines: [
          '+ assets/yuguang.css     (+58 / -2)  plain-language compare & HR tech card',
          '+ assets/editorial.css   (+7 / -2)   responsive column width at 390px & EN',
          '✓ Dual-viewport Chrome check (1280px & 390px): 0 overflow, 0 errors'
        ],
        mainMerged: 'Conflict check passed and original files backed up automatically. UI polish merged into main workspace; sandbox removed.'
      },
      panel: {
        tab: '3. 3-AI Panel',
        hostApp: 'Current Window (Frozen Snapshot)',
        peerApp: 'Codex + Claude Code + DeepSeek',
        prompt: '“Before shipping this release, freeze one read-only snapshot and ask 3 peer AIs to audit independently so they cannot copy each other’s blind spots.”',
        pins: [
          'Strict read-only sandbox (0 writes allowed)',
          'Freeze identical commit snapshot across all peers',
          'Max 1 vote per engine per file; isolate single-engine outages'
        ],
        rounds: [
          { tag: 'Codex · P0 Hit', note: 'Flagged missing conflict check when target file changed outside sandbox.' },
          { tag: 'Claude Code · P1 Hit', note: 'Flagged focus loss when closing modal via Escape on keyboard.' },
          { tag: 'DeepSeek · Isolated', note: 'Simulated API timeout isolated cleanly — panel still returned 2/3 verified verdicts.' }
        ],
        diffLines: [
          '✓ Frozen snapshot hash: sha256:9c4e…a12f (read-only S2 Seatbelt)',
          '✓ Consensus P0/P1 table merged (2/3 active peers, 1 timeout isolated)',
          '✓ Main workspace untouched: 0 writes during audit panel'
        ],
        mainMerged: 'Audit findings pinned to shared memory board for targeted fix; read-only snapshot discarded cleanly.'
      }
    } : {
      backend: {
        tab: '1. 写码与复核',
        hostApp: 'Antigravity（当前窗口）',
        peerApp: 'Codex（本机 MCP 原地调用）',
        prompt: '“三层记忆规则已经聊透了，直接派 Codex 在隔离副本里实现状态流转并连续审查，直到边界漏洞全部清零，别碰我主目录的未提交草稿。”',
        pins: [
          '主工作区未提交草稿绝对零越界写入',
          '锁死已确认的接口字段名与对外文案不被改写',
          '合入前必须在隔离副本跑通全部自动化回归测试'
        ],
        rounds: [
          { tag: '第 1 轮 · 隔离试改', note: 'Codex 完成初版实现；自动复核揪出 1 处连续撤回时的状态竞争漏洞。' },
          { tag: '第 2 轮 · 同会话归零', note: '沿用同一 Codex 会话修补并发锁；18/18 项回归全绿，剩余问题清零。' }
        ],
        diffLines: [
          '+ src/memory/stateMachine.ts  (+64 / -8)  严格拆分本轮临时态与永久账本',
          '+ tests/memory.spec.ts        (+42 / -0)  覆盖连点撤回与草稿隔离断言',
          '✓ 隔离副本测试回执：18 / 18 全绿（Git Worktree 独立验证）'
        ],
        mainMerged: '合入前冲突校验通过，已自动备份原件并原子写入主工作区；隔离沙箱自动销毁零残留。'
      },
      ui: {
        tab: '2. 改界面与文案',
        hostApp: 'Codex（当前窗口）',
        peerApp: 'Antigravity（本机 MCP 原地调用）',
        prompt: '“后端接口和单测都全绿了，但页面看着太工程师化。留在当前窗口唤 Antigravity 在隔离副本里重写通俗文案并打磨排版。”',
        pins: [
          '保留全部接口字段与回归测试钩子不变',
          '桌面 1280px 与手机 390px 均零横向溢出',
          '严守 0.75× 动效节奏与减少动态模式降级'
        ],
        rounds: [
          { tag: '第 1 轮 · 隔离重塑', note: 'Antigravity 重写白话文案与排版；真机截图目视查出英文左栏轻微偏窄。' },
          { tag: '第 2 轮 · 复验闭环', note: '放宽英文标签列并允许自然换行；桌面与手机双视口复验 0 报错、0 撞字。' }
        ],
        diffLines: [
          '+ assets/yuguang.css     (+58 / -2)  新增通俗对比区与 HR 技术专栏卡片',
          '+ assets/editorial.css   (+7 / -2)   校准英文左栏列宽与 390px 单列自适应',
          '✓ 正式 Chrome 双视口验收（1280px & 390px）：0 溢出、0 控制台错误'
        ],
        mainMerged: '合入前冲突校验通过，已自动备份原件并落盘至主工作区；临时截图与隔离副本自动清理。'
      },
      panel: {
        tab: '3. 三端并发盲审',
        hostApp: '当前窗口（冻结同一快照）',
        peerApp: 'Codex + Claude Code + DeepSeek',
        prompt: '“准备发版前别只靠一个模型自审：冻结当前只读快照，同时派三款 AI 独立盲审挑错，互不串稿，单端超时也不拖垮整场审查。”',
        pins: [
          '只读 Seatbelt 沙箱（绝对禁止任何写入）',
          '所有参审引擎锁定完全一致的冻结代码快照',
          '每引擎每文件最多投 1 票，单端超时自动故障隔离'
        ],
        rounds: [
          { tag: 'Codex · P0 命中', note: '揪出主目录外部变动时缺少前置哈希冲突校验的风险。' },
          { tag: 'Claude Code · P1 命中', note: '指出键盘按 Esc 关闭弹窗后焦点未归还触发按钮。' },
          { tag: 'DeepSeek · 故障隔离', note: '模拟凭据/网络超时自动隔离，不中断其余两端的完整审稿汇总。' }
        ],
        diffLines: [
          '✓ 冻结只读快照指纹：sha256:9c4e…a12f（macOS S2 Seatbelt 锁死）',
          '✓ 聚合盲审裁决：2/3 在线引擎返回结构化 P0/P1 清单，1 端异常安全隔离',
          '✓ 主工作区全程只读：0 写入、0 副作用'
        ],
        mainMerged: '盲审共识已写入共享记忆板供后续定点修复；只读快照自动清理完毕。'
      }
    };

    let scKey = scenarios[saved.scKey] ? saved.scKey : 'backend';
    let phase = ['idle', 'sandbox', 'merged', 'undone'].includes(saved.phase) ? saved.phase : 'idle';

    const longestStatus = en
      ? 'Multi-round review passed in isolated copy while main workspace stayed untouched. Ready to merge safely.'
      : '对端已在隔离副本跑通多轮审查与测试，主目录仍零写入；下一步可校验冲突并安全合入。';

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'Threadline Complete Multi-AI Collaboration Demo' : 'Threadline 完整多 AI 协同演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow ut-caption">Threadline　/　${en ? 'FULL WORKFLOW DEMO' : '完整协作现场体验'}</span>
            <h2 class="ut-section">${en ? 'Call peer AIs in-place, run multi-round reviews in an isolated copy & undo in one click' : '不切窗口调用多款 AI 长板：看共享记忆、多轮复核、隔离 Diff 与一键撤回'}</h2>
            <p class="sb-sub ut-summary">${en ? 'Switch between 3 real workflows (including a 3-engine frozen blind panel). Step 1 runs edits in an isolated copy with 0 writes to your files; Step 2 merges safely with backup; Step 3 rolls back byte-for-byte.' : '切换三种真实协同场景（含三引擎并发盲审）。按 1 → 2 → 3 体验：先在隔离副本跑通多轮审查与测试，看主目录保持零写入，再校验合入与一键无损撤回。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select workflow scenario' : '切换协作场景'}">
            <button type="button" class="sb-tab" data-feel="off" data-tl-sc="backend" aria-pressed="${scKey === 'backend'}">${scenarios.backend.tab}</button>
            <button type="button" class="sb-tab" data-feel="off" data-tl-sc="ui" aria-pressed="${scKey === 'ui'}">${scenarios.ui.tab}</button>
            <button type="button" class="sb-tab" data-feel="off" data-tl-sc="panel" aria-pressed="${scKey === 'panel'}">${scenarios.panel.tab}</button>
          </div>
        </div>

        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title"><span id="sb-tl-host"></span><span id="sb-tl-peer"></span></div>
            <div class="tl-pin">
              <strong>${en ? 'SHARED MEMORY BOARD · PINNED CONSTRAINTS' : '跨端共享记忆板（已锁定的 3 条红线）'}</strong>
              <ul class="tl-pin-list" id="sb-tl-pins"></ul>
            </div>
            <div class="tl-bubble">
              <div class="tl-bubble-role"><span>${en ? 'IN-WINDOW DISPATCH · NO COPY-PASTE' : '留在当前窗口直接派单 · 无需复制粘贴'}</span><span>MCP</span></div>
              <div id="sb-tl-prompt"></div>
            </div>
            <ul class="tl-rounds" id="sb-tl-rounds"></ul>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'ISOLATED SANDBOX VS MAIN WORKSPACE' : '隔离副本（影印件）与主工作区对照'}</span><span id="sb-tl-stage-badge"></span></div>
            <div class="tl-zone" id="sb-tl-sandbox">
              <div class="tl-zone-head"><span>${en ? 'Isolated Copy (Sandbox)' : '隔离副本（独立沙箱）'}</span><span class="sb-badge" id="sb-tl-sb-badge"></span></div>
              <p id="sb-tl-sb-text"></p>
              <pre class="tl-diff" id="sb-tl-diff" hidden></pre>
            </div>
            <div class="tl-zone" id="sb-tl-main">
              <div class="tl-zone-head"><span>${en ? 'Main Workspace (Your Files)' : '主工作区（你的原件与未提交草稿）'}</span><span class="sb-badge" id="sb-tl-main-badge"></span></div>
              <p id="sb-tl-main-text"></p>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn primary" data-feel="solid" data-intent="next" id="sb-tl-run"><span data-press-face></span></button>
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="next" id="sb-tl-apply"><span data-press-face></span></button>
            <button type="button" class="sb-btn" data-feel="quiet" data-intent="back" id="sb-tl-undo"><span data-press-face>${en ? '3. One-click undo' : '3. 一键无损撤回'}</span></button>
          </div>
          <div class="sb-status-slot" data-feel-slot>
            <div class="sb-status" aria-hidden="true" inert data-feel-space>${longestStatus}</div>
            <div class="sb-status" id="sb-tl-status" role="status"></div>
          </div>
        </div>
      </section>
    `;

    const hostEl = host.querySelector('#sb-tl-host');
    const peerEl = host.querySelector('#sb-tl-peer');
    const pinsEl = host.querySelector('#sb-tl-pins');
    const promptEl = host.querySelector('#sb-tl-prompt');
    const roundsEl = host.querySelector('#sb-tl-rounds');
    const stageBadge = host.querySelector('#sb-tl-stage-badge');
    const sbZone = host.querySelector('#sb-tl-sandbox');
    const sbBadge = host.querySelector('#sb-tl-sb-badge');
    const sbText = host.querySelector('#sb-tl-sb-text');
    const diffEl = host.querySelector('#sb-tl-diff');
    const mainZone = host.querySelector('#sb-tl-main');
    const mainBadge = host.querySelector('#sb-tl-main-badge');
    const mainText = host.querySelector('#sb-tl-main-text');
    const runBtn = host.querySelector('#sb-tl-run');
    const applyBtn = host.querySelector('#sb-tl-apply');
    const undoBtn = host.querySelector('#sb-tl-undo');
    const statusEl = host.querySelector('#sb-tl-status');

    const syncTabs = switcher(host, '[data-tl-sc]', kit);

    function render(triggered) {
      const sc = scenarios[scKey];
      const isPanel = scKey === 'panel';
      host.querySelectorAll('[data-tl-sc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tlSc === scKey)));
      syncTabs();

      hostEl.textContent = sc.hostApp;
      peerEl.textContent = sc.peerApp;
      pinsEl.innerHTML = sc.pins.map(p => `<li>${p}</li>`).join('');
      promptEl.textContent = sc.prompt;

      const showRounds = phase === 'sandbox' || phase === 'merged';
      roundsEl.innerHTML = sc.rounds.map(r => `
        <li class="tl-round-item ${showRounds ? 'is-live' : ''}">
          <strong>${r.tag}</strong>
          <span>${r.note}</span>
        </li>
      `).join('');

      diffEl.textContent = sc.diffLines.join('\n');
      sbZone.classList.remove('is-active', 'is-safe');
      mainZone.classList.remove('is-active', 'is-safe');

      setFace(runBtn, isPanel
        ? (en ? '1. Run frozen blind panel' : '1. 启动三端冻结盲审')
        : (en ? '1. Run in isolated copy' : '1. 在隔离副本执行并复核'));
      setFace(applyBtn, isPanel
        ? (en ? '2. Pin findings to memory' : '2. 将盲审结论固定进记忆板')
        : (en ? '2. Check conflicts & merge' : '2. 校验冲突并合入主目录'));

      if (phase === 'idle' || phase === 'undone') {
        stageBadge.textContent = phase === 'undone' ? (en ? 'RESTORED' : '已无损复原') : (en ? 'STANDBY' : '待派单');
        sbBadge.className = 'sb-badge muted';
        sbBadge.textContent = en ? 'CLEAN' : '待创建';
        sbText.textContent = isPanel
          ? (en ? 'Ready to freeze a read-only snapshot across 3 engines.' : '准备冻结只读快照并并发派发给三款 AI 独立盲审。')
          : (en ? 'No sandbox active yet. Click Step 1 to run peer edits & reviews in an isolated copy.' : '尚未创建隔离副本。点下方第 1 步，让对端 AI 在独立沙箱里改代码并跑完多轮复核。');
        diffEl.hidden = true;

        mainZone.classList.add('is-safe');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = phase === 'undone' ? (en ? 'UNDONE · EXACT' : '已按备份复原') : (en ? 'ZERO WRITES' : '零写入保护中');
        mainText.textContent = phase === 'undone'
          ? (en ? 'Main workspace restored byte-for-byte from pre-merge backup; your drafts are intact.' : '已按合入前的自动备份逐字节复原，未提交草稿完好无损。')
          : (en ? 'Your main workspace & uncommitted drafts stay completely untouched.' : '你的主工作区与未提交草稿保持原样，绝不承担越界改写风险。');
      } else if (phase === 'sandbox') {
        stageBadge.textContent = isPanel ? (en ? 'PANEL COMPLETE' : '盲审结果就绪') : (en ? 'SANDBOX VERIFIED' : '隔离验证全绿');
        sbZone.classList.add('is-active');
        sbBadge.className = 'sb-badge warn';
        sbBadge.textContent = isPanel ? (en ? '2/3 VERIFIED' : '2/3 绿灯 · 1 隔离') : (en ? 'TESTS PASS' : '审查全绿');
        sbText.textContent = isPanel
          ? (en ? 'Concurrent read-only blind panel finished with single-engine fault isolation:' : '三端并发盲审完成，单端超时已自动隔离，结果如下：')
          : (en ? 'Multi-round review converged inside isolated copy; inspect diff & test receipt before merging:' : '隔离副本内多轮审查归零并跑通测试，先核对 Diff 与回执再决定是否合入：');
        diffEl.hidden = false;

        mainZone.classList.add('is-safe');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = en ? 'STILL 0 WRITES' : '主目录零写入';
        mainText.textContent = en
          ? 'Main workspace still has 0 writes. Only merges after your explicit approval in Step 2.'
          : '此时主目录依然保持零写入；只有你确认满意并执行第 2 步才会落盘。';
      } else if (phase === 'merged') {
        stageBadge.textContent = isPanel ? (en ? 'PINNED' : '已固定共识') : (en ? 'MERGED' : '已安全合入');
        sbBadge.className = 'sb-badge muted';
        sbBadge.textContent = en ? 'CLEANED UP' : '已清理零残留';
        sbText.textContent = en
          ? 'Temporary sandbox & snapshot automatically removed after completion.'
          : '完成后已自动销毁隔离副本与临时快照，不留多余分支或垃圾文件。';
        diffEl.hidden = true;

        mainZone.classList.add('is-active');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = isPanel ? (en ? 'PINNED · AUDITABLE' : '已入记忆板') : (en ? 'APPLIED + BACKUP' : '已合入 · 可撤回');
        mainText.textContent = sc.mainMerged;
      }

      runBtn.disabled = phase === 'sandbox' || phase === 'merged';
      applyBtn.disabled = phase !== 'sandbox';
      undoBtn.disabled = phase !== 'merged';

      setFeelRole(runBtn, phase === 'idle' || phase === 'undone');
      setFeelRole(applyBtn, phase === 'sandbox');
      setFeelRole(undoBtn, phase === 'merged');

      if (phase === 'sandbox') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = isPanel
          ? (en ? 'Frozen blind panel completed across 3 engines with 0 writes to your repo.' : '三端盲审已完成并自动隔离单端超时，主目录全程零写入。')
          : (en ? 'Multi-round review passed in isolated copy while main workspace stayed untouched.' : '对端已在隔离副本跑通多轮审查与测试，主目录仍零写入；下一步可安全合入。');
      } else if (phase === 'merged') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Applied with conflict check & automatic backup. Click Step 3 anytime to roll back.'
          : '已校验冲突并安全落盘，原件已自动备份；随时可点第 3 步一键撤回。';
      } else if (phase === 'undone') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'One-click undo succeeded — main workspace restored cleanly.'
          : '一键撤回成功，主工作区已无损恢复至合入前原貌。';
      } else {
        statusEl.className = 'sb-status';
        statusEl.textContent = en
          ? 'Follow Steps 1 → 2 → 3 to see multi-round isolated reviews, safe merge & instant rollback.'
          : '按顺序点 1 → 2 → 3，完整走一遍多轮隔离审查、冲突合入与一键撤回。';
      }

      if (triggered === 'run') {
        fx.flight({
          key: 'tl-run',
          from: runBtn,
          to: sbZone,
          art: () => makeFlightSvg('patch'),
          valid: () => phase === 'sandbox'
        });
      } else if (triggered === 'apply') {
        fx.flight({
          key: 'tl-apply',
          from: sbZone,
          fallback: applyBtn,
          to: mainZone,
          art: () => makeFlightSvg('patch'),
          valid: () => phase === 'merged'
        });
        applyBtn.blur();
        undoBtn.focus({ preventScroll: true });
      } else if (triggered === 'undo') {
        fx.flight({
          key: 'tl-undo',
          from: mainZone,
          fallback: undoBtn,
          to: sbZone,
          art: () => makeFlightSvg('doc', '#0e7490'),
          valid: () => phase === 'undone'
        });
        runBtn.focus({ preventScroll: true });
      }
      fx.reconcile();
    }

    host.querySelectorAll('[data-tl-sc]').forEach(btn => {
      btn.addEventListener('click', () => {
        scKey = btn.dataset.tlSc;
        phase = 'idle';
        render('switch');
      });
    });
    runBtn.addEventListener('click', () => { phase = 'sandbox'; render('run'); });
    applyBtn.addEventListener('click', () => { phase = 'merged'; render('apply'); });
    undoBtn.addEventListener('click', () => { phase = 'undone'; render('undo'); });

    render('init');
    return () => ({ scKey, phase });
  }

  /* =====================================================================
     4. WearWise · 完整三步体验（fx.total 离散数字同向滚动 + fx.flight 唤醒入账 + contact.js）
     ===================================================================== */
  function mountWearWise(host, kit, fx, saved) {
    const en = isEn();
    let tab = ['intake', 'rotation', 'swap'].includes(saved.tab) ? saved.tab : 'rotation';
    let intakeStep = ['raw', 'cutout', 'saved'].includes(saved.intakeStep) ? saved.intakeStep : 'raw';
    let slowNetFallback = !!saved.slowNetFallback;
    let mode = ['balanced', 'frequent', 'idle', 'ignore'].includes(saved.mode) ? saved.mode : 'idle';
    let wearStatus = ['none', 'planned', 'worn'].includes(saved.wearStatus) ? saved.wearStatus : 'none';
    let wornMode = saved.wornMode || null;
    let swapped = !!saved.swapped;
    let draftFormal = !!saved.draftFormal;
    let permanentSaved = !!saved.permanentSaved;

    const rotationPresets = en ? {
      balanced: {
        label: 'Balanced',
        items: [
          { slot: 'TOP', name: 'White Oxford Shirt', meta: '5× in 30d' },
          { slot: 'BOTTOM', name: 'Light-Grey Trousers', meta: '3× in 30d' },
          { slot: 'SHOES', name: 'White Sneakers', meta: '5× in 30d' }
        ],
        reason: 'Balances your favorite pieces while avoiding yesterday’s brown derby shoes so recent outfits do not repeat back-to-back.'
      },
      frequent: {
        label: 'Favorites',
        items: [
          { slot: 'TOP', name: 'White Oxford Shirt', meta: '5× in 30d' },
          { slot: 'BOTTOM', name: 'Charcoal Trousers', meta: '4× in 30d' },
          { slot: 'SHOES', name: 'Black Loafers', meta: '4× in 30d' }
        ],
        reason: 'Busy morning: picks your most-worn, highest-confidence commute combination from the last 30 days.'
      },
      idle: {
        label: 'Wake Idle',
        items: [
          { slot: 'OUTER · IDLE', name: 'Washed Denim Jacket', meta: 'Unworn 52d', idle: true },
          { slot: 'INNER', name: 'Oatmeal Knit Sweater', meta: '2× in 30d' },
          { slot: 'SHOES', name: 'White Sneakers', meta: '5× in 30d' }
        ],
        reason: 'Surfaces your washed denim jacket (unworn for 52 days) and anchors it with familiar white sneakers so it feels effortless to wear again.'
      },
      ignore: {
        label: 'Ignore Log',
        items: [
          { slot: 'TOP', name: 'Oatmeal Wool Cardigan', meta: 'Log ignored' },
          { slot: 'BOTTOM', name: 'Light-Grey Trousers', meta: 'Log ignored' },
          { slot: 'SHOES', name: 'White Sneakers', meta: 'Log ignored' }
        ],
        reason: 'Keeps your wear diary untouched while ranking today’s outfit strictly by weather and style.'
      }
    } : {
      balanced: {
        label: '均衡轮换',
        items: [
          { slot: '上装', name: '白色牛津衬衫', meta: '近 30 天 5 次' },
          { slot: '下装', name: '浅灰休闲长裤', meta: '近 30 天 3 次' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '近 30 天 5 次' }
        ],
        reason: '保留日常常穿倾向，同时避开昨天刚穿过的棕色德比鞋，减少近期连续重复。'
      },
      frequent: {
        label: '常穿优先',
        items: [
          { slot: '上装', name: '白色牛津衬衫', meta: '近 30 天 5 次' },
          { slot: '下装', name: '深灰直筒西裤', meta: '近 30 天 4 次' },
          { slot: '鞋履', name: '黑色乐福鞋', meta: '近 30 天 4 次' }
        ],
        reason: '今天赶时间：优先调用近 30 天穿着频次最高、已多次验证顺手的通勤组合。'
      },
      idle: {
        label: '唤醒闲置',
        items: [
          { slot: '外套 · 闲置', name: '水洗牛仔夹克', meta: '52 天未穿', idle: true },
          { slot: '内搭', name: '燕麦色针织衫', meta: '近 30 天 2 次' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '近 30 天 5 次' }
        ],
        reason: '水洗牛仔夹克已 52 天未穿；用你熟悉的小白鞋与浅色针织衫把它自然搭回日常轮换。'
      },
      ignore: {
        label: '不参考记录',
        items: [
          { slot: '上装', name: '燕麦色羊毛开衫', meta: '未读实穿' },
          { slot: '下装', name: '浅灰休闲长裤', meta: '未读实穿' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '未读实穿' }
        ],
        reason: '保留穿着日记原样不动，本轮仅按天气与风格排序，不读取实穿频次或闲置记录。'
      }
    };

    const illustration = (name, drawing) => `<svg class="sb-sketch ${name}" aria-hidden="true" viewBox="0 0 100 86" fill="none" stroke="#514b40" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`;
    const knit = illustration('knit', `
      <path d="M39 9 25 15Q20 17 18 25L9 61l11 4 10-28-2 38q21 4 44 0l-2-38 10 28 11-4-9-36q-2-8-7-10L61 9Z" fill="#d9c8ae"/>
      <path d="m39 9 11 27L61 9Q49 4 39 9" fill="#fffaf1"/>
      <path d="m35 11 13 26v39m17-65L52 37v39m-23-7q21 4 42 0M12 55l10 4m56 0 11-4M33 52h10v9q-5 4-10 0zm24 0h10v9q-5 4-10 0z" stroke="#8a7660"/>
      <path d="M27 16q6 8 3 21m43-21q-6 8-3 21" stroke="#b6a184"/>
      <path d="M50 42v.5m0 8v.5m0 8v.5m0 8v.5" stroke-width="2.5"/>`);
    const pants = illustration('pants', `
      <path d="M32 7h36l2 15 3 56H54l-4-46-4 46H27l3-56Z" fill="#4a5153" stroke="#303638"/>
      <path d="M32 13h36M39 8v6m22-6v6M31 26l8-9m30 9-8-9M48 14v14h3M40 23l-3 53m23-53 3 53M28 74h18m8 0h18" stroke="#969a97" stroke-width="1.1"/>`);
    const sneaker = illustration('sneaker', `
      <path d="M9 59V41q1-6 6-4 12 8 20 2l8-7 22 15 19 5q8 2 7 12H11Z" fill="#fdfbf5"/>
      <path d="M9 59q42 4 82 0l-1 8q-45 4-81 0Z" fill="#eee9de"/>
      <path d="M13 46q9-1 16 13m32 1q1-7 9-11M33 42l24 14m-14-14 6-5m0 9 6-5m0 9 6-5M26 49l16 10" stroke="#908677"/>
      <path d="M13 63h13m50 1h10" stroke="#b9a794" />`);
    const boots = illustration('boots', `
      <path d="m17 17 7 1-1-8h5l2 8 18 1q-1 21 7 25l26 9q9 3 7 11l-34 2-18-5-19 2q-4-12 1-20Z" fill="#373734" stroke="#202321"/>
      <path d="M24 22h16l-1 19q-5 8-13 0Z" fill="#646360"/>
      <path d="M28 25v16m4-16v18m4-18v16" stroke="#888580"/>
      <path d="M17 54q13-8 22-2m7-12q5 8 14 10m10 4 10 3" stroke="#a79b88"/>
      <path d="m16 61 19-1q25 7 53 2v7H55l-20-5v6H16Z" fill="#252524" stroke="#20201d"/>`);
    const jacket = illustration('jacket', `
      <path d="M36 10 21 17 11 58l12 4 7-25-2 39h44l-2-39 7 25 12-4-10-41-15-7-14 9Z" fill="#5b738c" stroke="#2b3a4a"/>
      <path d="M36 10 50 22 64 10M50 22v54M34 34h11v12H34zm21 0h11v12H55z" stroke="#d9e2ec" stroke-width="1.2"/>`);

    const longestStatus = en
      ? 'Confirmed worn: 30-day count 9 → 10 days, denim jacket cleared from idle list (2 → 1) without affecting unworn pieces.'
      : '已确认“按这套穿了”：近 30 天实穿 9 天 → 10 天，水洗牛仔夹克移出闲置列表（剩余 1 件风衣）。';

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'WearWise Complete 3-Step Demo' : 'WearWise 完整三步体验'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow ut-caption">WearWise　/　${en ? 'COMPLETE 3-STEP WORKFLOW' : '完整三步体验'}</span>
            <h2 class="ut-section">${en ? 'Keyless photo cutout, 30-day wear-log rotation & single-piece swap without polluting memory' : '从拍照免密钥入库、实穿唤醒闲置，到雨天只换鞋与可控记忆'}</h2>
            <p class="sb-sub ut-summary">${en ? 'Walk through all 3 real user flows: on-device cutout with honest “Uncertain” tags, Plan vs Confirmed wear tracking, and frozen shoe swap with auditable memory.' : '点右侧切换三个完整使用环节：① 拍照在浏览器本地抠白底且拿不准标“不确定”；② 区分计划与实际穿过、唤醒 52 天闲置；③ 只换一双鞋并决定记不记住。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Switch WearWise workflow' : '切换 WearWise 完整环节'}">
            <button type="button" class="sb-tab" data-feel="off" data-ww-tab="intake" aria-pressed="${tab === 'intake'}">${en ? '1. Keyless Intake' : '1. 免密钥入库'}</button>
            <button type="button" class="sb-tab" data-feel="off" data-ww-tab="rotation" aria-pressed="${tab === 'rotation'}">${en ? '2. Wear Log & Idle' : '2. 实穿与唤醒闲置'}</button>
            <button type="button" class="sb-tab" data-feel="off" data-ww-tab="swap" aria-pressed="${tab === 'swap'}">${en ? '3. Swap & Memory' : '3. 换鞋与记忆分流'}</button>
          </div>
        </div>

        <div id="sb-ww-pane-intake" class="sb-grid-2" ${tab === 'intake' ? '' : 'hidden'}>
          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? 'IN-BROWSER VISION · ZERO API KEY' : '浏览器本机识别 · 零云端密钥'}</span>
              <span id="sb-ww-intake-badge" class="sb-badge muted"></span>
            </div>
            <div class="ww-photo-stage" id="sb-ww-photo-stage">
              <div class="ww-photo-card" id="sb-ww-photo-card">
                <div class="ww-photo-art">${jacket}</div>
                <small id="sb-ww-photo-cap"></small>
              </div>
              <div class="ww-tag-list" id="sb-ww-tag-list"></div>
            </div>
            <div class="sb-btn-group">
              <button type="button" class="sb-btn primary" data-feel="solid" data-intent="next" id="sb-ww-cutout-btn"><span data-press-face></span></button>
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="select" id="sb-ww-slow-btn" aria-pressed="false"><span data-press-face></span></button>
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="add" id="sb-ww-save-item-btn"><span data-press-face></span></button>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? 'HONESTY & SLOW-NET GUARDRAILS' : '诚实留白与慢网容错机制'}</span>
              <span>ONNX Web</span>
            </div>
            <ul class="ww-wardrobe-list" id="sb-ww-intake-rules"></ul>
          </div>
        </div>

        <div id="sb-ww-pane-rotation" class="sb-grid-2" ${tab === 'rotation' ? '' : 'hidden'}>
          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? 'TODAY’S ROTATION · 4 STRATEGIES' : '今日推荐 · 四种轮换策略'}</span>
              <span id="sb-ww-rot-tag"></span>
            </div>

            <div class="ww-mode-row" role="group" aria-label="${en ? 'Rotation strategy' : '选择轮换方式'}">
              ${['idle', 'balanced', 'frequent', 'ignore'].map(k => `
                <button type="button" class="ww-mode-pill" data-feel="item" data-intent="select" data-ww-mode="${k}" aria-pressed="${mode === k}"><span data-press-face>${rotationPresets[k].label}</span></button>
              `).join('')}
            </div>

            <div class="ww-rot-grid" id="sb-ww-rot-cards"></div>

            <div class="ww-reason" id="sb-ww-rot-reason-box">
              <small>${en ? 'WHY THIS OUTFIT RANKS FIRST' : '排序依据'}</small>
              <div id="sb-ww-rot-reason"></div>
            </div>

            <div class="sb-btn-group">
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="select" id="sb-ww-plan" aria-pressed="false"><span data-press-face></span></button>
              <button type="button" class="sb-btn primary" data-feel="solid" data-intent="add" id="sb-ww-confirm"><span data-press-face></span></button>
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="back" id="sb-ww-undo-wear"><span data-press-face></span></button>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? '30-DAY WEAR LEDGER · PLAN VS CONFIRMED' : '近 30 天实穿统计 · 计划不计次'}</span>
              <span id="sb-ww-today-badge" class="sb-badge muted"></span>
            </div>

            <div class="ww-kpi-strip">
              <div class="ww-kpi">
                <small>${en ? '30D WORN DAYS' : '近 30 天实穿'}</small>
                <strong id="sb-ww-kpi-days"><span class="m-total"><span id="sb-ww-kpi-days-num">9</span></span><span class="ut-unit">${en ? 'days' : '天'}</span></strong>
              </div>
              <div class="ww-kpi">
                <small>${en ? 'IDLE (≥30D)' : '闲置衣物'}</small>
                <strong id="sb-ww-kpi-idle"><span class="m-total"><span id="sb-ww-kpi-idle-num">2</span></span><span class="ut-unit">${en ? 'items' : '件'}</span></strong>
              </div>
              <div class="ww-kpi">
                <small>${en ? 'TODAY’S STATUS' : '今日状态'}</small>
                <strong id="sb-ww-kpi-today"></strong>
              </div>
            </div>

            <ul class="ww-wardrobe-list" id="sb-ww-wardrobe-list"></ul>
          </div>
        </div>

        <div id="sb-ww-pane-swap" class="sb-grid-2" ${tab === 'swap' ? '' : 'hidden'}>
          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? 'TODAY’S OUTFIT · SINGLE-ITEM LOCK' : '今日搭配 · 单件冻结替换'}</span>
              <span id="sb-ww-weather"></span>
            </div>
            <div class="sb-outfit-slots">
              <div class="sb-slot is-locked">
                <div class="sb-plate">${knit}</div>
                <small>${en ? 'TOP · LOCKED' : '上装 · 已锁定'}</small>
                <strong>${en ? 'Oatmeal Wool Cardigan' : '燕麦色羊毛开衫'}</strong>
              </div>
              <div class="sb-slot is-locked">
                <div class="sb-plate">${pants}</div>
                <small>${en ? 'BOTTOM · LOCKED' : '下装 · 已锁定'}</small>
                <strong>${en ? 'Charcoal Tailored Trousers' : '深灰直筒西裤'}</strong>
              </div>
              <div class="sb-slot" id="sb-ww-shoe-slot">
                <div class="sb-plate">${sneaker}${boots}</div>
                <small id="sb-ww-shoe-tag"></small>
                <strong id="sb-ww-shoe-name"></strong>
              </div>
            </div>

            <div class="ww-reason" id="sb-ww-reason-box">
              <small>${en ? 'OUTFIT RATIONALE' : '搭配理由'}</small>
              <div id="sb-ww-reason"></div>
            </div>

            <div class="sb-btn-group">
              <button type="button" class="sb-btn primary" data-feel="solid" data-intent="next" id="sb-ww-swap"><span data-press-face></span></button>
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="select" id="sb-ww-draft" aria-pressed="false"><span data-press-face></span></button>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title">
              <span>${en ? 'MEMORY LEDGER · TEMPORARY VS PERMANENT' : '反馈与三源记忆账本（可查改删）'}</span>
              <span id="sb-ww-draft-tag"></span>
            </div>

            <div class="ww-mem-block" id="sb-ww-temp">
              <div class="ww-mem-head">
                <span>${en ? 'This round only (auto-clears tomorrow)' : '仅本轮生效（明天晴天自动清空）'}</span>
                <span class="sb-badge" id="sb-ww-temp-badge"></span>
              </div>
              <p id="sb-ww-temp-text"></p>
            </div>

            <div class="ww-mem-block" id="sb-ww-perm-box">
              <div class="ww-mem-head">
                <span>${en ? 'Long-term taste ledger (3 sources)' : '我的长期偏好账本（带出处与快照）'}</span>
                <span class="sb-badge pass"><span class="m-total"><span id="sb-ww-perm-num">2</span></span>${en ? ' SAVED' : ' 条记录'}</span>
              </div>
              <ul class="ww-ledger-list" id="sb-ww-ledger"></ul>
            </div>

            <div class="sb-btn-group">
              <button type="button" class="sb-btn" data-feel="quiet" data-intent="add" id="sb-ww-save"><span data-press-face></span></button>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-status-slot" data-feel-slot>
            <div class="sb-status" aria-hidden="true" inert data-feel-space>${longestStatus}</div>
            <div class="sb-status is-ok" id="sb-ww-status" role="status"></div>
          </div>
          <div class="sb-btn-group">
            <a class="sb-btn" data-feel="quiet" data-intent="open" href="https://dinggegu-dot.github.io/wearwise/journal/" target="_blank" rel="noopener noreferrer"><span data-press-face>${en ? 'Four Seasons Journal ↗' : '四季衣志 ↗'}</span></a>
            <a class="sb-btn primary" data-feel="solid" data-intent="open" href="https://dinggegu-dot.github.io/wearwise/" target="_blank" rel="noopener noreferrer"><span data-press-face>${en ? 'Launch WearWise Demo ↗' : '打开 WearWise 试玩 ↗'}</span></a>
          </div>
        </div>
      </section>
    `;

    const intakePane = host.querySelector('#sb-ww-pane-intake');
    const rotPane = host.querySelector('#sb-ww-pane-rotation');
    const swapPane = host.querySelector('#sb-ww-pane-swap');

    const intakeBadge = host.querySelector('#sb-ww-intake-badge');
    const photoCard = host.querySelector('#sb-ww-photo-card');
    const photoCap = host.querySelector('#sb-ww-photo-cap');
    const tagList = host.querySelector('#sb-ww-tag-list');
    const cutoutBtn = host.querySelector('#sb-ww-cutout-btn');
    const slowBtn = host.querySelector('#sb-ww-slow-btn');
    const saveItemBtn = host.querySelector('#sb-ww-save-item-btn');
    const intakeRules = host.querySelector('#sb-ww-intake-rules');

    const rotTag = host.querySelector('#sb-ww-rot-tag');
    const rotCards = host.querySelector('#sb-ww-rot-cards');
    const rotReasonBox = host.querySelector('#sb-ww-rot-reason-box');
    const rotReason = host.querySelector('#sb-ww-rot-reason');
    const planBtn = host.querySelector('#sb-ww-plan');
    const confirmBtn = host.querySelector('#sb-ww-confirm');
    const undoWearBtn = host.querySelector('#sb-ww-undo-wear');
    const todayBadge = host.querySelector('#sb-ww-today-badge');
    const kpiDaysNum = host.querySelector('#sb-ww-kpi-days-num');
    const kpiIdleNum = host.querySelector('#sb-ww-kpi-idle-num');
    const kpiToday = host.querySelector('#sb-ww-kpi-today');
    const wardrobeList = host.querySelector('#sb-ww-wardrobe-list');

    const slotEl = host.querySelector('#sb-ww-shoe-slot');
    const weatherEl = host.querySelector('#sb-ww-weather');
    const shoeTag = host.querySelector('#sb-ww-shoe-tag');
    const shoeName = host.querySelector('#sb-ww-shoe-name');
    const reasonBox = host.querySelector('#sb-ww-reason-box');
    const reasonEl = host.querySelector('#sb-ww-reason');
    const swapBtn = host.querySelector('#sb-ww-swap');
    const draftBtn = host.querySelector('#sb-ww-draft');
    const draftTag = host.querySelector('#sb-ww-draft-tag');
    const tempBox = host.querySelector('#sb-ww-temp');
    const tempBadge = host.querySelector('#sb-ww-temp-badge');
    const tempText = host.querySelector('#sb-ww-temp-text');
    const permNumEl = host.querySelector('#sb-ww-perm-num');
    const ledgerEl = host.querySelector('#sb-ww-ledger');
    const saveBtn = host.querySelector('#sb-ww-save');
    const statusEl = host.querySelector('#sb-ww-status');

    const syncTabs = switcher(host, '[data-ww-tab]', kit);

    function renderIntake(action) {
      const doneCutout = intakeStep === 'cutout' || intakeStep === 'saved';
      photoCard.classList.toggle('is-clean', doneCutout);
      photoCap.textContent = doneCutout
        ? (en ? 'White background cutout ready (BiRefNet on-device)' : '白底图已在浏览器本地抠好（未上传云端）')
        : (en ? 'Raw living-room photo (messy background)' : '手机生活原照（杂乱居家背景）');

      intakeBadge.className = `sb-badge ${intakeStep === 'saved' ? 'pass' : (doneCutout ? 'warn' : 'muted')}`;
      intakeBadge.textContent = intakeStep === 'saved'
        ? (en ? 'IN WARDROBE ✓' : '已入衣橱 ✓')
        : (doneCutout ? (slowNetFallback ? (en ? 'MANUAL FILL' : '转手填继续') : (en ? 'TAGGED · HONEST' : '识别完成 · 诚实标注')) : (en ? 'RAW PHOTO' : '待抠图识别'));

      let tags;
      if (!doneCutout) {
        tags = en ? [
          { k: 'Privacy', v: 'Runs locally inside browser', tone: 'muted' },
          { k: 'API Key', v: 'None required', tone: 'muted' }
        ] : [
          { k: '照片隐私', v: '纯浏览器本机处理，不上传服务器', tone: 'muted' },
          { k: '使用门槛', v: '免填任何云端 API 密钥', tone: 'muted' }
        ];
      } else if (slowNetFallback) {
        tags = en ? [
          { k: 'Background', v: 'Clean white cutout saved', tone: 'pass' },
          { k: 'Category', v: 'Manual pick: Jacket', tone: 'muted' },
          { k: 'Model status', v: 'Paused safely · resumes next visit', tone: 'warn' }
        ] : [
          { k: '白底抠图', v: '已保留白底图，直接转手填', tone: 'pass' },
          { k: '品类选择', v: '手动点选：夹克外套', tone: 'muted' },
          { k: '端侧模型', v: '已安全暂停 · 下次断点续传', tone: 'warn' }
        ];
      } else {
        tags = en ? [
          { k: 'Category', v: 'Denim Jacket (96%)', tone: 'pass' },
          { k: 'Color', v: 'Washed Indigo', tone: 'pass' },
          { k: 'Fabric / Thickness', v: 'Uncertain — left for your pick', tone: 'warn' }
        ] : [
          { k: '款式识别', v: '水洗牛仔夹克（96%）', tone: 'pass' },
          { k: '色系识别', v: '复古水洗靛蓝', tone: 'pass' },
          { k: '面料 / 厚度', v: '不确定 — 留给你确认，不瞎编', tone: 'warn' }
        ];
      }

      tagList.innerHTML = tags.map(t => `
        <div class="ww-tag-item">
          <small>${t.k}</small>
          <span class="sb-badge ${t.tone}">${t.v}</span>
        </div>
      `).join('');

      const rules = en ? [
        { name: 'Never hallucinate unseen fabric', sub: 'When camera lighting hides fiber weight or lining, WearWise marks “Uncertain” instead of inventing wool/cotton.', badge: 'HONEST AI', tone: 'pass', changed: doneCutout && !slowNetFallback },
        { name: 'Slow-network graceful fallback', sub: '188 MB on-device weights support byte-range resume; users can keep the white cutout and finish tagging manually anytime.', badge: slowNetFallback ? 'FALLBACK ON' : 'RESUMABLE', tone: slowNetFallback ? 'warn' : 'muted', changed: slowNetFallback },
        { name: 'Local IndexedDB + instant export', sub: 'Wardrobe stays in your browser with one-click .wearwise backup and 0.38s throttled first look.', badge: intakeStep === 'saved' ? '12 → 13 ITEMS' : 'LOCAL FIRST', tone: intakeStep === 'saved' ? 'pass' : 'muted', changed: intakeStep === 'saved' }
      ] : [
        { name: '看不清就标“不确定”，不瞎编材质', sub: '照片光线看不出面料克重或内衬时，默认标“不确定”交给你确认，绝不硬编纯羊毛或加绒。', badge: '诚实留白', tone: 'pass', changed: doneCutout && !slowNetFallback },
        { name: '慢网可断点续传，或抠完白底直接转手填', sub: '端侧模型支持按字节断线续传；赶时间或弱网下，抠出白底就能先跳过识别转手填，绝不卡死入库流程。', badge: slowNetFallback ? '已切手填降级' : '断点续传', tone: slowNetFallback ? 'warn' : 'muted', changed: slowNetFallback },
        { name: '本机存衣橱 · 首屏 0.38 秒直接出穿搭', sub: '照片与实穿记录存在本机浏览器（支持一键备份导出），首次打开弱网空缓存 0.38 秒直接看到实拍穿搭。', badge: intakeStep === 'saved' ? '衣橱 +1 件' : '零密钥直用', tone: intakeStep === 'saved' ? 'pass' : 'muted', changed: intakeStep === 'saved' }
      ];

      intakeRules.innerHTML = rules.map((r, i) => `
        <li class="ww-wardrobe-row ${r.changed ? 'is-changed' : ''}" data-rule-idx="${i}">
          <div><strong>${r.name}</strong><small>${r.sub}</small></div>
          <span class="sb-badge ${r.tone}">${r.badge}</span>
        </li>
      `).join('');

      setFace(cutoutBtn, doneCutout
        ? (en ? 'Reset raw photo ↻' : '恢复生活原照 ↻')
        : (en ? 'Run on-device cutout & tag' : '本机一键抠白底并识别款式'));
      slowBtn.setAttribute('aria-pressed', String(slowNetFallback));
      setFace(slowBtn, slowNetFallback
        ? (en ? 'Resume full AI tagging' : '恢复完整端侧识别')
        : (en ? 'Simulate slow net → manual fill' : '模拟弱网：抠图后转手填'));
      saveItemBtn.disabled = !doneCutout || intakeStep === 'saved';
      setFace(saveItemBtn, intakeStep === 'saved'
        ? (en ? 'Added to wardrobe ✓' : '已加入衣橱 ✓')
        : (en ? 'Save garment to wardrobe' : '确认并存入我的衣橱'));

      if (tab !== 'intake') return;
      if (action === 'cutout') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = doneCutout
          ? (en ? 'White cutout completed locally with zero API key; fabric thickness honestly marked “Uncertain”.' : '已在浏览器本机抠出白底并识别款式；看不准的面料厚度诚实标为“不确定”。')
          : (en ? 'Reset to raw living-room photo.' : '已恢复为生活原照初始态。');
        fx.pulse(photoCard, .9);
      } else if (action === 'slow') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = slowNetFallback
          ? (en ? 'Slow-net fallback active: white cutout is kept and you can finish tagging manually without waiting.' : '已切换弱网降级：白底图直接保留，可先手填款式入库，模型下载稍后断点续传。')
          : (en ? 'Switched back to full on-device vision tagging.' : '已恢复完整端侧视觉识别。');
      } else if (action === 'saved') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Garment saved to local wardrobe — now switch to Tab 2 to test wear-log rotation.'
          : '已存入本机衣橱！可以接着点上方「2. 实穿与唤醒闲置」体验日常推荐。';
        fx.flight({
          key: 'ww-intake-save',
          from: photoCard,
          fallback: saveItemBtn,
          to: () => intakeRules.querySelector('[data-rule-idx="2"]'),
          art: () => makeFlightSvg('jacket'),
          valid: () => intakeStep === 'saved'
        });
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Click “Run on-device cutout & tag” to see keyless white-background cutout and honest “Uncertain” labeling.'
          : '点「本机一键抠白底并识别款式」，体验零密钥入库、诚实标“不确定”和弱网转手填。';
      }
      fx.reconcile();
    }

    function renderRotation(action) {
      const preset = rotationPresets[mode];
      const wornDenim = wearStatus === 'worn' && wornMode === 'idle';
      const wornShirt = wearStatus === 'worn' && (wornMode === 'balanced' || wornMode === 'frequent');
      const wornSneaker = wearStatus === 'worn' && (wornMode === 'idle' || wornMode === 'balanced' || wornMode === 'ignore');

      host.querySelectorAll('[data-ww-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wwMode === mode)));
      rotTag.textContent = mode === 'ignore'
        ? (en ? 'LOG DISABLED' : '不读穿着记录')
        : (en ? 'BEIJING TIME · MAX 1/DAY' : '北京时间 · 每日最多 1 套');

      rotCards.innerHTML = preset.items.map((it, idx) => {
        const wokeNow = it.idle && wornDenim;
        const badgeText = wokeNow ? (en ? 'Worn today ✓' : '今日已唤醒 ✓') : it.meta;
        const tone = wokeNow ? 'pass' : (it.idle ? 'warn' : 'muted');
        return `
          <div class="ww-rot-card ${it.idle && !wokeNow ? 'is-idle' : ''} ${wokeNow ? 'is-woken' : ''}" data-rot-idx="${idx}">
            <small>${it.slot}</small>
            <strong>${it.name}</strong>
            <span class="sb-badge ${tone}">${badgeText}</span>
          </div>
        `;
      }).join('');

      rotReason.textContent = preset.reason;

      const days = wearStatus === 'worn' ? 10 : 9;
      const idleCount = wornDenim ? 1 : 2;
      const quietNumber = tab !== 'rotation' || action === 'init' || action === 'silent';
      fx.total(kpiDaysNum, days, { instant: quietNumber });
      fx.total(kpiIdleNum, idleCount, { instant: quietNumber });
      kpiToday.textContent = wearStatus === 'worn'
        ? (en ? 'Confirmed' : '已计实穿')
        : (wearStatus === 'planned' ? (en ? 'Plan only' : '仅留计划') : (en ? 'Unlogged' : '尚未记录'));

      todayBadge.className = `sb-badge ${wearStatus === 'worn' ? 'pass' : (wearStatus === 'planned' ? 'warn' : 'muted')}`;
      todayBadge.textContent = wearStatus === 'worn'
        ? (en ? 'COUNTED +1' : '已计入实穿')
        : (wearStatus === 'planned' ? (en ? 'PLAN · +0' : '计划 · 不计次') : (en ? 'READY' : '待确认'));

      const tracked = en ? [
        { key: 'denim', name: 'Washed Denim Jacket', sub: wornDenim ? 'Worn today · removed from idle list' : 'Last worn 52 days ago · Idle candidate', badge: wornDenim ? 'ACTIVE' : '52D IDLE', tone: wornDenim ? 'pass' : 'warn', changed: wornDenim },
        { key: 'shirt', name: 'White Oxford Shirt / White Sneakers', sub: wornShirt ? 'Shirt 5 → 6 wears in 30d' : (wornSneaker ? 'Sneakers 5 → 6 wears in 30d' : 'Shirt 5× · Sneakers 5× in past 30d'), badge: (wornShirt || wornSneaker) ? '+1 TODAY' : '5× / 30D', tone: (wornShirt || wornSneaker) ? 'pass' : 'muted', changed: wornShirt || wornSneaker },
        { key: 'trench', name: 'Khaki Trench Coat', sub: 'Last worn 38 days ago · untouched by today’s choice', badge: '38D IDLE', tone: 'muted', changed: false }
      ] : [
        { key: 'denim', name: '水洗牛仔夹克', sub: wornDenim ? '今日已确认实穿，已移出闲置列表' : '上次实穿 52 天前 · 可唤醒闲置单品', badge: wornDenim ? '已唤醒' : '52 天未穿', tone: wornDenim ? 'pass' : 'warn', changed: wornDenim },
        { key: 'shirt', name: '白色牛津衬衫 / 低帮小白鞋', sub: wornShirt ? '白衬衫近 30 天实穿 5 次 → 6 次' : (wornSneaker ? '小白鞋近 30 天实穿 5 次 → 6 次' : '近 30 天各实穿 5 次（计划与浏览均不计次）'), badge: (wornShirt || wornSneaker) ? '实穿 +1' : '30 天 5 次', tone: (wornShirt || wornSneaker) ? 'pass' : 'muted', changed: wornShirt || wornSneaker },
        { key: 'trench', name: '卡其长风衣', sub: '上次实穿 38 天前 · 未被今日穿搭选中，状态保持不变', badge: '仍闲置', tone: 'muted', changed: false }
      ];

      wardrobeList.innerHTML = tracked.map(item => `
        <li class="ww-wardrobe-row ${item.changed ? 'is-changed' : ''}" data-track-key="${item.key}">
          <div><strong>${item.name}</strong><small>${item.sub}</small></div>
          <span class="sb-badge ${item.tone}">${item.badge}</span>
        </li>
      `).join('');

      planBtn.disabled = wearStatus === 'worn';
      planBtn.setAttribute('aria-pressed', String(wearStatus === 'planned'));
      setFace(planBtn, wearStatus === 'planned' ? (en ? 'Planned (not counted) ✓' : '已留计划（不计次）✓') : (en ? 'Plan this outfit (+0)' : '就穿这套（仅留计划）'));
      confirmBtn.disabled = wearStatus === 'worn';
      setFace(confirmBtn, wearStatus === 'worn' ? (en ? 'Confirmed worn today ✓' : '已按这套穿了 ✓') : (en ? 'Confirm worn today (+1)' : '按这套穿了（计入实穿）'));
      undoWearBtn.disabled = wearStatus === 'none';
      setFace(undoWearBtn, en ? 'Undo today ↻' : '撤销今日记录 ↻');

      if (tab !== 'rotation') return;
      if (action === 'mode') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = mode === 'ignore'
          ? (en ? 'Switched to Ignore Log — wear diary stays saved while ranking ignores wear counts.' : '已切至「不参考记录」：实穿日记原样保留，本轮排序不读取穿着次数。')
          : (en ? `Switched to "${preset.label}" — outfit and rationale recalculated from 30-day logs.` : `已切换为「${preset.label}」，搭配与排序理由已按近 30 天实穿记录重算。`);
        fx.pulse(rotReasonBox, .65);
      } else if (action === 'plan') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? 'Saved as today’s plan only — 30-day wear days stay at 9 until confirmed.'
          : '已记录为“就穿这套”计划：近 30 天实穿天数仍保持 9 天，闲置列表不变，只有真正穿过才计数。';
        fx.pulse(todayBadge, .8);
      } else if (action === 'confirm') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = wornDenim
          ? (en ? 'Confirmed worn: 30-day count 9 → 10 days, denim jacket cleared from idle list (2 → 1).' : '已确认“按这套穿了”：近 30 天实穿 9 天 → 10 天，水洗牛仔夹克移出闲置列表（剩余 1 件风衣）。')
          : (en ? 'Confirmed worn: 30-day count 9 → 10 days; unworn idle pieces stay untouched.' : '已确认“按这套穿了”：近 30 天实穿 9 天 → 10 天，未穿到的闲置衣物保持原样。');
        fx.flight({
          key: 'ww-wear-confirm',
          from: rotCards.querySelector('[data-rot-idx="0"]') || confirmBtn,
          fallback: confirmBtn,
          to: () => wardrobeList.querySelector(`[data-track-key="${wornDenim ? 'denim' : 'shirt'}"]`),
          art: () => makeFlightSvg(wornDenim ? 'jacket' : 'doc', '#0e7490'),
          valid: () => wearStatus === 'worn'
        });
      } else if (action === 'undo') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en ? 'Undid today’s entry — stats restored.' : '已撤销今日记录，实穿天数与闲置清单已恢复原状。';
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Click “Plan this outfit” first (0 change), then “Confirm worn today” to watch the 52-day idle jacket wake up.'
          : '先点「就穿这套」看实穿天数保持 9 天不变，再点「按这套穿了」看 52 天未穿的牛仔夹克被唤醒并移出闲置。';
      }
      fx.reconcile();
    }

    function renderSwap(action) {
      slotEl.classList.toggle('is-swapped', swapped);
      weatherEl.textContent = swapped ? (en ? '18°C · LIGHT RAIN' : '18°C · 小雨') : (en ? '18°C · CLOUDY' : '18°C · 多云');
      shoeTag.textContent = swapped ? (en ? 'SHOES · SWAPPED' : '鞋履 · 已替换') : (en ? 'SHOES · TARGET' : '鞋履 · 可单换');
      shoeName.textContent = swapped ? (en ? 'Waterproof Chelsea Boots' : '黑色防水切尔西靴') : (en ? 'White Canvas Sneakers' : '白色帆布小白鞋');

      reasonEl.textContent = swapped
        ? (en ? 'Wet pavement today: kept your wool cardigan and tailored trousers locked, swapping only to waterproof Chelsea boots in matching dark neutrals.' : '小雨路面湿滑，保持你满意的开衫与西裤不动，仅把鞋履换为黑色防水切尔西靴，防滑且与深灰西裤色调呼应。')
        : (en ? '18°C presentation + café walk: oatmeal wool cardigan over charcoal trousers stays crisp, paired with light white sneakers for easy walking.' : '18°C 适合汇报与步行通勤：燕麦色开衫配深灰直筒裤利落柔和，搭小白鞋轻便透气。');

      setFace(swapBtn, swapped ? (en ? 'Restore white sneakers' : '换回白色小白鞋') : (en ? 'Rain today · Swap just the shoes' : '今天下雨，只换这双鞋'));
      draftBtn.setAttribute('aria-pressed', String(draftFormal));
      setFace(draftBtn, draftFormal ? (en ? 'Draft filter: Formal (unapplied)' : '筛选草稿：偏正式（未应用）') : (en ? 'Stage draft filter · Formal' : '勾选筛选草稿：偏正式'));
      draftTag.innerHTML = draftFormal
        ? `<span class="ww-draft-pill">${en ? 'Draft unapplied · outfit intact' : '草稿未应用 · 当前搭配不动'}</span>`
        : (en ? 'No pending draft' : '无未应用草稿');

      tempBox.classList.toggle('is-active', swapped);
      tempBadge.className = `sb-badge ${swapped ? 'warn' : 'muted'}`;
      tempBadge.textContent = swapped ? (en ? 'TODAY ONLY' : '仅今日生效') : (en ? 'EMPTY' : '无临时要求');
      tempText.textContent = swapped
        ? (en ? 'Avoid white sneakers for today’s rain (top & bottom locked). Automatically clears next round so sunny days still recommend them.' : '今天避开白鞋（锁定上衣与下装），不影响长期偏好，明天晴天照常推荐小白鞋。')
        : (en ? 'No temporary adjustment active. Try swapping shoes on the left.' : '暂无临时调整。点左侧“今天下雨，只换这双鞋”查看变化。');

      const baseItems = en ? [
        { src: 'EXPLICIT PREF', text: 'Prefer clean straight-leg trousers for daily commute.' },
        { src: 'INSPIRATION', text: 'Neutral oatmeal & charcoal layering palette.' }
      ] : [
        { src: '明确偏好', text: '日常通勤偏好利落直筒西裤。' },
        { src: '灵感归纳', text: '喜欢燕麦色与深灰的低饱和中性叠穿。' }
      ];

      const items = permanentSaved
        ? [...baseItems, {
            src: en ? 'PERMANENT FEEDBACK · WITH SNAPSHOT' : '永久反馈 · 附今日搭配快照',
            text: en ? 'Prefer waterproof Chelsea boots on rainy days.' : '雨天优先推荐防水切尔西靴。',
            added: true
          }]
        : baseItems;

      const quietSwap = tab !== 'swap' || action === 'init' || action === 'silent';
      fx.total(permNumEl, items.length, { instant: quietSwap });
      ledgerEl.innerHTML = items.map(item => `
        <li class="ww-ledger-item ${item.added ? 'is-added' : ''}">
          <div><span class="ww-ledger-src">${item.src}</span>${item.text}</div>
          ${item.added ? `<button type="button" class="ww-del-btn" data-feel="item" data-intent="remove" id="sb-ww-del"><span data-press-face>${en ? 'Delete' : '删除'}</span></button>` : ''}
        </li>
      `).join('');

      const delBtn = ledgerEl.querySelector('#sb-ww-del');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          permanentSaved = false;
          renderSwap('deleted');
          saveBtn.focus({ preventScroll: true });
        });
      }

      saveBtn.disabled = !swapped || permanentSaved;
      setFace(saveBtn, permanentSaved ? (en ? 'Saved to long-term ledger ✓' : '已写入长期偏好账本 ✓') : (en ? 'Save rainy-day preference permanently' : '将“雨天优先防水靴”保存为长期偏好'));

      if (tab !== 'swap') return;
      if (action === 'swap') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = swapped
          ? (en ? 'Swapped shoes only — cardigan & trousers stayed locked, long-term preferences untouched.' : '只换了鞋，上装与下装保持原样，长期偏好账本未被改写。')
          : (en ? 'Restored white sneakers and cleared today’s temporary constraint.' : '已换回小白鞋，并清空本轮临时要求。');
        fx.pulse(reasonBox, .65);
      } else if (action === 'draft') {
        statusEl.className = draftFormal ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = draftFormal
          ? (en ? 'Filter staged as draft only — today’s outfit stays untouched.' : '“偏正式”仅停留在未应用草稿中，不会突然打乱眼前这套搭配。')
          : (en ? 'Cleared unapplied filter draft.' : '已取消未应用筛选草稿。');
      } else if (action === 'saved') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en ? 'Added to long-term ledger with snapshot — click Delete anytime.' : '已带今日搭配快照写入长期偏好账本，可随时点“删除”撤销。';
        fx.flight({
          key: 'ww-save-pref',
          from: saveBtn,
          to: () => ledgerEl.querySelector('.is-added') || ledgerEl,
          art: () => makeFlightSvg('doc', '#0e7490'),
          valid: () => permanentSaved
        });
      } else if (action === 'deleted') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en ? 'Deleted from long-term ledger — every memory stays removable.' : '已从长期偏好账本中删除该记录，每条记忆都可查、可改、可删。';
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en ? 'Swap the shoes on the left to compare temporary vs permanent memory.' : '先点左侧“今天下雨，只换这双鞋”，再对比“仅今日生效”与“保存为长期偏好”。';
      }
      fx.reconcile();
    }

    function renderAll(action) {
      host.querySelectorAll('[data-ww-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wwTab === tab)));
      syncTabs();
      intakePane.hidden = tab !== 'intake';
      rotPane.hidden = tab !== 'rotation';
      swapPane.hidden = tab !== 'swap';
      renderIntake(tab === 'intake' ? action : 'silent');
      renderRotation(tab === 'rotation' ? action : 'silent');
      renderSwap(tab === 'swap' ? action : 'silent');
    }

    host.querySelectorAll('[data-ww-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.wwTab;
        renderAll('tab');
      });
    });

    cutoutBtn.addEventListener('click', () => {
      intakeStep = (intakeStep === 'raw') ? 'cutout' : 'raw';
      renderIntake('cutout');
    });
    slowBtn.addEventListener('click', () => {
      slowNetFallback = !slowNetFallback;
      if (slowNetFallback && intakeStep === 'raw') intakeStep = 'cutout';
      renderIntake('slow');
    });
    saveItemBtn.addEventListener('click', () => {
      intakeStep = 'saved';
      renderIntake('saved');
    });

    host.querySelectorAll('[data-ww-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.wwMode;
        if (wearStatus === 'planned') wearStatus = 'none';
        renderRotation('mode');
      });
    });

    planBtn.addEventListener('click', () => {
      if (wearStatus === 'worn') return;
      wearStatus = wearStatus === 'planned' ? 'none' : 'planned';
      renderRotation(wearStatus === 'planned' ? 'plan' : 'undo');
    });
    confirmBtn.addEventListener('click', () => { wearStatus = 'worn'; wornMode = mode; renderRotation('confirm'); });
    undoWearBtn.addEventListener('click', () => { wearStatus = 'none'; wornMode = null; renderRotation('undo'); confirmBtn.focus({ preventScroll: true }); });
    swapBtn.addEventListener('click', () => { swapped = !swapped; renderSwap('swap'); });
    draftBtn.addEventListener('click', () => { draftFormal = !draftFormal; renderSwap('draft'); });
    saveBtn.addEventListener('click', () => { permanentSaved = true; renderSwap('saved'); });

    renderAll('init');
    return () => ({ tab, intakeStep, slowNetFallback, mode, wearStatus, wornMode, swapped, draftFormal, permanentSaved });
  }

  // 挂载沙盒并接入统一弹簧手感（MotionKit.contact）与结果物理动效（MotionKit.outcome）
  const readers = new WeakMap();
  const cleanups = new WeakMap();
  function mount(slug, host, kit, state) {
    if (!host) return null;
    cleanups.get(host)?.();
    host.classList.add('motion-ui');
    const mounts = { afr: mountAFR, chainpulse: mountChainPulse, threadline: mountThreadline, wearwise: mountWearWise };
    if (!Object.hasOwn(mounts, slug)) return null;

    const life = new AbortController();
    const { signal } = life;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const speed = () => (kit?.speed ? kit.speed() : (reduced.matches ? 0 : 1 / 0.75));
    // 按住控件期间按 Escape 仅取消本次按压，阻止原生 <dialog> cancel 误退整个详情页
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && host.querySelector('[data-held]')) e.preventDefault();
    }, { capture: true, signal });
    const feel = window.MotionKit?.contact
      ? window.MotionKit.contact(host, { profile: slug === 'chainpulse' ? 'dense' : 'standard', speed, signal })
      : null;
    const fx = window.MotionKit?.outcome
      ? window.MotionKit.outcome({
          speed,
          signal,
          onPace(fn) {
            reduced.addEventListener('change', fn, { signal });
            return () => reduced.removeEventListener('change', fn);
          }
        })
      : { flight() {}, cancel() {}, reconcile() {}, total(el, v) { if (el) el.textContent = String(v); }, filter(h, m) { for (const c of h.children) c.hidden = !m(c); }, finishFilter() {}, pulse() {}, settle() {}, destroy() {} };

    const read = mounts[slug](host, kit, fx, state?.slug === slug ? state : {});
    readers.set(host, () => ({ slug, ...read() }));

    const cleanup = () => {
      if (!signal.aborted) life.abort();
      feel?.destroy?.();
      fx?.destroy?.();
      cleanups.delete(host);
    };
    cleanups.set(host, cleanup);
    return cleanup;
  }

  return { mount, snapshot: host => readers.get(host)?.() };
})();
