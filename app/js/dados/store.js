/* ═══════════════════════════════════════════════════════════
   Zênite — the one data layer.

   What is saved (localStorage, per profile, key zenite:v3:<id>):
     attempts   every confirmed answer, never edited or removed
     sessions   study sessions: which questions, where it stopped,
                the answer picked but not confirmed yet
     xp         every XP grant, each with a unique ref (no repeats)
     study      seconds of real study per day
     sims       simulados in the caderno (marks until handed in)
     saved      questions saved for review

   Everything else (level, streak, rates, missions, weekly goals,
   badges, reviews, exam progress) is worked out from those lists,
   so a number on one page can never disagree with another page.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

/* ── rules ── */
const XP_RULES = [
  { id: 'acerto', label: 'Acertar uma questão pela primeira vez', xp: 5 },
  { id: 'revisao', label: 'Acertar uma questão que tu tinha errado', xp: 10 },
  { id: 'missao', label: 'Concluir uma missão do dia', xp: 25 },
  { id: 'simulado', label: 'Entregar um simulado com metade ou mais respondida', xp: 50 },
  { id: 'prova', label: 'Concluir uma prova completa', xp: 100 },
  { id: 'sequencia', label: 'Estudar mais um dia seguido', xp: 10 },
];
const XP = Object.fromEntries(XP_RULES.map(r => [r.id, r.xp]));
const need = n => 210 + 20 * n;
const base = n => { let t = 0; for (let i = 1; i < n; i++) t += need(i); return t; };
const TITLES = [[30, 'Zênite'], [20, 'Constelação'], [10, 'Cometa'], [1, 'Aurora']];
const title = n => TITLES.find(([min]) => n >= min)[1];

const MISSIONS = [
  { id: 'ufrgs', label: 'Questões UFRGS', goal: 20, unit: '' },
  { id: 'pucrs', label: 'Questões PUCRS', goal: 10, unit: '' },
  { id: 'foco', label: 'Tempo de foco', goal: 180, unit: 'min' },
  { id: 'erros', label: 'Erros revisados', goal: 5, unit: '' },
];
const WEEK_GOALS = [
  { id: 'questoes', label: 'Questões resolvidas', goal: 200 },
  { id: 'simulados', label: 'Simulados entregues', goal: 2 },
  { id: 'provas', label: 'Provas completas', goal: 1 },
  { id: 'foco', label: 'Horas de foco', goal: 900, unit: 'min' },
];
const WEEK_DAYS = 6;
const IDLE_MS = 5 * 60 * 1000;

