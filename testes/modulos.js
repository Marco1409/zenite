/* Zênite — confere a montagem dos módulos, sem navegador:
   - todo <script> e <link> do index.html existe e todo arquivo de js/ e css/ está ligado;
   - cada arquivo tem sintaxe válida;
   - cada nome que um módulo pega de window.Z (const { ... } = Z) foi exportado
     (Object.assign(Z, { ... })) por um script carregado ANTES dele. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.resolve(__dirname, '..', 'app');
const html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
const erros = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const rel = f => path.relative(APP, f).split(path.sep).join('/');

[...scripts, ...styles].forEach(s => fs.existsSync(path.join(APP, s)) || erros.push(`não existe: ${s}`));
walk(path.join(APP, 'js')).map(rel).filter(f => f.endsWith('.js') && !scripts.includes(f)).forEach(f => erros.push(`fora do index.html: ${f}`));
walk(path.join(APP, 'css')).map(rel).filter(f => f.endsWith('.css') && !styles.includes(f)).forEach(f => erros.push(`fora do index.html: ${f}`));

const names = s => s.split(',').map(x => x.trim().split(':')[0].trim()).filter(Boolean);
const exported = new Map();
scripts.filter(s => s.startsWith('js/')).forEach(s => {
  const src = fs.readFileSync(path.join(APP, s), 'utf8');
  try { new vm.Script(src, { filename: s }); } catch (e) { erros.push(`sintaxe em ${s}: ${e.message}`); return; }
  const need = src.match(/const \{([^}]*)\} = Z;/);
  if (need) names(need[1]).forEach(n => exported.has(n) || erros.push(`${s} usa "${n}", que nenhum script anterior exporta em window.Z`));
  for (const m of src.matchAll(/Object\.assign\(Z, \{([^}]*)\}\);/g)) names(m[1]).forEach(n => {
    if (exported.has(n) && exported.get(n) !== s) erros.push(`"${n}" exportado duas vezes: ${exported.get(n)} e ${s}`);
    exported.set(n, s);
  });
});
console.log(`${scripts.length} scripts, ${styles.length} folhas de estilo, ${exported.size} nomes em window.Z`);
console.log(erros.length ? erros.join('\n') + `\n\nMÓDULOS: ${erros.length} problema(s)` : 'Módulos ok');
process.exitCode = erros.length ? 1 : 0;
