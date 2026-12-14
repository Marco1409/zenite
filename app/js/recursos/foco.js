(function () {
'use strict';
const Z = window.Z;
const { Store, pad2, LETTERS } = Z;
const html = () => `<div class="q-ferramentas">
  <div class="q-tools" role="group" aria-label="Ferramentas de resolução">
    <button class="chip" data-foco aria-pressed="false">Modo foco</button>
    <span class="q-tempo" role="timer" aria-label="Tempo na questão">00:00</span>
    <button class="link" data-desgrifar hidden>Limpar grifos</button>
  </div>
</div>`;

function botaoRisco(i) {
  return `<button type="button" class="opt-riscar" data-riscar="${i}" aria-pressed="false" aria-label="Riscar alternativa ${LETTERS[i]}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7c-.5-2-2.4-3-5-3-3.2 0-5 1.4-5 3.4 0 1 .4 1.7 1.3 2.3M15 14.3c1.4.6 2 1.4 2 2.5 0 1.9-2.1 3.2-5 3.2-2.8 0-4.9-1.1-5.5-3.4M3 12h18"/></svg>
  </button>`;
}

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
  const page = $('.page'), tools = $('.q-ferramentas'), foco = $('[data-foco]');
  const limpar = $('[data-desgrifar]'), tempo = $('.q-tempo');
  const grifar = document.createElement('button');
  grifar.type = 'button';
  grifar.className = 'q-grifar';
  grifar.dataset.grifar = '';
  grifar.textContent = 'Grifar';
  grifar.hidden = true;
  page.append(grifar);
  let id, marcacoes, selecao;
  function salvar() {
    if (!id) return;
    Store.ext('foco')[id] = marcacoes;
    Store.save();
  }
  function alternarFoco() {
    const on = page.classList.toggle('modo-foco');
    foco.classList.toggle('on',on);
    foco.setAttribute('aria-pressed',String(on));
    foco.textContent = on ? 'Sair do foco' : 'Modo foco';
    ctx.refresh();
    ctx.scrollTo($('.qs'),on ? -16 : -100);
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
      const b = el.parentElement.querySelector('[data-riscar]');
      if (b) {
        b.hidden = el.disabled;
        b.setAttribute('aria-pressed', String(on));
        b.title = (on ? 'Restaurar' : 'Riscar') + ' alternativa ' + LETTERS[el.dataset.i];
        b.setAttribute('aria-label',b.title);
      }
      if (on) el.setAttribute('aria-description','Alternativa riscada');
      else el.removeAttribute('aria-description');
    });
  }
  function fechar() {
    grifar.hidden = true;
    selecao = null;
  }
  function blocos() {
    return [$('.q-stem'), ...root.querySelectorAll('.q-text-b')];
  }
  function render(s,q) {
    tools.hidden = !q;
    fechar();
    id = q ? s.id + ':' + q.id : null;
    if (!id) return;
    marcacoes = { riscos: [], grifos: [], apoio: {}, ...Store.ext('foco')[id] };
    pintarRiscos();
    blocos().forEach((bloco,i) => {
      const faixas = i ? marcacoes.apoio[i] : marcacoes.grifos;
      if (faixas?.length) destacar(bloco,faixas);
    });
    limpar.hidden = !marcacoes.grifos.length && !Object.keys(marcacoes.apoio).length;
    relogio(s.qms[q.id]);
  }
  function risco(i) {
    const l = marcacoes.riscos;
    marcacoes.riscos = l.includes(i) ? l.filter(x => x !== i) : [...l,i];
    pintarRiscos(); salvar();
  }
  function restaurar(i) {
    if (marcacoes.riscos.includes(i)) risco(i);
  }
  function oferecerGrifo() {
    const s = window.getSelection();
    if (!id || tools.inert || !s?.rangeCount || s.isCollapsed) return fechar();
    const range = s.getRangeAt(0);
    const lista = blocos();
    const i = lista.findIndex(b => b?.contains(range.commonAncestorContainer));
    if (i < 0 || !range.toString().trim()) return fechar();
    const bloco = lista[i];
    const antes = document.createRange();
    antes.selectNodeContents(bloco);
    antes.setEnd(range.startContainer,range.startOffset);
    const de = antes.toString().length;
    selecao = { bloco, i, de, ate: de + range.toString().length };
    const rect = bloco.getBoundingClientRect();
    const linhas = [...range.getClientRects()].filter(r => r.width && r.height &&
      r.bottom > Math.max(0,rect.top) && r.top < Math.min(innerHeight,rect.bottom));
    if (!linhas.length) { grifar.hidden = true; return; }
    const linha = s.focusNode === range.startContainer && s.focusOffset === range.startOffset
      ? linhas[0] : linhas[linhas.length-1];
    grifar.hidden = false;
    const w = grifar.offsetWidth, h = grifar.offsetHeight;
    const x = (linha.left + linha.right - w)/2;
    const y = linha.bottom + h + 12 < innerHeight ? linha.bottom + 8 : linha.top - h - 8;
    grifar.style.left = Math.max(8,Math.min(x,innerWidth - w - 8)) + 'px';
    grifar.style.top = Math.max(8,Math.min(y,innerHeight - h - 8)) + 'px';
  }
  ctx.on(document,'selectionchange',oferecerGrifo);
  const reposicionar = () => { if (selecao) oferecerGrifo(); };
  ctx.on(document,'scroll',reposicionar,true);
  ctx.on(window,'resize',reposicionar);
  ctx.on(grifar,'pointerdown',e => e.preventDefault());
  ctx.on(grifar,'click',() => {
    if (!selecao || tools.inert) return;
    const { bloco, i, de, ate } = selecao;
    const faixas = i ? marcacoes.apoio[i] || [] : marcacoes.grifos;
    const lista = [...faixas,[de,ate]].sort((a,b) => a[0]-b[0]);
    const unidas = [];
    for (const [a,b] of lista) {
      const anterior = unidas[unidas.length-1];
      if (anterior && a <= anterior[1]) anterior[1] = Math.max(anterior[1],b);
      else unidas.push([a,b]);
    }
    fechar();
    window.getSelection().removeAllRanges();
    if (i) marcacoes.apoio[i] = unidas;
    else marcacoes.grifos = unidas;
    destacar(bloco,unidas);
    limpar.hidden = false; salvar();
  });
  ctx.on(limpar,'click',() => {
    marcacoes.grifos = [];
    marcacoes.apoio = {};
    blocos().forEach(b => destacar(b,[]));
    limpar.hidden = true; salvar();
  });
  ctx.on(foco,'click',alternarFoco);
  ctx.on(document,'keydown',e => {
    if (e.key !== 'Escape') return;
    if (selecao) { fechar(); window.getSelection().removeAllRanges(); }
    else if (page.classList.contains('modo-foco')) alternarFoco();
  });
  return { render, relogio, risco, restaurar, confirmar: pintarRiscos };
}
const Foco = { html, botaoRisco, mount };
Object.assign(Z, { Foco });
})();
