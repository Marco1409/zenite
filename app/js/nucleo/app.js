/* ═══════════════════════════════════════════════════════════
   Zênite v2 — router, motion, theme and game feedback
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const { TearScene, Veil, REDUCED } = window.Tear;
const Pages = window.Pages;
const { NAV, CHECK, GLYPH, MOON, SUN, I } = window.ZIcons;
const Store = window.Store;
gsap.registerPlugin(ScrollTrigger, SplitText);

const app = document.getElementById('app');
const veilEl = document.getElementById('veil');
const veil = new Veil(veilEl, {
  sky: { light: 'assets/ceu.webp', dark: 'assets/ceu-noite.webp' },
  athena: { light: 'assets/atena.webp', dark: 'assets/atena-noite.webp' },
});

/* ── the sky tears open once, when the site loads; the way it opens depends on the first page ── */
const avatarPoint = () => {
  const a = document.querySelector('.a-head .avatar, .prof-ava');
  if (!a) return [innerWidth - 60, 46];
  const r = a.getBoundingClientRect();
  return [r.left + r.width / 2, Math.max(20, r.top + r.height / 2)];
};
const ENTER = {
  '': () => ({ style: 7 }),                                             /* eyelid */
  inicio: () => ({ style: 1, origin: [innerWidth / 2, innerHeight * .45] }), /* torn from the centre */
  questoes: () => ({ style: 6, dur: 1200 }),                            /* punched holes */
  provas: () => ({ style: 5 }),                                         /* cracks down the middle */
  simulados: d => ({ style: 4, dir: -d, dur: 1150 }),                   /* strips */
  caderno: d => ({ style: 0, dir: d }),                                 /* turns like a page */
  desempenho: d => ({ style: 8, dir: d, dur: 1200 }),                   /* columns rising, like a chart */
  revisao: d => ({ style: 3, dir: -d }),                                /* diagonal */
  perfil: () => ({ style: 1, origin: avatarPoint() }),                  /* opens from the avatar */
};
const ROUTES = ['', 'inicio', 'questoes', 'provas', 'simulados', 'caderno', 'desempenho', 'revisao', 'perfil'];
const wait = ms => new Promise(r => setTimeout(r, ms));
const html = document.documentElement;

/* ── smooth scroll ── */
let lenis = null;
if (!REDUCED && window.Lenis) {
  lenis = new Lenis({ lerp: .1, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTop = () => { if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); };

/* ── theme ── */
const theme = () => html.dataset.theme === 'dark' ? 'dark' : 'light';
function setTheme(t, persist) {
  html.dataset.theme = t;
  if (persist) { try { localStorage.setItem('zenite-theme', t); } catch (e) {} }
  document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#0a101e' : '#f5f8ff');
  document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-label', t === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'));
  document.querySelectorAll('.menu .tlabel').forEach(l => (l.textContent = t === 'dark' ? 'Modo claro' : 'Modo escuro'));
}
/* the theme changes in place: the page is rebuilt with the night (or day) prints, at the same scroll */
function toggleTheme() {
  const next = theme() === 'dark' ? 'light' : 'dark';
  setTheme(next, true);
  const y = lenis ? lenis.scroll : scrollY;
  unmount();
  mount(current ? current.name : parse());
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
  ScrollTrigger.refresh();
  enter(app, current.ctx, true);
}

/* ── toast ── */
const toastEl = document.getElementById('toast');
let toastT = 0;
function toast(msg) {
  toastEl.innerHTML = CHECK + `<span>${msg}</span>`;
  toastEl.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('on'), 2400);
}

/* ── menu overlay ── */
const menu = document.getElementById('menu');
menu.innerHTML = `
  <div class="menu-bg"></div>
  <div class="menu-in">
    <button class="menu-close" data-menu-close>Fechar <i></i></button>
    <nav class="menu-list" aria-label="Menu">
      ${[['', 'Página inicial']].concat(NAV, [['perfil', 'Perfil'], ['conta', 'Conta']]).map(([id, l], i) => `<a href="#/${id}" data-r="${id}"><span class="n">0${i + 1}</span><span>${l}</span></a>`).join('')}
    </nav>
    <div class="menu-foot">
      <span>Banco de questões / UFRGS e PUCRS</span>
      <button class="theme-btn" data-theme-toggle><span class="ic">${MOON}${SUN}</span><span class="tlabel">Modo escuro</span></button>
    </div>
  </div>`;
