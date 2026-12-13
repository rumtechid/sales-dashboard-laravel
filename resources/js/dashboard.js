// Sales dashboard — soft glass UI with animated transitions.
// Rendered with Preact + htm; the page shell is resources/views/dashboard.blade.php.
import { h, render, Component } from 'preact';
import htm from 'htm';

const html = htm.bind(h);

const SEED = [
  ['SO-1019','Nov 18, 2026','Emma Thompson','Online',1,24.90,'Processing','Unpaid'],
  ['SO-1018','Nov 18, 2026','Ethan Brooks','Wholesale',3,36.70,'Draft','Draft'],
  ['SO-1017','Nov 17, 2026','Mia Nguyen','Online',2,49.80,'Cancelled','Cancelled'],
  ['SO-1016','Nov 16, 2026','Lucas Garcia','In store',2,46.80,'Processing','Paid'],
  ['SO-1015','Nov 16, 2026','Ava Morgan','Online',3,59.70,'Processing','Unpaid'],
  ['SO-1014','Nov 15, 2026','Noah Carter','In store',2,46.80,'Shipped','Partial'],
  ['SO-1013','Nov 15, 2026','Olivia Reed','Online',1,24.90,'Completed','Paid'],
  ['SO-1012','Nov 14, 2026','Liam Patel','Wholesale',12,298.80,'Shipped','Paid'],
  ['SO-1011','Nov 14, 2026','Sofia Rossi','Online',2,49.80,'Completed','Paid'],
  ['SO-1010','Nov 13, 2026','James Kim','In store',1,19.90,'Completed','Refunded']
].map((r, i) => ({ id: r[0], date: r[1], name: r[2], ch: r[3], units: r[4], total: r[5], ful: r[6], pay: r[7], tone: i % 4 + 1 }));
const FUL = { Processing: 'c-blue', Draft: 'c-gray', Cancelled: 'c-red', Shipped: 'c-violet', Completed: 'c-green' };
const PAY = { Unpaid: 'c-amber', Paid: 'c-green', Partial: 'c-amber', Draft: 'c-gray', Cancelled: 'c-red', Refunded: 'c-gray' };
const TABS = [['All orders', () => true], ['To fulfill', o => o.ful === 'Processing'], ['Shipped', o => o.ful === 'Shipped'], ['Completed', o => o.ful === 'Completed'], ['Drafts', o => o.ful === 'Draft'], ['Cancelled', o => o.ful === 'Cancelled']];
const PRODUCTS = [{ n: 'Cold brew 6-pack', p: 24.90 }, { n: 'Oat latte 12-pack', p: 46.80 }, { n: 'Espresso beans 1 kg', p: 19.90 }];
const CHANNELS = ['Online', 'In store', 'Wholesale'];
const CHF = ['All', 'Online', 'In store', 'Wholesale'];
const PLANS = [{ n: 'Starter', lim: 100 }, { n: 'Growth', lim: 500 }, { n: 'Pro', lim: 2000 }];
const DISCOUNTS = [['WINTER15', '15% off', 'All online orders'], ['BULK10', '10% off', 'Wholesale, 10 units or more'], ['FREESHIP', 'Free shipping', 'Online orders over $40']];
const NOTIFS = [['New orders', 'A ping for every new sales order'], ['Payments', 'When a payment is received or fails'], ['Low stock', 'When a product drops under 10 units'], ['Weekly summary', 'A Monday email with last week’s numbers']];
const I = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  bag: 'M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0',
  chart: 'M5 20v-9M12 20V5M19 20v-6',
  users: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.6 2.5 3 5.2',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  grid: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
  pulse: 'M3 12h4l3-8 4 16 3-8h4',
  doc: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M12 11v6M9 14h6',
  card: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M7 15h3',
  ret: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  tag: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7 7.5h1',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5l-5.4 3 1.2-6-4.5-4.2 6.1-.7z',
  pie: 'M12 3v9h9A9 9 0 1 1 12 3zM15 3.5A9 9 0 0 1 20.5 9H15z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4.2-6 8-6s7 2 8 6',
  store: 'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4'
};
const SECTIONS = [
  { name: 'Home', icon: I.home, items: [['Overview', I.grid], ['Activity', I.pulse]] },
  { name: 'Sales', icon: I.bag, items: [['Orders', I.bag], ['Create order', I.doc], ['Payments', I.card], ['Returns', I.ret], ['Discounts', I.tag]] },
  { name: 'Analytics', icon: I.chart, items: [['Sales report', I.chart], ['Top products', I.star]] },
  { name: 'Customers', icon: I.users, items: [['All customers', I.users], ['Segments', I.pie]] },
  { name: 'Settings', icon: I.gear, items: [['Profile', I.user], ['Store', I.store], ['Notifications', I.bell], ['Billing', I.card]] }
];
// Orders can come from Laravel (see DashboardController); each gets an avatar tone.
const normalizeOrders = list => Array.isArray(list) && list.length
  ? list.map((o, i) => ({ ...o, units: Number(o.units), total: Number(o.total), tone: o.tone || i % 4 + 1 }))
  : null;
const money = n => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const initials = s => s.split(' ').filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();

