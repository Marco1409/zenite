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
  real: 1,                        /* everything below counts real use only */
  total: 0,                       /* XP earned since the start */
  today: 0, dailyGoal: 225, todayKey: null,
  streak: 0, best: 0, lastDay: null, /* days in a row with at least one answer */
  run: 0, bestRun: 0,             /* correct answers in a row */
  answers: {},                    /* question id -> option index */
  lang: 'es',                     /* foreign language: 'es' | 'en' | 'de' */
  focus: null,                    /* exam being solved from the Provas page */
  filt: null,                     /* last filters on the Questões page */
  cur: null,                      /* question id on screen */
  examsDone: {},                  /* exams already paid with XP */
  days: {},                       /* 'YYYY-MM-DD' -> { ufrgs: [done, right], pucrs: [...] } */
  sims: {},                       /* exam id -> simulado in the caderno: marks, time, result */
  simId: null,                    /* caderno open on the Simulados page */
  missions: { ufrgs: 0, pucrs: 0, foco: 0, erros: 0 },
  done: {},                       /* missions already paid today */
});

let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (S && S.v === 1) {             /* keep XP and streak from the demo bank, drop its answers */
  const f = fresh();
  S = Object.assign(f, { total: S.total, today: S.today, streak: S.streak, best: S.best, missions: S.missions, done: S.done, badges: S.badges });
}
if (!S || S.v !== 2) S = fresh();
/* the demo numbers (level 24, 27-day streak, missions, badges) go; answers, exams and simulados stay */
if (!S.real) {
  const f = fresh();
  ['real', 'total', 'today', 'todayKey', 'streak', 'best', 'lastDay', 'run', 'bestRun', 'missions', 'done'].forEach(k => (S[k] = f[k]));
  delete S.badges;
}
if (!S.sims) S.sims = {};
if (!S.days) S.days = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const dk = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dk(d); };
/* a new day: XP of the day and the missions start over; a missed day breaks the streak */
function rollDay() {
  const k = dk();
  if (S.todayKey !== k) { S.todayKey = k; S.today = 0; S.missions = { ufrgs: 0, pucrs: 0, foco: 0, erros: 0 }; S.done = {}; }
  if (S.lastDay && S.lastDay !== k && S.lastDay !== yesterday()) S.streak = 0;
  save();
}
rollDay();

const subs = new Set();
const emit = ev => subs.forEach(fn => { try { fn(ev); } catch (e) { console.error(e); } });

function level(total = S.total) {
  let n = 1, rest = total;
  while (rest >= need(n)) { rest -= need(n); n++; }
  return { n, xp: rest, need: need(n), pct: rest / need(n), title: title(n) };
}

