/* Zênite — auditoria do banco de questões, sem navegador.
   Carrega app/provas/banco.js e app/js/dados/catalogo.js como o site carrega,
   lista os problemas encontrados pelo catálogo e confere se cada imagem existe no disco. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.resolve(__dirname, '..', 'app');
const ctx = { window: {}, console };
vm.createContext(ctx);
for (const f of ['provas/banco.js', 'js/dados/catalogo.js']) vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f });
const B = ctx.window.ZBank, info = B.info;

const srcs = new Set();
const grab = s => String(s).replace(/src="([^"]+)"/g, (m, x) => (srcs.add(x), m));
B.questoes.forEach(q => { q.enunciado.forEach(b => { if (b.t === 'img' && b.src) srcs.add(b.src); if (b.x) grab(b.x); }); q.alternativas.forEach(grab); });
Object.values(B.textos).forEach(t => t.img && srcs.add(t.img));
const faltando = [...srcs].filter(s => !fs.existsSync(path.join(APP, s)));

/* números de questão contínuos em cada prova */
const lacunas = [];
B.provas.forEach(e => {
  const ns = [...new Set(B.questoes.filter(q => q.prova === e.id).map(q => q.n))].sort((a, b) => a - b);
  const pend = new Set(e.pendente ? e.pendente.questoes : []);
  for (let i = 1; i < ns.length; i++) {
    const buraco = []; for (let k = ns[i - 1] + 1; k < ns[i]; k++) buraco.push(k);
    if (buraco.some(k => !pend.has(k))) lacunas.push(`${e.id}: ${ns[i - 1]} → ${ns[i]}`);
  }
});

console.log(`Questões: ${info.total} (${info.unique} ids únicos) · textos de apoio: ${Object.keys(B.textos).length} · provas: ${B.provas.length}`);
console.log('Por vestibular:', JSON.stringify(info.porVestibular), '· línguas:', JSON.stringify(info.porLingua));
console.log('Por prova:', info.provas.map(p => `${p.id} ${p.questoes}q (caderno ${p.caderno})`).join(' · '));
console.log(`Anuladas: ${info.anuladas.length} · textos compartilhados: ${info.textosCompartilhados} · imagens: ${srcs.size}`);
console.log('Problemas:', info.problemas.length ? info.problemas : 'nenhum');
console.log('Imagens faltando:', faltando.length ? faltando : 'nenhuma');
console.log('Lacunas na numeração:', lacunas.length ? lacunas : 'nenhuma');
const falhou = info.problemas.length + faltando.length + lacunas.length + (info.total !== info.unique ? 1 : 0);
console.log(falhou ? `\nAUDITORIA FALHOU (${falhou})` : '\nAuditoria ok');
process.exitCode = falhou ? 1 : 0;