class Dashboard extends Component {
  constructor(...args) {
    super(...args);
    const p0 = args[0] || {};
    const user = { name: 'Drake Lu', email: 'drake.lu@example.com', ...(p0.user || {}) };
    const storeName = p0.store || 'Northbrew Coffee';
    this.timers = [];
    this.cardRef = el => { this.cardEl = el; };
    this.blobRef = el => { this.blobEl = el; };
    this.railRef = el => { this.railEl = el; };
    this.state = {
      phase: (p0.startOnLogin ?? true) ? 'login' : 'app', remember: true, morphed: false, countP: 1,
      orders: normalizeOrders(p0.orders) || SEED, sec: 1, sub: 0, tab: 0, tick: 0, navTick: 0, q: '', chf: 0, sel: 'SO-1019',
      drawer: false, userOpen: false, signedOut: false, panel: true, dark: false, bulb: 0,
      toast: 'Saved', toastOn: false, cust: '', ch: 0, prod: 0, qty: 1, err: false,
      disc: [true, false, true], notif: [true, true, false, true], wholesale: true,
      pname: user.name, pemail: user.email, draftName: user.name, draftEmail: user.email,
      store: storeName, storeDraft: storeName, plan: 1, log: []
    };
  }
  componentWillUnmount() { clearTimeout(this.tt); this.timers.forEach(clearTimeout); if (this.raf) cancelAnimationFrame(this.raf); }
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); }
  startCount() {
    if (typeof requestAnimationFrame === 'undefined') return;
    if (this.raf) cancelAnimationFrame(this.raf);
    const t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / 1100);
      this.setState({ countP: 1 - Math.pow(1 - p, 3) });
      if (p < 1) this.raf = requestAnimationFrame(step);
    };
    this.setState({ countP: 0 });
    this.raf = requestAnimationFrame(step);
  }
  finishLogin() {
    this.setState({ phase: 'app' });
    this.startCount();
    this.notify('Signed in as ' + this.state.pname);
  }
  login() {
    if (this.state.phase !== 'login') return;
    this.setState({ phase: 'auth' });
    this.later(900, () => this.setState({ phase: 'ok' }));
    this.later(1350, () => this.morph());
  }
  morph() {
    this.setState(s => ({ phase: 'morph', morphed: true, sec: 0, sub: 0, tick: s.tick + 1, navTick: s.navTick + 1, countP: 0 }));
    let card = this.cardEl, blob = this.blobEl;
    try { card = card || document.querySelector('.lgcard'); blob = blob || document.querySelector('.blob'); } catch (e) {}
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!card || !blob || !blob.animate || reduce) { this.later(300, () => this.finishLogin()); return; }
    const c = card.getBoundingClientRect();
    this.later(280, () => {
      let rail = this.railEl;
      try { rail = rail || document.querySelector('.rail'); } catch (e) {}
      const r = rail ? rail.getBoundingClientRect() : { left: 24, top: 140, width: 64, height: 420 };
      const box = (x, y, w, h, rad) => ({ left: (x - w / 2) + 'px', top: (y - h / 2) + 'px', width: w + 'px', height: h + 'px', borderRadius: rad + 'px' });
      const cx = c.left + c.width / 2, cy = c.top + c.height / 2, D = 112;
      const rx = r.left + r.width / 2, ry = r.top + r.height / 2, S = Math.min(r.width, r.height);
      const across = Math.abs(rx - cx) >= Math.abs(ry - cy);
      card.style.visibility = 'hidden';
      blob.style.display = 'block';
      const a1 = blob.animate([box(cx, cy, c.width, c.height, 28), { offset: .7, ...box(cx, cy, D * 1.1, D * .92, D / 2) }, box(cx, cy, D, D, D / 2)],
        { duration: 520, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' });
      a1.finished.then(() => {
        const mx = (cx + rx) / 2, my = (cy + ry) / 2;
        const a2 = blob.animate([
          box(cx, cy, D, D, D / 2),
          { offset: .5, ...box(mx, my, across ? D * 1.32 : D * .78, across ? D * .78 : D * 1.32, D / 2) },
          { offset: .85, ...box(rx, ry, across ? S * .86 : S * 1.12, across ? S * 1.12 : S * .86, S / 2) },
          box(rx, ry, S, S, S / 2)
        ], { duration: 760, easing: 'cubic-bezier(.65,0,.3,1)', fill: 'forwards' });
        return a2.finished;
      }).then(() => {
        const vert = r.height >= r.width;
        const a3 = blob.animate([
          box(rx, ry, S, S, S / 2),
          { offset: .65, ...box(rx, ry, vert ? r.width * .94 : r.width * 1.04, vert ? r.height * 1.05 : r.height * .94, S / 2) },
          box(rx, ry, r.width, r.height, S / 2)
        ], { duration: 560, easing: 'cubic-bezier(.3,1.1,.4,1)', fill: 'forwards' });
        return a3.finished;
      }).then(() => {
        this.setState({ phase: 'rail' });
        blob.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 120, fill: 'forwards' });
        this.later(950, () => this.finishLogin());
      }).catch(() => this.finishLogin());
    });
  }
  notify(msg) {
    clearTimeout(this.tt);
    this.setState(s => ({ toast: msg, toastOn: true, log: [{ text: msg, time: 'Just now' }, ...s.log].slice(0, 12) }));
    this.tt = setTimeout(() => this.setState({ toastOn: false }), 2400);
  }
  nav(sec, sub) {
    this.setState(s => ({ sec, sub, tick: s.tick + 1, navTick: s.sec !== sec ? s.navTick + 1 : s.navTick, drawer: false, userOpen: false, err: false }));
    if (sec === 0 && sub === 0) this.startCount();
  }
  update(id, patch, msg) {
    this.setState(s => ({ orders: s.orders.map(o => o.id === id ? { ...o, ...patch } : o) }));
    this.notify(msg);
  }
  toggleTheme(e) {
    const next = !this.state.dark;
    const apply = done => this.setState(s => ({ dark: next, bulb: s.bulb + 1 }), done);
    let doc = null;
    try { doc = typeof document !== 'undefined' ? document : null; } catch (err) { doc = null; }
    const el = e && e.currentTarget;
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc || !doc.startViewTransition || !el || reduce) { apply(); return; }
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    try {
      const t = doc.startViewTransition(() => new Promise(res => apply(res)));
      t.ready.then(() => doc.documentElement.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' }
      )).catch(() => {});
    } catch (err) { apply(); }
  }
  render() {
    const V = this.renderVals();
    return html`<div class=${V.rootCls} style="min-height: 100vh; box-sizing: border-box; padding: 32px 24px; display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start; justify-content: center">

${V.showApp ? html`
<nav class="rail glass" ref=${V.railRef} aria-label="Main" style="flex: 0 0 auto; margin-top: 110px; width: 64px; padding: 10px; box-sizing: border-box; border-radius: 32px; display: flex; flex-direction: column; align-items: center; gap: 8px; position: relative">
<div class="ind indH" aria-hidden="true" style="position: absolute; top: 6px; left: 6px; width: 48px; height: 48px; border-radius: 24px; background: var(--solid); box-shadow: 0 12px 24px -10px var(--shade), 0 0 0 1px var(--line); transform: translate(${V.railX}, -14px)"></div>
<div class="ind indV" aria-hidden="true" style="position: absolute; top: 8px; left: 8px; width: 48px; height: 48px; border-radius: 24px; background: var(--solid); box-shadow: 0 14px 28px -10px var(--shade), 0 0 0 1px var(--line); transform: translate(18px, ${V.railY})"></div>
${V.railItems.map((r) => html`
<button aria-label=${r.label} title=${r.label} class=${r.cls} onClick=${r.pick} style="animation-delay: ${r.delay}; position: relative; width: 44px; height: 44px; border: 0; border-radius: 22px; background: transparent; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${r.icon}></path></svg></button>
`)}
<div class="sep" aria-hidden="true" style="animation-delay: 260ms; width: 24px; height: 1px; background: var(--line); margin: 4px 0"></div>
<button aria-label=${V.lampLabel} title=${V.lampLabel} class=${V.lampCls} onClick=${V.toggleTheme} style="animation-delay: 300ms; width: 44px; height: 44px; border: 0; border-radius: 22px; background: transparent; display: flex; align-items: center; justify-content: center; color: var(--text)"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="bulb" d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"></path><path d="M9.5 19h5M10.5 21.5h3"></path></svg></button>
<button aria-label=${V.panelLabel} title=${V.panelLabel} onClick=${V.togglePanel} class="btn chevb" style="width: 44px; height: 44px; border: 0; border-radius: 22px; background: var(--solid); box-shadow: 0 4px 12px -6px var(--shade); display: flex; align-items: center; justify-content: center; color: var(--text)"><svg class=${V.chevCls} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
</nav>

<main class="win" style="flex: 999 1 760px; min-width: 0; max-width: 1320px; border-radius: 28px; background: var(--win); border: 1px solid var(--edge); box-shadow: 0 40px 90px -40px var(--shade); padding: 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px">

<header class="hdr" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 2px 6px">
<div class="htitle ${V.titleCls}" style="display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${V.secIcon}></path></svg>${V.secName}<span class="mut" style="font-weight: 400">/ ${V.subName}</span></div>
<label class="hsearch" style="display: flex; align-items: center; gap: 8px; width: 280px; max-width: 100%; height: 40px; padding: 0 12px; box-sizing: border-box; border-radius: 12px; background: var(--card); border: 1px solid var(--line); color: var(--muted); font-size: 13px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input value=${V.q} onInput=${V.onTopSearch} aria-label="Search orders" placeholder="Search orders or customers" style="flex: 1; min-width: 0; border: 0; background: transparent; font-size: 13px; outline: none; color: var(--text)" /><span style="font-size: 11px; padding: 2px 6px; border-radius: 6px; background: var(--soft); color: var(--muted)">⌘K</span></label>
<button class="btn ubtn" onClick=${V.openUser} aria-label="Open account menu" style="display: flex; align-items: center; gap: 10px; padding: 4px 4px 4px 14px; border-radius: 999px; background: var(--card); border: 1px solid var(--line)">
<span class="uname" style="text-align: right; line-height: 1.25"><span class="mut" style="display: block; font-size: 11px">Welcome back</span><span style="display: block; font-size: 13px; font-weight: 600">${V.pname}</span></span>
<span style="position: relative"><span class="av av2">${V.pini}</span><span aria-hidden="true" style="position: absolute; top: -1px; right: -1px; width: 9px; height: 9px; border-radius: 50%; background: #E5484D; border: 2px solid var(--win)"></span></span>
</button>
</header>

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: stretch">

<aside class=${V.panelCls} style="flex: 0 0 auto; overflow: hidden; border-radius: 22px; box-sizing: border-box; background: var(--glass); border: 1px solid var(--edge)">
<div class="pin" style="width: 200px; padding: 14px 12px; box-sizing: border-box">
<div class="plabel ${V.titleCls}" style="font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); padding: 4px 10px 12px">${V.secName}</div>
<div class="plist" style="position: relative; display: flex; flex-direction: column; gap: 4px">
<div class="ind indV" aria-hidden="true" style="position: absolute; top: 0; left: 0; right: 0; height: 40px; border-radius: 12px; background: var(--solid); box-shadow: 0 6px 16px -8px var(--shade); transform: translateY(${V.navY})"></div>
${V.navItems.map((n) => html`
<button class=${n.cls} onClick=${n.pick} style="position: relative; height: 40px; border: 0; background: transparent; border-radius: 12px; display: flex; align-items: center; gap: 10px; padding: 0 12px; font-size: 13px; font-weight: 500; text-align: left; animation-delay: ${n.delay}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${n.icon}></path></svg>${n.label}</button>
`)}
</div>
</div>
</aside>

<section class="glass content" style="flex: 999 1 560px; min-width: 0; min-height: 700px; border-radius: 22px; padding: 28px; box-sizing: border-box; box-shadow: none">

${V.isOverview ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px">
<div><h1 class="h1">${V.greeting}</h1><p class="lead">Here is how your store is doing across every sales channel.</p></div>
<div style="display: flex; gap: 10px; flex-wrap: wrap"><button class="btn gbtn" onClick=${V.goOrders}>View orders</button><button class="btn pbtn" onClick=${V.goCreate}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>Create order</button></div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px">
<div class="view" style="padding: 20px; border-radius: 18px; background: var(--ink); color: var(--onink)"><div style="font-size: 12px; color: var(--inkmuted)">Gross sales</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kRevenue}</div><div style="font-size: 12px; color: var(--inkmuted); margin-top: 6px">Excludes cancelled orders</div></div>
<div class="view card" style="animation-delay: 70ms"><div class="mut" style="font-size: 12px">Orders</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kOrders}</div><div class="mut" style="font-size: 12px; margin-top: 6px">All channels</div></div>
<div class="view card" style="animation-delay: 140ms"><div class="mut" style="font-size: 12px">To fulfill</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kToFulfill}</div><div class="mut" style="font-size: 12px; margin-top: 6px">Processing right now</div></div>
<div class="view card" style="animation-delay: 210ms"><div class="mut" style="font-size: 12px">Avg. order value</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kAov}</div><div class="mut" style="font-size: 12px; margin-top: 6px">Per non-cancelled order</div></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px">
<div class="view card" style="flex: 2 1 380px; min-width: 0; animation-delay: 150ms">
<div style="font-size: 15px; font-weight: 600">Sales by day</div><div class="mut" style="font-size: 12px; margin-top: 2px">Last six days with orders</div>
<div style="display: flex; align-items: flex-end; gap: 14px; height: 200px; margin-top: 18px">
${V.bars.map((b) => html`
<div style="flex: 1; height: 100%; display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 0"><div class="mut" style="font-size: 11px; font-weight: 500">${b.val}</div><div style="flex: 1; width: 100%; display: flex; align-items: flex-end"><div class=${b.cls} style="width: 100%; height: ${b.h}; animation-delay: ${b.delay}"></div></div><div class="mut" style="font-size: 11px; white-space: nowrap">${b.label}</div></div>
`)}
</div>
</div>
<div class="view card" style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 12px; animation-delay: 220ms">
<div style="display: flex; justify-content: space-between; align-items: center"><div style="font-size: 15px; font-weight: 600">Recent orders</div><button onClick=${V.goOrders} style="border: 0; background: none; padding: 6px 0; font-size: 12px; font-weight: 600; color: var(--text)">View all →</button></div>
${V.recent.map((o) => html`
<button onClick=${o.open} class="mi" style="height: auto; padding: 8px; gap: 10px"><span class=${o.avCls}>${o.ini}</span><span style="flex: 1; min-width: 0"><span style="display: block; font-size: 13px; font-weight: 500">${o.name}</span><span class="mut" style="display: block; font-size: 12px">${o.id} · ${o.totalStr}</span></span><span class=${o.fulCls}><i></i>${o.ful}</span></button>
`)}
</div>
</div>
</div>
` : null}

${V.isActivity ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Activity</h1><p class="lead">Everything that happened in your store, newest first. Your own actions show up here too.</p></div>
<div class="card" style="display: flex; flex-direction: column; gap: 4px; padding: 12px">
${V.events.map((e) => html`
<div class="view" style="display: flex; gap: 14px; padding: 12px; border-radius: 12px; animation-delay: ${e.delay}"><span class=${e.dot}></span><div style="flex: 1; min-width: 0; font-size: 14px">${e.text}</div><div class="mut" style="font-size: 12px; white-space: nowrap">${e.time}</div></div>
`)}
</div>
</div>
` : null}

