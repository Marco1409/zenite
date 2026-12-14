/* Zênite — roda todos os testes em sequência: módulos → validação → banco → importação → contratos → navegação → simulados → contas → fluxos → responsivo.
   Uso: npm test (na pasta testes/). Para só os rápidos, sem navegador: npm run rapido */
const { spawnSync } = require('child_process');
const so = process.argv.includes('--rapido') ? ['modulos.js', 'validacao.js', 'auditoria.js', 'importacao.js'] : ['modulos.js', 'validacao.js', 'auditoria.js', 'importacao.js', 'contratos.js', 'navegacao.js', 'simulados.js', 'contas.js', 'confianca.js', 'estudo.js', 'filtros.js', 'avaliacao.js', 'fluxos.js', 'responsivo.js'];
let falhou = [];
for (const f of so) {
  console.log(`\n━━━━━━━━ ${f} ━━━━━━━━`);
  const r = spawnSync(process.execPath, [f], { cwd: __dirname, stdio: 'inherit' });
  if (r.status !== 0) falhou.push(f);
}
console.log(falhou.length ? `\n✗ Falharam: ${falhou.join(', ')}` : '\n✓ Todos os testes passaram');
process.exitCode = falhou.length ? 1 : 0;
