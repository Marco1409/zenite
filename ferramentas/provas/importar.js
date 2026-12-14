#!/usr/bin/env node
/* Zênite — coloca uma prova nova (ou corrigida) no banco, com segurança.
   Uso:
     node ferramentas/provas/importar.js <prova.json> [--figuras <pasta>] [--pdf <arquivo.pdf>] [--substituir]
   O que faz, nesta ordem, e sem mexer em nada se algo falhar:
     1. valida o JSON contra o contrato (com as figuras e o PDF informados);
     2. se a prova já existe, exige --substituir e confere que nenhum id de questão sumiu
        (os ids guardam o histórico dos alunos). Tirar questões de propósito, só com decisão
        do Marco: --aceitar-remocao (as tentativas antigas ficam no histórico; a Store
        limpa as sessões que apontavam para elas);
     3. copia figuras para app/provas/<id>/, o PDF para app/provas/pdf/<id>.pdf e o JSON para app/provas/<id>.json;
     4. refaz o banco.js e valida o banco inteiro. */
const fs = require('fs'), path = require('path');
const L = require('./banco-lib.js');
const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const src = argv.find((a, i) => !a.startsWith('--') && !['--figuras', '--pdf'].includes(argv[i - 1]));
if (!src) { console.log('uso: node importar.js <prova.json> [--figuras <pasta>] [--pdf <arquivo.pdf>] [--substituir]'); process.exit(2); }
const d = L.lerJSON(path.resolve(src)), eid = d.prova && d.prova.id;
if (!eid) { console.log('JSON sem prova.id'); process.exit(1); }
const destJSON = path.join(L.PROVAS, eid + '.json'), destFig = path.join(L.PROVAS, eid), destPDF = path.join(L.PROVAS, 'pdf', eid + '.pdf');
const figuras = opt('--figuras'), pdf = opt('--pdf');
const pare = m => { console.log('✗ ' + m + '\nNada foi alterado.'); process.exit(1); };

/* 2. substituição */
if (fs.existsSync(destJSON)) {
  if (!argv.includes('--substituir')) pare(`a prova ${eid} já existe. Use --substituir para trocar.`);
  const antes = L.lerJSON(destJSON).questoes.map(q => q.id), agora = new Set(d.questoes.map(q => q.id));
  const sumiram = antes.filter(id => !agora.has(id));
  if (sumiram.length && argv.includes('--aceitar-remocao')) console.log(`  aviso: ${sumiram.length} questão(ões) saem do banco (--aceitar-remocao): ${sumiram.join(', ')}`);
  else if (sumiram.length) pare(`estas questões sumiriam e o histórico dos alunos perderia a referência: ${sumiram.join(', ')}`);
}
/* 1. validação numa cópia temporária das figuras e do PDF */
const backup = [];
const copiar = (de, para) => {
  if (fs.existsSync(para)) { const b = para + '.bak-importar'; fs.renameSync(para, b); backup.push([para, b]); } else backup.push([para, null]);
  fs.cpSync(de, para, { recursive: true });
};
const desfazer = () => backup.reverse().forEach(([p, b]) => { fs.rmSync(p, { recursive: true, force: true }); if (b) fs.renameSync(b, p); });
try {
  if (figuras) copiar(path.resolve(figuras), destFig);
  if (pdf) { if (!d.prova.pdf) d.prova.pdf = `provas/pdf/${eid}.pdf`; copiar(path.resolve(pdf), path.join(L.RAIZ, 'app', d.prova.pdf)); }
  const r = L.validarProva(d, destJSON);
  const outros = L.arquivosDeProva().filter(x => x.dados.prova.id !== eid).flatMap(x => x.dados.questoes.map(q => q.id));
  d.questoes.filter(q => outros.includes(q.id)).forEach(q => r.erros.push(`${q.id}: id já existe em outra prova`));
  r.avisos.forEach(a => console.log('  aviso ' + a));
  if (r.erros.length) { r.erros.forEach(e => console.log('  erro  ' + e)); desfazer(); pare(`${r.erros.length} erro(s) no JSON.`); }
  /* 3–4. gravar e refazer o banco */
  if (fs.existsSync(destJSON)) { fs.copyFileSync(destJSON, destJSON + '.bak-importar'); backup.push([destJSON, destJSON + '.bak-importar']); } else backup.push([destJSON, null]);
  fs.writeFileSync(destJSON, JSON.stringify(d, null, 1));
  const banco = path.join(L.PROVAS, 'banco.js');
  fs.copyFileSync(banco, banco + '.bak-importar'); backup.push([banco, banco + '.bak-importar']);
  fs.writeFileSync(banco, L.gerarJS(L.montar()));
  const todos = L.arquivosDeProva().map(x => L.validarProva(x.dados, x.arquivo)).flatMap(x => x.erros);
  if (todos.length) { todos.forEach(e => console.log('  erro  ' + e)); desfazer(); pare('o banco inteiro ficou com erros.'); }
} catch (e) { desfazer(); pare('falhou: ' + e.message); }
backup.forEach(([, b]) => b && fs.rmSync(b, { recursive: true, force: true }));
console.log(`✓ ${d.prova.titulo}: ${d.questoes.length} questões importadas. banco.js refeito.\nAgora: node testes/auditoria.js e npm test (em testes/).`);