${V.isOrders ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px">
<div><h1 class="h1">Sales orders</h1><p class="lead">Track fulfillment and payment across all sales channels.</p></div>
<div style="display: flex; gap: 10px; flex-wrap: wrap">
<button class="btn gbtn" onClick=${V.exportCsv}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"></path></svg>Export CSV</button>
<button class="btn pbtn" onClick=${V.goCreate}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>Create order</button>
</div>
</div>
<div style="overflow-x: auto; padding: 2px">
<div style="position: relative; display: inline-flex; padding: 4px; border-radius: 14px; background: var(--soft)">
<div class="ind" aria-hidden="true" style="position: absolute; top: 4px; left: 4px; width: 116px; height: 34px; border-radius: 10px; background: var(--solid); box-shadow: 0 4px 12px -6px var(--shade); transform: translateX(${V.tabX})"></div>
${V.tabs.map((t) => html`
<button class=${t.cls} onClick=${t.pick} style="position: relative; width: 116px; height: 34px; border: 0; background: transparent; font-size: 12.5px; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap">${t.label}<span style="font-size: 11px; padding: 1px 6px; border-radius: 6px; background: var(--soft)">${t.count}</span></button>
`)}
</div>
</div>
<div style="display: flex; gap: 10px; flex-wrap: wrap">
<label style="flex: 1 1 260px; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 12px; background: var(--card); border: 1px solid var(--line); color: var(--muted)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input value=${V.q} onInput=${V.onSearch} aria-label="Search orders" placeholder="Search order, customer or channel" style="flex: 1; min-width: 0; border: 0; background: transparent; font-size: 13px; outline: none; color: var(--text)" /></label>
<button class="btn gbtn" onClick=${V.cycleChannel} style="background: var(--card)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>Channel: ${V.chfLabel}</button>
</div>
<div style="overflow-x: auto; border-radius: 16px; background: var(--card); border: 1px solid var(--line)">
<table class="t" style="width: 100%; min-width: 760px">
<thead><tr>
<th scope="col" class="th" style="width: 16%">Order</th>
<th scope="col" class="th" style="width: 28%">Customer</th>
<th scope="col" class="th" style="width: 12%; text-align: right">Total</th>
<th scope="col" class="th" style="width: 16%">Fulfillment</th>
<th scope="col" class="th" style="width: 16%">Payment</th>
<th scope="col" class="th" style="width: 12%; text-align: right">Actions</th>
</tr></thead>
<tbody>
${V.rows.map((o) => html`
<tr class=${V.rowCls}>
<td style="padding: 11px 16px; animation-delay: ${o.delay}"><button onClick=${o.open} style="border: 0; background: none; padding: 0; text-align: left"><span style="display: block; font-size: 13px; font-weight: 600">${o.id}</span><span class="mut" style="display: block; font-size: 12px; margin-top: 2px">${o.date}</span></button></td>
<td style="padding: 11px 16px; animation-delay: ${o.delay}"><div style="display: flex; align-items: center; gap: 10px"><div class=${o.avCls}>${o.ini}</div><div><div style="font-size: 13px; font-weight: 500">${o.name}</div><div class="mut" style="font-size: 12px; margin-top: 2px">${o.sub}</div></div></div></td>
<td style="padding: 11px 16px; text-align: right; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; animation-delay: ${o.delay}">${o.totalStr}</td>
<td style="padding: 11px 16px; animation-delay: ${o.delay}"><span class=${o.fulCls}><i></i>${o.ful}</span></td>
<td style="padding: 11px 16px; animation-delay: ${o.delay}"><span class=${o.payCls}><i></i>${o.pay}</span></td>
<td style="padding: 11px 16px; text-align: right; animation-delay: ${o.delay}"><button class="btn ibtn" aria-label=${o.viewLabel} onClick=${o.open}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg></button></td>
</tr>
`)}
</tbody>
</table>
${V.noRows ? html`<div class="view mut" style="padding: 40px 16px; text-align: center; font-size: 13px">No orders match this view.</div>` : null}
</div>
<div class="mut" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; font-size: 12px">
<div>${V.showing}</div>
<div style="display: flex; align-items: center; gap: 8px"><span>Previous</span><span style="padding: 4px 10px; border-radius: 8px; background: var(--solid); color: var(--text); font-weight: 600">1 / 1</span><span>Next</span></div>
</div>
</div>
` : null}

${V.isCreate ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Create order</h1><p class="lead">Draft a new sales order. It lands at the top of your order list.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">
<div class="card" style="flex: 999 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 18px; padding: 22px">
<label class="lbl">Customer name<input class="fld" value=${V.cust} onInput=${V.onCust} placeholder="e.g. Grace Hall" /></label>
${V.err ? html`<div class="view" style="font-size: 12px; color: #D64545; margin-top: -10px">Add a customer name to create the order.</div>` : null}
<div style="display: flex; flex-direction: column; gap: 8px"><div class="mut" style="font-size: 12px; font-weight: 500">Channel</div>
<div class="seg" style="position: relative; display: inline-flex; align-self: flex-start; padding: 4px; border-radius: 12px; background: var(--soft)">
<div class="ind" aria-hidden="true" style="position: absolute; top: 4px; left: 4px; width: 104px; height: 34px; border-radius: 9px; background: var(--ink); transform: translateX(${V.chX})"></div>
${V.channels.map((c) => html`<button class=${c.cls} onClick=${c.pick} style="position: relative; width: 104px; height: 34px; border: 0; background: transparent; font-size: 13px; font-weight: 500">${c.label}</button>`)}
</div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><div class="mut" style="font-size: 12px; font-weight: 500">Product</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px">
${V.products.map((p) => html`<button class=${p.cls} onClick=${p.pick} style="text-align: left; padding: 14px; border-radius: 14px; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 13px; font-weight: 600">${p.n}</span><span class="mut" style="font-size: 12px">${p.price}</span></button>`)}
</div></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px"><div class="mut" style="font-size: 12px; font-weight: 500">Quantity</div>
<div style="display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 12px; background: var(--soft)">
<button class="btn" aria-label="Decrease quantity" onClick=${V.dec} style="width: 36px; height: 36px; border: 0; border-radius: 9px; background: var(--solid); display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg></button>
<span style="min-width: 36px; text-align: center; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums">${V.qty}</span>
<button class="btn" aria-label="Increase quantity" onClick=${V.inc} style="width: 36px; height: 36px; border: 0; border-radius: 9px; background: var(--solid); display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button>
</div></div>
</div>
<div style="flex: 1 1 260px; min-width: 0; padding: 22px; border-radius: 18px; background: var(--ink); color: var(--onink); display: flex; flex-direction: column; gap: 12px; box-shadow: 0 24px 40px -24px var(--shade)">
<div style="font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--inkmuted)">Summary</div>
<div style="display: flex; justify-content: space-between; gap: 10px; font-size: 13px"><span>${V.lineLabel}</span><span>${V.subStr}</span></div>
<div style="display: flex; justify-content: space-between; font-size: 13px"><span>Shipping</span><span>${V.shipStr}</span></div>
<div style="height: 1px; background: var(--inkmuted); opacity: .4"></div>
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 13px">Total</span><span style="font-size: 28px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums">${V.grandStr}</span></div>
<button class="btn" onClick=${V.createOrder} style="margin-top: 6px; height: 46px; border: 0; border-radius: 12px; background: var(--onink); color: var(--ink); font-size: 14px; font-weight: 600">Create order</button>
</div>
</div>
</div>
` : null}

