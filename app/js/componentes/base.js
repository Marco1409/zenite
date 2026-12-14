/* ═══════════════════════════════════════════════════════════
   Zênite — componentes e utilitários compartilhados (ícones, cabeçalho, rodapé, cartões, barras, textos das questões, relógio)
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z = window.Z || {};

const Store = window.Store;

const dark = () => document.documentElement.dataset.theme === 'dark';
const IMG = {
  sky: () => dark() ? 'assets/ceu-noite.webp' : 'assets/ceu.webp',
  skyLight: 'assets/ceu.webp',
  athena: () => dark() ? 'assets/atena-noite.webp' : 'assets/atena.webp',
  stars: 'assets/noite.webp',
  pensando: 'assets/aluno-pensando.webp',
  lendo: 'assets/aluno-lendo.webp',
  comemora: 'assets/aluno-comemora.webp',
  avatar: 'assets/avatar.webp',
};

/* ── icons ── */
const ARR = '<svg class="arr" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h17M12.5 1.5L18 7l-5.5 5.5"/></svg>';
const NE = '<svg class="ne" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 12.5l9-9M5.5 3.5h7v7"/></svg>';
const GLYPH = '<svg class="glyph" viewBox="0 0 24 22" aria-hidden="true"><path d="M2 21L12 2.6 22 21"/><circle cx="12" cy="15.6" r="2.2"/></svg>';
const CHECK = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.2 3L12 3.5"/></svg>';
const CHEV = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.8l5 5 5-5"/></svg>';
const SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M15.6 15.6L21 21"/></svg>';
const SORT = '<svg viewBox="0 0 11 14" aria-hidden="true"><path d="M5.5 1v12M1.5 9l4 4 4-4"/></svg>';
const MOON = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6z" stroke="none"/></svg>';
const SUN = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" stroke="none"/><path fill="none" d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7"/></svg>';
const I = {
  bars: '<svg viewBox="0 0 24 24"><path d="M6 20v-6M12 20V9M18 20V4"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16.2 9.5"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.1 0-3.6 3-5.6 3.6-9.4 2.6 1.6 4 3.9 4.2 6.2 1-.7 1.6-1.8 1.8-3.1 1.9 1.6 3.4 3.9 3.4 6.4 0 3.5-2.6 6-6.5 6z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z"/></svg>',
  medal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M8.6 13l-1.6 8 5-2.6 5 2.6-1.6-8"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
  comet: '<svg viewBox="0 0 24 24"><circle cx="16" cy="8" r="3.2"/><path d="M13.6 10.4L4 20M11 7.5L5 13.5M16.5 13l-4 4"/></svg>',
  const: '<svg viewBox="0 0 24 24"><circle cx="5" cy="17" r="1.4"/><circle cx="10" cy="9" r="1.4"/><circle cx="16" cy="13" r="1.4"/><circle cx="19" cy="5" r="1.4"/><path d="M6 16l3.2-5.8M11.2 9.8l3.6 2.4M16.8 11.8l1.6-5.4"/></svg>',
  apex: '<svg viewBox="0 0 24 24"><path d="M3 20L12 4l9 16"/><circle cx="12" cy="14.5" r="2"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
};
const SEP = '<span class="sep">/</span>';
const NAV = [['inicio', 'Início'], ['questoes', 'Questões'], ['provas', 'Provas'], ['simulados', 'Simulados'], ['desempenho', 'Desempenho'], ['revisao', 'Revisão']];
const pct = x => Math.round(x * 100);
const fmt = n => n.toLocaleString('pt-BR');
const dias = n => `${n} ${n === 1 ? 'dia' : 'dias'}`;

const themeBtn = () => `<button class="theme-btn" data-theme-toggle aria-label="${dark() ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'}"><span class="ic">${MOON}${SUN}</span><span class="tlabel">${dark() ? 'Modo claro' : 'Modo escuro'}</span></button>`;

function avatar(active) {
  const L = Store.level();
  return `<a href="#/perfil" class="avatar${active ? ' on' : ''}" aria-label="Teu perfil, nível ${L.n}" title="Nível ${L.n} · ${L.xp} de ${L.need} XP">
    <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="trk" cx="24" cy="24" r="22.4"/><circle class="val" cx="24" cy="24" r="22.4" pathLength="100" stroke-dasharray="${(L.pct * 100).toFixed(1)} 100" data-live="ring"/></svg>
    <img src="${IMG.avatar}" alt="" width="240" height="240"><span class="lvl" data-live="lvl">${L.n}</span></a>`;
}

