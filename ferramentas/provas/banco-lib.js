/* Zênite — biblioteca do banco de questões para as ferramentas em Node.
   Lê os JSON de app/provas/, monta o banco.js (mesma saída do antigo pack.py)
   e valida tudo contra docs/CONTRATOS.md §2. Sem dependências. */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..', '..');
const PROVAS = path.join(RAIZ, 'app', 'provas');
const GABARITOS = path.join(__dirname, 'gabaritos');

const VESTIBULARES = { UFRGS: { alternativas: 5 }, PUCRS: { alternativas: 4 } };
const MATERIAS = ['Português', 'Literatura', 'Espanhol', 'Inglês', 'Alemão', 'Matemática', 'Física', 'Química', 'Biologia', 'História', 'Geografia'];
const DIFS = ['Fácil', 'Média', 'Difícil'];
const LINGUAS = { es: 'Espanhol', en: 'Inglês', de: 'Alemão', fr: 'Francês', it: 'Italiano' };
const LETRAS = 'ABCDE';
const CABECALHO = '/* Zênite — banco de questões. Gerado por ferramentas/provas/empacotar.js a partir dos JSON desta pasta. Não edite à mão. */\n';

const lerJSON = f => JSON.parse(fs.readFileSync(f, 'utf8'));
/* as provas na ordem do banco: por vestibular, ano mais novo primeiro */
function arquivosDeProva() {
  return fs.readdirSync(PROVAS).filter(f => f.endsWith('.json')).map(f => ({ arquivo: path.join(PROVAS, f), dados: lerJSON(path.join(PROVAS, f)) }))
    .sort((a, b) => a.dados.prova.vestibular.localeCompare(b.dados.prova.vestibular) || b.dados.prova.ano - a.dados.prova.ano || (a.dados.prova.id < b.dados.prova.id ? -1 : 1));
}