${V.isPayments ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Payments</h1><p class="lead">Money in, money pending and refunds, from your orders.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px">
<div style="padding: 20px; border-radius: 18px; background: var(--ink); color: var(--onink)"><div style="font-size: 12px; color: var(--inkmuted)">Collected</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.collected}</div></div>
<div class="card"><div class="mut" style="font-size: 12px">Awaiting payment</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.pending}</div></div>
<div class="card"><div class="mut" style="font-size: 12px">Refunded</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.refunded}</div></div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
${V.payList.map((p) => html`
<button onClick=${p.open} class="view card" style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; text-align: left; animation-delay: ${p.delay}"><span class=${p.avCls}>${p.ini}</span><span style="flex: 1; min-width: 0"><span style="display: block; font-size: 13px; font-weight: 500">${p.name}</span><span class="mut" style="display: block; font-size: 12px">${p.id} · ${p.date}</span></span><span class=${p.payCls}><i></i>${p.pay}</span><span style="width: 80px; text-align: right; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums">${p.totalStr}</span></button>
`)}
</div>
</div>
` : null}

${V.isReturns ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Returns</h1><p class="lead">Return requests waiting for a decision or a refund.</p></div>
<div style="overflow-x: auto; border-radius: 16px; background: var(--card); border: 1px solid var(--line)">
<table class="t" style="width: 100%; min-width: 620px">
<thead><tr><th scope="col" class="th" style="width: 18%">Return</th><th scope="col" class="th" style="width: 30%">Customer</th><th scope="col" class="th" style="width: 32%">Reason</th><th scope="col" class="th" style="width: 20%">Status</th></tr></thead>
<tbody>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600">RT-204<div class="mut" style="font-size: 12px; font-weight: 400; margin-top: 2px">from SO-1010</div></td><td style="padding: 14px 16px; font-size: 13px">James Kim</td><td class="mut" style="padding: 14px 16px; font-size: 13px">Damaged in transit</td><td style="padding: 14px 16px"><span class="chip c-green"><i></i>Refunded</span></td></tr>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; animation-delay: 60ms">RT-203<div class="mut" style="font-size: 12px; font-weight: 400; margin-top: 2px">from SO-1012</div></td><td style="padding: 14px 16px; font-size: 13px; animation-delay: 60ms">Liam Patel</td><td class="mut" style="padding: 14px 16px; font-size: 13px; animation-delay: 60ms">Ordered too many units</td><td style="padding: 14px 16px; animation-delay: 60ms"><span class="chip c-amber"><i></i>Awaiting item</span></td></tr>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; animation-delay: 120ms">RT-202<div class="mut" style="font-size: 12px; font-weight: 400; margin-top: 2px">from SO-1011</div></td><td style="padding: 14px 16px; font-size: 13px; animation-delay: 120ms">Sofia Rossi</td><td class="mut" style="padding: 14px 16px; font-size: 13px; animation-delay: 120ms">Wrong flavour sent</td><td style="padding: 14px 16px; animation-delay: 120ms"><span class="chip c-blue"><i></i>In review</span></td></tr>
</tbody>
</table>
</div>
</div>
` : null}

