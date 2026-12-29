/* 封面是南港到月浦的试票。只在点开作品时传入 1–6 人，无需写入访客存档。 */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const home = $('home'), card = $('ticket-entry'), list = $('list'), header = home.querySelector('header');
  const main = card.querySelector('.entry-main');
  const more = $('entry-more'), less = $('entry-less');
  const i18n = window.PortfolioI18n;
  // 旧站目录尚在加载时，已选语言和车票也要可用。
  i18n?.applyStaticDOM(document);
  const yen = n => n.toLocaleString('en-US');
  const fare = 480;
  let quantity = 2;
  // 用封面真实留白定位，避免与中文、英文或放大字号后的原目录重叠。
  function arrange() {
    const bounds = home.getBoundingClientRect();
    const top = header.getBoundingClientRect().bottom - bounds.top;
    const end = list.getBoundingClientRect().top - bounds.top;
    const spare = end - top;
    const dock = spare < 138 && bounds.width > 525;
    const room = dock ? bounds.height - top - 63 : spare;
    card.dataset.dock = dock ? 'right' : 'left';
    card.dataset.format = room >= 199 ? 'full' : room >= 108 ? 'slip' : 'strip';
    const gap = Math.max(3, room - card.offsetHeight);
    const offset = Math.min(70, Math.round(gap * (dock ? .36 : .38)));
    card.style.setProperty('--ticket-y', Math.round(top + offset) + 'px');
  }
  const observer = new ResizeObserver(arrange);
  [home, list, header].forEach(node => observer.observe(node));
  window.addEventListener('resize', arrange);
  arrange();
  if (!window.DingeUI) return;
  const ui = DingeUI.mount(card);
  const count = ui.counter('#entry-count', quantity, {lead:0});
  const total = ui.counter('#entry-total', quantity * fare, {format:yen, places:5, lead:14});
  function render(instant = false) {
    const en = i18n?.isEn() ?? false;
    const cost = quantity * fare;
    card.toggleAttribute('data-short-price', cost < 1000);
    const msg = en ? quantity + (quantity === 1 ? ' rider' : ' riders') + ', ' + yen(cost) + ' yen' :
      quantity + ' 人，合计 ' + yen(cost) + ' 日元';
    main.setAttribute('aria-label', en ? 'Interface Notes · View 8 interactive UI studies' : '界面手记 · 看 8 件 UI 交互作品');
    card.setAttribute('aria-label', en ? 'Interactive ticket preview' : '海岸电车交互小样');
    more.setAttribute('aria-label', en ? 'Add a rider' : '增加一人');
    less.setAttribute('aria-label', en ? 'Remove a rider' : '减少一人');
    more.setAttribute('aria-disabled', String(quantity === 6));
    less.setAttribute('aria-disabled', String(quantity === 1));
    $('entry-unit').textContent = en ? (quantity === 1 ? 'rider' : 'riders') : '人';
    $('entry-report').textContent = msg;
    count.set(quantity, instant);
    total.set(cost, instant);
    for (const a of document.querySelectorAll('a[data-notes]')) {
      a.href = quantity === 2 ? 'design/' : 'design/?riders=' + quantity + '#coast';
    }
  }
  function change(by) {
    const next = Math.min(6, Math.max(1, quantity + by));
    if (next === quantity) return;
    quantity = next;
    render();
  }
  more.addEventListener('click', () => change(1));
  less.addEventListener('click', () => change(-1));
  window.addEventListener('dg:langchange', () => render(true));
  card.querySelector('.entry-fare').hidden = false;
  render(true);
  arrange();
})();