/* ── days in the student's time zone (default: São Paulo) ── */
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo'; } catch (e) { return 'America/Sao_Paulo'; } })();
let DF;
try { DF = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }); }
catch (e) { DF = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }); }
const dk = (d = new Date()) => {
  const p = Object.fromEntries(DF.formatToParts(d instanceof Date ? d : new Date(d)).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
};
const kDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
const addDays = (k, n) => { const t = kDate(k); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const weekStart = k => addDays(k, -((kDate(k).getUTCDay() + 6) % 7)); /* Monday */

/* ── storage: localStorage, or memory when the browser does not allow it ── */
const PKEY = 'zenite:perfis', LEGACY = 'zenite-v2', LOCK = 'zenite:relogio';
const dataKey = id => `zenite:v3:${id}`;
let LS = null;
try { LS = window.localStorage; LS.setItem('zenite:t', '1'); LS.removeItem('zenite:t'); } catch (e) { LS = null; }
const mem = {};
let canSave = !!LS;
const parse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
const rd = k => { try { return LS ? LS.getItem(k) : (k in mem ? mem[k] : null); } catch (e) { return null; } };
function wr(k, v) {
  if (!LS) { mem[k] = v; return false; }
  try { LS.setItem(k, v); if (!canSave) { canSave = true; emit({ type: 'storage', ok: true }); } return true; }
  catch (e) { mem[k] = v; if (canSave) { canSave = false; emit({ type: 'storage', ok: false }); } return false; }
}

const subs = new Set();
const emit = ev => subs.forEach(fn => { try { fn(ev); } catch (e) { console.error(e); } });

/* ── profile ── */
let P = parse(rd(PKEY));
if (!P || !P.perfis) {
  P = { atual: 'local', perfis: { local: { id: 'local', nome: 'Marco Antonio', curso: 'Medicina', criado: Date.now() } } };
  wr(PKEY, JSON.stringify(P));
}
const pid = P.perfis[P.atual] ? P.atual : Object.keys(P.perfis)[0];

/* ── bank helpers ── */
const B = () => window.ZBank || { provas: [], textos: {}, questoes: [] };
let QIDX = null;
const byId = id => { if (!QIDX) QIDX = new Map(B().questoes.map(q => [q.id, q])); return QIDX.get(id); };
const examOf = id => B().provas.find(e => e.id === id);
const isRight = (q, a) => a !== undefined && a !== null && (q.anulada || a === q.resposta);

let seq = 0;
const uid = p => `${p}${Date.now().toString(36)}${(++seq).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

const fresh = () => ({
  v: 3, perfil: pid, criado: Date.now(),
  attempts: [], sessions: {}, activeSid: null, xp: [], study: {}, saved: {}, sims: {}, simId: null,
  lang: 'es', srs: {}, legado: null, ext: {},
});

/* one attempt carries everything about the question at the time it was answered */
function mkAttempt(q, pick, o) {
  const at = o.at || Date.now();
  return {
    id: uid('a'), qid: q.id, sid: o.sid || null, origem: o.origem || 'banco', at, day: o.day || dk(at),
    ms: o.ms || null, pick, gab: q.anulada ? null : q.resposta, ok: isRight(q, pick), first: !!o.first, prev: o.prev || null,
    vest: q.vest, prova: q.prova, ano: q.ano, mat: q.materia, cont: q.conteudo, sub: q.sub || null, dif: q.dif, lingua: q.lingua || null,
    legado: !!o.legado,
    ...(o.extra && typeof o.extra === 'object' ? { extra: JSON.parse(JSON.stringify(o.extra)) } : {}),
  };
}

/* ── migration from the earlier format (zenite-v2). The old key is kept untouched as a backup. ── */
function migrate(old) {
  const D = fresh();
  if (!old || typeof old !== 'object') return D;
  const today = dk();
  const oldDays = Object.keys(old.days || {}).sort();
  const lastDay = oldDays[oldDays.length - 1] || old.lastDay || today;
  const answers = old.answers || {};
  let orphans = 0;
  Object.entries(answers).forEach(([qid, pick]) => {
    const q = byId(qid);
    if (!q) { orphans++; return; }
    D.attempts.push(mkAttempt(q, pick, { origem: 'legado', sid: null, at: kDate(lastDay).getTime(), day: lastDay, first: true, legado: true }));
  });
  const total = Math.max(0, old.total || 0), todayXP = old.todayKey === today ? Math.max(0, old.today || 0) : 0;
  if (total - todayXP > 0) D.xp.push({ at: Date.now(), day: old.lastDay || lastDay, amount: total - todayXP, reason: 'XP de antes da atualização', ref: 'legado' });
  if (todayXP > 0) D.xp.push({ at: Date.now(), day: today, amount: Math.min(todayXP, total), reason: 'XP de hoje antes da atualização', ref: 'legado:hoje' });
  if (old.todayKey === today) Object.keys(old.done || {}).forEach(m => D.xp.push({ at: Date.now(), day: today, amount: 0, reason: 'Missão já paga', ref: `missao:${m}:${today}` }));
  Object.keys(old.examsDone || {}).forEach(e => D.xp.push({ at: Date.now(), day: today, amount: 0, reason: 'Prova já paga', ref: `prova:${e}` }));
  /* days studied before, so the streak carries over */
  const days = new Set(oldDays);
  if (old.lastDay && old.streak > 0) for (let i = 0; i < old.streak; i++) days.add(addDays(old.lastDay, -i));
  D.legado = { de: LEGACY, em: Date.now(), dias: [...days].sort(), recorde: old.best || 0, melhorSequenciaAcertos: old.bestRun || 0, provas: Object.keys(old.examsDone || {}), respostas: D.attempts.length, semQuestao: orphans };
  D.sims = old.sims || {};
  D.simId = old.simId || null;
  D.lang = old.lang || 'es';
  D.saved = Object.fromEntries(Object.entries(old.saved || {}).filter(([, v]) => v).map(([k]) => [k, Date.now()]));
  /* the free bank keeps its filters and shows what was answered */
  const livre = newSession({ kind: 'livre', key: 'livre', title: 'Banco livre', filt: old.filt || null }, D);
  D.attempts.forEach(a => (livre.picks[a.qid] = a.id));
  if (old.cur) livre.curId = old.cur;
  /* exams started before: a prova session with what was answered */
  B().provas.forEach(e => {
    const qs = examQs(e.id, langFor(e.id, D.lang));
    const got = qs.filter(q => answers[q.id] !== undefined);
    if (!got.length) return;
    const s = newSession({ kind: 'prova', key: `prova:${e.id}`, title: e.titulo, eid: e.id, qids: qs.map(q => q.id) }, D);
    got.forEach(q => (s.picks[q.id] = D.attempts.find(a => a.qid === q.id).id));
    if (got.length === qs.length) { s.status = 'concluida'; s.ended = Date.now(); }
  });
  D.activeSid = old.focus && D.sessions[Object.keys(D.sessions).find(k => D.sessions[k].key === `prova:${old.focus}`)] ? Object.keys(D.sessions).find(k => D.sessions[k].key === `prova:${old.focus}`) : livre.id;
  return D;
}

/* ── load ── */
let D = parse(rd(dataKey(pid)));
if (!D || D.v !== 3) {
  try { D = migrate(parse(rd(LEGACY))); }
  catch (e) { console.error('Zênite: migração falhou; os dados antigos ficam intactos em ' + LEGACY, e); D = fresh(); D.migracaoFalhou = String(e); }
  wr(dataKey(pid), JSON.stringify(D));
}
['attempts', 'xp'].forEach(k => Array.isArray(D[k]) || (D[k] = []));
['sessions', 'study', 'saved', 'savedOff', 'sims', 'srs', 'ext'].forEach(k => (D[k] && typeof D[k] === 'object') || (D[k] = {}));

let dirty = false;
function persist() { dirty = false; D.mod = Date.now(); const r = wr(dataKey(pid), JSON.stringify(D)); emit({ type: 'save' }); return r; }
const later = () => { dirty = true; };
addEventListener('pagehide', () => persist());
document.addEventListener('visibilitychange', () => { if (document.hidden && dirty) persist(); });

/* another tab saved: take its data */
addEventListener('storage', e => {
  if (e.key !== dataKey(pid)) return;
  const n = parse(e.newValue);
  if (n && n.v === 3) { D = n; if (!D.ext) D.ext = {}; cache = null; emit({ type: 'sync' }); }
});

/* ── derived numbers, recomputed only after a change ── */
let cache = null;
const touch = () => { cache = null; };
function X() {
  if (cache) return cache;
  const byQ = new Map(), latest = {}, answers = {};
  D.attempts.forEach(a => {
    (byQ.get(a.qid) || byQ.set(a.qid, []).get(a.qid)).push(a);
    latest[a.qid] = a; answers[a.qid] = a.pick;
  });
  const days = new Set((D.legado && D.legado.dias) || []);
  D.attempts.forEach(a => days.add(a.day));
  const today = dk(), yest = addDays(today, -1);
  let k = days.has(today) ? today : yest, streak = 0;
  while (days.has(k)) { streak++; k = addDays(k, -1); }
  const sorted = [...days].sort();
  let best = 0, runD = 0, prevD = null;
  sorted.forEach(d => { runD = prevD && addDays(prevD, 1) === d ? runD + 1 : 1; best = Math.max(best, runD); prevD = d; });
  best = Math.max(best, (D.legado && D.legado.recorde) || 0, streak);
  let run = 0, bestRun = (D.legado && D.legado.melhorSequenciaAcertos) || 0;
  D.attempts.forEach(a => { if (a.legado) return; run = a.ok ? run + 1 : 0; bestRun = Math.max(bestRun, run); });
  const refs = new Set(D.xp.map(x => x.ref));
  const total = D.xp.reduce((s, x) => s + x.amount, 0);
  const todayXP = D.xp.filter(x => x.day === today).reduce((s, x) => s + x.amount, 0);
  const pending = Object.values(latest).filter(a => !a.ok).map(a => a.qid).filter(id => byId(id));
  /* exams finished: a prova session answered to the end, or a simulado handed in with nothing blank */
  const examsDone = {};
  ((D.legado && D.legado.provas) || []).forEach(e => (examsDone[e] = 'legado'));
  Object.values(D.sessions).forEach(s => { if (s.kind === 'prova' && s.status === 'concluida') examsDone[s.eid] = s.ended || s.updated; });
  Object.entries(D.sims).forEach(([e, m]) => { if (m.montado) return; (m.hist || []).concat(m.done ? [m] : []).forEach(h => { if (h.answered && h.answered === h.total) examsDone[e] = examsDone[e] || h.at; }); });
  return (cache = { byQ, latest, answers, days, streak, best, run, bestRun, refs, total, todayXP, pending, examsDone, today });
}

function level(total = X().total) {
  let n = 1, rest = total;
  while (rest >= need(n)) { rest -= need(n); n++; }
  return { n, xp: rest, need: need(n), pct: rest / need(n), title: title(n) };
}

/* XP is granted once per ref: a question, a mission of a day, an exam, a day of the streak */
function give(rule, ref, reason, events, amount = XP[rule]) {
  if (X().refs.has(ref)) return null;
  const before = level();
  D.xp.push({ at: Date.now(), day: dk(), amount, reason, ref, rule });
  touch();
  const after = level();
  const ev = { type: 'xp', amount, reason, before, after, leveled: after.n > before.n };
  events.push(ev);
  emit(ev);
  return ev;
}

/* ── missions of the day and goals of the week, from the attempts ── */
function missions(day = dk()) {
  const at = D.attempts.filter(a => a.day === day && !a.legado);
  return {
    ufrgs: at.filter(a => a.vest === 'UFRGS').length,
    pucrs: at.filter(a => a.vest === 'PUCRS').length,
    foco: Math.floor((D.study[day] || 0) / 60),
    erros: new Set(at.filter(a => a.ok && a.prev === 'erro').map(a => a.qid)).size,
  };
}
function checkMissions(events) {
  const day = dk(), m = missions(day);
  MISSIONS.forEach(x => { if (m[x.id] >= x.goal) give('missao', `missao:${x.id}:${day}`, `Missão concluída: ${x.label}`, events); });
}
function week(offset = 0) {
  const from = addDays(weekStart(dk()), -7 * offset), to = addDays(from, 6);
  const inW = d => d >= from && d <= to;
  const at = D.attempts.filter(a => !a.legado && inW(a.day));
  let sims = 0;
  Object.values(D.sims).forEach(m => (m.hist || []).concat(m.done ? [m] : []).forEach(h => { if (h.at && inW(dk(h.at))) sims++; }));
  const provas = Object.values(X().examsDone).filter(t => typeof t === 'number' && inW(dk(t))).length;
  let foco = 0;
  Object.entries(D.study).forEach(([d, s]) => { if (inW(d)) foco += s; });
  const dias = new Set(at.map(a => a.day)).size;
  return { from, to, questoes: at.length, simulados: sims, provas, foco: Math.floor(foco / 60), dias };
}

/* ── after an answer: streak, missions, exam ── */
function after(events, wasActive, s) {
  const today = dk();
  if (!wasActive) {
    emit({ type: 'streak' });
    if (X().streak >= 2) give('sequencia', `seq:${today}`, `Sequência de ${X().streak} dias`, events);
  }
  checkMissions(events);
  if (s && s.kind === 'prova' && s.status === 'concluida') {
    const e = examOf(s.eid);
    give('prova', `prova:${s.eid}`, `Prova concluída: ${e ? e.titulo : s.eid}`, events);
  }
}

/* ── spaced review, kept ready: box and next date for each question that was missed ── */
const BOXES = [0, 1, 3, 7, 14, 30];
function srs(a) {
  const r = D.srs[a.qid];
  if (!a.ok) D.srs[a.qid] = { box: 0, due: a.day, erros: ((r && r.erros) || 0) + 1 };
  else if (r) { const box = Math.min(BOXES.length - 1, r.box + 1); D.srs[a.qid] = { box, due: addDays(a.day, BOXES[box]), erros: r.erros }; }
}

/* ── confirming an answer: the only way an attempt is recorded ── */
let lastConfirm = null;
function answer(q, pick, o = {}) {
  const s = o.sid ? D.sessions[o.sid] : null;
  if (s && s.picks[q.id]) return { dup: true, ok: D.attempts.find(a => a.id === s.picks[q.id]).ok, events: [] };
  if (lastConfirm && lastConfirm.qid === q.id && Date.now() - lastConfirm.t < 1500) return { dup: true, ok: isRight(q, pick), events: [] };
  lastConfirm = { qid: q.id, t: Date.now() };
  const prior = X().byQ.get(q.id) || [];
  const wasActive = X().days.has(dk());
  const ms = s && s.qms && s.qms[q.id] ? s.qms[q.id] * 1000 : o.ms || null;
  const a = mkAttempt(q, pick, { sid: s ? s.id : null, origem: s ? s.kind : 'banco', ms, extra: o.extra, first: !prior.length, prev: prior.length ? (prior[prior.length - 1].ok ? 'acerto' : 'erro') : null });
  D.attempts.push(a);
  srs(a);
  if (s) {
    s.picks[q.id] = a.id; s.sel = null; s.updated = a.at;
    if (s.kind !== 'livre' && s.qids.every(id => s.picks[id])) { s.status = 'concluida'; s.ended = a.at; }
  }
  touch();
  const events = [];
  if (a.ok) {
    const wasWrong = prior.some(p => !p.ok);
    give(wasWrong ? 'revisao' : 'acerto', `q:${q.id}`, wasWrong ? 'Acerto numa questão que tu tinha errado' : 'Acerto', events);
  }
  after(events, wasActive, s);
  persist();
  emit({ type: 'answer', att: a });
  return { ok: a.ok, att: a, run: X().run, events, first: a.first, prior };
}

/* ── sessions ── */
function newSession(spec, d = D) {
  const now = Date.now();
  const s = {
    id: uid('s'), kind: spec.kind, key: spec.key, title: spec.title, sub: spec.sub || '', eid: spec.eid || null,
    qids: spec.qids || [], filt: spec.filt || null, plan: spec.plan || null, note: spec.note || '',
    curId: spec.qids && spec.qids[0] || null, picks: {}, qms: {}, sel: null, status: 'aberta', created: now, updated: now,
  };
  d.sessions[s.id] = s;
  return s;
}
function livre() {
  let s = Object.values(D.sessions).find(x => x.kind === 'livre');
  if (!s) { s = newSession({ kind: 'livre', key: 'livre', title: 'Banco livre' }); persist(); }
  return s;
}
/* an open session with the same key is resumed, never replaced */
function openSession(spec) {
  if (spec.kind === 'livre') {
    const s = livre();
    if (spec.reset) s.filt = null;
    s.updated = Date.now();
    D.activeSid = s.id; persist(); emit({ type: 'session' });
    return { s, resumed: true };
  }
  const old = Object.values(D.sessions).find(x => x.key === spec.key && x.status === 'aberta');
  if (old && !spec.fresh) { D.activeSid = old.id; old.updated = Date.now(); persist(); emit({ type: 'session' }); return { s: old, resumed: true }; }
  if (old && spec.fresh) old.status = 'encerrada';
  const s = newSession(spec);
  D.activeSid = s.id; persist(); emit({ type: 'session' });
  return { s, resumed: false };
}
const active = () => (D.activeSid && D.sessions[D.activeSid]) || livre();
const openSessions = () => Object.values(D.sessions).filter(s => s.kind !== 'livre' && s.status === 'aberta').sort((a, b) => b.updated - a.updated);
function patchSession(sid, patch, now = true) {
  const s = D.sessions[sid];
  if (!s) return null;
  Object.assign(s, patch);
  if ('curId' in patch || 'sel' in patch || 'filt' in patch) s.updated = Date.now();
  if (now) persist(); else later();
  return s;
}
function closeSession(sid) {
  const s = D.sessions[sid];
  if (!s || s.kind === 'livre') return;
  s.status = 'encerrada'; s.ended = Date.now();
  if (D.activeSid === sid) D.activeSid = livre().id;
  persist(); emit({ type: 'session' });
}
/* where the student stopped: the most recent open session with something left */
function resumeTarget() {
  const c = openSessions().filter(s => s.qids.some(id => !s.picks[id]));
  const l = Object.values(D.sessions).find(x => x.kind === 'livre');
  if (l && Object.keys(l.picks).length) c.push(l);
  return c.sort((a, b) => b.updated - a.updated)[0] || null;
}

/* ── exams ── */
function langFor(eid, lang = D.lang) {
  const e = examOf(eid), ls = (e && e.linguas) || [];
  return ls.includes(lang) ? lang : ls[0] || null;
}
function examQs(eid, lang = langFor(eid)) { return B().questoes.filter(q => q.prova === eid && (!q.lingua || q.lingua === lang)); }
/* progress of an exam = questions answered in its own prova session */
function examSession(eid) {
  const all = Object.values(D.sessions).filter(s => s.kind === 'prova' && s.eid === eid && s.status !== 'encerrada');
  return all.find(s => s.status === 'aberta') || all.sort((a, b) => (b.ended || 0) - (a.ended || 0))[0] || null;
}
function examProgress(eid) {
  const s = examSession(eid), total = s ? s.qids.length : examQs(eid).length;
  if (!s) return { total, answered: 0, right: 0, p: 0, s: null, done: false };
  const atts = s.qids.map(id => s.picks[id]).filter(Boolean).map(id => attById(id)).filter(Boolean);
  return { total, answered: atts.length, right: atts.filter(a => a.ok).length, p: total ? atts.length / total : 0, s, done: s.status === 'concluida' };
}
function openExam(eid, fresh) {
  const e = examOf(eid), lg = langFor(eid);
  return openSession({ kind: 'prova', key: `prova:${eid}`, eid, title: e ? e.titulo : eid, sub: e ? `${e.edicao} · ${e.curso}` : '', qids: examQs(eid, lg).map(q => q.id), fresh });
}
let AIDX = null, AIDXn = -1;
function attById(id) {
  if (AIDXn !== D.attempts.length) { AIDX = new Map(D.attempts.map(a => [a.id, a])); AIDXn = D.attempts.length; }
  return AIDX.get(id);
}

/* ── simulado in the caderno: marks are free until it is handed in ── */
const sim = eid => D.sims[eid] || (D.sims[eid] = { marks: {}, time: 0, done: false, started: Date.now() });
/* simulado montado: as questões ficam guardadas no próprio simulado (id "m:…").
   O de prova usa o id da prova e as questões da prova na língua escolhida. */
const SIM_MIN_XP = 20; /* montado só rende o XP de simulado com 20 questões ou mais */
const simQs = id => { const m = D.sims[id]; return m && m.montado ? m.montado.qids.map(byId).filter(Boolean) : examQs(id); };
function simInfo(id) {
  const m = D.sims[id], e = examOf(id);
  if (m && m.montado) return { id, montado: true, titulo: m.montado.titulo, sub: m.montado.sub || '', vestibular: m.montado.vest || 'Misto', criterio: m.montado.criterio || null, criado: m.montado.criado };
  return e ? { id, montado: false, titulo: e.titulo, sub: e.edicao, vestibular: e.vestibular, ano: e.ano, prova: e } : null;
}
function createSim(spec) {
  const qids = [...new Set((spec.qids || []).filter(id => byId(id)))];
  if (!qids.length) throw new Error('Store.createSim: nenhuma questão');
  const id = uid('m:');
  const vs = [...new Set(qids.map(q => byId(q).vest))];
  D.sims[id] = { marks: {}, time: 0, done: false, started: Date.now(), limite: spec.limite || null,
    montado: { titulo: spec.titulo || 'Simulado montado', sub: spec.sub || '', qids, vest: vs.length === 1 ? vs[0] : 'Misto', criterio: spec.criterio || null, criado: Date.now() } };
  D.simId = id;
  persist();
  return id;
}
function removeSim(id) {
  const m = D.sims[id];
  if (!m || !m.montado) return false;
  if (m.done || (m.hist && m.hist.length)) { m.arquivado = Date.now(); } else delete D.sims[id];
  if (D.simId === id) D.simId = null;
  persist();
  return true;
}
/* limite em segundos (null = sem limite); vale para a tentativa atual e as próximas */
function setSimLimit(id, s) { const m = sim(id); m.limite = s > 0 ? Math.round(s) : null; persist(); return m; }
function mark(eid, qid, i) {
  const m = sim(eid);
  if (m.done) return m;
  if (i === null || m.marks[qid] === i) delete m.marks[qid]; else m.marks[qid] = i;
  persist();
  return m;
}
function finishSim(eid) {
  const m = sim(eid), qs = simQs(eid), e = examOf(eid), nome = m.montado ? m.montado.titulo : e ? e.titulo : eid;
  if (m.done) return { events: [], right: m.right, answered: m.answered, total: m.total };
  const wasActive = X().days.has(dk());
  const sid = `sim:${eid}:${m.started || Date.now()}`;
  const events = [];
  let right = 0, answered = 0, gained = 0;
  const before = level();
  qs.forEach(q => {
    const pick = m.marks[q.id];
    if (pick === undefined) return;
    answered++;
    const prior = X().byQ.get(q.id) || [];
    const a = mkAttempt(q, pick, { sid, origem: 'simulado', first: !prior.length, prev: prior.length ? (prior[prior.length - 1].ok ? 'acerto' : 'erro') : null });
    D.attempts.push(a); srs(a); touch();
    if (a.ok) {
      right++;
      const wasWrong = prior.some(p => !p.ok);
      const ev = give(wasWrong ? 'revisao' : 'acerto', `q:${q.id}`, wasWrong ? 'Acerto numa questão que tu tinha errado' : 'Acerto', []);
      if (ev) gained += ev.amount;
    }
  });
  Object.assign(m, { done: true, right, answered, blank: qs.length - answered, total: qs.length, at: Date.now(), sid, estouro: m.limite && m.time > m.limite ? m.time - m.limite : 0 });
  touch();
  if (gained) events.push({ type: 'xp', amount: gained, reason: 'Acertos do simulado', before, after: level(), leveled: level().n > before.n });
  if (answered * 2 >= qs.length && (!m.montado || qs.length >= SIM_MIN_XP)) give('simulado', `sim:${eid}`, `Simulado entregue: ${nome}`, events);
  if (!m.montado && answered === qs.length) give('prova', `prova:${eid}`, `Prova concluída: ${nome}`, events);
  if (answered) after(events, wasActive, null);
  persist();
  emit({ type: 'answer' });
  return { right, answered, blank: qs.length - answered, total: qs.length, events };
}
/* starting over keeps the earlier result in the history */
function resetSim(eid) {
  const m = sim(eid), hist = (m.hist || []).slice();
  if (m.done) hist.push({ right: m.right, answered: m.answered, blank: m.blank, total: m.total, time: m.time, at: m.at, sid: m.sid, limite: m.limite || null, estouro: m.estouro || 0 });
  D.sims[eid] = { marks: {}, time: 0, done: false, started: Date.now(), hist, limite: m.limite || null };
  if (m.montado) D.sims[eid].montado = m.montado;
  persist();
  return D.sims[eid];
}

/* ── reading the history ── */
function query(o = {}) {
  return D.attempts.filter(a => (!o.from || a.day >= o.from) && (!o.to || a.day <= o.to) && (!o.vest || o.vest === 'all' || a.vest === o.vest) && (!o.mat || a.mat === o.mat) && (o.legado !== false || !a.legado));
}
/* the main rate uses only the first attempt at each question; later attempts are reviews */
function analyze(list) {
  const first = list.filter(a => a.first), redo = list.filter(a => !a.first);
  const r = (n, d) => d ? n / d : null;
  const right = first.filter(a => a.ok).length;
  const grp = (arr, f) => arr.reduce((o, a) => { const k = f(a); (o[k] = o[k] || []).push(a); return o; }, {});
  const summ = arr => { const fr = arr.filter(a => a.first), ok = fr.filter(a => a.ok).length; return { n: fr.length, right: ok, wrong: fr.length - ok, rate: r(ok, fr.length), tries: arr.length, wrongTries: arr.filter(a => !a.ok).length }; };
  const qsFirstWrong = new Set(first.filter(a => !a.ok).map(a => a.qid));
  const later = new Set(redo.filter(a => a.ok && qsFirstWrong.has(a.qid)).map(a => a.qid));
  const timed = list.filter(a => a.ms > 0 && a.ms < 3600e3);
  return {
    attempts: list.length, unique: new Set(list.map(a => a.qid)).size,
    first: first.length, right, wrong: first.length - right, rate: r(right, first.length),
    redo: redo.length, redoRight: redo.filter(a => a.ok).length, redoRate: r(redo.filter(a => a.ok).length, redo.length),
    laterRight: later.size, legado: list.filter(a => a.legado).length,
    avgMs: timed.length ? timed.reduce((s, a) => s + a.ms, 0) / timed.length : null, timed: timed.length,
    byVest: Object.fromEntries(Object.entries(grp(list, a => a.vest)).map(([k, v]) => [k, summ(v)])),
    byMat: Object.fromEntries(Object.entries(grp(list, a => a.mat)).map(([k, v]) => [k, summ(v)])),
    byCont: Object.fromEntries(Object.entries(grp(list, a => a.mat + '|' + a.cont)).map(([k, v]) => [k, summ(v)])),
    byDay: Object.fromEntries(Object.entries(grp(list, a => a.day)).map(([k, v]) => [k, summ(v)])),
  };
}
/* questions waiting for review: the last attempt was wrong */
function reviewItems() {
  const x = X();
  return x.pending.map(qid => {
    const l = x.byQ.get(qid), last = l[l.length - 1], q = byId(qid);
    return { q, qid, mat: q.materia, cont: q.conteudo, erros: l.filter(a => !a.ok).length, tries: l.length, last: last.at, lastDay: last.day, legado: l.every(a => a.legado), srs: D.srs[qid] || null };
  });
}

/* ── study clock: counts only real, visible activity in one tab at a time ── */
const Clock = { on: new Set(), paused: false, idle: false, last: Date.now(), tab: uid('t'), n: 0, day: dk(), idleMs: IDLE_MS };
['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, () => { Clock.last = Date.now(); }, { passive: true, capture: true }));
function claim() {
  if (!LS) return true;
  const l = parse(rd(LOCK)), now = Date.now();
  if (!l || l.tab === Clock.tab || now - l.ts > 3500) { try { LS.setItem(LOCK, JSON.stringify({ tab: Clock.tab, ts: now })); } catch (e) {} return true; }
  return false;
}
const counting = () => Clock.on.size > 0 && !Clock.paused && !Clock.idle && !document.hidden;
setInterval(() => {
  const k = dk();
  if (k !== Clock.day) { Clock.day = k; touch(); emit({ type: 'day' }); }
  if (!Clock.on.size || Clock.paused || document.hidden) return;
  if (!Clock.idle && Date.now() - Clock.last > Clock.idleMs) { Clock.idle = true; persist(); emit({ type: 'idle' }); }
  if (Clock.idle || !claim()) return;
  D.study[k] = (D.study[k] || 0) + 1;
  later();
  emit({ type: 'tick' });
  if (++Clock.n % 10 === 0) persist();
  if (D.study[k] % 60 === 0) { const ev = []; checkMissions(ev); if (ev.length) { persist(); emit({ type: 'award', events: ev }); } }
}, 1000);
const clock = {
  start(name) { Clock.on.add(name); Clock.last = Date.now(); },
  stop(name) { Clock.on.delete(name); if (dirty) persist(); },
  pause() { Clock.paused = true; persist(); emit({ type: 'clock' }); },
  resume() { Clock.paused = false; Clock.idle = false; Clock.last = Date.now(); emit({ type: 'clock' }); },
  get paused() { return Clock.paused; },
  get idle() { return Clock.idle; },
  get counting() { return counting(); },
  set idleMs(v) { Clock.idleMs = v; },
};
/* seconds spent on one question of a session */
function tickQ(sid, qid) {
  const s = D.sessions[sid];
  if (!s || !qid || s.picks[qid]) return;
  s.qms = s.qms || {};
  s.qms[qid] = (s.qms[qid] || 0) + 1;
  later();
}

/* ── badges, from the real history ── */
const BADGES = [
  { id: 'primeira', t: 'Primeira prova completa', s: 'Uma prova inteira respondida', icon: 'medal', tone: 'orange', goal: () => 1, have: x => Object.keys(x.examsDone).length },
  { id: 'dez', t: 'Dez acertos seguidos', s: 'Sem errar no meio', icon: 'flame', tone: 'red', goal: () => 10, have: x => x.bestRun },
  { id: 'cem', t: '100 questões', s: 'Questões diferentes respondidas', icon: 'book', tone: 'green', goal: () => 100, have: x => x.byQ.size },
  { id: 'seq30', t: 'Um mês sem parar', s: '30 dias de sequência', icon: 'sun', tone: 'blue', goal: () => 30, have: x => x.best },
  { id: 'todas', t: 'Passou por tudo', s: 'Todas as provas do banco', icon: 'target', tone: 'purple', goal: () => B().provas.length, have: x => Object.keys(x.examsDone).filter(e => examOf(e)).length },
  { id: 'n30', t: 'Chegou ao Zênite', s: 'Nível 30', icon: 'apex', tone: 'blue', goal: () => 30, have: () => level().n },
];
const badges = () => BADGES.map(b => { const goal = b.goal(), have = Math.min(goal, b.have(X())); return Object.assign({}, b, { goal, have, unlocked: goal > 0 && have >= goal }); });

/* ── a read-only view for the pages ── */
const state = {
  get answers() { return X().answers; },
  get total() { return X().total; },
  get today() { return X().todayXP; },
  get streak() { return X().streak; },
  get best() { return X().best; },
  get lastDay() { return X().days.has(dk()) ? dk() : null; },
  get run() { return X().run; },
  get bestRun() { return X().bestRun; },
  get examsDone() { return X().examsDone; },
  get missions() { return missions(); },
  get lang() { return D.lang; },
  get saved() { return D.saved; },
  get sims() { return D.sims; },
  get simId() { return D.simId; },
  get study() { return D.study; },
  get legado() { return D.legado; },
  dailyGoal: 225,
};

/* todas as entregas de um simulado, da mais antiga para a mais nova */
const simHist = id => { const m = D.sims[id]; return m ? (m.hist || []).concat(m.done ? [{ right: m.right, answered: m.answered, blank: m.blank, total: m.total, time: m.time, at: m.at, sid: m.sid, limite: m.limite || null, estouro: m.estouro || 0 }] : []) : []; };

/* ── gabarito corrigido no banco (por exemplo, saiu o oficial): as tentativas antigas passam a
   valer pelo gabarito atual. O XP já ganho fica; a correção fica anotada em a.regrade e a revisão
   (srs) da questão é refeita a partir das tentativas. ── */
function regrade() {
  const mudou = new Set();
  D.attempts.forEach(a => {
    const q = byId(a.qid);
    if (!q) return;
    const gab = q.anulada ? null : q.resposta;
    if (a.gab === gab) return;
    const ok = isRight(q, a.pick);
    a.regrade = { at: Date.now(), gab: a.gab, ok: a.ok };
    a.gab = gab; a.ok = ok;
    mudou.add(a.qid);
  });
  mudou.forEach(qid => { delete D.srs[qid]; D.attempts.filter(a => a.qid === qid).sort((x, y) => x.at - y.at).forEach(srs); });
  if (mudou.size) { touch(); persist(); }
  return mudou.size;
}
regrade();

/* questões que saíram do banco (por decisão do Marco): as sessões deixam de apontar para elas.
   As tentativas ficam, porque o histórico só cresce. */
function podar() {
  let n = 0;
  Object.values(D.sessions).forEach(s => {
    if (!Array.isArray(s.qids)) return;
    const k = s.qids.filter(id => byId(id));
    if (k.length === s.qids.length) return;
    n += s.qids.length - k.length;
    s.qids = k;
    if (s.curId && !byId(s.curId)) s.curId = k[0] || null;
    if (s.kind !== 'livre' && s.status === 'aberta' && k.length && k.every(id => s.picks[id])) s.status = 'concluida';
  });
  Object.values(D.sims).forEach(m => { Object.keys(m.marks || {}).forEach(id => { if (!byId(id)) { delete m.marks[id]; n++; } }); if (m.montado) { const k = m.montado.qids.filter(id => byId(id)); if (k.length !== m.montado.qids.length) { n += m.montado.qids.length - k.length; m.montado.qids = k; } } });
  Object.keys(D.saved).forEach(id => { if (!byId(id)) { delete D.saved[id]; n++; } });
  Object.keys(D.srs).forEach(id => { if (!byId(id)) { delete D.srs[id]; n++; } });
  if (n) { touch(); persist(); }
  return n;
}
if (B().questoes.length) podar();

/* ── juntar outra cópia do documento (de outro aparelho, da nuvem ou de um backup) com a daqui.
   Nada se perde: tentativas se juntam pelo id, XP pela ref (nunca paga duas vezes), tempo de estudo
   fica com o maior de cada dia, salvas pela marca mais recente (salvar/tirar), sessões pela mais
   atualizada, simulados pela entrega mais nova (com o histórico das duas). A revisão é refeita a
   partir das tentativas. Devolve o que mudou aqui. ── */
function exportar() { return JSON.parse(JSON.stringify(D)); }
function mesclar(R) {
  if (!R || typeof R !== 'object' || R.v !== 3 || !Array.isArray(R.attempts)) throw new Error('Isso não é uma cópia do Zênite (formato v3).');
  const antes = { att: D.attempts.length, xp: D.xp.length, xpTotal: X().total, sims: JSON.stringify(D.sims), ses: Object.keys(D.sessions).length, saved: JSON.stringify(D.saved), ext: JSON.stringify(D.ext) };
  const novoR = (R.mod || 0) > (D.mod || 0);
  /* tentativas */
  const ids = new Set(D.attempts.map(a => a.id));
  R.attempts.forEach(a => { if (a && a.id && a.qid && !ids.has(a.id)) { D.attempts.push(JSON.parse(JSON.stringify(a))); ids.add(a.id); } });
  D.attempts.sort((x, y) => x.at - y.at);
  if (D.attempts.length !== antes.att) {
    const ult = {};
    D.attempts.forEach(a => { const p = ult[a.qid]; a.first = !p; a.prev = p ? (p.ok ? 'acerto' : 'erro') : null; ult[a.qid] = a; });
  }
  /* XP: uma vez por ref, fica a mais antiga */
  const porRef = new Map(D.xp.map(x => [x.ref, x]));
  (R.xp || []).forEach(x => { if (!x || !x.ref) return; const t = porRef.get(x.ref); if (!t) { D.xp.push({ ...x }); porRef.set(x.ref, x); } else if (x.at < t.at) Object.assign(t, x); });
  D.xp.sort((x, y) => x.at - y.at);
  /* estudo */
  Object.entries(R.study || {}).forEach(([d, sec]) => { if (typeof sec === 'number' && sec > (D.study[d] || 0)) D.study[d] = sec; });
  /* salvas: vale a marca mais recente de cada questão */
  if (!D.savedOff) D.savedOff = {};
  const on = { ...D.saved }, off = { ...D.savedOff };
  Object.entries(R.saved || {}).forEach(([q, t]) => { if ((t || 0) > (on[q] || 0)) on[q] = t; });
  Object.entries(R.savedOff || {}).forEach(([q, t]) => { if ((t || 0) > (off[q] || 0)) off[q] = t; });
  D.saved = {}; D.savedOff = {};
  new Set([...Object.keys(on), ...Object.keys(off)]).forEach(q => { if ((on[q] || 0) > (off[q] || 0)) D.saved[q] = on[q]; else D.savedOff[q] = off[q]; });
  /* sessões */
  Object.entries(R.sessions || {}).forEach(([id, s]) => { const l = D.sessions[id]; if (!l || (s.updated || 0) > (l.updated || 0)) D.sessions[id] = JSON.parse(JSON.stringify(s)); });
  if (!D.activeSid || !D.sessions[D.activeSid]) D.activeSid = R.activeSid && D.sessions[R.activeSid] ? R.activeSid : D.activeSid;
  /* simulados */
  const peso = m => [((m.hist || []).length + (m.done ? 1 : 0)), m.at || 0, Object.keys(m.marks || {}).length, m.time || 0];
  const maior = (a, b) => { const x = peso(a), y = peso(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  Object.entries(R.sims || {}).forEach(([id, m]) => {
    const l = D.sims[id];
    if (!l) { D.sims[id] = JSON.parse(JSON.stringify(m)); return; }
    const [g, p] = maior(m, l) ? [JSON.parse(JSON.stringify(m)), l] : [l, m];
    const hist = new Map((g.hist || []).map(h => [h.at, h]));
    (p.hist || []).forEach(h => hist.has(h.at) || hist.set(h.at, h));
    if (p.done && p.at && p.at !== g.at && !hist.has(p.at)) hist.set(p.at, { right: p.right, answered: p.answered, blank: p.blank, total: p.total, time: p.time, at: p.at, sid: p.sid, limite: p.limite || null, estouro: p.estouro || 0 });
    g.hist = [...hist.values()].sort((a, b) => a.at - b.at);
    if (p.arquivado && !g.arquivado) g.arquivado = p.arquivado;
    D.sims[id] = g;
  });
  /* áreas das funcionalidades: fica a da cópia mais nova */
  Object.entries(R.ext || {}).forEach(([k, v]) => { if (!(k in D.ext) || novoR) D.ext[k] = JSON.parse(JSON.stringify(v)); });
  if (!D.legado && R.legado) D.legado = R.legado;
  if (R.criado && R.criado < D.criado) D.criado = R.criado;
  /* revisão refeita a partir de todas as tentativas */
  D.srs = {};
  D.attempts.forEach(a => { if (byId(a.qid)) srs(a); });
  touch();
  regrade();
  if (B().questoes.length) podar();
  const r = { tentativas: D.attempts.length - antes.att, xp: X().total - antes.xpTotal, mudou: D.attempts.length !== antes.att || D.xp.length !== antes.xp || JSON.stringify(D.sims) !== antes.sims || Object.keys(D.sessions).length !== antes.ses || JSON.stringify(D.saved) !== antes.saved || JSON.stringify(D.ext) !== antes.ext };
  persist();
  if (r.mudou) emit({ type: 'sync' });
  return r;
}

window.Store = {
  XP_RULES, XP, MISSIONS, WEEK_GOALS, WEEK_DAYS, need, base, title, TITLES, TZ,
  get state() { return state; },
  get data() { return D; },
  get canSave() { return canSave; },
  profile: () => P.perfis[pid],
  level, answer, byId, isRight, langFor, examQs, examProgress, examSession, openExam, dayKey: dk, addDays, weekStart,
  sim, mark, finishSim, resetSim, simQs, simInfo, simHist, createSim, removeSim, setSimLimit, SIM_MIN_XP, missions, week, query, analyze, reviewItems, badges, attById,
  openSession, active, livre, openSessions, patchSession, closeSession, resumeTarget, tickQ, clock,
  history: qid => X().byQ.get(qid) || [],
  latest: qid => X().latest[qid] || null,
  setLang(l) { D.lang = l; persist(); },
  setSim(eid) { D.simId = eid; persist(); },
  toggleSaved(qid) {
    if (!D.savedOff) D.savedOff = {};
    if (D.saved[qid]) { delete D.saved[qid]; D.savedOff[qid] = Date.now(); } else { D.saved[qid] = Date.now(); delete D.savedOff[qid]; }
    persist(); return !!D.saved[qid];
  },
  pid,
  setProfile(patch) {
    const cur = parse(rd(PKEY));
    if (cur && cur.perfis && cur.perfis[pid]) P = cur;
    const p = P.perfis[pid];
    ['nome', 'curso'].forEach(k => { if (typeof patch[k] === 'string' && patch[k].trim()) p[k] = patch[k].trim().slice(0, 60); });
    wr(PKEY, JSON.stringify(P));
    emit({ type: 'session' });
    return p;
  },
  mesclar, exportar,
  save: persist,
  on(fn) { subs.add(fn); return () => subs.delete(fn); },
  /* contrato (docs/CONTRATOS.md): versão da API pública da Store e área de dados por funcionalidade */
  CONTRATO: 1,
  ext(nome) {
    if (!/^[a-z][a-z0-9-]*$/.test(nome || '')) throw new Error('Store.ext: nome inválido: ' + nome);
    if (!D.ext) D.ext = {};
    if (!D.ext[nome] || typeof D.ext[nome] !== 'object') D.ext[nome] = {};
    return D.ext[nome];
  },
};
})();