${V.isDiscounts ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Discounts</h1><p class="lead">Turn codes on or off for every sales channel.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px">
${V.discounts.map((d) => html`
<div class="view card" style="display: flex; flex-direction: column; gap: 14px; animation-delay: ${d.delay}"><div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 13px; font-weight: 700; letter-spacing: .06em; padding: 5px 10px; border-radius: 8px; background: var(--soft)">${d.code}</span><button class=${d.cls} onClick=${d.tog} aria-label=${d.aria}><i></i></button></div><div style="font-size: 22px; font-weight: 600">${d.title}</div><div class="mut" style="font-size: 12px">${d.note}</div></div>
`)}
</div>
</div>
` : null}

${V.isReport ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Sales report</h1><p class="lead">Where your revenue comes from, by channel and by payment status.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px">
<div style="padding: 20px; border-radius: 18px; background: var(--ink); color: var(--onink)"><div style="font-size: 12px; color: var(--inkmuted)">Gross sales</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kRevenue}</div></div>
<div class="view card" style="animation-delay: 70ms"><div class="mut" style="font-size: 12px">Refunds</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.refunded}</div></div>
<div class="view card" style="animation-delay: 140ms"><div class="mut" style="font-size: 12px">Net sales</div><div style="font-size: 30px; font-weight: 600; letter-spacing: -0.02em; margin-top: 8px">${V.kNet}</div></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px">
<div class="view card" style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 16px; animation-delay: 120ms"><div style="font-size: 15px; font-weight: 600">By channel</div>
${V.chanBars.map((c) => html`<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between; font-size: 13px"><span>${c.label}</span><span style="font-weight: 600">${c.amt}</span></div><div style="height: 10px; border-radius: 999px; background: var(--soft)"><div class="fillbar" style="width: ${c.w}; animation-delay: ${c.delay}"></div></div></div>`)}
</div>
<div class="view card" style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 16px; animation-delay: 200ms"><div style="font-size: 15px; font-weight: 600">By payment status</div>
${V.payBars.map((c) => html`<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between; font-size: 13px"><span>${c.label}</span><span style="font-weight: 600">${c.amt}</span></div><div style="height: 10px; border-radius: 999px; background: var(--soft)"><div class="fillbar" style="width: ${c.w}; animation-delay: ${c.delay}"></div></div></div>`)}
</div>
</div>
</div>
` : null}

${V.isProducts ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Top products</h1><p class="lead">Best sellers this month, ranked by units sold.</p></div>
<div style="overflow-x: auto; border-radius: 16px; background: var(--card); border: 1px solid var(--line)">
<table class="t" style="width: 100%; min-width: 600px">
<thead><tr><th scope="col" class="th" style="width: 40%">Product</th><th scope="col" class="th" style="width: 18%">SKU</th><th scope="col" class="th" style="width: 20%; text-align: right">Units sold</th><th scope="col" class="th" style="width: 22%; text-align: right">Revenue</th></tr></thead>
<tbody>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600">Cold brew 6-pack</td><td class="mut" style="padding: 14px 16px; font-size: 13px">CB-06</td><td style="padding: 14px 16px; font-size: 13px; text-align: right">48</td><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; text-align: right">$1,195.20</td></tr>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; animation-delay: 60ms">Oat latte 12-pack</td><td class="mut" style="padding: 14px 16px; font-size: 13px; animation-delay: 60ms">OL-12</td><td style="padding: 14px 16px; font-size: 13px; text-align: right; animation-delay: 60ms">31</td><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; text-align: right; animation-delay: 60ms">$1,450.80</td></tr>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; animation-delay: 120ms">Espresso beans 1 kg</td><td class="mut" style="padding: 14px 16px; font-size: 13px; animation-delay: 120ms">EB-1K</td><td style="padding: 14px 16px; font-size: 13px; text-align: right; animation-delay: 120ms">27</td><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; text-align: right; animation-delay: 120ms">$537.30</td></tr>
<tr class="rA"><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; animation-delay: 180ms">Matcha tin 250 g</td><td class="mut" style="padding: 14px 16px; font-size: 13px; animation-delay: 180ms">MT-25</td><td style="padding: 14px 16px; font-size: 13px; text-align: right; animation-delay: 180ms">14</td><td style="padding: 14px 16px; font-size: 13px; font-weight: 600; text-align: right; animation-delay: 180ms">$349.30</td></tr>
</tbody>
</table>
</div>
</div>
` : null}

${V.isCustomers ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Customers</h1><p class="lead">Everyone who has ordered from you, ranked by total spend.</p></div>
<div style="overflow-x: auto; border-radius: 16px; background: var(--card); border: 1px solid var(--line)">
<table class="t" style="width: 100%; min-width: 640px">
<thead><tr><th scope="col" class="th" style="width: 40%">Customer</th><th scope="col" class="th" style="width: 18%; text-align: right">Orders</th><th scope="col" class="th" style="width: 20%; text-align: right">Total spent</th><th scope="col" class="th" style="width: 22%">Last order</th></tr></thead>
<tbody>
${V.customers.map((c) => html`
<tr class=${V.rowCls}><td style="padding: 11px 16px; animation-delay: ${c.delay}"><div style="display: flex; align-items: center; gap: 10px"><div class=${c.avCls}>${c.ini}</div><div><div style="font-size: 13px; font-weight: 500">${c.name}</div><div class="mut" style="font-size: 12px">${c.ch}</div></div></div></td><td style="padding: 11px 16px; font-size: 13px; text-align: right; animation-delay: ${c.delay}">${c.count}</td><td style="padding: 11px 16px; font-size: 13px; font-weight: 600; text-align: right; animation-delay: ${c.delay}">${c.spent}</td><td class="mut" style="padding: 11px 16px; font-size: 13px; animation-delay: ${c.delay}">${c.last}</td></tr>
`)}
</tbody>
</table>
</div>
</div>
` : null}

${V.isSegments ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Segments</h1><p class="lead">Groups of customers you can target with discounts or follow-ups.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px">
${V.segments.map((g) => html`
<div class="view card" style="display: flex; flex-direction: column; gap: 10px; animation-delay: ${g.delay}"><div class="mut" style="font-size: 12px">${g.title}</div><div style="font-size: 30px; font-weight: 600">${g.count}</div><div class="mut" style="font-size: 12px">${g.note}</div><button class="btn gbtn" onClick=${V.goCustomers} style="align-self: flex-start; margin-top: 6px">View customers</button></div>
`)}
</div>
</div>
` : null}

${V.isProfile ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">My profile</h1><p class="lead">How you appear to your team and on receipts.</p></div>
<div class="card" style="display: flex; flex-direction: column; gap: 18px; max-width: 560px; padding: 24px">
<div style="display: flex; align-items: center; gap: 16px"><div class="av av2" style="width: 64px; height: 64px; font-size: 20px">${V.pini}</div><div><div style="font-size: 16px; font-weight: 600">${V.pname}</div><div class="mut" style="font-size: 13px">Store owner</div></div></div>
<label class="lbl">Full name<input class="fld" value=${V.draftName} onInput=${V.onDraftName} /></label>
<label class="lbl">Email<input class="fld" value=${V.draftEmail} onInput=${V.onDraftEmail} /></label>
<button class="btn pbtn" onClick=${V.saveProfile} style="align-self: flex-start">Save changes</button>
</div>
</div>
` : null}

${V.isStore ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Store settings</h1><p class="lead">Basics that apply to every order and invoice.</p></div>
<div class="card" style="display: flex; flex-direction: column; gap: 18px; max-width: 560px; padding: 24px">
<label class="lbl">Store name<input class="fld" value=${V.storeDraft} onInput=${V.onStore} /></label>
<div class="g2" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px"><div class="lbl">Currency<div class="fld" style="display: flex; align-items: center">USD ($)</div></div><div class="lbl">Time zone<div class="fld" style="display: flex; align-items: center">Asia/Jakarta (UTC+7)</div></div></div>
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px"><div><div style="font-size: 14px; font-weight: 500">Accept wholesale orders</div><div class="mut" style="font-size: 12px">Shows the Wholesale channel when creating orders</div></div><button class=${V.wsCls} onClick=${V.togWholesale} aria-label="Toggle wholesale orders"><i></i></button></div>
<button class="btn pbtn" onClick=${V.saveStore} style="align-self: flex-start">Save changes</button>
</div>
</div>
` : null}

${V.isNotif ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Notifications</h1><p class="lead">Choose what reaches you, and what can wait.</p></div>
<div class="card" style="display: flex; flex-direction: column; gap: 4px; max-width: 640px; padding: 10px">
${V.notifs.map((n) => html`
<div class="view" style="display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px; animation-delay: ${n.delay}"><div><div style="font-size: 14px; font-weight: 500">${n.title}</div><div class="mut" style="font-size: 12px; margin-top: 2px">${n.note}</div></div><button class=${n.cls} onClick=${n.tog} aria-label=${n.aria}><i></i></button></div>
`)}
</div>
</div>
` : null}

${V.isBilling ? html`
<div class="view" style="display: flex; flex-direction: column; gap: 20px">
<div><h1 class="h1">Billing & plan</h1><p class="lead">Pick the plan that fits your order volume.</p></div>
<div class="card" style="display: flex; flex-direction: column; gap: 10px; max-width: 640px"><div style="display: flex; justify-content: space-between; font-size: 13px"><span>Orders this month on <b>${V.planName}</b></span><span style="font-weight: 600">${V.usageLabel}</span></div><div style="height: 10px; border-radius: 999px; background: var(--soft)"><div class="fillbar" style="width: ${V.usageW}"></div></div></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; max-width: 760px">
${V.plans.map((p) => html`<button class=${p.cls} onClick=${p.pick} style="text-align: left; padding: 18px; border-radius: 16px; display: flex; flex-direction: column; gap: 6px"><span style="font-size: 15px; font-weight: 600">${p.n}</span><span class="mut" style="font-size: 12px">${p.lim}</span><span style="font-size: 13px; font-weight: 500; margin-top: 6px">[YOUR PRICE] / month</span></button>`)}
</div>
</div>
` : null}

</section>
</div>
</main>
` : null}

<button class=${V.scrimCls} aria-label="Close panel" onClick=${V.closeAll} style="position: fixed; inset: 0; border: 0; background: rgba(10,14,20,.32); backdrop-filter: blur(3px); z-index: 20"></button>

