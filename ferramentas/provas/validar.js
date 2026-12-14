#!/usr/bin/env node
/* Zênite — valida todas as provas de app/provas/ contra docs/CONTRATOS.md §2:
   campos, matérias, dificuldades, línguas, ids, numeração do caderno, alternativas,
   resposta, textos de apoio, imagens, PDF, gabarito oficial guardado em gabaritos/
   e se o banco.js está em dia com os JSON. Uso: node ferramentas/provas/validar.js [prova.json…] */
const fs = require('fs'), path = require('path');
const L = require('./banco-lib.js');
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const lista = args.length ? args.map(f => ({ arquivo: path.resolve(f), dados: L.lerJSON(path.resolve(f)) })) : L.arquivosDeProva();
let erros = 0, avisos = 0;
const ids = new Map();
for (const { arquivo, dados } of lista) {
  const r = L.validarProva(dados, arquivo);
  (dados.questoes || []).forEach(q => { if (ids.has(q.id)) r.erros.push(`${q.id}: id também existe em ${ids.get(q.id)}`); ids.set(q.id, path.basename(arquivo)); });
  erros += r.erros.length; avisos += r.avisos.length;
  console.log(`${r.erros.length ? '✗' : '✓'} ${path.basename(arquivo)}: ${(dados.questoes || []).length} questões, ${r.erros.length} erro(s), ${r.avisos.length} aviso(s)`);
  r.erros.forEach(e => console.log('   erro  ' + e));
  r.avisos.forEach(a => console.log('   aviso ' + a));
}
if (!args.length) {
  const atual = fs.readFileSync(path.join(L.PROVAS, 'banco.js'), 'utf8');
  if (L.corpo(atual) !== L.corpo(L.gerarJS(L.montar(lista)))) { erros++; console.log('✗ banco.js desatualizado em relação aos JSON: rode node ferramentas/provas/empacotar.js'); }
  else console.log('✓ banco.js em dia com os JSON');
}
console.log(erros ? `\nVALIDAÇÃO FALHOU: ${erros} erro(s)` : `\nValidação ok (${avisos} aviso(s))`);
process.exitCode = erros ? 1 : 0;