function gain(amount, reason) {
  rollDay();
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
/* an annulled question counts as right whatever was marked */
const isRight = (q, a) => a !== undefined && (q.anulada || a === q.resposta);
const byId = id => B().questoes.find(q => q.id === id);
/* questions of an exam for the chosen foreign language, in exam order */
/* the foreign language used for an exam: the chosen one, or the one its caderno has */
function langFor(eid) {
  const e = B().provas.find(x => x.id === eid), ls = (e && e.linguas) || [];
  return ls.includes(S.lang) ? S.lang : ls[0] || null;
}
const examQs = (eid, lang = langFor(eid)) => B().questoes.filter(q => q.prova === eid && (!q.lingua || q.lingua === lang));
function examProgress(eid) {
  const qs = examQs(eid);
  const done = qs.filter(q => S.answers[q.id] !== undefined);
  return { total: qs.length, answered: done.length, right: done.filter(q => isRight(q, S.answers[q.id])).length, p: qs.length ? done.length / qs.length : 0 };
}

/* answer question q with option i; returns what happened */
function answer(q, i) {
  const ok = isRight(q, i);
  const wasWrong = S.answers[q.id] !== undefined && !isRight(q, S.answers[q.id]);
  S.answers[q.id] = i;
  S.run = ok ? S.run + 1 : 0;
  S.bestRun = Math.max(S.bestRun || 0, S.run);
  save();
  logDay(q.vest, 1, ok ? 1 : 0);
  const events = [];
  const sq = studied();
  if (sq) events.push(sq);
  if (ok && wasWrong) { const me = bumpMission('erros'); if (me) events.push(me); }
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

/* ── simulado in the caderno: marks are free until the exam is handed in ── */
const sim = eid => S.sims[eid] || (S.sims[eid] = { marks: {}, time: 0, done: false });
function mark(eid, qid, i) {
  const m = sim(eid);
  if (m.done) return m;
  if (i === null || m.marks[qid] === i) delete m.marks[qid]; else m.marks[qid] = i;
  save();
  return m;
}
function finishSim(eid) {
  const m = sim(eid), qs = examQs(eid), e = B().provas.find(x => x.id === eid);
  if (m.done) return { events: [] };
  let right = 0, fresh = 0, answered = 0;
  qs.forEach(q => {
    const a = m.marks[q.id];
    if (a === undefined) return;
    answered++;
    const was = isRight(q, S.answers[q.id]);
    if (isRight(q, a)) { right++; if (!was) fresh++; }
    S.answers[q.id] = a;
  });
  Object.assign(m, { done: true, right, answered, total: qs.length, at: Date.now() });
  save();
  if (answered) logDay(e ? e.vestibular : 'PUCRS', answered, right);
  const events = [];
  if (answered) { const sq = studied(); if (sq) events.push(sq); }
  /* XP only for questions that were not right in the bank already */
  if (fresh) events.push(gain(fresh * XP.acerto, `Simulado: ${fresh} ${fresh === 1 ? 'acerto' : 'acertos'}`));
  if (answered) { const mi = bumpMission(e && e.vestibular === 'UFRGS' ? 'ufrgs' : 'pucrs', answered); if (mi) events.push(mi); }
  const ex = examProgress(eid);
  if (ex.answered === ex.total && !S.examsDone[eid]) {
    S.examsDone[eid] = true;
    save();
    events.push(gain(XP.prova, `Prova concluída: ${e ? e.titulo : eid}`));
  }
  return { right, answered, total: qs.length, events };
}
function resetSim(eid) { S.sims[eid] = { marks: {}, time: 0, done: false }; save(); return S.sims[eid]; }

const dayKey = dk;
/* studying today keeps (or starts) the streak; returns the XP event of a new day in a row */
function studied() {
  rollDay();
  const k = dk();
  if (S.lastDay === k) return null;
  const cont = S.lastDay === yesterday();
  S.streak = cont ? S.streak + 1 : 1;
  S.best = Math.max(S.best, S.streak);
  S.lastDay = k;
  save();
  emit({ type: 'streak' });
  return cont ? gain(XP.sequencia, `Sequência de ${S.streak} dias`) : null;
}
function logDay(vest, n, right) {
  const k = dayKey(), v = vest === 'UFRGS' ? 'ufrgs' : 'pucrs';
  const d = S.days[k] || (S.days[k] = { ufrgs: [0, 0], pucrs: [0, 0] });
  d[v][0] += n; d[v][1] += right;
  save();
}

function stats(list) {
  const qs = (list || B().questoes).filter(q => S.answers[q.id] !== undefined);
  const right = qs.filter(q => isRight(q, S.answers[q.id])).length;
  return { answered: qs.length, right, wrong: qs.length - right };
}

function reset() { S = fresh(); save(); emit({ type: 'reset' }); }

window.Store = {
  XP_RULES, XP, MISSIONS, need, base, title, TITLES,
  get state() { return S; },
  level, gain, answer, bumpMission, stats, reset, byId, isRight, langFor, examQs, examProgress, dayKey, sim, mark, finishSim, resetSim, save,
  set(k, v) { S[k] = v; save(); },
  setCur(id) { S.cur = id; save(); },
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
};
})();