<aside class=${V.drawerCls} aria-label="Order details" style="position: fixed; top: 12px; right: 12px; bottom: 12px; width: 420px; max-width: calc(100% - 24px); box-sizing: border-box; overflow-y: auto; border-radius: 24px; background: var(--win); color: var(--text); border: 1px solid var(--edge); box-shadow: -30px 0 80px -30px var(--shade); padding: 26px; z-index: 21; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; justify-content: space-between; align-items: flex-start"><div><div class="mut" style="font-size: 12px">${V.selDate}</div><div style="font-size: 26px; font-weight: 600; letter-spacing: -0.02em; margin-top: 4px">${V.selId}</div></div><button class="btn ibtn" aria-label="Close" onClick=${V.closeAll} style="width: 38px; height: 38px; border-radius: 12px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></div>
<div style="display: flex; gap: 8px"><span class=${V.selFulCls}><i></i>${V.selFul}</span><span class=${V.selPayCls}><i></i>${V.selPay}</span></div>
<div class="card" style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 16px"><div class=${V.selAv}>${V.selIni}</div><div><div style="font-size: 14px; font-weight: 600">${V.selName}</div><div class="mut" style="font-size: 12px">${V.selCh} customer</div></div></div>
<div class="card" style="padding: 14px; border-radius: 16px; display: flex; flex-direction: column; gap: 10px; font-size: 13px">
<div class="mut" style="display: flex; justify-content: space-between"><span>${V.selUnits}</span><span>${V.selUnit} each</span></div>
<div style="height: 1px; background: var(--line)"></div>
<div style="display: flex; justify-content: space-between; align-items: baseline; font-weight: 600"><span>Total</span><span style="font-size: 18px">${V.selTotal}</span></div>
</div>
<div style="display: flex; flex-direction: column; gap: 14px; padding: 4px 6px">
<div class="step done" style="display: flex; align-items: center; gap: 12px; font-size: 13px"><i></i>Order placed</div>
<div class=${V.st2} style="display: flex; align-items: center; gap: 12px; font-size: 13px"><i></i>Payment received</div>
<div class=${V.st3} style="display: flex; align-items: center; gap: 12px; font-size: 13px"><i></i>Shipped</div>
<div class=${V.st4} style="display: flex; align-items: center; gap: 12px; font-size: 13px"><i></i>Delivered</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: auto">
${V.canPay ? html`<button class="btn gbtn" onClick=${V.markPaid} style="height: 44px; justify-content: center; font-size: 14px; font-weight: 600">Record payment</button>` : null}
${V.canShip ? html`<button class="btn pbtn" onClick=${V.markShipped} style="height: 44px; font-size: 14px; font-weight: 600">Mark as shipped</button>` : null}
${V.canDeliver ? html`<button class="btn pbtn" onClick=${V.markDelivered} style="height: 44px; font-size: 14px; font-weight: 600">Mark as delivered</button>` : null}
</div>
</aside>

<aside class=${V.sheetCls} aria-label="Account menu" style="position: fixed; top: 12px; right: 12px; bottom: 12px; width: 360px; max-width: calc(100% - 24px); box-sizing: border-box; overflow-y: auto; border-radius: 24px; background: var(--win); color: var(--text); border: 1px solid var(--edge); box-shadow: -30px 0 80px -30px var(--shade); padding: 22px; z-index: 22; display: flex; flex-direction: column; gap: 16px">
<div class="ui" style="display: flex; justify-content: space-between; align-items: center"><div class="mut" style="font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase">Account</div><button class="btn ibtn" aria-label="Close account menu" onClick=${V.closeAll} style="width: 38px; height: 38px; border-radius: 12px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></div>
<div class="ui card" style="display: flex; align-items: center; gap: 14px; transition-delay: 60ms"><div class="av av2" style="width: 52px; height: 52px; font-size: 17px">${V.pini}</div><div style="min-width: 0"><div style="font-size: 16px; font-weight: 600">${V.pname}</div><div class="mut" style="font-size: 12px; overflow-wrap: anywhere">${V.pemail}</div><div class="mut" style="font-size: 12px">Store owner · ${V.storeName}</div></div></div>
<div class="ui" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; transition-delay: 100ms"><div class="card" style="padding: 14px"><div class="mut" style="font-size: 11px">Orders</div><div style="font-size: 20px; font-weight: 600">${V.kOrders}</div></div><div class="card" style="padding: 14px"><div class="mut" style="font-size: 11px">Plan</div><div style="font-size: 20px; font-weight: 600">${V.planName}</div></div></div>
<div style="display: flex; flex-direction: column; gap: 2px">
<button class="ui mi" onClick=${V.uProfile} style="transition-delay: 140ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4.2-6 8-6s7 2 8 6"></path></svg>My profile</button>
<button class="ui mi" onClick=${V.uStore} style="transition-delay: 180ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"></path></svg>Store settings</button>
<button class="ui mi" onClick=${V.uNotif} style="transition-delay: 220ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"></path></svg><span style="flex: 1">Notifications</span><span style="font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 999px; background: #E5484D; color: #fff">3</span></button>
<button class="ui mi" onClick=${V.uBilling} style="transition-delay: 260ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M7 15h3"></path></svg>Billing & plan</button>
<button class="ui mi" onClick=${V.uActivity} style="transition-delay: 300ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4"></path></svg>Activity log</button>
<div class="ui" style="display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 46px; padding: 0 12px; transition-delay: 340ms"><span style="display: flex; align-items: center; gap: 12px; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path></svg>Dark mode</span><button class=${V.themeSw} onClick=${V.toggleTheme} aria-label="Toggle dark mode"><i></i></button></div>
</div>
<button class="ui mi" onClick=${V.signOut} style="margin-top: auto; color: #D64545; transition-delay: 380ms"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"></path></svg>Sign out</button>
</aside>

${V.showLogin ? html`
<div class=${V.lgWrapCls} style="position: fixed; inset: 0; z-index: 45; background: var(--bg); display: flex; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; overflow: hidden">
<div class="blob" ref=${V.blobRef} aria-hidden="true"></div>
<div class="orb glass" aria-hidden="true" style="position: absolute; width: 460px; height: 460px; border-radius: 50%; top: -160px; left: -120px"></div>
<div class="orb glass" aria-hidden="true" style="position: absolute; width: 320px; height: 320px; border-radius: 50%; bottom: -120px; right: -60px; animation-delay: -4s"></div>
<div class=${V.lgCardCls} ref=${V.cardRef} style="position: relative; width: 400px; max-width: 100%; box-sizing: border-box; padding: 32px; border-radius: 28px; background: var(--win); border: 1px solid var(--edge); box-shadow: 0 40px 90px -40px var(--shade); display: flex; flex-direction: column; gap: 16px">
<div class="lgf" style="width: 52px; height: 52px; border-radius: 16px; background: var(--ink); color: var(--onink); display: flex; align-items: center; justify-content: center; animation-delay: 150ms"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0"></path></svg></div>
<div class="lgf" style="animation-delay: 220ms"><h1 style="margin: 0; font-size: 28px; font-weight: 600; letter-spacing: -0.02em">Welcome back</h1><p class="lead">Sign in to manage ${V.storeName} orders.</p></div>
<label class="lbl lgf" style="animation-delay: 290ms">Email<input class="fld" type="email" value=${V.pemail} onInput=${V.onLoginEmail} autocomplete="off" /></label>
<label class="lbl lgf" style="animation-delay: 360ms">Password<input class="fld" type="password" placeholder="Any password works in this demo" autocomplete="off" /></label>
<div class="lgf" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 13px; animation-delay: 430ms"><span style="display: flex; align-items: center; gap: 10px"><button class=${V.rememberCls} onClick=${V.togRemember} aria-label="Remember me"><i></i></button>Remember me</span><span class="mut">Demo account</span></div>
<button class=${V.lgBtnCls} onClick=${V.doLogin} style="height: 48px; font-size: 14px; font-weight: 600; animation-delay: 500ms">
${V.lgBusy ? html`<span class="spin" aria-hidden="true"></span>` : null}
${V.lgOk ? html`<svg class="popi" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>` : null}
${V.lgBtnLabel}</button>
</div>
</div>
` : null}

