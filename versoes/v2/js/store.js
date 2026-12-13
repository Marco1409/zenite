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
  v: 1,
  total: base(24) + 530,          /* level 24, 530 of 690 */
  today: 60, dailyGoal: 225,
  streak: 27, best: 27,
  run: 1,                         /* correct answers in a row */
  answers: Object.assign({}, window.ZData.START_ANSWERS),
  cur: 5,
  missions: { ufrgs: 8, pucrs: 3, foco: 70, erros: 0 },
  done: {},                       /* missions already paid */
  badges: ['primeira', 'dez', 'cem-bio'],
});

let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 1) S = fresh();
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

/* answer question n (1-based) with option i; returns what happened */
function answer(n, i) {
  const q = window.ZData.Q[n - 1];
  const ok = i === q.ans;
  S.answers[n] = i;
  S.run = ok ? S.run + 1 : 0;
  save();
  const vest = q.tag.startsWith('UFRGS') ? 'ufrgs' : 'pucrs';
  const events = [];
  if (ok) events.push(gain(XP.acerto, 'Acerto'));
  const m = bumpMission(vest);
  if (m) events.push(m);
  return { ok, run: S.run, events };
}

function stats() {
  const Q = window.ZData.Q;
  const ids = Object.keys(S.answers).map(Number);
  const right = ids.filter(n => S.answers[n] === Q[n - 1].ans).length;
  return { answered: ids.length, right, wrong: ids.length - right };
}

function reset() { S = fresh(); save(); emit({ type: 'reset' }); }

window.Store = {
  XP_RULES, XP, MISSIONS, need, base, title, TITLES,
  get state() { return S; },
  level, gain, answer, bumpMission, stats, reset,
  setCur(n) { S.cur = n; save(); },
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
};
})();
