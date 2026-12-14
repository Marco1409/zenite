(function () {
'use strict';
const Z = window.Z;
const { Store, pad2 } = Z;
const html = () => `<div class="q-ferramentas">
  <div class="q-tools" role="group" aria-label="Ferramentas de resolução">
    <button class="chip" data-foco aria-pressed="false">Modo foco</button>
    <span class="q-tempo" role="timer" aria-label="Tempo na questão">00:00</span>
    <button class="chip" data-riscar aria-pressed="false">Riscar</button>
    <button class="chip" data-grifar>Grifar</button>
    <button class="link" data-desgrifar hidden>Limpar grifos</button>
    <button class="chip" data-rascunho aria-expanded="false" aria-controls="q-notas">Rascunho</button>
  </div>
  <p class="muted" data-riscar-ajuda hidden>Escolhe alternativas para riscar ou restaurar. Desativa “Riscar” para responder.</p>
  <textarea id="q-notas" class="q-notas" rows="4" maxlength="3000" aria-label="Rascunho desta questão" placeholder="Anota o teu raciocínio. O rascunho fica salvo nesta questão da sessão." hidden></textarea>
</div>`;

// Aplica os grifos aos nós de texto, sem substituir imagens ou formatação do enunciado.
function destacar(stem, faixas) {
  stem.querySelectorAll('mark[data-grifo]').forEach(m => m.replaceWith(m.textContent));
  stem.normalize();
  const walker = document.createTreeWalker(stem, NodeFilter.SHOW_TEXT);
  const nos = [];
  let offset = 0;
  while (walker.nextNode()) {
    const no = walker.currentNode;
    nos.push({ no, offset });
    offset += no.length;
  }
  for (const { no, offset } of nos) {
    for (const [de,ate] of [...faixas].reverse()) {
      const a = Math.max(0, de - offset), b = Math.min(no.length, ate - offset);
      if (b <= a) continue;
      const range = document.createRange();
      range.setStart(no,a); range.setEnd(no,b);
      const mark = document.createElement('mark');
      mark.dataset.grifo = '';
      range.surroundContents(mark);
    }
  }
}
function mount(root, ctx) {
  const $ = sel => root.querySelector(sel);
  const page = $('.page'), tools = $('.q-ferramentas'), notas = $('.q-notas');
  const riscar = $('[data-riscar]'), foco = $('[data-foco]'), rascunho = $('[data-rascunho]');
  const limpar = $('[data-desgrifar]'), tempo = $('.q-tempo');
  let id, marcacoes, selecao;
  function salvar() {
    if (!id) return;
    const d = Store.ext('foco');
    d[id] = marcacoes;
    Store.save();
  }
  function ativo(botao, on) {
    botao.classList.toggle('on',on);
    botao.setAttribute('aria-pressed', String(on));
  }
  function alternarFoco() {
    const on = page.classList.toggle('modo-foco');
    ativo(foco,on);
    foco.textContent = on ? 'Sair do foco' : 'Modo foco';
    ctx.refresh();
    ctx.scrollTo($('.qs'),on ? -16 : -100);
  }
  function modoRisco(on) {
    ativo(riscar,on);
    $('[data-riscar-ajuda]').hidden = !on;
  }
  function mostrarNotas(on) {
    notas.hidden = !on;
    rascunho.setAttribute('aria-expanded',String(on));
    rascunho.classList.toggle('on',on);
    if (on) notas.focus();
    ctx.refresh();
  }
  function relogio(seg) {
    const t = seg || 0;
    tempo.textContent = pad2(Math.floor(t/60)) + ':' + pad2(t%60);
    tempo.classList.toggle('pausado', Store.clock.paused);
  }
  function pintarRiscos() {
    root.querySelectorAll('.opt').forEach(el => {
      const on = !el.disabled && marcacoes.riscos.includes(+el.dataset.i);
      el.classList.toggle('riscada',on);
      if (on) el.setAttribute('aria-description','Alternativa riscada');
      else el.removeAttribute('aria-description');
    });
  }
  function render(s,q,respondida) {
    tools.hidden = !q;
    selecao = null;
    id = q ? s.id + ':' + q.id : null;
    if (!id) return;
    marcacoes = { riscos: [], grifos: [], texto: '', ...Store.ext('foco')[id] };
    notas.value = marcacoes.texto;
    rascunho.textContent = notas.value ? (Store.canSave ? 'Rascunho salvo' : 'Rascunho na aba') : 'Rascunho';
    mostrarNotas(false);
    modoRisco(false);
    riscar.hidden = !!respondida;
    pintarRiscos();
    destacar($('.q-stem'),marcacoes.grifos);
    limpar.hidden = !marcacoes.grifos.length;
    relogio(s.qms[q.id]);
  }
  function risco(i) {
    if (riscar.hidden || !riscar.classList.contains('on')) return false;
    const o = root.querySelector(`.opt[data-i="${i}"]`);
    if (!o) return true;
    if (o.classList.contains('sel')) { ctx.toast('Escolhe outra alternativa antes de riscar essa.'); return true; }
    const l = marcacoes.riscos;
    marcacoes.riscos = l.includes(i) ? l.filter(x => x !== i) : [...l,i];
    pintarRiscos(); salvar();
    return true;
  }
  function restaurar(i) {
    if (!marcacoes.riscos.includes(i)) return;
    marcacoes.riscos = marcacoes.riscos.filter(x => x !== i);
    pintarRiscos(); salvar();
  }
  function confirmar() {
    modoRisco(false);
    riscar.hidden = true;
    pintarRiscos();
  }
  function lerSelecao() {
    const s = window.getSelection(), stem = $('.q-stem');
    if (!s.rangeCount || s.isCollapsed || !stem) return null;
    const range = s.getRangeAt(0);
    if (!stem.contains(range.commonAncestorContainer) || !range.toString().trim()) return null;
    const antes = document.createRange();
    antes.selectNodeContents(stem);
    antes.setEnd(range.startContainer,range.startOffset);
    const inicio = antes.toString().length;
    return [inicio,inicio+range.toString().length];
  }
  ctx.on($('[data-grifar]'),'pointerdown',e => { selecao = lerSelecao(); e.preventDefault(); });
  ctx.on($('[data-grifar]'),'click',() => {
    const faixa = lerSelecao() || selecao;
    if (!faixa) return ctx.toast('Seleciona um trecho do enunciado antes de grifar.');
    selecao = null;
    const lista = [...marcacoes.grifos, faixa].sort((a,b) => a[0]-b[0]);
    const unidas = [];
    for (const [a,b] of lista) {
      const anterior = unidas[unidas.length-1];
      if (anterior && a <= anterior[1]) anterior[1] = Math.max(anterior[1],b);
      else unidas.push([a,b]);
    }
    window.getSelection().removeAllRanges();
    marcacoes.grifos = unidas;
    destacar($('.q-stem'),unidas);
    limpar.hidden = false; salvar();
  });
  ctx.on(limpar,'click',() => {
    marcacoes.grifos = [];
    destacar($('.q-stem'),[]);
    limpar.hidden = true; salvar();
  });
  ctx.on(foco,'click',alternarFoco);
  ctx.on(riscar,'click',() => modoRisco(!riscar.classList.contains('on')));
  ctx.on(rascunho,'click',() => mostrarNotas(notas.hidden));
  ctx.on(notas,'input',() => {
    marcacoes.texto = notas.value;
    salvar();
    rascunho.textContent = notas.value ? (Store.canSave ? 'Rascunho salvo' : 'Rascunho na aba') : 'Rascunho';
  });
  ctx.on(document,'keydown',e => {
    if (e.key !== 'Escape') return;
    if (!notas.hidden) { mostrarNotas(false); rascunho.focus(); }
    else if (riscar.classList.contains('on')) modoRisco(false);
    else if (page.classList.contains('modo-foco')) alternarFoco();
  });
  return { render, relogio, risco, restaurar, confirmar };
}
const Foco = { html, mount };
Object.assign(Z, { Foco });
})();