let menuTl = null;
function openMenu() {
  if (document.body.classList.contains('menu-open')) return closeMenu();
  document.body.classList.add('menu-open');
  menu.classList.add('on');
  menu.querySelectorAll('.menu-list a').forEach(a => a.classList.toggle('on', a.dataset.r === (current && current.name)));
  document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', 'true'));
  lenis && lenis.stop();
  menuTl && menuTl.kill();
  menuTl = gsap.timeline()
    .fromTo(menu.querySelector('.menu-bg'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: REDUCED ? 0 : .8, ease: 'expo.inOut' })
    .fromTo(menu.querySelectorAll('.menu-list a span:last-child'), { yPercent: 110 }, { yPercent: 0, duration: REDUCED ? 0 : .9, stagger: .045, ease: 'expo.out' }, '-=.35')
    .fromTo(menu.querySelectorAll('.menu-list .n, .menu-foot, .menu-close'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .5, stagger: .02 }, '-=.7');
  setTimeout(() => menu.querySelector('.menu-list a').focus({ preventScroll: true }), 300);
}
function closeMenu(instant) {
  if (!document.body.classList.contains('menu-open')) return Promise.resolve();
  document.body.classList.remove('menu-open');
  document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  menuTl && menuTl.kill();
  return new Promise(res => {
    if (instant) { menu.classList.remove('on'); lenis && lenis.start(); return res(); }
    gsap.timeline({ onComplete() { menu.classList.remove('on'); lenis && lenis.start(); res(); } })
      .to(menu.querySelectorAll('.menu-list a span:last-child, .menu-list .n, .menu-foot, .menu-close'), { autoAlpha: 0, duration: .25 })
      .to(menu.querySelector('.menu-bg'), { clipPath: 'inset(0 0 100% 0)', duration: .6, ease: 'expo.inOut' }, '-=.1');
  });
}
menu.addEventListener('click', e => {
  if (e.target.closest('[data-menu-close]')) closeMenu();
  const a = e.target.closest('.menu-list a');
  if (a && a.dataset.r === (current && current.name)) { e.preventDefault(); closeMenu(); }
  if (e.target.closest('[data-theme-toggle]')) { closeMenu(true); toggleTheme(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ═════════════ Page context handed to each page ═════════════ */
function makeCtx(name) {
  const ctx = {
    name, cleanup: [], scenes: [], splits: [], enterQueue: [], triggers: [],
    scene(host, opts) {
      if (!host) return null;
      const s = new TearScene(host, opts);
      ctx.scenes.push(s);
      return s;
    },
    on(el, ev, fn, opt) {
      if (!el) return;
      el.addEventListener(ev, fn, opt);
      ctx.cleanup.push(() => el.removeEventListener(ev, fn, opt));
    },
    quick(el, prop, dur) { return gsap.quickTo(el, prop, { duration: dur, ease: 'power3.out' }); },
    onEnter(el, fn) { ctx.enterQueue.push([el, fn]); },
    toast, go: h => { location.hash = h; },
    reward: (events, from) => reward(events, from),
    scrollTo(el, offset) { lenis ? lenis.scrollTo(el, { offset, duration: 1 }) : el.scrollIntoView({ behavior: 'smooth' }); },
    refresh() { ScrollTrigger.refresh(); },
    swapText(el, text) {
      if (!el || el.innerHTML === text) return;
      gsap.killTweensOf(el);
      gsap.to(el, { autoAlpha: 0, y: 10, filter: 'blur(5px)', duration: .22, ease: 'power2.in', onComplete() {
        el.innerHTML = text;
        gsap.fromTo(el, { autoAlpha: 0, y: -10, filter: 'blur(5px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .6, ease: 'expo.out', clearProps: 'filter' });
      } });
    },
    countFromTo(el, to, suffix) {
      if (!el) return;
      const from = parseFloat(el.textContent.replace(/[^\d.-]/g, '')) || 0;
      const o = { v: from };
      gsap.to(o, { v: to, duration: 1.1, ease: 'expo.out', onUpdate() { el.textContent = Math.round(o.v) + (suffix || ''); } });
    },
    drawChart(box) {
      const line = box.querySelector('.line');
      gsap.fromTo(line, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut' });
      gsap.from(box.querySelector('.area'), { autoAlpha: 0, duration: 1.4, delay: .6 });
      gsap.from(box.querySelectorAll('.pt'), { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: .5, stagger: .1, ease: 'back.out(3)', delay: .2 });
      gsap.from(box.querySelectorAll('.end, .endlab'), { scale: 0, autoAlpha: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: .8, ease: 'back.out(2.4)', delay: 1.5 });
    },
    morphChart(box, svgHTML) {
      const tmp = document.createElement('div');
      tmp.innerHTML = svgHTML;
      const nsvg = tmp.querySelector('svg'), osvg = box.querySelector('svg');
      const dur = { duration: 1.1, ease: 'expo.inOut' };
      gsap.to(osvg.querySelector('.line'), { attr: { d: nsvg.querySelector('.line').getAttribute('d') }, ...dur });
      gsap.to(osvg.querySelector('.area'), { attr: { d: nsvg.querySelector('.area').getAttribute('d') }, ...dur });
      const op = osvg.querySelectorAll('.pt'), np = nsvg.querySelectorAll('.pt');
      op.forEach((c, i) => gsap.to(c, { attr: { cy: np[i].getAttribute('cy') }, ...dur, delay: i * .015 }));
      gsap.to(osvg.querySelector('.end'), { attr: { cy: nsvg.querySelector('.end').getAttribute('cy') }, ...dur });
      const ol = osvg.querySelector('.endlab'), nl = nsvg.querySelector('.endlab');
      gsap.to(ol, { attr: { y: nl.getAttribute('y') }, ...dur });
      ctx.countFromTo(ol, parseInt(nl.textContent, 10), '%');
      const ox = osvg.querySelectorAll('.xlab'), nx = nsvg.querySelectorAll('.xlab');
      ox.forEach((t, i) => { if (t.textContent !== nx[i].textContent) gsap.to(t, { autoAlpha: 0, duration: .2, onComplete() { t.textContent = nx[i].textContent; gsap.to(t, { autoAlpha: 1, duration: .4 }); } }); });
      osvg.setAttribute('aria-label', nsvg.getAttribute('aria-label'));
    },
    chartHover(box, getData) {
      const tip = box.querySelector('.chart-tip');
      const move = e => {
        const svg = box.querySelector('svg');
        const r = svg.getBoundingClientRect();
        const vx = (e.clientX - r.left) / r.width * 560;
        const d = getData();
        const n = d.series.length;
        const i = Math.max(0, Math.min(n - 1, Math.round((vx - 52) / (548 - 52) * (n - 1))));
        const pts = svg.querySelectorAll('.pt, .end');
        const p = pts[i];
        const cx = +p.getAttribute('cx'), cy = +p.getAttribute('cy');
        const hl = svg.querySelector('.hover-line');
        hl.setAttribute('x1', cx); hl.setAttribute('x2', cx); hl.style.opacity = 1;
        tip.textContent = `${d.series[i]}% de acerto`;
        tip.style.left = (cx / 560 * r.width) + 'px';
        tip.style.top = (cy / 236 * r.height) + 'px';
        tip.style.opacity = 1;
        pts.forEach((c, j) => gsap.to(c, { attr: { r: j === i ? 6.5 : (j === n - 1 ? 5.5 : 3) }, duration: .3, ease: 'power3.out' }));
      };
      const leave = () => {
        const svg = box.querySelector('svg');
        svg.querySelector('.hover-line').style.opacity = 0;
        tip.style.opacity = 0;
        svg.querySelectorAll('.pt, .end').forEach((c, j, all) => gsap.to(c, { attr: { r: j === all.length - 1 ? 5.5 : 3 }, duration: .3 }));
      };
      ctx.on(box, 'pointermove', move);
      ctx.on(box, 'pointerleave', leave);
    },
    tabs(list, panels) {
      const tabs = [...list.querySelectorAll('.tab')];
      const barEl = list.querySelector('.tabs-bar');
      const place = (t, anim) => {
        const r = t.getBoundingClientRect(), lr = list.getBoundingClientRect();
        gsap.to(barEl, { x: r.left - lr.left, width: r.width, duration: anim ? .6 : 0, ease: 'expo.out' });
      };
      requestAnimationFrame(() => place(tabs.find(t => t.classList.contains('on')), false));
      ctx.on(window, 'resize', () => place(tabs.find(t => t.classList.contains('on')), false));
      ctx.on(list, 'click', e => {
        const t = e.target.closest('.tab');
        if (!t || t.classList.contains('on')) return;
        tabs.forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', String(x === t)); });
        place(t, true);
        const i = +t.dataset.tab;
        const show = panels[i];
        const hide = [...panels].find(p => !p.hidden);
        gsap.to(hide, { autoAlpha: 0, y: 12, duration: .25, ease: 'power2.in', onComplete() {
          hide.hidden = true; gsap.set(hide, { clearProps: 'all' });
          show.hidden = false;
          gsap.fromTo(show, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .7, ease: 'expo.out' });
          gsap.from(show.querySelectorAll('.area-row, .mission, .topics li, .badge, .ladder li, .rule, .h2, .sec-head'), { autoAlpha: 0, y: 14, duration: .7, stagger: .04, ease: 'expo.out' });
          animateBars(show, .15);
          ScrollTrigger.refresh();
        } });
      });
    },
  };
  return ctx;
}

/* ═════════════ Motion: prepare (under the veil) and play ═════════════ */
const REVEAL_SEL = '[data-drop],[data-kid],[data-chars],[data-split],[data-a],[data-frame],[data-pop]';

function animateBars(scope, delay = 0) {
  scope.querySelectorAll('.bar>i').forEach((b, i) => {
    const v = b.dataset.v !== undefined ? +b.dataset.v : parseFloat(b.style.getPropertyValue('--v')) || 0;
    b.dataset.v = v;
    gsap.fromTo(b, { '--v': 0 }, { '--v': v, duration: 1.5, ease: 'expo.out', delay: delay + i * .05 });
  });
}

function countUp(el, delay = 0) {
  const end = parseFloat(el.dataset.count);
  const suf = el.dataset.suffix || '';
  const o = { v: 0 };
  el.textContent = '0' + suf;
  gsap.to(o, { v: end, duration: 1.8, ease: 'expo.out', delay, onUpdate() { el.textContent = Math.round(o.v) + suf; } });
}

function prepare(root, ctx) {
  if (REDUCED) return;
  root.querySelectorAll('[data-split]').forEach(el => {
    const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: false });
    ctx.splits.push(s);
    el._lines = s.lines;
    gsap.set(s.lines, { yPercent: 112 });
  });
  root.querySelectorAll('[data-chars]').forEach(el => {
    const s = SplitText.create(el, { type: 'chars,words' });
    ctx.splits.push(s);
    el._chars = s.chars;
    gsap.set(s.chars, { autoAlpha: 0, y: 6, filter: 'blur(6px)' });
  });
  const set = (sel, v) => { const l = root.querySelectorAll(sel); if (l.length) gsap.set(l, v); };
  set('[data-a]', { autoAlpha: 0, y: 26 });
  set('[data-drop]', { autoAlpha: 0, y: -18 });
  set('[data-kid] img', { yPercent: 16, autoAlpha: 0 });
  set('[data-frame]', { clipPath: 'inset(7% 4% 7% 4%)' });
  set('[data-pop]', { scale: .7, autoAlpha: 0 });
  root.querySelectorAll('.bar>i').forEach(b => { b.dataset.v = parseFloat(b.style.getPropertyValue('--v')) || 0; b.style.setProperty('--v', 0); });
}

function play(el, delay) {
  if (el.hasAttribute('data-split') && el._lines) {
    gsap.to(el._lines, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: .1, delay });
  } else if (el.hasAttribute('data-chars') && el._chars) {
    gsap.to(el._chars, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .7, ease: 'power3.out', stagger: .028, delay: delay + .5 });
  } else if (el.hasAttribute('data-kid')) {
    const img = el.querySelector('img');
    gsap.to(img, { yPercent: 0, autoAlpha: 1, duration: 1.6, ease: 'expo.out', delay: delay + .1 });
    gsap.to(img, { y: -9, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + 1.7 });
  } else if (el.hasAttribute('data-frame')) {
    gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out', delay, clearProps: 'clipPath' });
  } else if (el.hasAttribute('data-pop')) {
    gsap.to(el, { scale: 1, autoAlpha: 1, duration: 1.2, ease: 'elastic.out(1,.6)', delay });
  } else if (el.hasAttribute('data-drop')) {
    gsap.to(el, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', delay });
  } else {
    gsap.to(el, { autoAlpha: 1, y: 0, duration: 1.05, ease: 'expo.out', delay });
  }
}

function enter(root, ctx, quick) {
  if (REDUCED) {
    ctx.enterQueue.forEach(([, fn]) => fn());
    return;
  }
  const els = [...root.querySelectorAll(REVEAL_SEL)].filter(el => !el.parentElement.closest('[data-a]') || el.hasAttribute('data-split'));
  let i = 0;
  const vh = innerHeight;
  /* reveal-on-view uses IntersectionObserver, so it keeps working when the page changes height */
  const jobs = new Map();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const list = jobs.get(e.target) || [];
      jobs.delete(e.target);
      io.unobserve(e.target);
      list.forEach(fn => fn());
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  ctx.cleanup.push(() => io.disconnect());
  const watch = (el, fn) => {
    if (!jobs.has(el)) { jobs.set(el, []); io.observe(el); }
    jobs.get(el).push(fn);
  };
  els.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < vh * .96) play(el, Math.min(i++ * (quick ? .03 : .065), quick ? .4 : .9));
    else watch(el, () => play(el, 0));
  });
  // bars and counters start when they come into view
  root.querySelectorAll('.bar').forEach(b => {
    if (b.closest('.tab-panel[hidden]')) return;
    watch(b, () => animateBars(b, .25));
  });
  root.querySelectorAll('[data-count]').forEach(c => {
    if (c.closest('.tab-panel[hidden]')) return;
    watch(c, () => countUp(c, .15));
  });
  ctx.enterQueue.forEach(([el, fn]) => watch(el, fn));
  // gentle parallax on the big prints
  root.querySelectorAll('.banner .kid img, .rev-img .kid img').forEach(img => {
    ctx.triggers.push(gsap.to(img.parentElement, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.tear-host'), start: 'top top', end: 'bottom top', scrub: true } }).scrollTrigger);
  });
  const lk = root.querySelector('.l-kid');
  if (lk) ctx.triggers.push(gsap.to(lk, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.l-hero', start: 'top top', end: 'bottom top', scrub: true } }).scrollTrigger);
}

/* ═════════════ Shared chrome: header, theme buttons, menu ═════════════ */
let lastBar = null;
function wireChrome(root, ctx) {
  root.querySelectorAll('[data-theme-toggle]').forEach(b => ctx.on(b, 'click', toggleTheme));
  syncLive(root);
  root.querySelectorAll('[data-menu]').forEach(b => ctx.on(b, 'click', openMenu));
  setTheme(theme());

  const nav = root.querySelector('.a-nav');
  if (nav) {
    const barEl = nav.querySelector('.a-nav-pill');
    const active = nav.querySelector('a.on');
    const pos = a => { const r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect(); return { x: r.left - nr.left, y: r.top - nr.top, w: r.width }; };
    const moveTo = (p, d) => gsap.to(barEl, { x: p.x, y: p.y, width: p.w, autoAlpha: 1, duration: d, ease: 'expo.out' });
    const home = () => active ? moveTo(pos(active), .7) : gsap.to(barEl, { autoAlpha: 0, width: 0, duration: .4 });
    if (lastBar) gsap.set(barEl, { x: lastBar.x, y: lastBar.y, width: lastBar.w, autoAlpha: 1 });
    else if (active) gsap.set(barEl, { x: pos(active).x, y: pos(active).y, width: pos(active).w });
    else gsap.set(barEl, { autoAlpha: 0 });
    ctx.enterHome = home;
    nav.querySelectorAll('a').forEach(a => ctx.on(a, 'mouseenter', () => moveTo(pos(a), .55)));
    ctx.on(nav, 'mouseleave', home);
    ctx.on(window, 'resize', () => { if (active) gsap.set(barEl, { x: pos(active).x, y: pos(active).y, width: pos(active).w }); });
    ctx.cleanup.push(() => { lastBar = active ? pos(active) : null; });
  } else {
    ctx.cleanup.push(() => { lastBar = null; });
  }

  const head = root.querySelector('[data-head]');
  if (head) {
    let last = 0;
    const onScroll = y => {
      if (y > 160 && y > last + 4) head.classList.add('hide');
      else if (y < last - 4 || y < 160) head.classList.remove('hide');
      last = y;
    };
    if (lenis) {
      const fn = l => onScroll(l.scroll);
      lenis.on('scroll', fn);
      ctx.cleanup.push(() => lenis.off('scroll', fn));
    } else ctx.on(window, 'scroll', () => onScroll(scrollY), { passive: true });
  }

  // magnetic primary buttons
  if (!REDUCED && matchMedia('(pointer: fine)').matches) {
    root.querySelectorAll('.btn-blue, .btn-white, .btn-dark').forEach(b => {
      const qx = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3.out' }), qy = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3.out' });
      ctx.on(b, 'pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .12); qy((e.clientY - r.top - r.height / 2) * .22); });
      ctx.on(b, 'pointerleave', () => { qx(0); qy(0); });
    });
  }
}

/* ═════════════ Game feedback: live numbers, XP flight, level up ═════════════ */
const fmtN = n => n.toLocaleString('pt-BR');
function syncLive(root = document, animate) {
  const L = Store.level(), S = Store.state;
  const set = (key, val) => root.querySelectorAll(`[data-live="${key}"]`).forEach(el => {
    if (el.textContent === String(val)) return;
    el.textContent = val;
    if (animate && !REDUCED) gsap.fromTo(el, { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: 'expo.out' });
  });
  set('lvl', L.n);
  set('xp', `${L.xp} de ${L.need} XP`);
  set('total', fmtN(S.total));
  set('today', S.today);
  set('streak', `${S.streak} ${S.streak === 1 ? 'dia' : 'dias'}`);
  root.querySelectorAll('[data-live="ring"]').forEach(c => c.setAttribute('stroke-dasharray', `${(L.pct * 100).toFixed(1)} 100`));
  root.querySelectorAll('[data-live="mini"]').forEach(m => animate && !REDUCED
    ? gsap.to(m, { '--v': L.pct, duration: 1.2, ease: 'expo.out' })
    : m.style.setProperty('--v', L.pct));
  root.querySelectorAll('.avatar').forEach(a => {
    a.setAttribute('aria-label', `Teu perfil, nível ${L.n}`);
    a.title = `Nível ${L.n} · ${L.xp} de ${L.need} XP`;
  });
}

function flyXP(amount, from, delay = 0) {
  return new Promise(res => {
    const target = document.querySelector('.a-head .avatar');
    if (!target || REDUCED) { syncLive(document, true); return res(); }
    const head = target.closest('.a-head');
    head && head.classList.remove('hide');
    const fr = (from && from.getBoundingClientRect) ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const chip = document.createElement('div');
    chip.className = 'xp-fly';
    chip.innerHTML = `${I.star}<span>+${amount} XP</span>`;
    document.body.appendChild(chip);
    const cw = chip.offsetWidth, chH = chip.offsetHeight;
    const x0 = fr.left + fr.width - cw - 18, y0 = fr.top + fr.height / 2 - chH / 2;
    const tr = target.getBoundingClientRect();
    const x1 = tr.left + tr.width / 2 - cw / 2, y1 = tr.top + tr.height / 2 - chH / 2;
    const mid = { x: (x0 + x1) / 2 - 80, y: Math.min(y0, y1) - 90 };
    const o = { t: 0 };
    gsap.set(chip, { x: x0, y: y0, scale: .4, autoAlpha: 0 });
    gsap.timeline({ delay, onComplete() {
      chip.remove();
      /* the avatar takes the hit: ring fills, a small bounce and sparks */
      syncLive(document, true);
      gsap.fromTo(target, { scale: 1.18 }, { scale: 1, duration: .9, ease: 'elastic.out(1,.45)' });
      for (let i = 0; i < 9; i++) {
        const sp = document.createElement('i');
        sp.className = 'spark';
        document.body.appendChild(sp);
        const a = (i / 9) * Math.PI * 2, d = 26 + Math.random() * 16;
        gsap.fromTo(sp, { x: tr.left + tr.width / 2 - 3, y: tr.top + tr.height / 2 - 3, scale: 1, autoAlpha: 1 },
          { x: `+=${Math.cos(a) * d}`, y: `+=${Math.sin(a) * d}`, scale: 0, autoAlpha: 0, duration: .7, ease: 'power3.out', onComplete: () => sp.remove() });
      }
      res();
    } })
      .to(chip, { scale: 1, autoAlpha: 1, y: y0 - 16, duration: .45, ease: 'back.out(2.4)' })
      .to(o, { t: 1, duration: .85, ease: 'power2.inOut', onUpdate() {
        const t = o.t, u = 1 - t;
        const yS = y0 - 16;
        gsap.set(chip, { x: u * u * x0 + 2 * u * t * mid.x + t * t * x1, y: u * u * yS + 2 * u * t * mid.y + t * t * y1, scale: 1 - t * .45 });
      } }, '+=.2')
      .to(chip, { autoAlpha: 0, duration: .15 }, '-=.12');
  });
}

const lvlEl = document.createElement('div');
lvlEl.className = 'lvlup';
lvlEl.setAttribute('role', 'dialog');
lvlEl.setAttribute('aria-modal', 'true');
lvlEl.setAttribute('aria-labelledby', 'lvlup-t');
document.body.appendChild(lvlEl);
function levelUp(L) {
  lvlEl.innerHTML = `
    <div class="scrim" data-close></div>
    <div class="box">
      <div class="sky"><img src="assets/aluno-comemora.webp" alt="" width="1100" height="1100"></div>
      <p class="eyebrow">Subiu de nível</p>
      <h2 class="serif" id="lvlup-t">Nível ${L.n}</h2>
      <p>Faltam ${fmtN(L.need - L.xp)} XP pro nível ${L.n + 1}. ${L.n % 10 === 0 ? `Agora tu é <em>${L.title}</em>.` : `Título: ${L.title}.`}</p>
      <button class="btn btn-blue" data-close>Continuar</button>
    </div>`;
  lvlEl.classList.add('on');
  const box = lvlEl.querySelector('.box');
  gsap.timeline()
    .to(lvlEl.querySelector('.scrim'), { opacity: 1, duration: .4 })
    .fromTo(box, { y: 60, scale: .9, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .9, ease: 'expo.out' }, '-=.2')
    .fromTo(box.querySelector('.sky img'), { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'expo.out' }, '-=.6')
    .fromTo(box.querySelectorAll('.eyebrow, h2, p, .btn'), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, stagger: .06, ease: 'expo.out' }, '-=.8');
  const colors = ['#2c71ee', '#12a37c', '#8665e8', '#ef8d34', '#f06879', '#259bb8'];
  if (!REDUCED) for (let i = 0; i < 46; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.background = colors[i % colors.length];
    document.body.appendChild(c);
    gsap.fromTo(c, { x: innerWidth / 2, y: innerHeight / 2 - 60, rotation: 0 },
      { x: innerWidth / 2 + (Math.random() - .5) * 760, y: innerHeight / 2 - 60 + (Math.random() - .7) * 520, rotation: Math.random() * 720,
        duration: 1.4 + Math.random() * .6, ease: 'expo.out', onComplete() { gsap.to(c, { y: '+=200', autoAlpha: 0, duration: 1, ease: 'power1.in', onComplete: () => c.remove() }); } });
  }
  lenis && lenis.stop();
  const close = () => {
    lvlEl.removeEventListener('click', onClick);
    removeEventListener('keydown', onKey);
    gsap.to(box, { y: 30, autoAlpha: 0, duration: .35, ease: 'power2.in' });
    gsap.to(lvlEl.querySelector('.scrim'), { opacity: 0, duration: .4, delay: .1, onComplete() { lvlEl.classList.remove('on'); lenis && lenis.start(); } });
  };
  const onClick = e => { if (e.target.closest('[data-close]')) close(); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  lvlEl.addEventListener('click', onClick);
  addEventListener('keydown', onKey);
  setTimeout(() => lvlEl.querySelector('.btn').focus({ preventScroll: true }), 400);
}

async function reward(events, from) {
  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (!ev || ev.type !== 'xp') continue;
    if (ev.reason && ev.reason.startsWith('Missão')) toast(`${ev.reason} · +${ev.amount} XP`);
    await flyXP(ev.amount, from, i ? .15 : .35);
    if (ev.leveled) { await wait(250); levelUp(ev.after); }
  }
}
Store.on(ev => {
  if (ev.type === 'streak') syncLive(document, true);
  if (ev.type === 'award') reward(ev.events, document.querySelector('[data-clock], .q-wrap, .a-head .avatar'));
  if (ev.type === 'sync' || ev.type === 'day') remount();
  if (ev.type === 'idle') askIdle();
  if (ev.type === 'storage') storageNote(ev.ok);
});

/* another tab changed the data, or the day turned: the page is rebuilt in place, same scroll */
function remount() {
  if (!current || document.querySelector('.idle.on')) return;
  const y = lenis ? lenis.scroll : scrollY;
  unmount();
  mount(current.name);
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
  ScrollTrigger.refresh();
  enter(app, current.ctx, true);
}

/* long pause with a page of study open: the clock stops until the student says so */
const idleEl = document.createElement('div');
idleEl.className = 'idle';
idleEl.setAttribute('role', 'dialog');
idleEl.setAttribute('aria-modal', 'true');
idleEl.setAttribute('aria-labelledby', 'idle-t');
document.body.appendChild(idleEl);
function askIdle() {
  idleEl.innerHTML = `<div class="scrim"></div><div class="box">
    <p class="eyebrow">Tempo pausado</p>
    <h2 class="serif" id="idle-t">Ainda estudando?</h2>
    <p>Faz um tempo que nada muda por aqui, então o relógio parou. O tempo parado não conta como estudo.</p>
    <div class="acts"><button class="btn btn-blue" data-idle="go">Sim, continuar</button><button class="btn btn-dark" data-idle="stop">Pausar</button></div>
  </div>`;
  idleEl.classList.add('on');
  gsap.fromTo(idleEl.querySelector('.box'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: 'expo.out' });
  setTimeout(() => { const b = idleEl.querySelector('.btn'); b && b.focus({ preventScroll: true }); }, 200);
}
idleEl.addEventListener('click', e => {
  const b = e.target.closest('[data-idle]');
  if (!b) return;
  if (b.dataset.idle === 'go') Store.clock.resume(); else { Store.clock.resume(); Store.clock.pause(); }
  idleEl.classList.remove('on');
  toast(b.dataset.idle === 'go' ? 'Tempo voltou a contar' : 'Tempo pausado');
  document.querySelectorAll('[data-pause]').forEach(p => (p.textContent = Store.clock.paused ? (p.closest('.cad-time') ? 'Retomar' : 'Retomar tempo') : (p.closest('.cad-time') ? 'Pausar' : 'Pausar tempo')));
});

/* the browser refused to save: say it, once, and keep it on screen */
const noteEl = document.createElement('div');
noteEl.className = 'save-note';
noteEl.setAttribute('role', 'alert');
document.body.appendChild(noteEl);
function storageNote(ok) {
  noteEl.classList.toggle('on', !ok);
  noteEl.textContent = ok ? '' : 'Este navegador não deixou salvar teu progresso (armazenamento cheio, bloqueado ou janela anônima). O que tu fizer agora fica só nesta aba e pode se perder ao fechar.';
}
if (!Store.canSave) storageNote(false);

/* ═════════════ Router ═════════════ */
let current = null;
const parse = () => { const h = location.hash.replace(/^#\/?/, '').split(/[?#]/)[0]; return ROUTES.includes(h) || (window.Pages[h] && window.Pages[h].rota === true) ? h : ''; };

function mount(name) {
  const P = Pages[name || 'landing'];
  app.innerHTML = P.html();
  document.title = P.title;
  const ctx = makeCtx(name);
  P.mount && P.mount(app, ctx);
  wireChrome(app, ctx);
  prepare(app, ctx);
  current = { name, ctx };
}

function unmount() {
  if (!current) return;
  const { ctx } = current;
  ctx.cleanup.forEach(f => { try { f(); } catch (e) {} });
  ctx.scenes.forEach(s => s.destroy());
  ctx.triggers.forEach(t => t && t.kill());
  ScrollTrigger.getAll().forEach(t => t.kill());
  ctx.splits.forEach(s => s.revert());
  gsap.killTweensOf(app.querySelectorAll('*'));
  app.innerHTML = '';
}

/* between pages there is no curtain: the new page swaps in at once
   (only the first load opens with the torn sky, in boot below) */
function navigate() {
  const name = parse();
  const again = location.hash.includes('?');
  if (again) history.replaceState(null, '', '#/' + name);
  if (current && name === current.name && !again) return;
  closeMenu(true);
  unmount();
  scrollTop();
  mount(name);
  ScrollTrigger.refresh();
  enter(app, current.ctx);
  current.ctx.enterHome && current.ctx.enterHome();
  const focusEl = app.querySelector('h1');
  if (focusEl) { focusEl.setAttribute('tabindex', '-1'); focusEl.focus({ preventScroll: true }); }
}
addEventListener('hashchange', navigate);

/* same-page links just scroll to the top */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const target = a.getAttribute('href').replace(/^#\/?/, '');
  if (current && target === current.name && !a.closest('.menu')) {
    e.preventDefault();
    lenis ? lenis.scrollTo(0, { duration: 1.2 }) : window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* ═════════════ Boot: the sky sheet tears open ═════════════ */
async function boot() {
  setTheme(theme());
  const name = parse();
  history.scrollRestoration = 'manual';
  scrollTop();
  mount(name);
  const mark = veilEl.querySelector('.veil-mark');
  const ld = mark.querySelector('.ld i');
  const t0 = performance.now();
  const tasks = [
    document.fonts ? document.fonts.ready : Promise.resolve(),
    veil.ready,
    ...current.ctx.scenes.map(s => s.loading || Promise.resolve()),
    ...[...app.querySelectorAll('img')].map(im => im.decode()),
  ].map(p => Promise.resolve(p).catch(() => {}));
  let done = 0;
  tasks.forEach(p => p.then(() => { done++; ld.style.transform = `scaleX(${done / tasks.length})`; }));
  gsap.from(mark.children, { autoAlpha: 0, y: 14, duration: .9, stagger: .1, ease: 'expo.out' });
  await Promise.race([Promise.all(tasks), wait(4000)]);
  const elapsed = performance.now() - t0;
  if (elapsed < 900 && !REDUCED) await wait(900 - elapsed);
  if (veil.ok) veil.cover0(theme());
  await new Promise(r => gsap.to(mark, { autoAlpha: 0, y: -14, duration: .45, ease: 'power2.in', onComplete: r }));
  ScrollTrigger.refresh();
  const rev = veil.reveal((ENTER[name] || ENTER.inicio)(1));   /* rotas registradas (rota: true) abrem como o Início */
  setTimeout(() => {
    enter(app, current.ctx);
    current.ctx.enterHome && current.ctx.enterHome();
  }, REDUCED ? 0 : 320);
  await rev;
  mark.remove();
}
boot();

})();
