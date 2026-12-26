/* 四大 AI 产品 10 秒可交互微沙盒（零后端、原地增量 DOM 更新，保留键盘焦点、CSS 过渡、MotionKit 触感与无障碍播报） */
window.PortfolioSandboxes = (() => {
  const isEn = () => window.PortfolioI18n?.isEn?.() === true;

  // 底板复用站内的手势接管。数字与裁决保持真值，即使动画被打断也不会出现插值结论。
  function switcher(host, selector, kit, drag = true) {
    const items = [...host.querySelectorAll(selector)];
    if (!kit || !items.length) return () => {};
    const group = items[0].parentElement;
    const selected = () => Math.max(0, items.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const rail = kit.rail(group, items, selected(), { drag, ink:drag, frequency:34, radius:4 });
    return () => rail.set(selected());
  }
  const actions = new WeakMap();
  function accent(kit, element, frames, duration=260, delay=0) {
    actions.get(element)?.cancel();
    const run = kit?.play(element, frames, duration, delay, 'cubic-bezier(.19,.86,.26,1)');
    if (run) actions.set(element,run);
  }

  function mountAFR(host, kit, saved) {
    const en = isEn();
    const cards = en ? [
      { id: 'e11', month: '2026-11 · SUPPORT', title: 'Inference CapEx extends hardware cycle', note: 'NA data-center vacancy <1%; 24/7 Agent traffic shifts demand to inference.', src: 'Hyperscaler internal inference tightening has forced pause of external GPU rentals; 7×24 Agent workloads are extending CapEx duration beyond training waves.' },
      { id: 'e24', month: '2026-12 · DIVERGENCE', title: 'GPU rental softness & off-balance-sheet stress', note: 'Bears flag secondary cloud price cuts and credit-backed SPV leverage.', src: 'Closed-door institutional note warns that secondary GPU rental prices softened 18% QoQ while off-balance-sheet SPV financing chains face refinancing tests.' },
      { id: 'e39', month: '2026-12 · REVISION', title: 'Physical AI hinges on dexterous hand yield', note: 'Upstream core parts hold 40%–70% GM vs 10%–20% assembly.', src: 'Cross-report tracking revises humanoid ramp expectations: reaching 10k-unit scale depends on zero-drift mass yield in dexterous hands, roller screws & 6-axis force sensors.' }
    ] : [
      { id: 'e11', month: '2026-11 · 支持信号', title: '7×24 Agent 推理将硬件景气拉长', note: '北美机房空置率 <1%，大厂自用推理吃紧停售对外算力。', src: '多场策略会纪要指出，北美智算机房空置率低于 1%，大厂自用推理算力吃紧，7×24 运行的 Agent 正把硬件周期从训练接棒至更长推理景气。' },
      { id: 'e24', month: '2026-12 · 反面分歧', title: '局部 GPU 租价松动与表外担保链条承压', note: '看空方警示 C 端爆款缺位与中小算力主体表外融资风险。', src: '闭门产业纪要警示，部分二线算力池 GPU 租价环比松动，叠加中小算力主体表外融资担保链条承压，硬件全面革命仍待全行业 ARR 跨过万亿美元门槛。' },
      { id: 'e39', month: '2026-12 · 认知修正', title: '具身智能放量卡在灵巧手与传感器良率', note: '核心零部件毛利率 40%–70% 远高于整机 10%–20%。', src: '跨篇产业链对照修正了量产节奏预期：2027 年能否从试点跨向万台交付，决胜于灵巧手、行星滚柱丝杠与六维力传感器的万只级零漂移一致性良率。' }
    ];

    let activeId = cards.some(card => card.id === saved.activeId) ? saved.activeId : 'e11';
    let hasHandEdit = !!saved.hasHandEdit, lastAction = saved.lastAction;

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'AFR 5.0 Interactive Sandbox' : 'AFR 5.0 交互微沙盒'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">AFR 5.0　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'From a claim to its source' : '从一条观点回到原文'}</h2>
            <p class="sb-sub">${en ? 'Choose a card to find its source paragraph. Add a note and try refreshing the layout.' : '点选观点卡，核对对应段落。再加一条手写批注，看看重新排版时会发生什么。'}</p>
          </div>
        </div>
        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title"><span>OBSIDIAN CANVAS · ${en ? 'ATOMIC TOPICS' : '最小完整话题卡'}</span><span>3 VIEWPOINTS</span></div>
            <div class="sb-card-list">
              ${cards.map(c => `
                <button type="button" class="sb-arg-card" data-sb-arg="${c.id}" aria-pressed="${c.id === activeId}">
                  <div class="sb-arg-top"><span>${c.month}</span><span>#^${c.id} →</span></div>
                  <strong>${c.title}</strong>
                  <small>${c.note}</small>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'FIXED SOURCE.MD · VERBATIM ANCHORS' : '固定原文.md · 确定性锚点'}</span><span id="sb-afr-hit">#^${activeId}</span></div>
            ${cards.map(c => `
              <div class="sb-source-para ${c.id === activeId ? 'is-hit' : ''}" data-sb-src="${c.id}">
                <span class="sb-anchor-tag">^${c.id}</span>${c.src}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="sb-toolbar">
          <div class="sb-btn-group">
            <button type="button" class="sb-btn" id="sb-afr-hand" aria-pressed="false">${en ? 'Simulate Manual Note: OFF' : '模拟手写批注：关'}</button>
            <button type="button" class="sb-btn primary" id="sb-afr-relayout">${en ? 'Run refresh-views (0 LLM calls)' : '运行无模型重排 refresh-views'}</button>
          </div>
          <div class="sb-status is-ok" id="sb-afr-status" role="status">${en ? 'Anchor #^e11 locked · SHA-256 verified' : '已定位原文 #^e11 · 原文哈希一致'}</div>
        </div>
      </section>
    `;

    const statusEl = host.querySelector('#sb-afr-status');
    const hitBadge = host.querySelector('#sb-afr-hit');
    const handBtn = host.querySelector('#sb-afr-hand');
    const relayoutBtn = host.querySelector('#sb-afr-relayout');

    const note = document.createElement('span');
    note.className='sb-hand-mark';
    note.textContent=en?'Manual note':'手写批注';
    note.hidden=!hasHandEdit;
    const tally = host.querySelector('.sb-panel-title span:last-child');
    tally.after(note);

    host.querySelectorAll('[data-sb-arg]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.sbArg;
        host.querySelectorAll('[data-sb-arg]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sbArg === activeId)));
        host.querySelectorAll('[data-sb-src]').forEach(p => p.classList.toggle('is-hit', p.dataset.sbSrc === activeId));
        hitBadge.textContent = `#^${activeId}`;
        const dest = host.querySelector('.is-hit .sb-anchor-tag'), from = btn.querySelector('.sb-arg-top span:last-child');
        const a = from.getBoundingClientRect(), b = dest.getBoundingClientRect();
        if (kit?.speed() && b.top>0 && b.bottom<innerHeight && a.bottom>0 && b.left>a.right) {
          const dx = a.left-b.left, dy=a.top-b.top;
          accent(kit,dest,[{ transform:`translate(${dx}px,${dy}px) scale(.82)`,opacity:.08 },
            { transform:`translate(${dx*.43}px,${dy*.55-6}px)`, opacity:1, offset:.36 },
            { transform:'none',opacity:1 }],330);
        } else accent(kit,dest,[{opacity:.4},{opacity:1}],150);
        updateStatus('jump');
      });
    });

    // 只恢复选择和显示结果。切换语言不重放手写、重排或高亮动作。
    function reflectHand() {
      note.hidden = !hasHandEdit;
      tally.hidden = hasHandEdit;
      handBtn.setAttribute('aria-pressed', String(hasHandEdit));
      handBtn.textContent = en
        ? `Simulate Manual Note: ${hasHandEdit ? 'ON' : 'OFF'}`
        : `模拟手写批注：${hasHandEdit ? '已添加' : '关'}`;
    }
    function updateStatus(action) {
      lastAction = action;
      statusEl.className = hasHandEdit ? 'sb-status is-warn' : 'sb-status is-ok';
      if (action === 'jump') {
        statusEl.textContent = hasHandEdit
          ? (en ? `Source #^${activeId} · Manual note protected` : `原文 #^${activeId} · 手写批注仍受保护`)
          : en
          ? `Jumped to verbatim anchor #^${activeId} (backfilled by viewpoint_id)`
          : `已沿 #^${activeId} 精确定位固定原文（按 viewpoint_id 零篡改回填）`;
      } else if (action === 'hand') {
        statusEl.textContent = hasHandEdit
          ? (en ? 'Canvas hash mutated by user edit — protected.' : '检测到白板文件新增手写批注（文件哈希已变化）')
          : (en ? 'Clean canvas hash — ready for deterministic layout.' : '白板哈希干净，可安全执行无模型重排');
      } else if (action === 'layout') {
        statusEl.textContent = hasHandEdit
          ? (en ? 'HALTED: user_edit_conflict · Zero overwrite on manual canvas notes!' : '已停止重排，手写批注保留。错误码 user_edit_conflict')
          : (en ? 'Layout refreshed. No model calls in this example.' : '模拟重排完成，原文保持不变。');
      }
    }
    handBtn.addEventListener('click', () => {
      hasHandEdit = !hasHandEdit;
      reflectHand();
      if (hasHandEdit) accent(kit,note,[{opacity:0,transform:'translateY(-8px) rotate(-4deg)'},{opacity:1,transform:'rotate(-1deg)'}]);
      updateStatus('hand');
    });
    relayoutBtn.addEventListener('click', () => {
      if (hasHandEdit) accent(kit,note,[{transform:'rotate(-1deg)'},{transform:'rotate(2deg) scale(1.045)'},{transform:'rotate(-1deg)'}]);
      updateStatus('layout');
    });
    reflectHand();
    updateStatus(lastAction);
    return () => ({activeId, hasHandEdit, lastAction});
  }

  function mountChainPulse(host, kit, saved) {
    const en = isEn();
    let tab = saved.tab || 'bias';
    let universe = saved.universe || 'full';

    const gates = {
      curated: [
        { code: 'P1 PIT/Delist', pass: false, label: en ? 'Missing 153 delisted' : '缺失 153 只退市股' },
        { code: 'P2 Dual-Bmk', pass: true, label: en ? 'Beats CSI300 (illusion)' : '跑赢双基准（选池幻觉）' },
        { code: 'P3 MaxDD≤12%', pass: true, label: en ? 'Curated DD 9.8%' : '精选池回撤 9.8%' },
        { code: 'P4 3×3 Plateau', pass: true, label: en ? '78% cells positive' : '邻域 78% 格点为正' },
        { code: 'P5 Purged CPCV', pass: false, label: en ? 'Ex-post pool leaked' : '样本池事前泄露' },
        { code: 'P6 DSR & Perm', pass: false, label: en ? 'Fails true universe' : '放回全市场失效' }
      ],
      full: [
        { code: 'P1 PIT/Delist', pass: true, label: en ? '5,191 + 76,144 PIT' : '含 153 退市八折 + PIT' },
        { code: 'P2 Dual-Bmk', pass: false, label: en ? 'Net +2.79% lags' : '净收益 +2.79% 未跑赢' },
        { code: 'P3 MaxDD≤12%', pass: false, label: en ? 'Real DD > 12% cap' : '全样本回撤击穿 12%' },
        { code: 'P4 3×3 Plateau', pass: false, label: en ? 'Sharpe flips -0.10' : '夏普翻负至 -0.10' },
        { code: 'P5 Purged CPCV', pass: false, label: en ? 'PBO exceeds 0.35' : '15 组切分过拟合淘汰' },
        { code: 'P6 DSR & Perm', pass: false, label: en ? '0 / 9 direct pass' : '9 套候选 0 套直放行' }
      ]
    };

    const skills = en ? [
      { code: 'a-share-industrial-chain-selection', title: 'Upstream Bottleneck Tracing', desc: 'Major contradiction → physical bottleneck → 2-layer upstream piercing + L1–L5 evidence + multiplicative veto.' },
      { code: 'sector-chain-evolution', title: '6-Archetype Living Logic State Machine', desc: 'Tracks Add / Reinforce / Revise / Diverge / Falsify transitions across Embodied AI, Compute Interconnect & AIDC Grid.' },
      { code: 'policy-news-grading', title: 'L1–L4 × S/A/B/N Noise Funnel', desc: 'Filters ~90% headline noise and binds verified events onto the P→F→B→O→E→C industrial realization chain.' }
    ] : [
      { code: 'a-share-industrial-chain-selection', title: '主要矛盾 → 性能瓶颈 → 上游两层穿刺', desc: 'L1–L5 五级产业化实锤、100 分 8 维加权 + 乘法一票否决，反概念题材炒作。' },
      { code: 'sector-chain-evolution', title: '六大商业原型 × 活逻辑五态状态机', desc: '每日新证据驱动 新增/强化/修正/分歧/证伪 跃迁，含具身智能 / 算力互联 / AIDC 电网样板。' },
      { code: 'policy-news-grading', title: 'L1–L4 信源 × S/A/B/N 漏斗拦截 90% 噪音', desc: '强制去重核验并将催化锚定到 P→F→B→O→E→C 产业兑现链条，杜绝标题党误导。' }
    ];

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'ChainPulse Interactive Sandbox' : 'ChainPulse 交互微沙盒'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">ChainPulse　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'How much does the sample change the result?' : '换一个股票池，回测结果差多少？'}</h2>
            <p class="sb-sub">${en ? 'Compare the same L2R|P3 strategy over 896 trading days, net of costs, with and without the full universe of 5,191 stocks.' : '对照 130 股精选池与含退市股的 5,191 股全样本。两组使用同一策略 L2R|P3，覆盖 896 个交易日，均已扣除双边交易成本。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="Sandbox view">
            <button type="button" class="sb-tab" data-cp-tab="bias" aria-pressed="${tab === 'bias'}">${en ? '5,191 Bias Proof' : '5,191 股证伪对照'}</button>
            <button type="button" class="sb-tab" data-cp-tab="skills" aria-pressed="${tab === 'skills'}">${en ? 'MIT 3 Skills' : 'MIT 开源 3 Skills'}</button>
          </div>
        </div>

        <div id="sb-cp-bias-pane">
          <div class="sb-switch-bar">
            <button type="button" class="sb-universe-btn" data-cp-uni="curated" aria-pressed="${universe === 'curated'}">
              <small>EX-POST CURATED POOL · ${en ? 'ILLUSION' : '事后人工精选池'}</small>
              <strong>${en ? '130 Surviving Stocks (+21.33%)' : '事后精选 130 股（+21.33%）'}</strong>
            </button>
            <button type="button" class="sb-universe-btn" data-cp-uni="full" aria-pressed="${universe === 'full'}">
              <small>FULL UNIVERSE + 153 DELISTED · ${en ? 'REALITY' : '含退市全样本实证'}</small>
              <strong>${en ? '5,191 Non-ST A-Shares (+2.79%)' : '5,191 全市场含 153 退市股（+2.79%）'}</strong>
            </button>
          </div>

          <div class="sb-kpi-row">
            <div class="sb-kpi">
              <span>${en ? '896d Net Return (Not Inv. Advice)' : '896 日扣费净值变化（非投资收益）'}</span>
              <strong id="sb-cp-ret"></strong>
              <div class="sb-bar-track"><div class="sb-bar-fill" id="sb-cp-ret-bar"></div></div>
            </div>
            <div class="sb-kpi">
              <span>${en ? 'Sharpe Ratio' : '风险收益比（Sharpe）'}</span>
              <strong id="sb-cp-sharpe"></strong>
              <div class="sb-bar-track"><div class="sb-bar-fill" id="sb-cp-sharpe-bar"></div></div>
            </div>
            <div class="sb-kpi">
              <span>${en ? 'Exposed Selection Inflation' : '戳破复合选池水分'}</span>
              <strong class="is-danger" id="sb-cp-bias"></strong>
              <div class="sb-bar-track"><div class="sb-bar-fill" style="width:92%;background:#b4832c"></div></div>
            </div>
          </div>

          <div class="sb-gates">
            ${gates.full.map((g, idx) => `
              <div class="sb-gate" data-cp-gate="${idx}">
                <div class="sb-gate-top">
                  <span class="sb-gate-code">${g.code}</span>
                  <span class="sb-badge"></span>
                </div>
                <small class="sb-gate-lbl"></small>
              </div>
            `).join('')}
          </div>
          <div class="sb-toolbar">
            <div class="sb-status" id="sb-cp-status" role="status"></div>
            <a class="sb-btn primary" href="https://dinggegu-dot.github.io/chainpulse/" target="_blank" rel="noopener noreferrer">${en ? 'Open Full ChainPulse Showcase ↗' : '前往 ChainPulse 在线交互展厅 ↗'}</a>
          </div>
        </div>

        <div id="sb-cp-skills-pane" hidden>
          <div class="sb-skill-cards">
            ${skills.map(s => `
              <div class="sb-skill-card">
                <code>${s.code}</code>
                <strong>${s.title}</strong>
                <p>${s.desc}</p>
              </div>
            `).join('')}
          </div>
          <div class="sb-toolbar">
            <div class="sb-status is-ok" role="status">${en ? 'MIT Open Source · Private formulas isolated locally via BYOS SignalPlugin' : 'MIT 开源产业认知层 · 私有量化公式经 BYOS SignalPlugin 物理隔离于本机'}</div>
            <a class="sb-btn primary" href="https://github.com/dinggegu-dot/chainpulse" target="_blank" rel="noopener noreferrer">${en ? 'Inspect GitHub Repo (MIT) ↗' : '查看 GitHub 开源仓 (MIT) ↗'}</a>
          </div>
        </div>
      </section>
    `;

    const biasPane = host.querySelector('#sb-cp-bias-pane');
    const skillsPane = host.querySelector('#sb-cp-skills-pane');
    const retEl = host.querySelector('#sb-cp-ret');
    const retBar = host.querySelector('#sb-cp-ret-bar');
    const sharpeEl = host.querySelector('#sb-cp-sharpe');
    const sharpeBar = host.querySelector('#sb-cp-sharpe-bar');
    const biasEl = host.querySelector('#sb-cp-bias');
    const statusEl = host.querySelector('#sb-cp-status');
    const gateEls = [...host.querySelectorAll('[data-cp-gate]')];

    const syncTabs = switcher(host, '[data-cp-tab]', kit);
    const syncPool = switcher(host, '[data-cp-uni]', kit, false);
    let lastPool;
    function sync() {
      const isCurated = universe === 'curated';
      biasPane.hidden = tab !== 'bias';
      skillsPane.hidden = tab !== 'skills';
      host.querySelectorAll('[data-cp-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cpTab === tab)));
      host.querySelectorAll('[data-cp-uni]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cpUni === universe)));

      syncTabs();
      syncPool();
      retEl.textContent = isCurated ? '+21.33%' : '+2.79%';
      retEl.className = isCurated ? 'is-good' : 'is-danger';
      retBar.style.transform = isCurated ? 'scaleX(.88)' : 'scaleX(.14)';
      retBar.style.background = isCurated ? '#0e7490' : '#9a3412';

      sharpeEl.textContent = isCurated ? '+0.42' : '-0.10';
      sharpeEl.className = isCurated ? 'is-good' : 'is-danger';
      sharpeBar.style.transform = isCurated ? 'scaleX(.68)' : 'scaleX(.10)';
      sharpeBar.style.background = isCurated ? '#0e7490' : '#9a3412';

      biasEl.textContent = isCurated ? (en ? 'Hidden +18.54 pp' : '暗藏 +18.54 pp') : '-18.54 pp';

      gates[universe].forEach((g, idx) => {
        const card = gateEls[idx];
        const badge = card.querySelector('.sb-badge');
        const text = g.pass ? 'PASS' : 'REJECT';
        if (lastPool && badge.textContent !== text) {
          accent(kit,badge,[{transform:'scale(.85)',opacity:.65},{transform:'scale(1.04)',offset:.55},{transform:'none',opacity:1}],190,idx*18);
        }
        badge.textContent = text;
        badge.className = `sb-badge ${g.pass ? 'pass' : 'fail'}`;
        card.querySelector('.sb-gate-lbl').textContent = g.label;
      });

      lastPool = universe;
      statusEl.className = `sb-status ${isCurated ? 'is-warn' : 'is-ok'}`;
      statusEl.textContent = isCurated
        ? (en ? 'Warning: Curated 130-stock pool hides +18.54 pp selection & survivorship inflation.' : '精选池的结果高出 18.54 个百分点。切到 5,191 股全样本核对差异。')
        : (en ? 'Verdict: 0 / 9 candidates pass directly — rejected before touching real capital.' : '全样本检验结果为 2 套观察、7 套淘汰，9 套候选均未直接通过。');
    }

    host.querySelectorAll('[data-cp-tab]').forEach(btn => btn.addEventListener('click', () => { tab = btn.dataset.cpTab; sync(); }));
    host.querySelectorAll('[data-cp-uni]').forEach(btn => btn.addEventListener('click', () => { universe = btn.dataset.cpUni; sync(); }));
    sync();
    return () => ({tab, universe});
  }

  function mountThreadline(host, kit, saved) {
    const en = isEn();
    let mode = saved.mode || 'mcp';
    let round = saved.round || 1;
    let frozen = !!saved.frozen;

    const rounds = en ? [
      { r: 1, rem: 4, status: 'needs_fix', summary: 'peer_audit opened session ex-704c9b · found 4 P0/P1 findings (nested sub-repo leak, Zstd multi-frame, sandbox flag, doc drift).' },
      { r: 2, rem: 3, status: 'needs_fix', summary: 'peer_reply resumed ex-704c9b on disk · verified sub-repo Git root isolation fixed; 3 items remaining.' },
      { r: 3, rem: 2, status: 'needs_fix', summary: 'peer_reply verified multi-frame Zstd stream decoder against live fixture; 2 items remaining.' },
      { r: 4, rem: 1, status: 'needs_fix', summary: 'peer_reply confirmed macOS S2 Seatbelt write/credential interlock; 1 doc consistency item left.' },
      { r: 5, rem: 1, status: 'verifying', summary: 'peer_reply cross-checked README permissions table vs MCP schema via scripts/check.py (18/18 green).' },
      { r: 6, rem: 0, status: 'resolved', summary: 'resolution_status="resolved" · remaining_items=[] · Zero copy-paste handoffs across all 6 rounds!' }
    ] : [
      { r: 1, rem: 4, status: 'needs_fix', summary: 'peer_audit 开启会话 ex-704c9b：实读磁盘源码，发现 4 项 P0/P1 隐患（嵌套子仓越界、多帧 Zstd、沙箱互锁、文档漂移）。' },
      { r: 2, rem: 3, status: 'needs_fix', summary: 'peer_reply 原会话续聊复核磁盘改动：确认规范化 Git 根严格隔离已修复，剩余 3 项。' },
      { r: 3, rem: 2, status: 'needs_fix', summary: 'peer_reply 验证多帧 Zstd 实时解码通过，零第三方依赖，剩余 2 项。' },
      { r: 4, rem: 1, status: 'needs_fix', summary: 'peer_reply 核验 macOS S2 Seatbelt 凭据与只读互锁通过，仅余 1 项权限表对齐。' },
      { r: 5, rem: 1, status: 'verifying', summary: 'peer_reply 复查 11 项原语 README 与 MCP Schema 一致性，scripts/check.py 18/18 全绿。' },
      { r: 6, rem: 0, status: 'resolved', summary: 'resolution_status="resolved" · remaining_items=[] · 全程原窗口 6 轮归零，0 次手动复制交接！' }
    ];

    host.innerHTML = `
      <section class="sandbox-wrap" aria-label="${en ? 'Threadline Interactive Sandbox' : 'Threadline 交互微沙盒'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">Threadline　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Four findings, six rounds of review' : '四个问题，六轮复核'}</h2>
            <p class="sb-sub">${en ? 'Drag across rounds to follow the same Antigravity and Codex session. Switch to Blind Panel to try a frozen snapshot.' : '沿轮次拖动，查看 Antigravity 和 Codex 在同一会话里逐项复核的过程。切到盲审，可以体验冻结快照。'}</p>
          </div>
          <div class="sb-tabs" role="group" aria-label="Threadline demo mode">
            <button type="button" class="sb-tab" data-tl-mode="mcp" aria-pressed="${mode === 'mcp'}">${en ? '6-Round Session' : '6 轮原会话复核'}</button>
            <button type="button" class="sb-tab" data-tl-mode="panel" aria-pressed="${mode === 'panel'}">${en ? 'Blind Panel' : '冻结快照盲审'}</button>
          </div>
        </div>

        <div id="sb-tl-mcp-pane">
          <div class="sb-round-track" role="group" aria-label="${en?'Review round and remaining issues':'复核轮次与剩余项数'}">
            ${rounds.map(item => `
              <button type="button" class="sb-round-node" data-tl-round="${item.r}" aria-pressed="${item.r === round}">
                <span>R${item.r}</span><span class="sb-tally" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<item.rem?'open':''}"></i>`).join('')}</span><span class="round-rem">${item.rem === 0 ? '✓ 0' : item.rem + (en ? ' left' : ' 项')}</span>
              </button>
            `).join('')}
          </div>
          <div class="sb-log-box">
            <div><b>session_id:</b> ex-704c9b0633ba (<em>codex exec resume · same thread</em>)</div>
            <div id="sb-tl-meta"></div>
            <div id="sb-tl-summary" style="margin-top:6px;color:#cbd5e1"></div>
          </div>
          <div class="sb-toolbar">
            <div class="sb-btn-group">
              <button type="button" class="sb-btn primary" id="sb-tl-next"></button>
            </div>
            <div class="sb-status" id="sb-tl-status" role="status"></div>
          </div>
        </div>

        <div id="sb-tl-panel-pane" hidden>
          <div class="sb-engines">
            <div class="sb-engine">
              <div class="sb-engine-head"><span>Antigravity (Host)</span><span class="sb-badge warn">${en ? 'EXCLUDED' : '宿主自剔除'}</span></div>
              <small>${en ? 'Host orchestrates dispatch and never votes on its own draft.' : '发起方不参与自审投票，防止自我回音室。'}</small>
            </div>
            <div class="sb-engine">
              <div class="sb-engine-head"><span>Codex (Live Verified)</span><span class="sb-badge pass" id="sb-tl-b1"></span></div>
              <small id="sb-tl-d1"></small>
            </div>
            <div class="sb-engine">
              <div class="sb-engine-head"><span>Claude Code (CI-Ready)</span><span class="sb-badge pass" id="sb-tl-b2"></span></div>
              <small id="sb-tl-d2"></small>
            </div>
            <div class="sb-engine">
              <div class="sb-engine-head"><span>DeepSeek Harness (Fault Test)</span><span class="sb-badge" id="sb-tl-b3"></span></div>
              <small id="sb-tl-d3"></small>
            </div>
          </div>
          <div class="sb-toolbar">
            <button type="button" class="sb-btn primary" id="sb-tl-freeze"></button>
            <div class="sb-status is-ok" id="sb-tl-pstatus" role="status"></div>
          </div>
        </div>
      </section>
    `;

    const mcpPane = host.querySelector('#sb-tl-mcp-pane');
    const panelPane = host.querySelector('#sb-tl-panel-pane');
    const metaEl = host.querySelector('#sb-tl-meta');
    const summaryEl = host.querySelector('#sb-tl-summary');
    const nextBtn = host.querySelector('#sb-tl-next');
    const statusEl = host.querySelector('#sb-tl-status');
    const freezeBtn = host.querySelector('#sb-tl-freeze');
    const pStatusEl = host.querySelector('#sb-tl-pstatus');

    const syncMode = switcher(host, '[data-tl-mode]', kit);
    const syncRound = switcher(host, '[data-tl-round]', kit);
    let lastRound=round;
    function sync() {
      const cur = rounds[round - 1];
      mcpPane.hidden = mode !== 'mcp';
      panelPane.hidden = mode !== 'panel';
      host.querySelectorAll('[data-tl-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tlMode === mode)));
      host.querySelectorAll('[data-tl-round]').forEach(b => {
        const rNum = Number(b.dataset.tlRound);
        b.setAttribute('aria-pressed', String(rNum === round));
        b.classList.toggle('done', rNum < round);
      });

      syncMode();
      syncRound();
      if (lastRound !== round) {
        const dx=round>lastRound?7:-7;
        accent(kit,summaryEl,[{transform:`translateX(${dx}px)`,opacity:.5},{transform:'none',opacity:1}],185);
        lastRound=round;
      }
      metaEl.innerHTML = `<b>round:</b> ${cur.r} / 6 &nbsp;|&nbsp; <b>resolution_status:</b> <em>"${cur.status}"</em> &nbsp;|&nbsp; <b>remaining_items:</b> ${cur.rem === 0 ? '<em>[]</em>' : `[${cur.rem} open]`}`;
      summaryEl.textContent = cur.summary;
      nextBtn.textContent = round < 6
        ? (en ? `Run peer_reply (Round ${round + 1}) →` : `推进下一轮 peer_reply (R${round + 1}) →`)
        : (en ? 'Restart from Round 1 ↻' : '从第 1 轮重放 ↻');
      statusEl.className = cur.rem === 0 ? 'sb-status is-ok' : 'sb-status';
      statusEl.textContent = cur.rem === 0
        ? (en ? 'Six reviews complete. No issues remain.' : '六轮复核完成，所有问题均已解决。')
        : (en ? `Round ${round} of 6 · ${cur.rem} remaining` : `第 ${round} 轮 / 共 6 轮　·　剩余 ${cur.rem} 项`);
      host.querySelector('#sb-tl-b1').textContent = frozen ? '1 VOTE · P1' : (en ? 'READY' : '待冻结');
      host.querySelector('#sb-tl-d1').textContent = frozen
        ? (en ? 'Flagged edge case in server.py (capped at 1 vote/file).' : '独立检出 server.py 边界缺陷（每引擎每文件至多 1 票）。')
        : (en ? 'Click Freeze Snapshot below to run blind quorum.' : '点击下方冻结只读快照后并发独立盲审。');
      host.querySelector('#sb-tl-b2').textContent = frozen ? '1 VOTE · P1' : (en ? 'READY' : '待冻结');
      host.querySelector('#sb-tl-d2').textContent = frozen
        ? (en ? 'Independently converged on same hotspot without seeing Codex output.' : '完全不见 Codex 结论，独立命中同一高风险文件热点。')
        : (en ? 'Protocol + 18/18 CI green; joins quorum with API key.' : '协议与 18/18 CI 全绿，配凭证即并入并发盲审。');
      const b3 = host.querySelector('#sb-tl-b3');
      b3.textContent = frozen ? '503 ISOLATED' : (en ? 'CI-READY' : '协议就绪');
      b3.className = `sb-badge ${frozen ? 'fail' : 'warn'}`;
      host.querySelector('#sb-tl-d3').textContent = frozen
        ? (en ? 'Simulated upstream 503 isolated cleanly; remaining engines return quorum.' : '模拟第三方中转偶发 503 单端隔离报错，绝不拖垮整场盲审。')
        : (en ? 'Tests single-engine fault isolation under peer_panel.' : '测试 peer_panel 下的单端异常容错隔离。');
      freezeBtn.setAttribute('aria-pressed', String(frozen));
      freezeBtn.textContent = frozen
        ? (en ? 'Reset Snapshot ↻' : '重置快照 ↻')
        : (en ? 'Freeze Read-Only Snapshot & Dispatch peer_panel' : '冻结只读快照并发起 peer_panel 盲审');
      pStatusEl.textContent = frozen
        ? (en ? 'Consensus hotspot: server.py (2/2 live votes) · 0 herding · 503 isolated' : '盲审共识热点：server.py（2 独立票）· 零跟风 · 单端 503 已隔离')
        : (en ? 'Click to freeze a single read-only diff snapshot.' : '点击冻结同一份只读上下文快照，避免后发模型抄先发结论');
    }

    host.querySelectorAll('[data-tl-mode]').forEach(btn => btn.addEventListener('click', () => { mode = btn.dataset.tlMode; sync(); }));
    host.querySelectorAll('[data-tl-round]').forEach(btn => btn.addEventListener('click', () => { round = Number(btn.dataset.tlRound); sync(); }));
    nextBtn.addEventListener('click', () => { round = round < 6 ? round + 1 : 1; sync(); });
    freezeBtn.addEventListener('click', () => {
      frozen = !frozen;
      sync();
      host.querySelectorAll('.sb-engine .sb-badge').forEach((badge,i) => {
        if (i) accent(kit,badge,[{opacity:.5,transform:'translateY(-3px)'},{opacity:1,transform:'none'}],215,18*i);
      });
    });
    sync();
    return () => ({mode, round, frozen});
  }

  function mountWearWise(host, kit, saved) {
    const en = isEn();
    let swapped = !!saved.swapped;
    let draftTouched = !!saved.draftTouched;
    let l3Version = saved.l3Version || 0;
    let changedLayer = saved.changedLayer || 0;
    let savedBoots = !!saved.savedBoots;

    // 两双鞋放在同一层内切换。固定开衫和裤子的构图、占位和点击范围。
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
      <section class="sandbox-wrap" aria-label="${en ? 'WearWise Interactive Sandbox' : 'WearWise 交互微沙盒'}">
        <div class="sb-head">
          <div>
            <span class="sb-eyebrow">WearWise　/　${en ? 'INTERACTIVE DEMO' : '交互演示'}</span>
            <h2>${en ? 'Rain today. Change just the shoes.' : '今天下雨，只换一双鞋'}</h2>
            <p class="sb-sub">${en ? 'Watch the outfit and three memory layers as you swap shoes, edit a draft or confirm a preference.' : '换掉白鞋，看看哪些单品保持原样。再试试修改草稿和确认偏好，观察三层记忆各自记录了什么。'}</p>
          </div>
        </div>

        <div class="sb-grid-2">
          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? 'TODAY’S OUTFIT SLOTS' : '今日搭配槽位（单件冻结）'}</span><span>18°C · ${en ? 'RAIN' : '小雨'}</span></div>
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
            <div class="sb-btn-group sb-outfit-actions">
              <button type="button" class="sb-btn primary" id="sb-ww-swap"></button>
              <button type="button" class="sb-btn" id="sb-ww-draft" aria-pressed="false">${en ? 'L1 draft · Formal' : 'L1 草稿 · 偏正式'}</button>
              <button type="button" class="sb-btn" id="sb-ww-save">${en ? 'Simulate saving to L3' : '模拟确认写入 L3 长期偏好'}</button>
            </div>
          </div>

          <div class="sb-panel">
            <div class="sb-panel-title"><span>${en ? '3-LAYER MEMORY INSPECTOR' : '三层记忆状态监视器'}</span><span>${en ? 'Local demo' : '本页模拟'}</span></div>
            <div class="sb-mem-layers">
              <div class="sb-mem-row" id="sb-ww-l1">
                <div class="sb-mem-head"><span>L1 · ${en ? 'Uncommitted Draft' : '未提交筛选草稿'}</span><span class="sb-badge" id="sb-ww-l1-b"></span></div>
                <p id="sb-ww-l1-p"></p>
              </div>
              <div class="sb-mem-row" id="sb-ww-l2">
                <div class="sb-mem-head"><span>L2 · ${en ? 'Session Ephemeral Rule' : '本轮临时约束（次轮清空）'}</span><span class="sb-badge" id="sb-ww-l2-b"></span></div>
                <p id="sb-ww-l2-p"></p>
              </div>
              <div class="sb-mem-row is-sealed" id="sb-ww-l3">
                <div class="sb-mem-head"><span>L3 · ${en ? 'Long-Term Taste Ledger' : '长期审美账本（可追溯删除）'}</span><span class="sb-badge pass" id="sb-ww-l3-b"></span></div>
                <p id="sb-ww-l3-p"></p>
              </div>
            </div>
          </div>
        </div>

        <div class="sb-toolbar">
          <div class="sb-status is-ok" id="sb-ww-status" role="status"></div>
          <a class="sb-btn primary" href="https://dinggegu-dot.github.io/wearwise/" target="_blank" rel="noopener noreferrer">${en ? 'Launch Full Keyless WearWise ↗' : '打开 12 件实拍衣橱免 Key 试玩 ↗'}</a>
        </div>
      </section>
    `;

    const swapBtn = host.querySelector('#sb-ww-swap');
    const draftBtn = host.querySelector('#sb-ww-draft');
    const saveBtn = host.querySelector('#sb-ww-save');

    function sync(changed) {
      const slot = host.querySelector('#sb-ww-shoe-slot');
      slot.classList.toggle('is-swapped', swapped);
      host.querySelector('#sb-ww-shoe-tag').textContent = swapped
        ? (en ? 'SHOES · SWAPPED' : '鞋履 · 已替换')
        : (en ? 'SHOES · TARGET' : '鞋履 · 可替换');
      host.querySelector('#sb-ww-shoe-name').textContent = swapped
        ? (en ? 'Waterproof Chelsea Boots' : '黑色防水切尔西靴')
        : (en ? 'White Canvas Sneakers' : '白色帆布小白鞋');
      swapBtn.textContent = swapped
        ? (en ? 'Restore white sneakers' : '恢复白色帆布鞋')
        : (en ? 'Rain today · Swap shoes' : '今天下雨，只换鞋');
      draftBtn.setAttribute('aria-pressed', String(draftTouched));

      host.querySelector('#sb-ww-l1').classList.toggle('is-active', draftTouched);
      const l1b = host.querySelector('#sb-ww-l1-b');
      l1b.textContent = draftTouched ? 'DIRTY' : 'CLEAN';
      l1b.className = `sb-badge ${draftTouched ? 'warn' : 'pass'}`;
      host.querySelector('#sb-ww-l1-p').textContent = draftTouched
        ? (en ? 'Draft="Formal" staged — current outfit untouched until Apply is clicked.' : '已勾选草稿“偏正式”——未点击应用前绝不打乱当前搭配。')
        : (en ? 'No pending draft edits.' : '无待提交草稿改动。');

      host.querySelector('#sb-ww-l2').classList.toggle('is-active', swapped);
      const l2b = host.querySelector('#sb-ww-l2-b');
      l2b.textContent = swapped ? 'ACTIVE' : 'EMPTY';
      l2b.className = `sb-badge ${swapped ? 'warn' : 'pass'}`;
      host.querySelector('#sb-ww-l2-p').textContent = swapped
        ? (en ? 'exclude_today=["white_sneakers"], locked=["top","bottom"] · Auto-clears tomorrow.' : '仅本轮生效：避开白鞋、锁定上装与下装；次轮自动清空，明天晴天照常推荐。')
        : (en ? 'No temporary overrides active.' : '暂无本轮临时约束。');

      host.querySelector('#sb-ww-l3-b').textContent = !l3Version
        ? (en ? 'Unchanged' : '未改动')
        : (en ? `Save ${l3Version}` : `已确认 ${l3Version} 次`);
      host.querySelector('#sb-ww-l3-p').textContent = !l3Version
        ? (en ? 'A one-day change leaves your preference for white sneakers intact.' : '临时换鞋不改变长期偏好，晴天仍会推荐白色帆布鞋。')
        : en
          ? `Last confirmed outfit includes ${savedBoots ? 'Chelsea boots' : 'white sneakers'}. This example resets when closed.`
          : `上次确认的搭配含${savedBoots ? '黑色切尔西靴' : '白色帆布鞋'}。关闭演示后重置。`;
      const messages = en ? [
        'Swap shoes to see which layer changes.',
        draftTouched ? 'L1 draft only. Your outfit stays in place.' : 'L1 draft cleared.',
        swapped ? 'L2 only. Shoes swapped for rain.' : 'L2 cleared. White sneakers restored.',
        'L3 updated in this demo only.'
      ] : [
        '试着只换一双鞋，看看哪一层会变化。',
        draftTouched ? '偏正式只进入 L1 草稿，当前搭配保持不变。' : '已撤回 L1 草稿。',
        swapped ? '只换了鞋，避开白鞋的要求仅在 L2 生效。' : '已恢复白鞋，L2 临时要求已清空。',
        '已模拟更新 L3，关闭演示后重置。'
      ];
      if (changed) changedLayer = changed;
      host.querySelector('#sb-ww-status').textContent = messages[changedLayer];
      if (changed) accent(kit,host.querySelector(`#sb-ww-l${changed}-b`),
        [{transform:'scale(.94)',opacity:.55},{transform:'scale(1.055)',offset:.45},{transform:'none',opacity:1}],235,changed===2?65:0);
    }

    swapBtn.addEventListener('click', () => { swapped = !swapped; sync(2); });
    draftBtn.addEventListener('click', () => { draftTouched = !draftTouched; sync(1); });
    saveBtn.addEventListener('click', () => { l3Version++; savedBoots=swapped; sync(3); });
    sync();
    return () => ({swapped, draftTouched, l3Version, savedBoots, changedLayer});
  }

  // 仅在同一作品重绘语言时传递界面状态。关掉作品即释放，不写入存储。
  const readers = new WeakMap();
  function mount(slug, host, kit, state) {
    if (!host) return;
    host.classList.add('motion-ui');
    const mounts = {afr:mountAFR, chainpulse:mountChainPulse, threadline:mountThreadline, wearwise:mountWearWise};
    if (!Object.hasOwn(mounts,slug)) return;
    const read = mounts[slug](host, kit, state?.slug === slug ? state : {});
    readers.set(host, () => ({slug, ...read()}));
  }

  return { mount, snapshot: host => readers.get(host)?.() };
})();