function appHeader(active) {
  return `
  <header class="a-head" data-head>
    <div class="a-head-in">
      <a href="#/" class="logo a-logo" aria-label="Zênite, página inicial">${GLYPH}<span>Zênite</span></a>
      <nav class="a-nav" aria-label="Principal">
        <i class="a-nav-pill" aria-hidden="true"></i>
        ${NAV.map(([id, l]) => `<a href="#/${id}"${id === active ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('')}
      </nav>
      <div class="a-right">
        ${themeBtn()}
        <span class="divider" aria-hidden="true"></span>
        <span class="streak" title="Dias seguidos estudando"><i class="dot"></i><span data-live="streak">${dias(Store.state.streak)}</span></span>
        ${window.Conta && !window.Conta.logado() && active !== 'conta' ? '<a href="#/conta" class="a-login">Entrar</a>' : ''}
        ${avatar(active === 'perfil')}
        <button class="menu-btn a-menu-btn" data-menu aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div>
  </header>`;
}

const appFoot = () => `
  <footer class="a-foot"><div class="wrap">
    <a href="#/" class="serif foot-logo">Zênite</a>
    <span>Banco de questões<i>/</i>UFRGS e PUCRS<i>/</i><a href="#/conta" class="foot-conta">${window.Conta && window.Conta.conta() ? 'Tua conta' : 'Entrar'}</a></span>
  </div></footer>`;

const statCard = (tone, k, icon, v, s, o = {}) => `
  <div class="stat t-${tone}" data-a>
    <p class="stat-k">${k}${I[icon]}</p>
    <p class="stat-v${o.word ? ' word' : ''}"${o.count !== undefined ? ` data-count="${o.count}" data-suffix="${o.suffix || ''}"` : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.live ? ` data-live="${o.live}"` : ''}>${v}</p>
    <p class="stat-s"${o.ks ? ` data-k="${o.ks}"` : ''}${o.lives ? ` data-live="${o.lives}"` : ''}>${s}</p>
    ${o.mini !== undefined ? `<div class="mini"><i style="--v:${o.mini}" data-live="mini"></i></div>` : ''}
  </div>`;

const bar = (v, cls = '') => `<div class="bar ${cls}"><i style="--v:${v}"></i></div>`;

const today = new Date();
const dateLong = today.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', '');
const greet = (() => { const h = today.getHours(); return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; })();
const monthName = today.toLocaleDateString('pt-BR', { month: 'long' });
const periodText = `1º a ${today.getDate()} de ${monthName} de ${today.getFullYear()}`;

function missionText(m, v) {
  if (m.unit === 'min') { const f = x => `${Math.floor(x / 60)}h${x % 60 ? String(x % 60).padStart(2, '0') : ''}`; return `${f(v)} / ${f(m.goal)}`; }
  return `${v} / ${m.goal}`;
}
const missionsHTML = (anim = true) => Store.MISSIONS.map((m, i) => {
  const v = Store.state.missions[m.id] || 0;
  const tone = ['blue', 'orange', 'purple', 'green'][i];
  return `<div class="mission${v >= m.goal ? ' done' : ''}"${anim ? ' data-a' : ''} data-m="${m.id}"><div class="row"><b>${m.label}</b><span data-live="m-${m.id}">${missionText(m, v)}</span></div>${bar(v / m.goal, 't-' + tone)}</div>`;
}).join('');

const Pages = {};


/* ═════════════════════════ Questões ═════════════════════════ */
const LETTERS = 'ABCDE';
const NUM_WORD = ['', 'Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez', 'Onze', 'Doze', 'Treze', 'Catorze', 'Quinze', 'Dezesseis', 'Dezessete', 'Dezoito', 'Dezenove', 'Vinte'];
const runWord = n => n > 20 ? `${n} acertos seguidos!` : `${NUM_WORD[n]} acertos seguidos!`;

/* ── the real bank (provas/banco.js) ── */
const BANK = window.ZBank || { provas: [], textos: {}, questoes: [] };
const MAT_ORDER = ['Português', 'Literatura', 'Espanhol', 'Inglês', 'Alemão', 'Matemática', 'Física', 'Química', 'Biologia', 'História', 'Geografia'];
const bankMats = () => MAT_ORDER.filter(m => BANK.questoes.some(q => q.materia === m));
const bankConts = m => [...new Set(BANK.questoes.filter(q => m === 'all' || q.materia === m).map(q => q.conteudo))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
const YEARS = BANK.questoes.length ? [Math.min(...BANK.questoes.map(q => q.ano)), Math.max(...BANK.questoes.map(q => q.ano))] : [today.getFullYear(), today.getFullYear()];
const examOf = id => BANK.provas.find(e => e.id === id);
const examName = e => `${e.vestibular} ${e.ano}`;
const LANG_NAME = { es: 'Espanhol', en: 'Inglês', de: 'Alemão' };
const LANGS = [...new Set(BANK.provas.flatMap(e => e.linguas || []))].sort((a, b) => Object.keys(LANG_NAME).indexOf(a) - Object.keys(LANG_NAME).indexOf(b));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = s => String(s).replace(/<[^>]+>/g, ' ');
const norm = s => plain(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const qText = q => norm(q.enunciado.map(b => b.x || (b.l || []).join(' ')).join(' ') + ' ' + q.alternativas.join(' '));

/* one statement paragraph: items like "I." or "( )" go on their own line */
const parHTML = x => x.split('\n').map(l => `<p>${l}</p>`).join('');
function blockHTML(b) {
  if (b.t === 'p') return `<div class="q-par">${parHTML(b.x)}</div>`;
  if (b.t === 'html') return `<div class="q-html">${b.x}</div>`;
  if (b.t === 'img') return `<figure class="q-fig"><img src="${b.src}" alt="" loading="lazy">${b.cap ? `<figcaption>${b.cap}</figcaption>` : ''}</figure>`;
  if (b.t === 'q') return `<blockquote class="q-quote">${b.title ? `<b>${b.title}</b>` : ''}${b.l.map(l => `<p>${l}</p>`).join('')}${b.src ? `<cite>${b.src}</cite>` : ''}</blockquote>`;
  return '';
}
function textHTML(t, open) {
  const n2 = i => String(i + 1).padStart(2, '0');
  return `<section class="q-text${open ? ' open' : ''}" data-text>
    <button class="q-text-h" data-text-toggle aria-expanded="${open}"><span class="eyebrow">${t.label}</span><b>${t.title || (t.lang ? LANG_NAME[t.lang] : 'Texto de apoio')}</b>${CHEV}</button>
    <div class="q-text-b" data-lenis-prevent>
      ${t.intro ? `<p class="q-text-intro">${t.intro}</p>` : ''}
      ${t.author ? `<p class="q-text-by">${t.author}</p>` : ''}
      ${t.img ? `<img src="${t.img}" alt="" loading="lazy">` : ''}
      <ol class="q-lines${t.numbered ? '' : t.verse ? ' verse' : ' prose'}">${t.lines.map((l, i) => `<li>${t.numbered ? `<i>${n2(i)}</i>` : ''}<span>${l}</span></li>`).join('')}</ol>
      ${t.nota ? `<p class="q-text-note">${t.nota}</p>` : ''}
      ${t.src ? `<cite>${t.src}</cite>` : ''}
    </div>
  </section>`;
}


const pad2 = n => String(n).padStart(2, '0');
const clock = s => `${Math.floor(s / 3600)}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`;
const DOWN = '<svg class="dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5L8 11.5l4-4M2.5 14h11"/></svg>';
/* "01 a 07 e 15" */
const ranges = ns => {
  const out = [];
  ns.forEach(n => { const r = out[out.length - 1]; if (r && n === r[1] + 1) r[1] = n; else out.push([n, n]); });
  const t = out.map(([a, b]) => a === b ? pad2(a) : `${pad2(a)} a ${pad2(b)}`);
  return t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0];
};

window.Pages = Pages;
window.ZIcons = { ARR, NE, GLYPH, CHECK, MOON, SUN, NAV, I, themeBtn };

Object.assign(Z, {
  Store, dark, IMG, ARR, NE, GLYPH, CHECK, CHEV, SEARCH, SORT, MOON, SUN,
  I, SEP, NAV, pct, fmt, dias, themeBtn, avatar, appHeader, appFoot,
  statCard, bar, today, dateLong, greet, monthName, periodText,
  missionText, missionsHTML, Pages, LETTERS, NUM_WORD, runWord, BANK,
  MAT_ORDER, bankMats, bankConts, YEARS, examOf, examName, LANG_NAME,
  LANGS, esc, plain, norm, qText, parHTML, blockHTML, textHTML, pad2,
  clock, DOWN, ranges
});
})();
