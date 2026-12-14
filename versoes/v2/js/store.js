/* ═══════════════════════════════════════════════════════════
   Zênite — game state: XP, level, streak, answers, missions.
   Saved in localStorage so progress survives a reload.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const KEY = 'zenite-v2';

const XP_RULES = [
  { id: 'acerto', label: 'Acertar uma questão', xp: 5 },
  { id: 'revisao', label: 'Acertar uma questão que tu tinha errado', xp: 10 },
  { id: 'missao', label: 'Concluir uma missão do dia', xp: 25 },
  { id: 'simulado', label: 'Terminar um simulado', xp: 50 },
  { id: 'prova', label: 'Concluir uma prova completa', xp: 100 },
  { id: 'sequencia', label: 'Estudar mais um dia seguido', xp: 10 },
];
const XP = Object.fromEntries(XP_RULES.map(r => [r.id, r.xp]));

/* XP needed to go from level n to n + 1 */
const need = n => 210 + 20 * n;
/* total XP earned to reach the start of level n */
const base = n => { let t = 0; for (let i = 1; i < n; i++) t += need(i); return t; };
const TITLES = [[30, 'Zênite'], [20, 'Constelação'], [10, 'Cometa'], [1, 'Aurora']];
const title = n => TITLES.find(([min]) => n >= min)[1];

const MISSIONS = [
  { id: 'ufrgs', label: 'Questões UFRGS', goal: 20, unit: '' },
  { id: 'pucrs', label: 'Questões PUCRS', goal: 10, unit: '' },
  { id: 'foco', label: 'Tempo de foco', goal: 180, unit: 'min' },
  { id: 'erros', label: 'Erros revisados', goal: 5, unit: '' },
];

const fresh = () => ({
  v: 2,
  total: base(24) + 530,          /* level 24, 530 of 690 */
  today: 60, dailyGoal: 225,
  streak: 27, best: 27,
  run: 1,                         /* correct answers in a row */
  answers: {},                    /* question id -> option index */
  lang: 'es',                     /* foreign language: 'es' | 'en' */
  focus: null,                    /* exam being solved from the Provas page */
  filt: null,                     /* last filters on the Questões page */
  cur: null,                      /* question id on screen */
  examsDone: {},                  /* exams already paid with XP */
  missions: { ufrgs: 8, pucrs: 3, foco: 70, erros: 0 },
  done: {},                       /* missions already paid */
  badges: ['primeira', 'dez', 'cem-bio'],
});

let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (S && S.v === 1) {             /* keep XP and streak from the demo bank, drop its answers */
  const f = fresh();
  S = Object.assign(f, { total: S.total, today: S.today, streak: S.streak, best: S.best, missions: S.missions, done: S.done, badges: S.badges });
}
if (!S || S.v !== 2) S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const subs = new Set();
const emit = ev => subs.forEach(fn => { try { fn(ev); } catch (e) { console.error(e); } });

function level(total = S.total) {
  let n = 1, rest = total;
  while (rest >= need(n)) { rest -= need(n); n++; }
  return { n, xp: rest, need: need(n), pct: rest / need(n), title: title(n) };
}

function gain(amount, reason) {
  const before = level();
  S.total += amount;
  S.today += amount;
  save();
  const after = level();
  const ev = { type: 'xp', amount, reason, before, after, leveled: after.n > before.n };
  emit(ev);
  return ev;
}

function bumpMission(id, by = 1) {
  const m = MISSIONS.find(x => x.id === id);
  if (!m) return null;
  S.missions[id] = Math.min(m.goal, (S.missions[id] || 0) + by);
  save();
  if (S.missions[id] >= m.goal && !S.done[id]) {
    S.done[id] = true;
    save();
    return gain(XP.missao, `Missão concluída: ${m.label}`);
  }
  emit({ type: 'mission', id });
  return null;
}

/* ── question bank helpers ── */
const B = () => window.ZBank || { provas: [], textos: {}, questoes: [] };
const byId = id => B().questoes.find(q => q.id === id);
/* questions of an exam for the chosen foreign language, in exam order */
const examQs = (eid, lang = S.lang) => B().questoes.filter(q => q.prova === eid && (!q.lingua || q.lingua === lang));
function examProgress(eid) {
  const qs = examQs(eid);
  const done = qs.filter(q => S.answers[q.id] !== undefined);
  return { total: qs.length, answered: done.length, right: done.filter(q => S.answers[q.id] === q.resposta).length, p: qs.length ? done.length / qs.length : 0 };
}

/* answer question q with option i; returns what happened */
function answer(q, i) {
  const ok = i === q.resposta;
  const wasWrong = S.answers[q.id] !== undefined && S.answers[q.id] !== q.resposta;
  S.answers[q.id] = i;
  S.run = ok ? S.run + 1 : 0;
  save();
  const events = [];
  if (ok) events.push(gain(wasWrong ? XP.revisao : XP.acerto, wasWrong ? 'Acerto numa questão que tu tinha errado' : 'Acerto'));
  const m = bumpMission(q.vest === 'UFRGS' ? 'ufrgs' : 'pucrs');
  if (m) events.push(m);
  const ex = examProgress(q.prova);
  if (ex.answered === ex.total && !S.examsDone[q.prova]) {
    S.examsDone[q.prova] = true;
    save();
    const e = B().provas.find(x => x.id === q.prova);
    events.push(gain(XP.prova, `Prova concluída: ${e ? e.titulo : q.prova}`));
  }
  return { ok, run: S.run, events };
}

function stats(list) {
  const qs = (list || B().questoes).filter(q => S.answers[q.id] !== undefined);
  const right = qs.filter(q => S.answers[q.id] === q.resposta).length;
  return { answered: qs.length, right, wrong: qs.length - right };
}

function reset() { S = fresh(); save(); emit({ type: 'reset' }); }

window.Store = {
  XP_RULES, XP, MISSIONS, need, base, title, TITLES,
  get state() { return S; },
  level, gain, answer, bumpMission, stats, reset, byId, examQs, examProgress,
  set(k, v) { S[k] = v; save(); },
  setCur(id) { S.cur = id; save(); },
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
};
})();