/* o mesmo que pack.py fazia */
function montar(lista = arquivosDeProva()) {
  const bank = { provas: [], textos: {}, questoes: [] };
  for (const { dados: d } of lista) {
    let ex = d.prova; const eid = ex.id;
    const langs = [...new Set(d.questoes.filter(q => q.lingua).map(q => q.lingua))].sort();
    const primeira = langs.includes('es') ? 'es' : langs[0] || null;
    ex = Object.assign({}, ex, { total: d.questoes.filter(q => !q.lingua || q.lingua === primeira).length, linguas: langs });
    if (!('pdf' in ex) && fs.existsSync(path.join(PROVAS, 'pdf', eid + '.pdf'))) ex.pdf = `provas/pdf/${eid}.pdf`;
    bank.provas.push(ex);
    for (const [tid, t] of Object.entries(d.textos)) bank.textos[`${eid}/${tid}`] = Object.assign({}, t, { id: `${eid}/${tid}` });
    for (const q of d.questoes) bank.questoes.push(Object.assign({}, q, { prova: eid, vest: ex.vestibular, ano: ex.ano, texto: q.texto.map(t => `${eid}/${t}`) }));
  }
  bank.provas.sort((a, b) => b.ano - a.ano || (a.vestibular < b.vestibular ? -1 : a.vestibular > b.vestibular ? 1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return bank;
}
const gerarJS = bank => CABECALHO + 'window.ZBank = ' + JSON.stringify(bank) + ';\n';
const corpo = js => js.slice(js.indexOf('window.ZBank'));

/* gabarito oficial: uma linha por questão, "<chave> <letra>", em que a chave é o fim do id
   (12, es3, en4…) e a letra é A–E, ou * / X / ANULADA para questão anulada. # comenta. */
function lerGabarito(texto) {
  const out = {}, erros = [];
  const parcial = /^#\s*parcial\b/im.test(texto);
  texto.split(/\r?\n/).forEach((l, i) => {
    l = l.replace(/#.*/, '').trim(); if (!l) return;
    const m = l.match(/^([a-z]{0,2})\s*0*(\d+)\s*[-:.)=\s]\s*([A-Ea-e]|\*|X|x|ANULADA|anulada)$/);
    if (!m) { erros.push(`linha ${i + 1}: "${l}"`); return; }
    const chave = m[1].toLowerCase() + +m[2], v = m[3].toUpperCase();
    if (chave in out) erros.push(`linha ${i + 1}: questão ${chave} repetida`);
    out[chave] = /^[A-E]$/.test(v) ? LETRAS.indexOf(v) : 'anulada';
  });
  return { gab: out, erros, parcial };
}
const chaveDe = (q, eid) => q.id.slice(eid.length + 1);
/* parcial: só as questões com q.gabarito === 'oficial' entram no arquivo */
function escreverGabarito(d, parcial = false) {
  const qs = parcial ? d.questoes.filter(q => q.gabarito === 'oficial') : d.questoes;
  const linhas = qs.map(q => `${chaveDe(q, d.prova.id)} ${q.anulada ? 'ANULADA' : LETRAS[q.resposta]}`);
  return `# Gabarito oficial · ${d.prova.titulo}\n` + (parcial ? `# parcial: ${qs.length} de ${d.questoes.length} questões têm resposta oficial; as outras seguem com o gabarito do Zênite\n` : '')
    + `# formato: <questão> <letra>  (ANULADA para anulada)\n` + linhas.join('\n') + '\n';
}
function compararGabarito(d, gab, parcial = false) {
  const eid = d.prova.id, dif = [];
  d.questoes.forEach(q => {
    const k = chaveDe(q, eid);
    if (!(k in gab)) { if (!parcial) dif.push({ chave: k, tipo: 'falta no gabarito' }); return; }
    const atual = q.anulada ? 'anulada' : q.resposta, of = gab[k];
    if (atual !== of) dif.push({ chave: k, tipo: 'diferente', banco: atual === 'anulada' ? 'ANULADA' : LETRAS[atual], oficial: of === 'anulada' ? 'ANULADA' : LETRAS[of] });
  });
  Object.keys(gab).filter(k => !d.questoes.some(q => chaveDe(q, eid) === k)).forEach(k => dif.push({ chave: k, tipo: 'não existe no banco' }));
  return dif;
}

/* ── validação de um JSON de prova contra o contrato ── */
function validarProva(d, arquivo = '') {
  const E = [], A = []; // erros, avisos
  const err = (id, m) => E.push(`${id}: ${m}`), av = (id, m) => A.push(`${id}: ${m}`);
  const p = d && d.prova;
  if (!p || !Array.isArray(d.questoes) || typeof d.textos !== 'object') return { erros: [`${arquivo}: precisa de { prova, textos, questoes }`], avisos: [] };
  const eid = p.id;
  if (!/^[a-z]+-\d{4}-[a-z0-9-]+$/.test(eid || '')) err(eid, 'id da prova fora do padrão <vest>-<ano>-<edição>');
  if (arquivo && path.basename(arquivo) !== eid + '.json') err(eid, `arquivo deveria se chamar ${eid}.json`);
  const V = VESTIBULARES[p.vestibular];
  if (!V) err(eid, `vestibular desconhecido: ${p.vestibular}`);
  if (!Number.isInteger(p.ano) || p.ano < 2000 || p.ano > 2100) err(eid, `ano inválido: ${p.ano}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.data || '')) err(eid, `data de aplicação inválida: ${p.data}`);
  ['edicao', 'curso', 'titulo'].forEach(k => typeof p[k] === 'string' && p[k] || err(eid, `campo "${k}" vazio`));
  if (!['oficial', 'zenite'].includes(p.gabarito)) err(eid, `gabarito deve ser "oficial" ou "zenite": ${p.gabarito}`);
  /* questões que a prova tem no papel mas que ainda não estão no banco (ex.: língua estrangeira por transcrever) */
  const pend = new Set(p.pendente ? p.pendente.questoes || [] : []);
  if (p.pendente && (!Array.isArray(p.pendente.questoes) || !p.pendente.questoes.length || !p.pendente.motivo)) err(eid, 'pendente precisa de { questoes: [números], motivo }');
  if (p.duracao !== undefined && !(Number.isInteger(p.duracao) && p.duracao >= 30 && p.duracao <= 600)) err(eid, `duracao deve ser em minutos (30 a 600): ${p.duracao}`);
  if (p.gabarito === 'zenite') av(eid, 'gabarito ainda é do Zênite: troque pelo oficial quando sair (gabarito.js)');
  const pdf = p.pdf || `provas/pdf/${eid}.pdf`;
  if (!fs.existsSync(path.join(RAIZ, 'app', pdf))) (p.pdf ? err : av)(eid, `PDF não encontrado: ${pdf}`);

  const existe = src => fs.existsSync(path.join(RAIZ, 'app', src));
  for (const [tid, t] of Object.entries(d.textos)) {
    const id = `${eid}/${tid}`;
    if (!t.lines && !t.img) err(id, 'texto sem "lines" nem "img"');
    if (t.lines && !Array.isArray(t.lines)) err(id, '"lines" deve ser lista');
    if (t.img && !existe(t.img)) err(id, `imagem não encontrada: ${t.img}`);
    if (t.lang && !LINGUAS[t.lang]) err(id, `língua desconhecida: ${t.lang}`);
    if (!d.questoes.some(q => (q.texto || []).includes(tid))) av(id, 'texto de apoio que nenhuma questão usa');
  }
  const ids = new Set(), porLingua = {};
  d.questoes.forEach(q => {
    const id = q.id || `(sem id, n ${q.n})`;
    if (ids.has(id)) err(id, 'id repetido'); ids.add(id);
    const esperado = `${eid}-${q.lingua && p.vestibular === 'PUCRS' ? q.lingua : ''}${q.n}`;
    if (q.id !== esperado) err(id, `id deveria ser ${esperado}`);
    if (!Number.isInteger(q.n) || q.n < 1) err(id, `número inválido: ${q.n}`);
    if (!MATERIAS.includes(q.materia)) err(id, `matéria desconhecida: ${q.materia}`);
    if (typeof q.conteudo !== 'string' || !q.conteudo.trim()) err(id, 'conteúdo vazio');
    if (!DIFS.includes(q.dif)) err(id, `dificuldade inválida: ${q.dif}`);
    if (q.lingua !== undefined && !LINGUAS[q.lingua]) err(id, `língua desconhecida: ${q.lingua}`);
    if (q.lingua && q.materia !== LINGUAS[q.lingua]) err(id, `questão de ${q.lingua} com matéria ${q.materia}`);
    if (!Array.isArray(q.texto)) err(id, '"texto" deve ser lista (pode ser vazia)');
    else q.texto.forEach(t => d.textos[t] || err(id, `texto de apoio não existe: ${t}`));
    if (!Array.isArray(q.enunciado) || !q.enunciado.length) err(id, 'enunciado vazio');
    else q.enunciado.forEach((b, i) => {
      if (!['p', 'html', 'img', 'q'].includes(b.t)) err(id, `bloco ${i} do enunciado com tipo desconhecido: ${b.t}`);
      if ((b.t === 'p' || b.t === 'html') && !String(b.x || '').trim()) err(id, `bloco ${i} do enunciado sem texto`);
      if (b.t === 'img' && !existe(b.src || '')) err(id, `imagem não encontrada: ${b.src}`);
      if (b.t === 'q' && !Array.isArray(b.l)) err(id, `citação ${i} sem linhas`);
    });
    const alts = q.alternativas;
    if (!Array.isArray(alts)) err(id, 'sem alternativas');
    else {
      if (V && alts.length !== V.alternativas) err(id, `${alts.length} alternativas (a ${p.vestibular} usa ${V.alternativas})`);
      alts.forEach((a, i) => { if (!String(a).replace(/<[^>]+>/g, '').trim() && !/<img/.test(a)) err(id, `alternativa ${LETRAS[i]} vazia`); });
      alts.forEach(a => String(a).replace(/src="([^"]+)"/g, (m, s) => (existe(s) || err(id, `imagem não encontrada: ${s}`), m)));
      if (new Set(alts.map(a => String(a).trim())).size !== alts.length) av(id, 'alternativas repetidas');
    }
    if (q.gabarito !== undefined && q.gabarito !== 'oficial') err(id, `"gabarito" da questão só pode ser "oficial": ${q.gabarito}`);
    if (q.anulada) { if (q.anulada !== true) err(id, '"anulada" deve ser true'); }
    else if (!(Number.isInteger(q.resposta) && alts && q.resposta >= 0 && q.resposta < alts.length)) err(id, `resposta inválida: ${q.resposta}`);
    const L = q.lingua || '-'; (porLingua[L] = porLingua[L] || []).push(q.n);
  });
  /* numeração: comum + cada língua forma um caderno contínuo começando em 1 */
  const comuns = porLingua['-'] || [], ls = Object.keys(porLingua).filter(k => k !== '-');
  (ls.length ? ls : ['-']).forEach(l => {
    const ns = (l === '-' ? comuns : comuns.concat(porLingua[l])).slice().sort((a, b) => a - b);
    const falta = []; for (let i = 1; i <= ns[ns.length - 1]; i++) if (!ns.includes(i) && !pend.has(i)) falta.push(i);
    ns.filter(n => pend.has(n)).forEach(n => err(eid, `questão ${n} está no banco e também em "pendente"`));
    const rep = ns.filter((n, i) => ns.indexOf(n) !== i);
    if (falta.length) err(eid, `caderno ${l === '-' ? '' : l + ' '}sem as questões ${falta.join(', ')}`);
    if (rep.length) err(eid, `caderno ${l === '-' ? '' : l + ' '}com números repetidos ${[...new Set(rep)].join(', ')}`);
  });
  const lsCount = ls.map(l => porLingua[l].length);
  if (new Set(lsCount).size > 1) err(eid, `línguas com quantidades diferentes: ${ls.map((l, i) => l + ' ' + lsCount[i]).join(', ')}`);

  /* gabarito oficial guardado */
  const gf = path.join(GABARITOS, eid + '.txt');
  if (fs.existsSync(gf)) {
    const { gab, erros, parcial } = lerGabarito(fs.readFileSync(gf, 'utf8'));
    erros.forEach(e => err(eid, `gabarito ${path.basename(gf)}, ${e}`));
    compararGabarito(d, gab, parcial).forEach(x => err(eid, `gabarito oficial: questão ${x.chave} ${x.tipo}${x.banco ? ` (banco ${x.banco}, oficial ${x.oficial})` : ''}`));
    if (parcial) {
      if (p.gabarito !== 'zenite') err(eid, 'gabarito oficial guardado é parcial: a prova deve dizer gabarito "zenite" até ficar completo');
      d.questoes.forEach(q => { const tem = chaveDe(q, eid) in gab; if (tem !== (q.gabarito === 'oficial')) err(q.id, tem ? 'resposta oficial sem a marca gabarito: "oficial"' : 'marcada como oficial, mas não está no gabarito guardado'); });
      const falta = d.questoes.filter(q => q.gabarito !== 'oficial').length;
      av(eid, `gabarito oficial parcial: ${falta} questão(ões) ainda com o gabarito do Zênite`);
    } else {
      if (p.gabarito !== 'oficial') err(eid, 'há gabarito oficial guardado, mas a prova diz gabarito "zenite"');
      d.questoes.filter(q => q.gabarito !== undefined).forEach(q => err(q.id, 'gabarito completo: a marca por questão não é mais necessária'));
    }
  } else {
    if (p.gabarito === 'oficial') av(eid, `gabarito "oficial" sem o arquivo gabaritos/${eid}.txt para conferir`);
    d.questoes.filter(q => q.gabarito !== undefined).forEach(q => err(q.id, `marcada como oficial, mas não há gabaritos/${eid}.txt`));
  }
  return { erros: E, avisos: A };
}

module.exports = { RAIZ, PROVAS, GABARITOS, LETRAS, MATERIAS, LINGUAS, arquivosDeProva, montar, gerarJS, corpo, lerGabarito, escreverGabarito, compararGabarito, chaveDe, validarProva, lerJSON };
