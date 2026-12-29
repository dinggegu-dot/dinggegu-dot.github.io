/* 四大 AI 产品可交互演示（零后端、原地增量 DOM 更新、保留键盘焦点与 MotionKit 0.75× 手感） */
window.PortfolioSandboxes = (() => {
  const isEn = () => window.PortfolioI18n?.isEn?.() === true;

  function switcher(host, selector, kit, drag = true) {
    const items = [...host.querySelectorAll(selector)];
    if (!kit || !items.length) return () => {};
    const group = items[0].parentElement;
    const selected = () => Math.max(0, items.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
    const rail = kit.rail(group, items, selected(), { drag, ink: drag, frequency: 34, radius: 4 });
    return () => rail.set(selected());
  }

  const actions = new WeakMap();
  function accent(kit, element, frames, duration = 260, delay = 0) {
    if (!element) return;
    actions.get(element)?.cancel();
    const run = kit?.play(element, frames, duration, delay, 'cubic-bezier(.19,.86,.26,1)');
    if (run) actions.set(element, run);
  }

  /* =====================================================================
     1. Atom Flow Research 5.0 · 同一议题的跨篇观点对照与手写批注保护
     ===================================================================== */
  function mountAFR(host, kit, saved) {
    const en = isEn();
    const topics = en ? {
      compute: {
        tab: '2027 Compute Cycle',
        title: 'Topic: 2027 AI Inference & Hardware Cycle',
        cards: [
          { id: 'e11', badge: '2026-10 · INITIAL', doc: '2027 Macro Strategy Note', title: 'Inference begins extending hardware CapEx', note: 'North American DC vacancy <1%; cloud vendors reserve internal clusters.', src: 'Multiple strategy briefings note that North American data-center vacancy has fallen below 1%, pushing hardware demand from training spikes toward continuous inference.' },
          { id: 'e24', badge: '2026-11 · SUPPORT', doc: 'Hyperscaler Cloud Briefing', title: '7×24 Agent traffic tightens external GPU supply', note: 'Major domestic cloud vendors pause external GPU rental to prioritize internal agents.', src: 'Confirmed by independent cloud briefings: 24/7 coding and research agents are lifting inference utilization enough that top vendors suspended external GPU leases.' },
          { id: 'e39', badge: '2026-12 · DIVERGENCE', doc: 'Closed-Door Industry Call', title: 'Secondary GPU rental softness & financing risk', note: 'Cautious voices flag softer secondary pricing and off-balance-sheet SPV pressure.', src: 'A closed-door briefing raises a sharp counter-view: secondary GPU cluster rental prices eased QoQ, and off-balance-sheet compute SPVs face refinancing scrutiny until application ARR scales.' }
        ],
        incoming: { id: 'e52', badge: '2026-12 · NEW REPORT', doc: 'Optical Interconnect Update', title: '1.6T optical module orders confirm cluster upgrade', note: 'New filing integrated into the timeline without altering prior paragraphs.', src: 'Late-December supply-chain tracking confirms 1.6T optical interconnect certifications entering volume delivery, supporting inference cluster upgrades.' },
        handNote: 'My follow-up note: watch Q1 hyperscaler CapEx guidance vs secondary rental pricing.'
      },
      physical: {
        tab: 'Physical AI Ramp',
        title: 'Topic: Physical AI & Humanoid Mass Production',
        cards: [
          { id: 'e14', badge: '2026-10 · INITIAL', doc: 'Embodied Foundation Model Review', title: 'Foundation models push robotics toward pilot stage', note: 'Major model labs enter embodied AI; factory pilots expand in structured tasks.', src: '2026 marks broad entry of foundation-model teams into robotics, moving humanoid demos from exhibition halls into structured factory pilot lines.' },
          { id: 'e28', badge: '2026-11 · SUPPORT', doc: 'Buy-Side Supply Chain Track', title: 'Core parts hold 40%–70% margin vs assembly', note: 'Upstream hands, force sensors, and roller screws capture the main value pool.', src: 'Cross-supply-chain filings consistently confirm higher technical barriers upstream: core components carry 40%–70% gross margins compared with 10%–20% for full-body assembly.' },
          { id: 'e41', badge: '2026-12 · DIVERGENCE', doc: 'Manufacturing Yield Audit', title: '10k-unit scale gated by hand yield & battery heat', note: 'Cautious view: zero-drift consistency and 3-year durability remain unproven at scale.', src: 'Manufacturing audits temper near-term volume forecasts: crossing from pilots to 10k-unit volume requires solving zero-drift yield in dexterous hands, force sensors, and compact thermal budgets.' }
        ],
        incoming: { id: 'e55', badge: '2026-12 · NEW REPORT', doc: 'Solid-State Cell Delivery Note', title: '300Wh/kg semi-solid packs start small-batch trials', note: 'New evidence appended with fixed anchor #^e55.', src: 'Small-batch deliveries of 300Wh/kg semi-solid battery cells have begun for pilot humanoids, easing endurance limits while thermal packaging remains under test.' },
        handNote: 'My follow-up note: compare dexterous-hand durability quotes across two OEMs.'
      }
    } : {
      compute: {
        tab: '2027 算力周期',
        title: '议题：2027 算力需求与推理硬件周期',
        cards: [
          { id: 'e11', badge: '2026-10 · 初始判断', doc: '《2027 宏观年度策略会纪要》', title: '推理需求接棒训练，拉长硬件景气周期', note: '北美机房空置率低于 1%，算力投资正从训练走向持续推理。', src: '多场年度策略会纪要指出，北美智算机房空置率已低于 1%，AI 硬件投资正由早期一次性训练冲高转向长期推理承载。' },
          { id: 'e24', badge: '2026-11 · 交叉印证', doc: '《头部云厂算力跟踪纪要》', title: '7×24 Agent 吞吐吃紧，大厂暂停对外租卡', note: '独立信源印证编码与研究 Agent 推高自用推理负载。', src: '独立云厂调研交叉印证：7×24 运行的编码与研究智能体显著拉高推理利用率，部分头部云厂因自用算力吃紧已暂停对外出租。' },
          { id: 'e39', badge: '2026-12 · 反面分歧', doc: '《他山之石产业闭门会》', title: '二线 GPU 租价松动与表外担保链条承压', note: '谨慎观点提示 C 端爆款尚未放量，中小算力融资面临检验。', src: '闭门产业纪要提出明显分歧：部分二线算力池 GPU 租价环比松动，叠加中小算力主体表外担保链条承压，硬件全面周期仍待应用收入跨过更高门槛。' }
        ],
        incoming: { id: 'e52', badge: '2026-12 · 新入库补充', doc: '《光互联产业链跟踪》', title: '1.6T 高速光模块交付印证推理集群升级', note: '新研报已按时间线排入白板，既有原文锚点保持不变。', src: '12 月下旬光通信供应链跟踪确认，1.6T 高速光模块认证逐步切入批量交付，从上游印证推理集群互联升级仍在推进。' },
        handNote: '我的手写批注：下季度重点核对大厂推理资本开支与二线租价的剪刀差。'
      },
      physical: {
        tab: '物理 AI 放量节奏',
        title: '议题：物理 AI 与具身智能量产节奏',
        cards: [
          { id: 'e14', badge: '2026-10 · 初始判断', doc: '《具身基础模型年度梳理》', title: '大模型厂商集体下场，机器人进入场景试点', note: '多款具身基础模型发布，产线与公共场景开始小规模试用。', src: '2026 年成为大模型厂商集体布局具身智能的元年，人形机器人正从展厅演示逐步走向结构化工厂产线与公共商业试点。' },
          { id: 'e28', badge: '2026-11 · 交叉印证', doc: '《买方供应链跟踪纪要》', title: '上游核心部件毛利显著高于整机集成', note: '灵巧手、六维力传感器与行星滚柱丝杠占据核心壁垒。', src: '多份买方供应链纪要一致印证：上游核心零部件毛利率约 40%–70%，显著高于整机集成（约 10%–20%），壁垒集中在精密传动与感知部件。' },
          { id: 'e41', badge: '2026-12 · 反面分歧', doc: '《制造良率与商业化复盘》', title: '万台级放量卡在灵巧手良率与散热寿命', note: '谨慎观点指出零漂移一致性与 3 年质保大考尚未走完。', src: '制造端复盘对短期放量节奏提出冷静修正：从试点迈向万台稳定交付，必须先跨过灵巧手与传感器万只级零漂移良率、高密电池散热及成本寿命硬关。' }
        ],
        incoming: { id: 'e55', badge: '2026-12 · 新入库补充', doc: '《机器人高密电池跟踪》', title: '300Wh/kg 半固态电芯进入小批量试装', note: '新研报已按时间线排入白板，对应固定段号 #^e55。', src: '最新供应链信息显示，300Wh/kg 级半固态电芯已开始面向试点人形机型小批量交付，但轻量化与机身电机热管理仍待整机验证。' },
        handNote: '我的手写批注：重点对比两家头部灵巧手厂商的耐久测试反馈。'
      }
    };

    let topicKey = topics[saved.topicKey] ? saved.topicKey : 'compute';
    let activeId = saved.activeId || topics[topicKey].cards[0].id;
    let hasHandNote = !!saved.hasHandNote;
    let updatedBoard = !!saved.updatedBoard;
    let blockedUpdate = !!saved.blockedUpdate;

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'AFR 5.0 Interactive Demo' : 'AFR 5.0 交互演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">AFR 5.0　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Compare multiple reports on one topic, with hand notes protected' : '同一议题的跨篇观点对照与批注保护'}</h2>
            <p class="sb-sub">${en ? 'Click any card on the timeline to jump back to its exact report paragraph. Try adding your own note before updating the canvas.' : '点选同一议题下不同时间的观点卡，核对出处研报的原文段落；再试着贴一条手写笔记后更新白板。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select topic' : '切换研究议题'}">
            <button type="button" class="sb-tab" data-afr-topic="compute" aria-pressed="${topicKey === 'compute'}">${topics.compute.tab}</button>
            <button type="button" class="sb-tab" data-afr-topic="physical" aria-pressed="${topicKey === 'physical'}">${topics.physical.tab}</button>
          </div>
        </div>

        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title"><span id="sb-afr-board-title"></span><span id="sb-afr-count"></span></div>
            <div class="sb-card-list" id="sb-afr-cards"></div>
            <div class="sb-hand-note" id="sb-afr-hand-box" hidden>
              <div class="sb-hand-note-head"><span>${en ? 'YOUR HANDWRITTEN NOTE' : '你的手写批注'}</span><span>${en ? 'PROTECTED' : '受保护'}</span></div>
              <div id="sb-afr-hand-text"></div>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'SOURCE EXCERPTS · VERBATIM ANCHORS' : '出处研报原文 · 固定段落核对'}</span><span id="sb-afr-hit"></span></div>
            <div id="sb-afr-sources"></div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn" id="sb-afr-note-btn" aria-pressed="false"></button>
            <button type="button" class="sb-btn primary" id="sb-afr-update-btn"></button>
          </div>
          <div class="sb-status is-ok" id="sb-afr-status" role="status"></div>
        </div>
      </section>
    `;

    const boardTitleEl = host.querySelector('#sb-afr-board-title');
    const countEl = host.querySelector('#sb-afr-count');
    const cardsEl = host.querySelector('#sb-afr-cards');
    const sourcesEl = host.querySelector('#sb-afr-sources');
    const handBox = host.querySelector('#sb-afr-hand-box');
    const handText = host.querySelector('#sb-afr-hand-text');
    const hitEl = host.querySelector('#sb-afr-hit');
    const noteBtn = host.querySelector('#sb-afr-note-btn');
    const updateBtn = host.querySelector('#sb-afr-update-btn');
    const statusEl = host.querySelector('#sb-afr-status');

    const syncTabs = switcher(host, '[data-afr-topic]', kit);

    function currentItems() {
      const t = topics[topicKey];
      return updatedBoard ? [...t.cards, t.incoming] : t.cards;
    }

    function render(eventType) {
      const t = topics[topicKey];
      const list = currentItems();
      if (!list.some(c => c.id === activeId)) activeId = list[0].id;

      host.querySelectorAll('[data-afr-topic]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.afrTopic === topicKey)));
      syncTabs();

      boardTitleEl.textContent = t.title;
      countEl.textContent = en ? `${list.length} REPORTS` : `${list.length} 份研报对照`;
      hitEl.textContent = `#^${activeId}`;

      cardsEl.innerHTML = list.map((c, idx) => `
        <button type="button" class="sb-arg-card ${updatedBoard && idx === list.length - 1 ? 'is-incoming' : ''}" data-sb-arg="${c.id}" aria-pressed="${c.id === activeId}">
          <div class="sb-arg-top"><span>${c.badge}</span><span>#^${c.id} →</span></div>
          <strong>${c.title}</strong>
          <small>${c.note}</small>
        </button>
      `).join('');

      sourcesEl.innerHTML = list.map(c => `
        <div class="sb-source-para ${c.id === activeId ? 'is-hit' : ''}" data-sb-src="${c.id}">
          <div class="sb-source-meta"><span class="sb-anchor-tag">^${c.id}</span><span>${c.doc}</span></div>
          <div>${c.src}</div>
        </div>
      `).join('');

      handBox.hidden = !hasHandNote;
      handText.textContent = t.handNote;

      noteBtn.setAttribute('aria-pressed', String(hasHandNote));
      noteBtn.textContent = hasHandNote
        ? (en ? 'Remove my hand note' : '撕下我的手写笔记')
        : (en ? 'Pin a handwritten note' : '在白板贴一条手写笔记');

      updateBtn.textContent = updatedBoard
        ? (en ? 'Reset to 3 reports ↻' : '恢复 3 份研报初始态 ↻')
        : (en ? 'Ingest new report & update canvas' : '入库新研报并更新白板');

      if (eventType === 'blocked') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? 'Protected your hand note: manual edits detected on canvas, so auto-relayout paused without overwriting anything.'
          : '已保护你的手写笔记：检测到白板含人工批注，暂停自动重排，原有笔记保持不动。';
      } else if (eventType === 'updated') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? `New report filed into timeline (#^${t.incoming.id}) with zero changes to prior anchors.`
          : `新研报已排入时间线（#^${t.incoming.id}），既有观点与原文锚点保持不变。`;
      } else if (eventType === 'note') {
        statusEl.className = hasHandNote ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = hasHandNote
          ? (en ? 'Handwritten note pinned. Try updating the canvas now to see how AFR protects it.' : '已贴上手写笔记。现在点“入库新研报并更新白板”，看看系统如何保护它。')
          : (en ? 'Handwritten note removed. Canvas is clean for automatic layout updates.' : '已移除手写笔记，白板可自动排入新研报。');
      } else {
        const hitCard = list.find(c => c.id === activeId) || list[0];
        statusEl.className = hasHandNote ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = en
          ? `Matched ${hitCard.doc} · paragraph #^${hitCard.id}${hasHandNote ? ' · hand note protected' : ''}`
          : `已定位至 ${hitCard.doc} 原文 #^${hitCard.id}${hasHandNote ? ' · 手写笔记保护中' : ''}`;
      }

      cardsEl.querySelectorAll('[data-sb-arg]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.sbArg;
          blockedUpdate = false;
          render('jump');
          const dest = host.querySelector('.is-hit .sb-anchor-tag');
          const from = cardsEl.querySelector(`[data-sb-arg="${activeId}"] .sb-arg-top span:last-child`);
          if (dest && from) {
            const a = from.getBoundingClientRect(), b = dest.getBoundingClientRect();
            if (kit?.speed() && b.top > 0 && b.bottom < innerHeight && a.bottom > 0 && b.left > a.right) {
              const dx = a.left - b.left, dy = a.top - b.top;
              accent(kit, dest, [
                { transform: `translate(${dx}px,${dy}px) scale(.82)`, opacity: .1 },
                { transform: `translate(${dx * .42}px,${dy * .55 - 5}px)`, opacity: 1, offset: .38 },
                { transform: 'none', opacity: 1 }
              ], 340);
            } else {
              accent(kit, dest, [{ opacity: .45 }, { opacity: 1 }], 170);
            }
          }
        });
      });
    }

    host.querySelectorAll('[data-afr-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        topicKey = btn.dataset.afrTopic;
        activeId = topics[topicKey].cards[0].id;
        updatedBoard = false;
        blockedUpdate = false;
        render('topic');
      });
    });

    noteBtn.addEventListener('click', () => {
      hasHandNote = !hasHandNote;
      blockedUpdate = false;
      render('note');
      if (hasHandNote) accent(kit, handBox, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], 240);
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
        accent(kit, handBox, [{ transform: 'scale(1)' }, { transform: 'scale(1.025)' }, { transform: 'scale(1)' }], 240);
      } else {
        updatedBoard = true;
        blockedUpdate = false;
        activeId = topics[topicKey].incoming.id;
        render('updated');
        const newCard = cardsEl.querySelector('.is-incoming');
        accent(kit, newCard, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 280);
      }
    });

    render(blockedUpdate ? 'blocked' : (updatedBoard ? 'updated' : 'init'));
    return () => ({ topicKey, activeId, hasHandNote, updatedBoard, blockedUpdate });
  }

  /* =====================================================================
     2. ChainPulse · 链脉 · 三条真实产业链的动态演化图谱与异动反查
     ===================================================================== */
  function mountChainPulse(host, kit, saved) {
    const en = isEn();
    const chains = en ? {
      embodied: {
        tab: 'Embodied AI',
        nodes: [
          {
            id: 'hand', tier: 'UPSTREAM BOTTLENECK', name: 'Dexterous Hands & Force Sensors',
            stage: 'L2–L3 Sampling/Cert', state: 'Strengthened', stateTone: 'pass',
            contradiction: 'Zero-drift mass yield across roller screws & 6-axis force sensors',
            thesis: 'Core upstream parts hold 40%–70% gross margins vs 10%–20% assembly; domestic breakthroughs in micro-screws and tactile sensors set the pace of volume ramp.',
            evidence: 'Tracked across 18 filings & supply-chain notes: sampling underway at top OEMs, batch consistency still the key watchpoint.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Core bottleneck anchored on dexterous hand durability and 6-axis force sensor yield.' }],
            update: {
              state: 'Revised / Contested', stateTone: 'warn',
              entryTag: 'New Evidence · Revised',
              entryText: 'OEM endurance tests flagged yield slippage in small-batch dexterous hand trials; mass-volume timeline pushed back one quarter while prior long-term thesis remains archived below.',
              thesis: 'Long-term value pool stays upstream, but near-term qualification timeline is revised outward until zero-drift yield stabilizes.'
            }
          },
          {
            id: 'power', tier: 'MIDSTREAM CORE', name: 'High-Density Cells & Actuators',
            stage: 'L3–L4 Cert/Small Batch', state: 'Advancing', stateTone: 'pass',
            contradiction: 'Balancing 300Wh/kg energy density with compact motor thermal budgets',
            thesis: 'Semi-solid high-density packs and integrated joint actuators are moving from lab prototypes into small-batch pilot deliveries.',
            evidence: '300Wh/kg pilot cells confirmed in small-batch tests; heat dissipation inside compact limbs remains under active iteration.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Endurance and thermal management tracked as secondary physical constraint.' }]
          },
          {
            id: 'deploy', tier: 'DOWNSTREAM SCENES', name: 'Factory Pilots & Public Venues',
            stage: 'L2–L3 Pilot Validation', state: 'Watching', stateTone: 'muted',
            contradiction: 'Real-world data flywheel and 3-year maintenance ROI',
            thesis: 'Commercial rollout follows structured industrial stations → public commercial venues → home companionship; leasing + insurance models lower early trial friction.',
            evidence: 'Pilot deployments expanding across automotive logistics and commercial halls; full unit economics still being validated.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Track real deployment hours rather than exhibition demos.' }]
          }
        ],
        updateTarget: 'hand',
        anomalyTarget: 'power',
        anomalyTitle: 'Off-Core Market Anomaly Radar · Triggered',
        anomalyText: 'An off-core micro-motor thermal housing supplier broke out of its 60-day range on heavy volume while the core pool stayed flat — linked to Midstream Actuators for fundamental & L3 evidence verification (Core Pool stays locked until manual confirmation).'
      },
      compute: {
        tab: 'AI Compute',
        nodes: [
          {
            id: 'optic', tier: 'UPSTREAM BOTTLENECK', name: '1.6T Optical Chips & Substrates',
            stage: 'L3–L4 Cert/Small Batch', state: 'Strengthened', stateTone: 'pass',
            contradiction: 'InP laser chip & silicon-photonics wafer yield at 1.6T speed',
            thesis: 'As cluster sizes scale for inference, optical interconnect bandwidth and upstream laser-chip supply become tighter bottlenecks than commodity assembly.',
            evidence: 'Confirmed by cluster upgrade schedules and optical transceiver qualification milestones.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Tracked 1.6T optical chip supply as primary upstream interconnect bottleneck.' }]
          },
          {
            id: 'cooling', tier: 'MIDSTREAM INFRA', name: 'Liquid Cooling & High-Speed PCBs',
            stage: 'L4–L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass',
            contradiction: 'Rack thermal density crossing air-cooling limits in inference clusters',
            thesis: 'High-density racks are shifting liquid cooling and high-layer backplanes from optional upgrades into baseline infrastructure.',
            evidence: 'Batch procurement orders confirmed across major hyperscaler cluster expansions.',
            history: [{ tag: 'Baseline · 2026-10', text: 'Liquid cooling penetration moved from L3 certification into L5 volume delivery.' }]
          },
          {
            id: 'inference', tier: 'DOWNSTREAM DEMAND', name: 'Inference Compute & Agent ARR',
            stage: 'L3–L4 Scaling', state: 'Contested', stateTone: 'warn',
            contradiction: 'Whether 24/7 Agent billing offsets training CapEx normalization',
            thesis: 'Coding, research, and workflow agents are shifting compute billing toward continuous inference, though secondary rental pricing requires close tracking.',
            evidence: 'Top clouds prioritize internal inference while secondary cluster pricing shows regional softness.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Tracked real paid Agent renewal rates as the ultimate demand anchor.' }],
            update: {
              state: 'Contested · Deepened', stateTone: 'warn',
              entryTag: 'New Evidence · Contested',
              entryText: 'Secondary GPU cluster pricing softened while internal hyperscaler inference stayed tight — both bull and bear evidence recorded side-by-side without overwriting baseline.',
              thesis: 'Market diverges between hyperscaler internal inference strength and secondary rental pressure; verify via Q1 utilization and ARR renewals.'
            }
          }
        ],
        updateTarget: 'inference',
        anomalyTarget: 'optic',
        anomalyTitle: 'Off-Core Market Anomaly Radar · Triggered',
        anomalyText: 'An off-core specialty quartz-fabric / high-speed resin supplier outperformed the core compute pool for 5 sessions — linked to Upstream Substrates for L3 qualification check (Core Pool stays locked).'
      },
      power: {
        tab: 'AIDC Power',
        nodes: [
          {
            id: 'sst', tier: 'UPSTREAM BOTTLENECK', name: 'Solid-State Transformers & SiC',
            stage: 'L2–L3 Sampling/Cert', state: 'Proposed', stateTone: 'muted',
            contradiction: 'High-power SiC device cost and delivery lead times for HVDC racks',
            thesis: 'Next-generation AI data centers push power conversion toward high-voltage DC and solid-state transformers to cut conversion losses.',
            evidence: 'Early architecture pilots underway; monitoring formal tender adoption.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Proposed thesis: SST & HVDC transition driven by AI rack density.' }],
            update: {
              state: 'Strengthened', stateTone: 'pass',
              entryTag: 'New Evidence · Strengthened',
              entryText: 'New regional AIDC tenders explicitly specify HVDC & grid-forming storage integration — thesis upgraded from Proposed to Strengthened with bidding evidence.',
              thesis: 'Formal AIDC tender specs validate the HVDC/SST shift, moving upstream power electronics closer to L3–L4 realization.'
            }
          },
          {
            id: 'grid', tier: 'MIDSTREAM EQUIPMENT', name: 'Grid-Forming Storage & Switchgear',
            stage: 'L4–L5 Volume Delivery', state: 'Strengthened', stateTone: 'pass',
            contradiction: 'Absorbing millisecond AI cluster load swings on regional grids',
            thesis: 'Grid-forming storage and high-voltage switchgear benefit directly from AI cluster load stability requirements and grid upgrades.',
            evidence: 'Multi-region grid tenders and backlog deliveries confirm L5 batch realization.',
            history: [{ tag: 'Baseline · 2026-10', text: 'Grid stability upgrades confirmed via utility CapEx plans.' }]
          },
          {
            id: 'green', tier: 'DOWNSTREAM DELIVERY', name: 'Compute-Power Co-Location',
            stage: 'L3–L4 Contracting', state: 'Advancing', stateTone: 'pass',
            contradiction: 'Regional electricity pricing and long-term green PPA cash realization',
            thesis: 'Abundant, stable electricity is emerging as the durable physical moat behind token economics.',
            evidence: 'Tracking western hub green-power contracts and actual utilization cash flows.',
            history: [{ tag: 'Baseline · 2026-11', text: 'Monitoring PPA execution and compute-hub power dispatch.' }]
          }
        ],
        updateTarget: 'sst',
        anomalyTarget: 'grid',
        anomalyTitle: 'Off-Core Market Anomaly Radar · Triggered',
        anomalyText: 'An off-core export transformer insulation supplier surged on volume against a flat sector — linked to Midstream Grid Equipment for order & capacity verification (Core Pool stays locked).'
      }
    } : {
      embodied: {
        tab: '具身智能',
        nodes: [
          {
            id: 'hand', tier: '上游瓶颈', name: '灵巧手与精密传动感知',
            stage: 'L2–L3 送样认证', state: '强化', stateTone: 'pass',
            contradiction: '行星滚柱丝杠与六维力传感器的万只级零漂移良率',
            thesis: '上游核心部件毛利率显著高于整机集成；灵巧手自由度、力传感精度与丝杠国产良率直接决定量产节奏。',
            evidence: '综合多份供应链跟踪：头部整机厂已进入多轮送样，批量一致性良率仍是核心观察点。',
            history: [{ tag: '基准判断 · 2026-11', text: '将主要矛盾锚定在灵巧手耐久与六维力传感器一致性良率。' }],
            update: {
              state: '修正 / 分歧', stateTone: 'warn',
              entryTag: '新证据演化 · 条件修正',
              entryText: '头部整机厂小批耐久测试反馈灵巧手良率不及预期，定点节奏延后一季；原有长期壁垒判断保留在下方，不作覆盖。',
              thesis: '上游高壁垒方向不变，但量产兑现时间表向后修正，需等待下一轮零漂移耐久验证结果。'
            }
          },
          {
            id: 'power', tier: '中游核心件', name: '高密电芯与关节模组',
            stage: 'L3–L4 认证小批', state: '推进', stateTone: 'pass',
            contradiction: '300Wh/kg 能量密度与机身电机紧凑散热的平衡',
            thesis: '半固态高密电池与一体化关节模组正从实验室样机走向小批量试点交付，是续航与安全的关键底座。',
            evidence: '300Wh/kg 级电芯已现小批量试装记录，机身紧凑热管理方案仍在持续迭代。',
            history: [{ tag: '基准判断 · 2026-11', text: '将续航与热管理列为次级物理卡口持续跟踪。' }]
          },
          {
            id: 'deploy', tier: '下游场景', name: '工业试点与公共商业场景',
            stage: 'L2–L3 试点验证', state: '观察', stateTone: 'muted',
            contradiction: '真机数据回流闭环与 3 年质保投入产出比',
            thesis: '商业化大概率沿“结构化产线 → 公共服务场景 → 家庭陪伴”逐级推进，“租赁 + 保险”正在降低早期试用门槛。',
            evidence: '重点追踪真实场景连续运行小时数与复购，而非展厅单次演示。',
            history: [{ tag: '基准判断 · 2026-11', text: '以真实部署工时和故障接管率作为商业化验证口径。' }]
          }
        ],
        updateTarget: 'hand',
        anomalyTarget: 'power',
        anomalyTitle: '池外市场异动雷达 · 已触发',
        anomalyText: '核心池横盘期间，某池外微特电机散热结构件标的逆势放量突破 60 日平台——已自动关联至「中游核心件」并提示反查基本面与 L3 送样证据（A 轨核心池未经人工确认保持冻结）。'
      },
      compute: {
        tab: 'AI 算力互联',
        nodes: [
          {
            id: 'optic', tier: '上游瓶颈', name: '1.6T 光芯片与高速材料',
            stage: 'L3–L4 认证小批', state: '强化', stateTone: 'pass',
            contradiction: '高速光模块核心磷化铟/硅光芯片产能与良率',
            thesis: '随着推理集群规模扩张，高速互联带宽与上游光芯片/特种树脂供给成为比常规组装更紧的瓶颈。',
            evidence: '高速互联升级节奏与光模块头部认证进度相互印证，持续跟踪上游扩产兑现。',
            history: [{ tag: '基准判断 · 2026-11', text: '沿高速互联瓶颈向上游追两层，锁定光芯片与特种材料。' }]
          },
          {
            id: 'cooling', tier: '中游设备', name: '液冷散热与高速背板',
            stage: 'L4–L5 批量交付', state: '强化', stateTone: 'pass',
            contradiction: '单柜功耗突破风冷上限后的整链能效与可靠性',
            thesis: '高密智算机柜推动液冷与高多层背板从可选方案变为标配，行业已进入招采与批量交付阶段。',
            evidence: '多地智算中心招标与头部客户交付数据确认进入 L5 量产放量期。',
            history: [{ tag: '基准判断 · 2026-10', text: '液冷渗透由认证期跨入批量交付期。' }]
          },
          {
            id: 'inference', tier: '下游兑现', name: '推理算力与 Agent 付费',
            stage: 'L3–L4 放量检验', state: '分歧', stateTone: 'warn',
            contradiction: '7×24 Agent 真实续费能否接棒训练资本开支',
            thesis: '编码与研究类 Agent 正在把软件付费推向按任务与 Token 计费，但二线租价与硬件周期节奏仍存在多空分歧。',
            evidence: '大厂自用推理吃紧与部分二线池租价松动并存，需按季度核验真实 ARR。',
            history: [{ tag: '基准判断 · 2026-11', text: '将 Agent 真实续费作为算力周期持续性的终极锚点。' }],
            update: {
              state: '分歧加深', stateTone: 'warn',
              entryTag: '新证据演化 · 多空分歧',
              entryText: '新闭门纪要提示二线 GPU 租价环比走弱，而头部云厂自用推理仍偏紧；系统并列记录正反依据，保留原基准不覆盖。',
              thesis: '下游需求呈现“头部自用紧、二线租价松”的结构分化，重点跟踪下季度头部资本开支指引与 Agent 付费增速。'
            }
          }
        ],
        updateTarget: 'inference',
        anomalyTarget: 'optic',
        anomalyTitle: '池外市场异动雷达 · 已触发',
        anomalyText: '某池外高频石英电子布/特种树脂二线标的连续 5 日跑赢核心池并放量——已关联至「上游瓶颈」触发基本面与客户认证反查（A 轨核心池保持冻结）。'
      },
      power: {
        tab: 'AIDC 电力',
        nodes: [
          {
            id: 'sst', tier: '上游瓶颈', name: '固态变压器与功率器件',
            stage: 'L2–L3 送样认证', state: '新增', stateTone: 'muted',
            contradiction: '高压直流供电架构下的碳化硅器件成本与交付周期',
            thesis: 'AI 机柜功耗攀升推动供电链路向高压直流与固态变压器演进，以压缩多级转换损耗。',
            evidence: '早期试点方案已启动验证，重点等待首批规模招采落地信号。',
            history: [{ tag: '基准判断 · 2026-11', text: '新提出因果链：高密智算机柜倒逼供电架构升级。' }],
            update: {
              state: '强化确认', stateTone: 'pass',
              entryTag: '新证据演化 · 强化确认',
              entryText: '多地新批次智算中心招标明确提出高压直流与构网型储能配套要求，逻辑由「新增」跃迁为「强化确认」，兑现锚点前推至 B 招采。',
              thesis: '招采细则落地印证供电架构升级进入实质推进期，上游功率器件与变压器迎来验证加速。'
            }
          },
          {
            id: 'grid', tier: '中游装备', name: '构网型储能与配电装备',
            stage: 'L4–L5 批量交付', state: '强化', stateTone: 'pass',
            contradiction: '应对 AI 集群毫秒级负荷波动的电网并网稳定性',
            thesis: '构网型储能、高压开关与电网主设备直接承接智算并网刚需，已具备明确订单与产能兑现。',
            evidence: '多省电网投资规划与中标公告持续印证中游装备批量交付。',
            history: [{ tag: '基准判断 · 2026-10', text: '将电网稳定性配套确认为确定性较高的中游环节。' }]
          },
          {
            id: 'green', tier: '下游兑现', name: '算电协同与绿电长协',
            stage: 'L3–L4 签约落地', state: '推进', stateTone: 'pass',
            contradiction: '区域电价机制与长期绿电协议的实际回款兑现',
            thesis: '稳定充沛的电力体系是 Token 经济学的长期物理护城河，重点观察算电协同枢纽的实际消纳率。',
            evidence: '持续跟踪重点算力枢纽的绿电长协落地与负荷利用率。',
            history: [{ tag: '基准判断 · 2026-11', text: '跟踪算力枢纽真实消纳与电价成本变化。' }]
          }
        ],
        updateTarget: 'sst',
        anomalyTarget: 'grid',
        anomalyTitle: '池外市场异动雷达 · 已触发',
        anomalyText: '板块平稳期某池外出口变压器配套绝缘材料标的放量走强——已关联至「中游装备」并触发订单与产能利用率反查（A 轨核心池保持冻结）。'
      }
    };

    let chainKey = chains[saved.chainKey] ? saved.chainKey : 'embodied';
    let nodeId = saved.nodeId || chains[chainKey].nodes[0].id;
    let appliedUpdate = !!saved.appliedUpdate;
    let anomalyOn = !!saved.anomalyOn;

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'ChainPulse Dynamic Industrial Chain Demo' : 'ChainPulse 产业链动态演化演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">ChainPulse　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Switch industrial chains and watch theses evolve with market signals' : '切换三条产业链，看逻辑演进与市场异动反查'}</h2>
            <p class="sb-sub">${en ? 'Click any upstream, midstream, or downstream bottleneck. Feed new evidence to evolve logic without overwriting history, or trigger an off-core market anomaly.' : '点选上中下游环节查看主要矛盾与产业化阶段；投递一条新证据观察活逻辑如何演化，或触发池外市场异动反向提示研究盲区。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select industrial chain' : '切换产业链'}">
            <button type="button" class="sb-tab" data-cp-chain="embodied" aria-pressed="${chainKey === 'embodied'}">${chains.embodied.tab}</button>
            <button type="button" class="sb-tab" data-cp-chain="compute" aria-pressed="${chainKey === 'compute'}">${chains.compute.tab}</button>
            <button type="button" class="sb-tab" data-cp-chain="power" aria-pressed="${chainKey === 'power'}">${chains.power.tab}</button>
          </div>
        </div>

        <div class="cp-flow" id="sb-cp-flow"></div>

        <div class="cp-detail-grid">
          <div class="sb-panel">
            <div class="sb-panel-title"><span id="sb-cp-node-title"></span><span id="sb-cp-node-stage"></span></div>
            <div class="cp-thesis-box">
              <p class="cp-thesis-main" id="sb-cp-thesis"></p>
              <div class="cp-evidence" id="sb-cp-evidence"></div>
            </div>
            <div class="cp-radar-box" id="sb-cp-radar">
              <div class="cp-radar-head"><span id="sb-cp-radar-title"></span><span class="sb-badge muted" id="sb-cp-radar-badge"></span></div>
              <div id="sb-cp-radar-body"></div>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'LIVING LOGIC HISTORY · NEVER OVERWRITTEN' : '活逻辑演化记录（不覆盖旧判断）'}</span><span id="sb-cp-hist-count"></span></div>
            <ul class="cp-history-list" id="sb-cp-history"></ul>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn primary" id="sb-cp-feed"></button>
            <button type="button" class="sb-btn" id="sb-cp-anomaly" aria-pressed="false"></button>
            <button type="button" class="sb-btn" id="sb-cp-reset">${en ? 'Reset ↻' : '重置状态 ↻'}</button>
          </div>
          <div class="sb-status is-ok" id="sb-cp-status" role="status"></div>
        </div>
      </section>
    `;

    const flowEl = host.querySelector('#sb-cp-flow');
    const titleEl = host.querySelector('#sb-cp-node-title');
    const stageEl = host.querySelector('#sb-cp-node-stage');
    const thesisEl = host.querySelector('#sb-cp-thesis');
    const evidenceEl = host.querySelector('#sb-cp-evidence');
    const radarEl = host.querySelector('#sb-cp-radar');
    const radarTitleEl = host.querySelector('#sb-cp-radar-title');
    const radarBadgeEl = host.querySelector('#sb-cp-radar-badge');
    const radarBodyEl = host.querySelector('#sb-cp-radar-body');
    const histCountEl = host.querySelector('#sb-cp-hist-count');
    const histEl = host.querySelector('#sb-cp-history');
    const feedBtn = host.querySelector('#sb-cp-feed');
    const anomalyBtn = host.querySelector('#sb-cp-anomaly');
    const resetBtn = host.querySelector('#sb-cp-reset');
    const statusEl = host.querySelector('#sb-cp-status');

    const syncTabs = switcher(host, '[data-cp-chain]', kit);

    function render(eventType) {
      const chain = chains[chainKey];
      if (!chain.nodes.some(n => n.id === nodeId)) nodeId = chain.nodes[0].id;

      host.querySelectorAll('[data-cp-chain]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cpChain === chainKey)));
      syncTabs();

      flowEl.innerHTML = chain.nodes.map(n => {
        const evolved = appliedUpdate && n.id === chain.updateTarget && n.update;
        const alerted = anomalyOn && n.id === chain.anomalyTarget;
        const stText = evolved ? n.update.state : n.state;
        const stTone = evolved ? n.update.stateTone : n.stateTone;
        return `
          <button type="button" class="cp-node ${alerted ? 'is-alert' : ''}" data-cp-node="${n.id}" aria-pressed="${n.id === nodeId}">
            <div class="cp-node-top">
              <span class="cp-tier">${n.tier}</span>
              <span class="sb-badge ${stTone}">${stText}</span>
            </div>
            <strong>${n.name}</strong>
            <p>${n.contradiction}</p>
            <div class="cp-node-foot">
              <span>${n.stage}</span>
              <span>${alerted ? (en ? '● Anomaly' : '● 池外异动') : (en ? 'Inspect →' : '查看逻辑 →')}</span>
            </div>
          </button>
        `;
      }).join('');

      const active = chain.nodes.find(n => n.id === nodeId) || chain.nodes[0];
      const activeEvolved = appliedUpdate && active.id === chain.updateTarget && active.update;

      titleEl.textContent = `${active.tier} · ${active.name}`;
      stageEl.textContent = active.stage;
      thesisEl.textContent = activeEvolved ? active.update.thesis : active.thesis;
      evidenceEl.textContent = active.evidence;

      const historyItems = activeEvolved
        ? [{ tag: active.update.entryTag, text: active.update.entryText, isNew: true }, ...active.history.map(h => ({ ...h, isArchived: true }))]
        : active.history.map(h => ({ ...h, isNew: false }));

      histCountEl.textContent = en ? `${historyItems.length} VERSION${historyItems.length > 1 ? 'S' : ''}` : `${historyItems.length} 条版本记录`;
      histEl.innerHTML = historyItems.map(h => `
        <li class="cp-history-item ${h.isNew ? 'is-new' : ''} ${h.isArchived ? 'is-archived' : ''}">
          <div class="cp-history-head"><span>${h.tag}</span><span>${h.isArchived ? (en ? 'Retained' : '旧判断保留') : (en ? 'Current' : '当前有效')}</span></div>
          <div>${h.text}</div>
        </li>
      `).join('');

      radarEl.classList.toggle('is-triggered', anomalyOn);
      radarTitleEl.textContent = anomalyOn
        ? chain.anomalyTitle
        : (en ? 'Off-Core Market Anomaly Radar · Standby' : '「核心池 × 池外异动」双轨观察 · 待命');
      radarBadgeEl.textContent = anomalyOn ? (en ? 'CHECK BLIND SPOT' : '触发反查') : (en ? '2s / 15s LIVE' : '2s / 15s 刷新');
      radarBadgeEl.className = `sb-badge ${anomalyOn ? 'fail' : 'muted'}`;
      radarBodyEl.textContent = anomalyOn
        ? chain.anomalyText
        : (en ? 'Core Pool stays human-locked. When an off-core stock breaks out abnormally, ChainPulse links it back to the relevant chain node for verification.' : 'A 轨核心池由人工锁定；当池外标的走出反常异动时，系统反向指向对应产业链环节并提示核查基本面。');

      feedBtn.textContent = appliedUpdate
        ? (en ? 'New evidence applied ✓' : '新证据已演化 ✓')
        : (en ? 'Feed new industry evidence' : '投递一条新产业证据');
      feedBtn.disabled = appliedUpdate;

      anomalyBtn.setAttribute('aria-pressed', String(anomalyOn));
      anomalyBtn.textContent = anomalyOn
        ? (en ? 'Clear market anomaly' : '清除池外异动信号')
        : (en ? 'Trigger off-core anomaly' : '触发池外市场异动');

      resetBtn.disabled = !appliedUpdate && !anomalyOn;

      if (eventType === 'feed') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? `Logic evolved on "${active.name}" — previous thesis archived in history without overwriting.`
          : `新证据已触发「${active.name}」逻辑演进，原有判断保留在演化历史轨中未被覆盖。`;
      } else if (eventType === 'anomaly') {
        statusEl.className = anomalyOn ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = anomalyOn
          ? (en ? 'Market anomaly linked to chain node — prompts fundamental blind-spot review while Core Pool stays locked.' : '池外异动已关联对应环节并提示反查盲区，A 轨核心池未经确认保持冻结。')
          : (en ? 'Market anomaly cleared; dual-speed watch back to normal.' : '已清除池外异动信号，恢复常规双档观察。');
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? `Inspecting ${chain.tab} · ${active.name} (${active.stage})`
          : `当前观察：${chain.tab} · ${active.name}（${active.stage}）`;
      }

      flowEl.querySelectorAll('[data-cp-node]').forEach(btn => {
        btn.addEventListener('click', () => {
          nodeId = btn.dataset.cpNode;
          render('node');
          accent(kit, thesisEl, [{ opacity: .5, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 210);
        });
      });
    }

    host.querySelectorAll('[data-cp-chain]').forEach(btn => {
      btn.addEventListener('click', () => {
        chainKey = btn.dataset.cpChain;
        nodeId = chains[chainKey].nodes[0].id;
        appliedUpdate = false;
        anomalyOn = false;
        render('chain');
      });
    });

    feedBtn.addEventListener('click', () => {
      appliedUpdate = true;
      nodeId = chains[chainKey].updateTarget;
      render('feed');
      const newHist = histEl.querySelector('.is-new');
      accent(kit, newHist, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], 260);
    });

    anomalyBtn.addEventListener('click', () => {
      anomalyOn = !anomalyOn;
      if (anomalyOn) nodeId = chains[chainKey].anomalyTarget;
      render('anomaly');
      if (anomalyOn) accent(kit, radarEl, [{ transform: 'scale(.985)', opacity: .75 }, { transform: 'none', opacity: 1 }], 240);
    });

    resetBtn.addEventListener('click', () => {
      appliedUpdate = false;
      anomalyOn = false;
      render('reset');
    });

    render('init');
    return () => ({ chainKey, nodeId, appliedUpdate, anomalyOn });
  }

  /* =====================================================================
     3. Threadline · 原窗口调用对端长板 × 隔离副本与一键撤回
     ===================================================================== */
  function mountThreadline(host, kit, saved) {
    const en = isEn();
    const scenarios = en ? {
      backend: {
        tab: 'AGY → Codex (Code & Audit)',
        hostApp: 'Antigravity (Current Window)',
        peerApp: 'Codex (Called via Local MCP)',
        prompt: '“We finalized the three-layer memory rules. Have Codex implement the state transitions and run regression tests in an isolated copy.”',
        pin: 'Shared Memory Pin · Never touch uncommitted drafts in main workspace; keep existing UI copy intact.',
        sandboxFiles: ['src/memory/stateMachine.ts', 'tests/memory.spec.ts'],
        sandboxResult: 'Codex finished edits inside isolated Git worktree and passed 18/18 unit tests. Ready for conflict check.',
        mainMerged: 'Pre-merge conflict check passed and original files backed up. Edits applied cleanly to main workspace; sandbox cleaned up.'
      },
      ui: {
        tab: 'Codex → AGY (UI & Copy Polish)',
        hostApp: 'Codex (Current Window)',
        peerApp: 'Antigravity (Called via Local MCP)',
        prompt: '“The backend is green, but the page still feels too engineering-heavy. Call Antigravity in-place to refine visual pacing and copy.”',
        pin: 'Shared Memory Pin · Preserve all API field names and test hooks; keep zero horizontal overflow at 390px.',
        sandboxFiles: ['assets/sandboxes.css', 'assets/sandboxes.js'],
        sandboxResult: 'Antigravity refined layout spacing & copy in an isolated copy and verified 0 console errors on desktop & mobile.',
        mainMerged: 'Pre-merge conflict check passed and original files backed up. UI polish merged into main workspace; temp sandbox removed.'
      }
    } : {
      backend: {
        tab: 'AGY → 派 Codex 写码审查',
        hostApp: 'Antigravity（当前窗口）',
        peerApp: 'Codex（本机 MCP 原地调用）',
        prompt: '“三层记忆规则已经聊透了，直接派 Codex 在隔离副本里实现状态流转并跑通自动化测试，不要动我主目录的未提交草稿。”',
        pin: '共享记忆板约束 · 主目录零越界写入；锁定已确认的接口字段与对外文案不被改写。',
        sandboxFiles: ['src/memory/stateMachine.ts', 'tests/memory.spec.ts'],
        sandboxResult: 'Codex 已在隔离副本完成实现并连续复核通过全部自动化测试，等待冲突检查后合入。',
        mainMerged: '合入前冲突校验通过，已自动备份原件并原子落盘至主工作区；隔离沙箱已自动清理零残留。'
      },
      ui: {
        tab: 'Codex → 唤 AGY 重塑界面',
        hostApp: 'Codex（当前窗口）',
        peerApp: 'Antigravity（本机 MCP 原地调用）',
        prompt: '“后端接口和单测都绿了，但页面看着太工程师化。留在当前窗口唤 Antigravity 在隔离副本里打磨排版、动效与文案。”',
        pin: '共享记忆板约束 · 保留全部接口字段与回归测试钩子；桌面与 390px 窄屏均零横向溢出。',
        sandboxFiles: ['assets/sandboxes.css', 'assets/sandboxes.js'],
        sandboxResult: 'Antigravity 已在隔离副本完成界面与文案重塑，并在无头 Chrome 双视口复验零报错。',
        mainMerged: '合入前冲突校验通过，已自动备份原件并落盘至主工作区；临时截图与隔离沙箱已自动清理。'
      }
    };

    let scKey = scenarios[saved.scKey] ? saved.scKey : 'backend';
    // phase: 'idle' | 'sandbox' | 'merged' | 'undone'
    let phase = ['idle', 'sandbox', 'merged', 'undone'].includes(saved.phase) ? saved.phase : 'idle';

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'Threadline Native Collaboration Demo' : 'Threadline 原窗口协作演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">Threadline　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Call another AI’s strengths without leaving your window' : '留在当前窗口调用对端长板，改完可一键撤回'}</h2>
            <p class="sb-sub">${en ? 'Switch between two real workflows. Run edits inside an isolated copy first, verify zero writes on main workspace, then merge or undo.' : '切换两种日常协作场景：先在隔离副本执行并观察主工作区保持零写入，再体验冲突校验合入与一键撤回。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Select workflow scenario' : '切换协作场景'}">
            <button type="button" class="sb-tab" data-tl-sc="backend" aria-pressed="${scKey === 'backend'}">${scenarios.backend.tab}</button>
            <button type="button" class="sb-tab" data-tl-sc="ui" aria-pressed="${scKey === 'ui'}">${scenarios.ui.tab}</button>
          </div>
        </div>

        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title"><span id="sb-tl-host"></span><span id="sb-tl-peer"></span></div>
            <div class="tl-pin">
              <strong>${en ? 'PINNED CROSS-APP MEMORY' : '跨端共享记忆板（已固定约束）'}</strong>
              <span id="sb-tl-pin"></span>
            </div>
            <div class="tl-bubble">
              <div class="tl-bubble-role"><span>${en ? 'IN-WINDOW DISPATCH · NO COPY-PASTE' : '当前会话直接派单 · 无需切窗口'}</span><span>MCP</span></div>
              <div id="sb-tl-prompt"></div>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'ISOLATION & ROLLBACK GUARD' : '隔离副本与主工作区状态'}</span><span id="sb-tl-stage-badge"></span></div>
            <div class="tl-zone" id="sb-tl-sandbox">
              <div class="tl-zone-head"><span>${en ? 'Isolated Copy (Sandbox)' : '隔离副本（独立沙箱）'}</span><span class="sb-badge" id="sb-tl-sb-badge"></span></div>
              <p id="sb-tl-sb-text"></p>
              <div class="tl-files" id="sb-tl-files" hidden></div>
            </div>
            <div class="tl-zone" id="sb-tl-main">
              <div class="tl-zone-head"><span>${en ? 'Main Workspace (Your Files)' : '主工作区（你的未提交工作）'}</span><span class="sb-badge" id="sb-tl-main-badge"></span></div>
              <p id="sb-tl-main-text"></p>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn" id="sb-tl-run">${en ? '1. Run in isolated copy' : '1. 在隔离副本执行'}</button>
            <button type="button" class="sb-btn" id="sb-tl-apply">${en ? '2. Check conflicts & merge' : '2. 校验冲突并合入'}</button>
            <button type="button" class="sb-btn" id="sb-tl-undo">${en ? '3. One-click undo' : '3. 一键撤回（undo）'}</button>
          </div>
          <div class="sb-status" id="sb-tl-status" role="status"></div>
        </div>
      </section>
    `;

    const hostEl = host.querySelector('#sb-tl-host');
    const peerEl = host.querySelector('#sb-tl-peer');
    const pinEl = host.querySelector('#sb-tl-pin');
    const promptEl = host.querySelector('#sb-tl-prompt');
    const stageBadge = host.querySelector('#sb-tl-stage-badge');
    const sbZone = host.querySelector('#sb-tl-sandbox');
    const sbBadge = host.querySelector('#sb-tl-sb-badge');
    const sbText = host.querySelector('#sb-tl-sb-text');
    const filesEl = host.querySelector('#sb-tl-files');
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
      host.querySelectorAll('[data-tl-sc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tlSc === scKey)));
      syncTabs();

      hostEl.textContent = sc.hostApp;
      peerEl.textContent = sc.peerApp;
      pinEl.textContent = sc.pin;
      promptEl.textContent = sc.prompt;

      filesEl.innerHTML = sc.sandboxFiles.map(f => `<span class="tl-file-pill">${f}</span>`).join('');

      sbZone.classList.remove('is-active', 'is-safe');
      mainZone.classList.remove('is-active', 'is-safe');

      if (phase === 'idle' || phase === 'undone') {
        stageBadge.textContent = phase === 'undone' ? (en ? 'RESTORED' : '已无损复原') : (en ? 'STANDBY' : '待派单');
        sbBadge.className = 'sb-badge muted';
        sbBadge.textContent = en ? 'CLEAN' : '待创建';
        sbText.textContent = en
          ? 'No sandbox active yet. Click Step 1 to run peer edits in an isolated copy.'
          : '尚未创建隔离副本。点下方第 1 步，让对端 AI 在独立沙箱中完成修改与测试。';
        filesEl.hidden = true;

        mainZone.classList.add('is-safe');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = phase === 'undone' ? (en ? 'UNDONE · EXACT' : '已按原件复原') : (en ? 'ZERO WRITES' : '零写入保护中');
        mainText.textContent = phase === 'undone'
          ? (en ? 'Main workspace restored byte-for-byte from backup; temporary backup consumed.' : '已按合入前的原件备份逐字节复原，未提交草稿完好无损。')
          : (en ? 'Your uncommitted work stays completely untouched while peer engines operate.' : '你的主目录文件与未提交草稿保持原样，不承担任何越界改写风险。');
      } else if (phase === 'sandbox') {
        stageBadge.textContent = en ? 'IN SANDBOX' : '隔离验证完成';
        sbZone.classList.add('is-active');
        sbBadge.className = 'sb-badge warn';
        sbBadge.textContent = en ? 'TESTS PASS' : '改动已验绿';
        sbText.textContent = sc.sandboxResult;
        filesEl.hidden = false;

        mainZone.classList.add('is-safe');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = en ? 'STILL UNTOUCHED' : '主目录零写入';
        mainText.textContent = en
          ? 'Main workspace still has 0 writes. Inspect diff & test receipt before deciding to merge.'
          : '虽然对端已完成修改并跑通测试，但主工作区仍保持零写入；确认满意后再执行第 2 步合入。';
      } else if (phase === 'merged') {
        stageBadge.textContent = en ? 'MERGED' : '已安全合入';
        sbBadge.className = 'sb-badge muted';
        sbBadge.textContent = en ? 'CLEANED UP' : '已清理零残留';
        sbText.textContent = en
          ? 'Isolated sandbox and temporary artifacts automatically removed after merge.'
          : '合入完成后自动销毁隔离副本与临时产物，不留工程垃圾。';
        filesEl.hidden = true;

        mainZone.classList.add('is-active');
        mainBadge.className = 'sb-badge pass';
        mainBadge.textContent = en ? 'APPLIED + BACKUP' : '已合入 · 可撤回';
        mainText.textContent = sc.mainMerged;
      }

      runBtn.disabled = phase === 'sandbox' || phase === 'merged';
      applyBtn.disabled = phase !== 'sandbox';
      undoBtn.disabled = phase !== 'merged';

      runBtn.classList.toggle('primary', phase === 'idle' || phase === 'undone');
      applyBtn.classList.toggle('primary', phase === 'sandbox');
      undoBtn.classList.toggle('primary', phase === 'merged');

      if (phase === 'sandbox') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? 'Isolated copy passed checks while main workspace stayed untouched. Ready to merge.'
          : '对端已在隔离副本改完并验绿，主工作区仍零写入；下一步可校验冲突并合入。';
      } else if (phase === 'merged') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Merged with conflict check & backup. Click Step 3 anytime to roll back cleanly.'
          : '已校验冲突并安全合入，原件已备份；不满意随时点第 3 步一键撤回。';
      } else if (phase === 'undone') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'One-click undo succeeded — main workspace restored cleanly.'
          : '一键撤回完成，主工作区已恢复至合入前的原样。';
      } else {
        statusEl.className = 'sb-status';
        statusEl.textContent = en
          ? 'Step 1 runs edits in isolation so your main workspace never risks accidental overwrites.'
          : '按顺序点 1 → 2 → 3，体验从隔离试改、冲突合入到一键撤回的完整安全闭环。';
      }

      if (triggered === 'run') accent(kit, sbZone, [{ opacity: .65, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], 260);
      if (triggered === 'apply') accent(kit, mainZone, [{ opacity: .65, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 260);
      if (triggered === 'undo') accent(kit, mainZone, [{ transform: 'scale(.985)' }, { transform: 'none' }], 240);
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
     4. WearWise · 双模式演示：唤醒闲置与实穿记录 × 雨天只换鞋与记忆分流
     ===================================================================== */
  function mountWearWise(host, kit, saved) {
    const en = isEn();
    let tab = saved.tab === 'swap' ? 'swap' : 'rotation';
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
          { slot: 'TOP', name: 'White Oxford Shirt', meta: '5× in 30d', key: 'shirt' },
          { slot: 'BOTTOM', name: 'Light-Grey Trousers', meta: '3× in 30d', key: 'pants' },
          { slot: 'SHOES', name: 'White Sneakers', meta: '5× in 30d', key: 'sneaker' }
        ],
        reason: 'Balances favorite pieces while avoiding yesterday’s brown derby shoes so recent wears do not repeat back-to-back.'
      },
      frequent: {
        label: 'Favorites',
        items: [
          { slot: 'TOP', name: 'White Oxford Shirt', meta: '5× in 30d', key: 'shirt' },
          { slot: 'BOTTOM', name: 'Charcoal Trousers', meta: '4× in 30d', key: 'charcoal' },
          { slot: 'SHOES', name: 'Black Loafers', meta: '4× in 30d', key: 'loafer' }
        ],
        reason: 'Busy morning: prioritizes your most-worn, highest-confidence commute combination from the past 30 days.'
      },
      idle: {
        label: 'Wake Idle',
        items: [
          { slot: 'OUTER · IDLE', name: 'Washed Denim Jacket', meta: 'Unworn 52d', key: 'denim', idle: true },
          { slot: 'INNER', name: 'Oatmeal Knit Sweater', meta: '2× in 30d', key: 'knit' },
          { slot: 'SHOES', name: 'White Sneakers', meta: '5× in 30d', key: 'sneaker' }
        ],
        reason: 'Surfaces your washed denim jacket (unworn for 52 days) and anchors it with familiar white sneakers so it feels effortless to put back into rotation.'
      },
      ignore: {
        label: 'Ignore Log',
        items: [
          { slot: 'TOP', name: 'Oatmeal Wool Cardigan', meta: 'Log ignored', key: 'knit' },
          { slot: 'BOTTOM', name: 'Light-Grey Trousers', meta: 'Log ignored', key: 'pants' },
          { slot: 'SHOES', name: 'White Sneakers', meta: 'Log ignored', key: 'sneaker' }
        ],
        reason: 'Keeps your wear diary intact while scoring today’s outfit strictly on weather and style without reading wear counts.'
      }
    } : {
      balanced: {
        label: '均衡轮换',
        items: [
          { slot: '上装', name: '白色牛津衬衫', meta: '近 30 天 5 次', key: 'shirt' },
          { slot: '下装', name: '浅灰休闲长裤', meta: '近 30 天 3 次', key: 'pants' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '近 30 天 5 次', key: 'sneaker' }
        ],
        reason: '保留日常常穿倾向，同时避开昨天刚穿过的棕色德比鞋，减少近期连续重复。'
      },
      frequent: {
        label: '常穿优先',
        items: [
          { slot: '上装', name: '白色牛津衬衫', meta: '近 30 天 5 次', key: 'shirt' },
          { slot: '下装', name: '深灰直筒西裤', meta: '近 30 天 4 次', key: 'charcoal' },
          { slot: '鞋履', name: '黑色乐福鞋', meta: '近 30 天 4 次', key: 'loafer' }
        ],
        reason: '今天赶时间：优先调用近 30 天穿着频次最高、已多次验证顺手的通勤组合。'
      },
      idle: {
        label: '唤醒闲置',
        items: [
          { slot: '外套 · 闲置', name: '水洗牛仔夹克', meta: '52 天未穿', key: 'denim', idle: true },
          { slot: '内搭', name: '燕麦色针织衫', meta: '近 30 天 2 次', key: 'knit' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '近 30 天 5 次', key: 'sneaker' }
        ],
        reason: '水洗牛仔夹克已 52 天未穿；用你熟悉的小白鞋与浅色针织衫把它自然搭回日常轮换。'
      },
      ignore: {
        label: '不参考记录',
        items: [
          { slot: '上装', name: '燕麦色羊毛开衫', meta: '未读实穿', key: 'knit' },
          { slot: '下装', name: '浅灰休闲长裤', meta: '未读实穿', key: 'pants' },
          { slot: '鞋履', name: '低帮小白鞋', meta: '未读实穿', key: 'sneaker' }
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

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'WearWise Interactive Demo' : 'WearWise 交互演示'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">WearWise　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Wake unworn clothes with wear logs, or swap one piece without polluting memory' : '试一次唤醒闲置与实穿记账，再体验雨天只换鞋与记忆分流'}</h2>
            <p class="sb-sub">${en ? 'Switch modes on the right: test how “Plan only” differs from “Confirm worn”, or freeze top/bottom to swap only shoes.' : '点右侧切换两个核心场景：对比“就穿这套（仅计划）”与“按这套穿了（计入实穿）”，或只换一双鞋并决定记忆去留。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="${en ? 'Switch WearWise demo mode' : '切换 WearWise 演示场景'}">
            <button type="button" class="sb-tab" data-ww-tab="rotation" aria-pressed="${tab === 'rotation'}">${en ? 'Idle Rotation & Wear Log' : '唤醒闲置与实穿记录'}</button>
            <button type="button" class="sb-tab" data-ww-tab="swap" aria-pressed="${tab === 'swap'}">${en ? 'Swap & Memory Split' : '局部换装与记忆分流'}</button>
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
                <button type="button" class="ww-mode-pill" data-ww-mode="${k}" aria-pressed="${mode === k}">${rotationPresets[k].label}</button>
              `).join('')}
            </div>

            <div class="ww-rot-grid" id="sb-ww-rot-cards"></div>

            <div class="ww-reason" id="sb-ww-rot-reason-box">
              <small>${en ? 'WHY THIS OUTFIT RANKS FIRST' : '排序依据'}</small>
              <div id="sb-ww-rot-reason"></div>
            </div>

            <div class="sb-btn-group">
              <button type="button" class="sb-btn" id="sb-ww-plan"></button>
              <button type="button" class="sb-btn primary" id="sb-ww-confirm"></button>
              <button type="button" class="sb-btn" id="sb-ww-undo-wear"></button>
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
                <strong id="sb-ww-kpi-days"></strong>
              </div>
              <div class="ww-kpi">
                <small>${en ? 'IDLE (≥30D)' : '闲置衣物'}</small>
                <strong id="sb-ww-kpi-idle"></strong>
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
              <button type="button" class="sb-btn primary" id="sb-ww-swap"></button>
              <button type="button" class="sb-btn" id="sb-ww-draft" aria-pressed="false"></button>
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
                <span class="sb-badge pass" id="sb-ww-perm-count"></span>
              </div>
              <ul class="ww-ledger-list" id="sb-ww-ledger"></ul>
            </div>

            <div class="sb-btn-group">
              <button type="button" class="sb-btn" id="sb-ww-save"></button>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-status is-ok" id="sb-ww-status" role="status"></div>
          <div class="sb-btn-group">
            <a class="sb-btn" href="https://dinggegu-dot.github.io/wearwise/journal/" target="_blank" rel="noopener noreferrer">${en ? 'Four Seasons Journal ↗' : '四季衣志 ↗'}</a>
            <a class="sb-btn primary" href="https://dinggegu-dot.github.io/wearwise/" target="_blank" rel="noopener noreferrer">${en ? 'Launch WearWise Demo ↗' : '打开 WearWise 试玩 ↗'}</a>
          </div>
        </div>
      </section>
    `;

    const rotPane = host.querySelector('#sb-ww-pane-rotation');
    const swapPane = host.querySelector('#sb-ww-pane-swap');
    const rotTag = host.querySelector('#sb-ww-rot-tag');
    const rotCards = host.querySelector('#sb-ww-rot-cards');
    const rotReasonBox = host.querySelector('#sb-ww-rot-reason-box');
    const rotReason = host.querySelector('#sb-ww-rot-reason');
    const planBtn = host.querySelector('#sb-ww-plan');
    const confirmBtn = host.querySelector('#sb-ww-confirm');
    const undoWearBtn = host.querySelector('#sb-ww-undo-wear');
    const todayBadge = host.querySelector('#sb-ww-today-badge');
    const kpiDays = host.querySelector('#sb-ww-kpi-days');
    const kpiIdle = host.querySelector('#sb-ww-kpi-idle');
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
    const permCount = host.querySelector('#sb-ww-perm-count');
    const ledgerEl = host.querySelector('#sb-ww-ledger');
    const saveBtn = host.querySelector('#sb-ww-save');
    const statusEl = host.querySelector('#sb-ww-status');

    const syncTabs = switcher(host, '[data-ww-tab]', kit);

    function renderRotation(action) {
      const preset = rotationPresets[mode];
      const wornDenim = wearStatus === 'worn' && wornMode === 'idle';
      const wornShirt = wearStatus === 'worn' && (wornMode === 'balanced' || wornMode === 'frequent');
      const wornSneaker = wearStatus === 'worn' && (wornMode === 'idle' || wornMode === 'balanced' || wornMode === 'ignore');

      host.querySelectorAll('[data-ww-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wwMode === mode)));
      rotTag.textContent = mode === 'ignore'
        ? (en ? 'LOG DISABLED' : '不读穿着记录')
        : (en ? 'BEIJING TIME · MAX 1/DAY' : '北京时间 · 每日最多 1 套');

      rotCards.innerHTML = preset.items.map(it => {
        const wokeNow = it.idle && wornDenim;
        const badgeText = wokeNow ? (en ? 'Worn today ✓' : '今日已唤醒 ✓') : it.meta;
        const tone = wokeNow ? 'pass' : (it.idle ? 'warn' : 'muted');
        return `
          <div class="ww-rot-card ${it.idle && !wokeNow ? 'is-idle' : ''} ${wokeNow ? 'is-woken' : ''}">
            <small>${it.slot}</small>
            <strong>${it.name}</strong>
            <span class="sb-badge ${tone}">${badgeText}</span>
          </div>
        `;
      }).join('');

      rotReason.textContent = preset.reason;

      const days = wearStatus === 'worn' ? 10 : 9;
      const idleCount = wornDenim ? 1 : 2;
      kpiDays.textContent = en ? `${days} days` : `${days} 天`;
      kpiIdle.textContent = en ? `${idleCount} items` : `${idleCount} 件`;
      kpiToday.textContent = wearStatus === 'worn'
        ? (en ? 'Confirmed' : '已计实穿')
        : (wearStatus === 'planned' ? (en ? 'Plan only' : '仅留计划') : (en ? 'Unlogged' : '尚未记录'));

      todayBadge.className = `sb-badge ${wearStatus === 'worn' ? 'pass' : (wearStatus === 'planned' ? 'warn' : 'muted')}`;
      todayBadge.textContent = wearStatus === 'worn'
        ? (en ? 'COUNTED +1' : '已计入实穿')
        : (wearStatus === 'planned' ? (en ? 'PLAN · +0' : '计划 · 不计次') : (en ? 'READY' : '待确认'));

      const tracked = en ? [
        {
          name: 'Washed Denim Jacket',
          sub: wornDenim ? 'Worn today · removed from idle list' : 'Last worn 52 days ago · Idle candidate',
          badge: wornDenim ? 'ACTIVE' : '52D IDLE',
          tone: wornDenim ? 'pass' : 'warn',
          changed: wornDenim
        },
        {
          name: 'White Oxford Shirt / White Sneakers',
          sub: wornShirt
            ? 'Shirt 5 → 6 wears in 30d'
            : (wornSneaker ? 'Sneakers 5 → 6 wears in 30d' : 'Shirt 5× · Sneakers 5× in past 30d'),
          badge: (wornShirt || wornSneaker) ? '+1 TODAY' : '5× / 30D',
          tone: (wornShirt || wornSneaker) ? 'pass' : 'muted',
          changed: wornShirt || wornSneaker
        },
        {
          name: 'Khaki Trench Coat',
          sub: 'Last worn 38 days ago · untouched by today’s choice',
          badge: '38D IDLE',
          tone: 'muted',
          changed: false
        }
      ] : [
        {
          name: '水洗牛仔夹克',
          sub: wornDenim ? '今日已确认实穿，已移出闲置列表' : '上次实穿 52 天前 · 可唤醒闲置单品',
          badge: wornDenim ? '已唤醒' : '52 天未穿',
          tone: wornDenim ? 'pass' : 'warn',
          changed: wornDenim
        },
        {
          name: '白色牛津衬衫 / 低帮小白鞋',
          sub: wornShirt
            ? '白衬衫近 30 天实穿 5 次 → 6 次'
            : (wornSneaker ? '小白鞋近 30 天实穿 5 次 → 6 次' : '近 30 天各实穿 5 次（计划与浏览均不计次）'),
          badge: (wornShirt || wornSneaker) ? '实穿 +1' : '30 天 5 次',
          tone: (wornShirt || wornSneaker) ? 'pass' : 'muted',
          changed: wornShirt || wornSneaker
        },
        {
          name: '卡其长风衣',
          sub: '上次实穿 38 天前 · 未被今日穿搭选中，状态保持不变',
          badge: '仍闲置',
          tone: 'muted',
          changed: false
        }
      ];

      wardrobeList.innerHTML = tracked.map(item => `
        <li class="ww-wardrobe-row ${item.changed ? 'is-changed' : ''}">
          <div><strong>${item.name}</strong><small>${item.sub}</small></div>
          <span class="sb-badge ${item.tone}">${item.badge}</span>
        </li>
      `).join('');

      planBtn.disabled = wearStatus === 'worn';
      planBtn.setAttribute('aria-pressed', String(wearStatus === 'planned'));
      planBtn.textContent = wearStatus === 'planned'
        ? (en ? 'Planned (not counted) ✓' : '已留计划（不计次）✓')
        : (en ? 'Plan this outfit (+0)' : '就穿这套（仅留计划）');
      confirmBtn.disabled = wearStatus === 'worn';
      confirmBtn.textContent = wearStatus === 'worn'
        ? (en ? 'Confirmed worn today ✓' : '已按这套穿了 ✓')
        : (en ? 'Confirm worn today (+1)' : '按这套穿了（计入实穿）');
      undoWearBtn.disabled = wearStatus === 'none';
      undoWearBtn.textContent = en ? 'Undo today ↻' : '撤销今日记录 ↻';

      if (action === 'mode') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = mode === 'ignore'
          ? (en ? 'Switched to Ignore Log — your wear diary stays saved, but ranking ignores wear counts.' : '已切至「不参考记录」：实穿日记原样保留，本轮排序不再读取穿着次数。')
          : (en ? `Switched to "${preset.label}" — outfit and rationale recalculated from 30-day wear logs.` : `已切换为「${preset.label}」，搭配与排序理由已按近 30 天实穿记录重算。`);
        accent(kit, rotReasonBox, [{ opacity: .55, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], 220);
      } else if (action === 'plan') {
        statusEl.className = 'sb-status is-warn';
        statusEl.textContent = en
          ? 'Saved as today’s plan only — 30-day wear days stay at 9 and idle list stays unchanged until confirmed.'
          : '已记录为“就穿这套”计划：近 30 天实穿天数仍保持 9 天，闲置列表不变，只有真正穿过才计数。';
      } else if (action === 'confirm') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = wornDenim
          ? (en ? 'Confirmed worn: 30-day count 9 → 10 days, washed denim jacket cleared from idle list (2 → 1).' : '已确认“按这套穿了”：近 30 天实穿 9 天 → 10 天，水洗牛仔夹克移出闲置列表（剩余 1 件风衣）。')
          : (en ? 'Confirmed worn: 30-day count 9 → 10 days; unworn idle garments stay untouched.' : '已确认“按这套穿了”：近 30 天实穿 9 天 → 10 天，未穿到的闲置衣物保持原样。');
        accent(kit, wardrobeList, [{ opacity: .7, transform: 'translateY(-3px)' }, { opacity: 1, transform: 'none' }], 240);
      } else if (action === 'undo') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Undid today’s entry — 30-day stats and idle list restored cleanly.'
          : '已撤销今日记录，近 30 天实穿天数与闲置清单已恢复原状。';
      } else if (tab === 'rotation') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Try clicking “Plan this outfit” first (0 change), then “Confirm worn today” to watch the 52-day idle jacket wake up.'
          : '先点「就穿这套」看实穿天数保持 9 天不变，再点「按这套穿了」看 52 天未穿的牛仔夹克被唤醒并移出闲置。';
      }
    }

    function renderSwap(action) {
      slotEl.classList.toggle('is-swapped', swapped);
      weatherEl.textContent = swapped ? (en ? '18°C · LIGHT RAIN' : '18°C · 小雨') : (en ? '18°C · CLOUDY' : '18°C · 多云');
      shoeTag.textContent = swapped ? (en ? 'SHOES · SWAPPED' : '鞋履 · 已替换') : (en ? 'SHOES · TARGET' : '鞋履 · 可单换');
      shoeName.textContent = swapped ? (en ? 'Waterproof Chelsea Boots' : '黑色防水切尔西靴') : (en ? 'White Canvas Sneakers' : '白色帆布小白鞋');

      reasonEl.textContent = swapped
        ? (en ? 'Wet pavement today: kept your wool cardigan and tailored trousers locked, swapping only to waterproof Chelsea boots in matching dark neutrals.' : '小雨路面湿滑，保持你满意的开衫与西裤不动，仅把鞋履换为黑色防水切尔西靴，防滑且与深灰西裤色调呼应。')
        : (en ? '18°C presentation + café walk: oatmeal wool cardigan over charcoal trousers stays crisp, paired with light white sneakers for easy walking.' : '18°C 适合汇报与步行通勤：燕麦色开衫配深灰直筒裤利落柔和，搭小白鞋轻便透气。');

      swapBtn.textContent = swapped
        ? (en ? 'Restore white sneakers' : '换回白色小白鞋')
        : (en ? 'Rain today · Swap just the shoes' : '今天下雨，只换这双鞋');

      draftBtn.setAttribute('aria-pressed', String(draftFormal));
      draftBtn.textContent = draftFormal
        ? (en ? 'Draft filter: Formal (unapplied)' : '筛选草稿：偏正式（未应用）')
        : (en ? 'Stage draft filter · Formal' : '勾选筛选草稿：偏正式');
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

      permCount.textContent = en ? `${items.length} SAVED` : `${items.length} 条记录`;
      ledgerEl.innerHTML = items.map(item => `
        <li class="ww-ledger-item ${item.added ? 'is-added' : ''}">
          <div><span class="ww-ledger-src">${item.src}</span>${item.text}</div>
          ${item.added ? `<button type="button" class="ww-del-btn" id="sb-ww-del">${en ? 'Delete' : '删除'}</button>` : ''}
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
      saveBtn.textContent = permanentSaved
        ? (en ? 'Saved to long-term ledger ✓' : '已写入长期偏好账本 ✓')
        : (en ? 'Save rainy-day preference permanently' : '将“雨天优先防水靴”保存为长期偏好');

      if (tab !== 'swap') return;
      if (action === 'swap') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = swapped
          ? (en ? 'Swapped shoes only — cardigan & trousers stayed locked, long-term preferences untouched.' : '只换了鞋，上装与下装保持原样，长期偏好账本未被改写。')
          : (en ? 'Restored white sneakers and cleared today’s temporary constraint.' : '已换回小白鞋，并清空本轮临时要求。');
        accent(kit, reasonBox, [{ opacity: .55, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], 220);
      } else if (action === 'draft') {
        statusEl.className = draftFormal ? 'sb-status is-warn' : 'sb-status is-ok';
        statusEl.textContent = draftFormal
          ? (en ? 'Filter staged as draft only — clicking nothing else keeps today’s outfit untouched.' : '“偏正式”仅停留在未应用草稿中，不会突然打乱眼前这套搭配。')
          : (en ? 'Cleared unapplied filter draft.' : '已取消未应用筛选草稿。');
      } else if (action === 'saved') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Added to long-term ledger with outfit snapshot — click Delete on the card anytime to remove it.'
          : '已带今日搭配快照写入长期偏好账本，可随时点卡片右侧“删除”撤销。';
        const addedEl = ledgerEl.querySelector('.is-added');
        accent(kit, addedEl, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], 260);
      } else if (action === 'deleted') {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Deleted from long-term taste ledger — every memory stays auditable and removable.'
          : '已从长期偏好账本中删除该记录，每条记忆都可查、可改、可删。';
      } else {
        statusEl.className = 'sb-status is-ok';
        statusEl.textContent = en
          ? 'Swap the shoes on the left to see outfit rationale and temporary vs permanent memory.'
          : '先点左侧“今天下雨，只换这双鞋”，再对比“仅今日生效”与“保存为长期偏好”。';
      }
    }

    function renderAll(action) {
      host.querySelectorAll('[data-ww-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wwTab === tab)));
      syncTabs();
      rotPane.hidden = tab !== 'rotation';
      swapPane.hidden = tab !== 'swap';
      renderRotation(tab === 'rotation' ? action : 'silent');
      renderSwap(tab === 'swap' ? action : 'silent');
    }

    host.querySelectorAll('[data-ww-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.wwTab;
        renderAll('tab');
        accent(kit, tab === 'rotation' ? rotPane : swapPane, [{ opacity: .65, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 220);
      });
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

    confirmBtn.addEventListener('click', () => {
      wearStatus = 'worn';
      wornMode = mode;
      renderRotation('confirm');
    });

    undoWearBtn.addEventListener('click', () => {
      wearStatus = 'none';
      wornMode = null;
      renderRotation('undo');
      confirmBtn.focus({ preventScroll: true });
    });

    swapBtn.addEventListener('click', () => { swapped = !swapped; renderSwap('swap'); });
    draftBtn.addEventListener('click', () => { draftFormal = !draftFormal; renderSwap('draft'); });
    saveBtn.addEventListener('click', () => { permanentSaved = true; renderSwap('saved'); });

    renderAll('init');
    return () => ({ tab, mode, wearStatus, wornMode, swapped, draftFormal, permanentSaved });
  }

  // 仅在同一作品切换语言时传递界面状态，关闭即释放。
  const readers = new WeakMap();
  function mount(slug, host, kit, state) {
    if (!host) return;
    host.classList.add('motion-ui');
    const mounts = { afr: mountAFR, chainpulse: mountChainPulse, threadline: mountThreadline, wearwise: mountWearWise };
    if (!Object.hasOwn(mounts, slug)) return;
    const read = mounts[slug](host, kit, state?.slug === slug ? state : {});
    readers.set(host, () => ({ slug, ...read() }));
  }

  return { mount, snapshot: host => readers.get(host)?.() };
})();
