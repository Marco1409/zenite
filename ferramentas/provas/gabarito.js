#!/usr/bin/env node
/* Zênite — confere (e aplica) o gabarito oficial de uma prova.
   O arquivo tem uma linha por questão: "<questão> <letra>", ex. "12 C", "es3 B", "33 ANULADA".
   Uso:
     node ferramentas/provas/gabarito.js <id-da-prova> <gabarito.txt>            mostra as diferenças
     node ferramentas/provas/gabarito.js <id-da-prova> <gabarito.txt> --aplicar  grava no JSON, marca
         a prova como gabarito "oficial", guarda o arquivo em gabaritos/<id>.txt e refaz o banco.js
   Depois de aplicar, corrija também o spec da prova (specAAAA.py), senão um novo build desfaz a correção:
   o validar.js acusa a diferença. */
const fs = require('fs'), path = require('path');
const L = require('./banco-lib.js');
const [eid, arq] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const aplicar = process.argv.includes('--aplicar');
if (!eid || !arq) { console.log('uso: node gabarito.js <id-da-prova> <gabarito.txt> [--aplicar]'); process.exit(2); }
const jf = path.join(L.PROVAS, eid + '.json');
if (!fs.existsSync(jf)) { console.log(`prova não encontrada: ${jf}`); process.exit(2); }
const d = L.lerJSON(jf), texto = fs.readFileSync(arq, 'utf8');
const { gab, erros } = L.lerGabarito(texto);
if (erros.length) { console.log('Gabarito com linhas que não entendi:\n  ' + erros.join('\n  ')); process.exit(1); }
const dif = L.compararGabarito(d, gab);
console.log(`${d.prova.titulo}: ${Object.keys(gab).length} respostas no gabarito, ${d.questoes.length} questões no banco, gabarito atual "${d.prova.gabarito}"`);
if (!dif.length) console.log('Nenhuma diferença.');
dif.forEach(x => console.log(`  ${x.chave.padStart(4)}  ${x.tipo}${x.banco ? `: banco ${x.banco} → oficial ${x.oficial}` : ''}`));
const bloqueia = dif.filter(x => x.tipo !== 'diferente');
if (aplicar) {
  if (bloqueia.length) { console.log('\nNão apliquei: o gabarito e o banco não têm as mesmas questões.'); process.exit(1); }
  d.questoes.forEach(q => {
    const v = gab[L.chaveDe(q, eid)];
    if (v === 'anulada') { q.anulada = true; q.resposta = null; }
    else { delete q.anulada; q.resposta = v; }
  });
  d.prova.gabarito = 'oficial';
  fs.writeFileSync(jf, JSON.stringify(d, null, 1));
  fs.mkdirSync(L.GABARITOS, { recursive: true });
  fs.writeFileSync(path.join(L.GABARITOS, eid + '.txt'), L.escreverGabarito(d));
  fs.writeFileSync(path.join(L.PROVAS, 'banco.js'), L.gerarJS(L.montar()));
  console.log(`\nAplicado: ${dif.length} resposta(s) mudaram, prova marcada como gabarito oficial, banco.js refeito.`);
  console.log('Lembre de corrigir o spec da prova e de rodar node ferramentas/provas/validar.js.');
} else if (dif.length) console.log('\nPara gravar: rode de novo com --aplicar.');
process.exitCode = !aplicar && dif.length ? 1 : 0;