<div class=${V.toastCls} role="status" style="position: fixed; left: 50%; bottom: 28px; z-index: 50; display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 14px; background: var(--ink); color: var(--onink); font-size: 13px; font-weight: 500; box-shadow: 0 20px 40px -16px var(--shade)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3FB86B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>${V.toast}</div>

</div>`;
  }
  renderVals() {
    const s = this.state;
    const sec = SECTIONS[s.sec];
    const v = s.sec + '.' + s.sub;
    const q = s.q.trim().toLowerCase();
    const deco = (o, i) => ({
      ...o, ini: initials(o.name), avCls: 'av av' + o.tone, totalStr: money(o.total),
      sub: o.ch + ' · ' + o.units + (o.units === 1 ? ' unit' : ' units'),
      fulCls: 'chip ' + (FUL[o.ful] || 'c-gray'), payCls: 'chip ' + (PAY[o.pay] || 'c-gray'),
      delay: (i * 45) + 'ms', viewLabel: 'View ' + o.id,
      open: () => this.setState({ sel: o.id, drawer: true, userOpen: false })
    });
    const list = s.orders.filter(TABS[s.tab][1])
      .filter(o => s.chf === 0 || o.ch === CHF[s.chf])
      .filter(o => !q || (o.id + ' ' + o.name + ' ' + o.ch).toLowerCase().includes(q));
    const rows = list.map(deco);
    const sel = s.orders.find(o => o.id === s.sel) || s.orders[0];
    const live = s.orders.filter(o => o.ful !== 'Cancelled');
    const sumOf = arr => arr.reduce((a, o) => a + o.total, 0);
    const gross = sumOf(live), refundedN = sumOf(s.orders.filter(o => o.pay === 'Refunded'));
    const prod = PRODUCTS[s.prod];
    const subT = prod.p * s.qty, ship = s.ch === 0 ? 4.90 : 0;
    const swc = on => 'sw' + (on ? ' on' : '');
    const cp = s.countP ?? 1;
    const firstName = s.pname.trim().split(' ')[0] || 'there';
    const hr = new Date().getHours();
    const greet = hr < 11 ? 'Good morning' : hr < 15 ? 'Good afternoon' : hr < 18 ? 'Good afternoon' : 'Good evening';
    // bars: last six order days
    const byDay = [];
    live.forEach(o => { const d = byDay.find(b => b.date === o.date); if (d) d.v += o.total; else byDay.push({ date: o.date, v: o.total }); });
    const days = byDay.slice(0, 6).reverse();
    const maxV = Math.max(1, ...days.map(d => d.v));
    const bar = (label, amt, max, i) => ({ label, amt: money(amt), w: Math.max(2, amt / max * 100) + '%', delay: (i * 90) + 'ms' });
    const chanT = CHANNELS.map(c => sumOf(live.filter(o => o.ch === c)));
    const payNames = ['Paid', 'Unpaid', 'Partial', 'Refunded'];
    const payT = payNames.map(p => sumOf(s.orders.filter(o => o.pay === p)));
    const custMap = [];
    s.orders.forEach(o => { let c = custMap.find(x => x.name === o.name); if (!c) { c = { name: o.name, ch: o.ch, tone: o.tone, count: 0, spent: 0, last: o.date }; custMap.push(c); } c.count++; if (o.ful !== 'Cancelled') c.spent += o.total; });
    const uniq = f => new Set(s.orders.filter(f).map(o => o.name)).size;
    const plan = PLANS[s.plan];
    const noVT = (() => { try { return typeof document === 'undefined' || !document.startViewTransition; } catch (err) { return true; } })();
    const toSettings = i => () => this.nav(4, i);
    return {
      rootCls: 'app root' + (s.dark ? ' dark' : '') + (noVT ? ' fade' : '') + (s.phase === 'morph' ? ' st-morph' : '') + (s.phase === 'rail' ? ' st-rail' : '') + (s.morphed ? ' morphed' : ''),
      railRef: this.railRef, cardRef: this.cardRef, blobRef: this.blobRef,
      railY: (s.sec * 52) + 'px', railX: (s.sec * 48) + 'px',
      railItems: SECTIONS.map((x, i) => ({ label: x.name, icon: x.icon, delay: (i * 45) + 'ms', cls: 'nb' + (s.sec === i ? ' act' : ''), pick: () => this.nav(i, 0) })),
      lampCls: 'lamp btn' + (s.dark ? '' : ' lit') + (s.bulb ? (s.bulb % 2 ? ' sA' : ' sB') : ''),
      lampLabel: s.dark ? 'Switch to light mode' : 'Switch to dark mode',
      toggleTheme: e => this.toggleTheme(e),
      themeSw: swc(s.dark),
      togglePanel: () => this.setState({ panel: !s.panel }),
      panelLabel: s.panel ? 'Collapse menu' : 'Expand menu',
      panelCls: 'panel' + (s.panel ? '' : ' shut'), chevCls: 'chev' + (s.panel ? '' : ' flip'),
      titleCls: s.navTick % 2 ? 'pB' : 'pA',
      secName: sec.name, secIcon: sec.icon, subName: sec.items[s.sub][0],
      navY: (s.sub * 44) + 'px',
      navItems: sec.items.map((it, i) => ({ label: it[0], icon: it[1], cls: 'nb ' + (s.navTick % 2 ? 'pB' : 'pA') + (s.sub === i ? ' act' : ''), delay: (i * 50) + 'ms', pick: () => this.nav(s.sec, i) })),
      isOverview: v === '0.0', isActivity: v === '0.1',
      isOrders: v === '1.0', isCreate: v === '1.1', isPayments: v === '1.2', isReturns: v === '1.3', isDiscounts: v === '1.4',
      isReport: v === '2.0', isProducts: v === '2.1', isCustomers: v === '3.0', isSegments: v === '3.1',
      isProfile: v === '4.0', isStore: v === '4.1', isNotif: v === '4.2', isBilling: v === '4.3',
      goOrders: () => this.nav(1, 0), goCreate: () => this.nav(1, 1), goCustomers: () => this.nav(3, 0),
      // overview
      greeting: greet + ', ' + firstName, firstName,
      kRevenue: money(gross * cp), kOrders: Math.round(s.orders.length * cp), kToFulfill: Math.round(s.orders.filter(o => o.ful === 'Processing').length * cp),
      kAov: money((live.length ? gross / live.length : 0) * cp), kNet: money(gross - refundedN),
      bars: days.map((d, i) => ({ label: d.date.slice(0, 6), val: '$' + Math.round(d.v), h: Math.max(4, d.v / maxV * 100) + '%', cls: 'bar' + (d.v === maxV ? ' top' : ''), delay: (i * 80) + 'ms' })),
      recent: s.orders.slice(0, 4).map(deco),
      events: [...s.log.map(l => ({ text: l.text, time: l.time, dot: 'dot c-green' })), ...s.orders.slice(0, 8).map(o => ({ text: o.name + ' placed ' + o.id + ' for ' + money(o.total), time: o.date, dot: 'dot ' + (FUL[o.ful] || 'c-gray') }))].map((e, i) => ({ ...e, delay: (i * 40) + 'ms' })),
      // orders
      tabX: (s.tab * 116) + 'px',
      tabs: TABS.map((t, i) => ({ label: t[0], count: s.orders.filter(t[1]).length, cls: 'nb' + (s.tab === i ? ' act' : ''), pick: () => this.setState(st => ({ tab: i, tick: st.tick + 1 })) })),
      q: s.q, onSearch: e => this.setState({ q: e.target.value, tick: s.tick + 1 }),
      onTopSearch: e => { const val = e.target.value; this.setState(st => ({ q: val, sec: 1, sub: 0, tick: st.tick + 1, navTick: st.sec !== 1 ? st.navTick + 1 : st.navTick })); },
      chfLabel: CHF[s.chf], cycleChannel: () => this.setState(st => ({ chf: (st.chf + 1) % CHF.length, tick: st.tick + 1 })),
      rows, rowCls: s.tick % 2 ? 'rB' : 'rA', noRows: rows.length === 0,
      showing: 'Showing ' + rows.length + ' of ' + s.orders.length + ' orders',
      exportCsv: () => this.notify('Exported ' + rows.length + ' orders to CSV'),
      // create
      cust: s.cust, onCust: e => this.setState({ cust: e.target.value, err: false }), err: s.err,
      chX: (s.ch * 104) + 'px',
      channels: CHANNELS.map((c, i) => ({ label: c, cls: s.ch === i ? 'sel-ch' : 'nb', pick: () => this.setState({ ch: i }) })),
      products: PRODUCTS.map((p, i) => ({ n: p.n, price: money(p.p), cls: 'pick' + (s.prod === i ? ' sel' : ''), pick: () => this.setState({ prod: i }) })),
      qty: s.qty, inc: () => this.setState({ qty: Math.min(99, s.qty + 1) }), dec: () => this.setState({ qty: Math.max(1, s.qty - 1) }),
      lineLabel: prod.n + ' × ' + s.qty, subStr: money(subT), shipStr: ship ? money(ship) : 'Free', grandStr: money(subT + ship),
      createOrder: () => {
        const name = s.cust.trim();
        if (!name) { this.setState({ err: true }); return; }
        const num = Math.max(...s.orders.map(o => +o.id.slice(3))) + 1;
        const o = { id: 'SO-' + num, date: 'Dec 13, 2026', name, ch: CHANNELS[s.ch], units: s.qty, total: subT + ship, ful: 'Draft', pay: 'Unpaid', tone: s.orders.length % 4 + 1 };
        this.setState(st => ({ orders: [o, ...st.orders], sec: 1, sub: 0, tab: 0, chf: 0, q: '', tick: st.tick + 1, cust: '', qty: 1, err: false }));
        this.notify('Order ' + o.id + ' created');
      },
      // payments, discounts
      collected: money(sumOf(s.orders.filter(o => o.pay === 'Paid'))), pending: money(sumOf(s.orders.filter(o => o.pay === 'Unpaid' || o.pay === 'Partial'))), refunded: money(refundedN),
      payList: s.orders.filter(o => o.pay !== 'Draft' && o.pay !== 'Cancelled').slice(0, 6).map(deco),
      discounts: DISCOUNTS.map((d, i) => ({ code: d[0], title: d[1], note: d[2], cls: swc(s.disc[i]), aria: 'Toggle ' + d[0], delay: (i * 70) + 'ms', tog: () => { const a = s.disc.slice(); a[i] = !a[i]; this.setState({ disc: a }); this.notify(d[0] + (a[i] ? ' turned on' : ' turned off')); } })),
      // analytics
      chanBars: CHANNELS.map((c, i) => bar(c, chanT[i], Math.max(1, ...chanT), i)),
      payBars: payNames.map((p, i) => bar(p, payT[i], Math.max(1, ...payT), i)),
      // customers
      customers: custMap.sort((a, b) => b.spent - a.spent).map((c, i) => ({ ...c, ini: initials(c.name), avCls: 'av av' + c.tone, spent: money(c.spent), delay: (i * 40) + 'ms' })),
      segments: [
        { title: 'Wholesale buyers', count: uniq(o => o.ch === 'Wholesale'), note: 'Bulk orders through the wholesale channel' },
        { title: 'Online shoppers', count: uniq(o => o.ch === 'Online'), note: 'Ordered at least once online' },
        { title: 'Owe a payment', count: uniq(o => o.pay === 'Unpaid' || o.pay === 'Partial'), note: 'Have an unpaid or partly paid order' }
      ].map((g, i) => ({ ...g, delay: (i * 70) + 'ms' })),
      // settings
      pname: s.pname, pemail: s.pemail, pini: initials(s.pname || 'U'), storeName: s.store,
      draftName: s.draftName, draftEmail: s.draftEmail,
      onDraftName: e => this.setState({ draftName: e.target.value }), onDraftEmail: e => this.setState({ draftEmail: e.target.value }),
      saveProfile: () => { this.setState(st => ({ pname: st.draftName.trim() || st.pname, pemail: st.draftEmail.trim() || st.pemail })); this.notify('Profile saved'); },
      storeDraft: s.storeDraft, onStore: e => this.setState({ storeDraft: e.target.value }),
      saveStore: () => { this.setState(st => ({ store: st.storeDraft.trim() || st.store })); this.notify('Store settings saved'); },
      wsCls: swc(s.wholesale), togWholesale: () => this.setState({ wholesale: !s.wholesale }),
      notifs: NOTIFS.map((n, i) => ({ title: n[0], note: n[1], cls: swc(s.notif[i]), aria: 'Toggle ' + n[0], delay: (i * 60) + 'ms', tog: () => { const a = s.notif.slice(); a[i] = !a[i]; this.setState({ notif: a }); } })),
      planName: plan.n, usageLabel: s.orders.length + ' / ' + plan.lim, usageW: Math.max(1, Math.min(100, s.orders.length / plan.lim * 100)) + '%',
      plans: PLANS.map((p, i) => ({ n: p.n, lim: 'Up to ' + p.lim.toLocaleString('en-US') + ' orders a month', cls: 'pick btn' + (s.plan === i ? ' sel' : ''), pick: () => { this.setState({ plan: i }); this.notify('Switched to the ' + p.n + ' plan'); } })),
      // overlays
      scrimCls: 'scrim' + (s.drawer || s.userOpen ? ' on' : ''), drawerCls: 'drawer' + (s.drawer ? ' on' : ''), sheetCls: 'usheet' + (s.userOpen ? ' on' : ''),
      closeAll: () => this.setState({ drawer: false, userOpen: false }),
      openUser: () => this.setState({ userOpen: true, drawer: false }),
      uProfile: toSettings(0), uStore: toSettings(1), uNotif: toSettings(2), uBilling: toSettings(3), uActivity: () => this.nav(0, 1),
      signOut: () => this.setState({ phase: 'login', userOpen: false, drawer: false }),
      showApp: ['morph', 'rail', 'app'].includes(s.phase), showLogin: s.phase !== 'app',
      lgWrapCls: 'lgwrap' + (s.phase === 'morph' || s.phase === 'rail' ? ' clear' : ''),
      lgCardCls: 'lgcard' + (s.phase === 'morph' || s.phase === 'rail' ? ' fadec' : ''),
      onLoginEmail: e => this.setState({ pemail: e.target.value, draftEmail: e.target.value }),
      rememberCls: swc(s.remember), togRemember: () => this.setState({ remember: !s.remember }),
      doLogin: () => this.login(),
      lgBusy: s.phase === 'auth', lgOk: ['ok', 'morph', 'rail'].includes(s.phase),
      lgBtnCls: 'btn pbtn lgf lgbtn' + (['ok', 'morph', 'rail'].includes(s.phase) ? ' ok' : ''),
      lgBtnLabel: s.phase === 'auth' ? 'Signing in…' : ['ok', 'morph', 'rail'].includes(s.phase) ? 'Welcome, ' + firstName : 'Sign in',
      selId: sel.id, selDate: sel.date, selName: sel.name, selIni: initials(sel.name), selAv: 'av av' + sel.tone, selCh: sel.ch,
      selFul: sel.ful, selPay: sel.pay, selFulCls: 'chip ' + (FUL[sel.ful] || 'c-gray'), selPayCls: 'chip ' + (PAY[sel.pay] || 'c-gray'),
      selUnits: sel.units + (sel.units === 1 ? ' unit' : ' units'), selUnit: money(sel.total / sel.units), selTotal: money(sel.total),
      st2: 'step' + (['Paid', 'Partial', 'Refunded'].includes(sel.pay) ? ' done' : ''),
      st3: 'step' + (sel.ful === 'Shipped' || sel.ful === 'Completed' ? ' done' : ''),
      st4: 'step' + (sel.ful === 'Completed' ? ' done' : ''),
      canShip: sel.ful === 'Processing', canPay: sel.pay === 'Unpaid' || sel.pay === 'Partial', canDeliver: sel.ful === 'Shipped',
      markShipped: () => this.update(sel.id, { ful: 'Shipped' }, sel.id + ' marked as shipped'),
      markDelivered: () => this.update(sel.id, { ful: 'Completed' }, sel.id + ' marked as delivered'),
      markPaid: () => this.update(sel.id, { pay: 'Paid' }, 'Payment recorded for ' + sel.id),
      toast: s.toast, toastCls: 'toast' + (s.toastOn ? ' on' : '')
    };
  }
}

const mount = document.getElementById('sales-dashboard');
if (mount) {
  let config = {};
  try { config = JSON.parse(mount.dataset.config || '{}'); } catch (e) { config = {}; }
  render(html`<${Dashboard} ...${config} />`, mount);
}
