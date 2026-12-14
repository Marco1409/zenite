# AGENTS.md: guia para agentes (Claude Code e Codex)

Leia este arquivo inteiro antes de qualquer mudança. Depois leia `docs/CONTRATOS.md` (contratos de dados e quem é dono de cada arquivo) e `TASKS.md` (o que é seu).

## 1. O que é o Zênite

O Zênite é um banco de questões para quem presta vestibular de Medicina na **UFRGS** e na **PUCRS**. Ele traz provas reais (2026 e 2027) separadas por matéria e conteúdo, simulados no formato do caderno impresso, revisão das erradas, desempenho por área, XP, nível, missões e sequência de dias.

- O banco tem **295 questões reais**, 34 textos de apoio, 4 provas, 56 figuras e os PDFs originais.
- **Nunca** troque nem complete o banco com questões inventadas ou "de exemplo".

## 2. Arquitetura

- O site é estático: **HTML, CSS e JavaScript puros, sem build, sem framework e sem dependências de execução** (as bibliotecas de animação estão copiadas em `app/vendor/`).
- Os scripts são **clássicos**, não módulos ES. Assim o site roda de qualquer servidor estático e o `index.html` define a ordem de carga.
- Cada arquivo de `js/` é uma IIFE. Os arquivos se comunicam por poucos objetos globais:
  - `window.ZBank`: o banco de questões (`provas/banco.js`), enriquecido por `js/dados/catalogo.js`.
  - `window.Store`: **a única camada de dados do aluno** (`js/dados/store.js`). Toda resposta, sessão, XP e tempo passa por ela.
  - `window.Z`: a vitrine de módulos. Cada arquivo publica o que cria com `Object.assign(Z, {...})` e pega o que usa com `const {...} = Z;`.
  - `window.Pages`: as páginas. Cada página segue `{ title, html(), mount(root, ctx) }`.
  - `window.ZIcons`, `window.Tear`: ícones e o efeito de papel rasgado.
- `js/nucleo/app.js` faz o resto: roteador por hash (`#/questoes`, `#/provas`…), tema claro/escuro, cabeçalho e menu, transições, recompensas (XP voando, subida de nível), aviso de inatividade e aviso de armazenamento.
  - O `ctx` entregue a `mount` traz `on, scene, toast, go, reward, scrollTo, refresh, swapText, countFromTo, tabs, onEnter, cleanup[]`.
- **Animações**: GSAP 3 (ScrollTrigger, SplitText) e Lenis.
  - Os elementos com `data-a` entram animados.
  - `data-count` conta números até o valor. Só use números nele.

Ordem de carga (em `app/index.html`):

```
vendor (gsap, ScrollTrigger, SplitText, lenis)
→ js/efeitos/tear.js
→ provas/banco.js → js/dados/catalogo.js → js/dados/supabase.js → js/dados/store.js → js/dados/nuvem.js
→ js/componentes/base.js
→ js/servicos/sessoes.js → js/servicos/desempenho.js
→ js/paginas/*.js
→ js/nucleo/app.js
```

## 3. Tecnologias

- HTML5, CSS3 (variáveis CSS para os temas) e JavaScript ES2020 no navegador.
- GSAP 3.15.1 + ScrollTrigger + SplitText, Lenis (rolagem suave), em `app/vendor/`.
- Fontes Arimo e Tinos (Google Fonts).
- Armazenamento: `localStorage`, com cópia em memória quando o navegador bloqueia.
- Testes: Node 18+ e Playwright (Chromium).
- Ferramentas de importação de provas (`ferramentas/provas/`): do PDF ao JSON em Python 3 com Pillow e `pdftotext`/`pdftoppm` do Poppler; validação, importação, gabarito e empacotamento em Node, sem dependências.

## 4. Estrutura de pastas

```
zenite/
├── AGENTS.md                 este guia
├── CLAUDE.md                 aponta para este guia (o Claude Code lê CLAUDE.md)
├── TASKS.md                  divisão de tarefas Claude × Codex
├── README.md
├── Abrir-Zenite.command      duplo clique no Mac: sobe o servidor e abre o site
├── index.html                página que lista as versões (atual = app/)
├── app/                      ★ O SITE ATUAL: é aqui que se desenvolve
│   ├── index.html
│   ├── assets/               imagens (céu claro/escuro, avatares, texturas do rasgo)
│   ├── vendor/               GSAP, ScrollTrigger, SplitText, Lenis
│   ├── provas/               BANCO DE QUESTÕES
│   │   ├── banco.js          gerado: não edite à mão
│   │   ├── <prova>.json      fonte de cada prova
│   │   ├── <prova>/          figuras da prova
│   │   └── pdf/              PDFs originais
│   ├── css/
│   │   ├── base.css          variáveis dos temas, reset, tipografia
│   │   ├── componentes.css   botões, superfícies, rasgo, logo, tema, landing, cabeçalho, rodapé
│   │   ├── paginas/          um arquivo por página
│   │   ├── efeitos.css       XP voando, subida de nível, véu, menu
│   │   ├── toast.css
│   │   ├── responsivo.css    todas as @media da base
│   │   └── complementos.css  sessões, período, revisão, avisos (com as próprias @media)
│   └── js/
│       ├── efeitos/tear.js         papel rasgado (canvas)
│       ├── dados/catalogo.js       conteúdos canônicos, contagens e auditoria do banco
│       ├── dados/supabase.js       contas (Supabase Auth) e a tabela progresso, sem biblioteca
│       ├── dados/store.js          dados do aluno: tentativas, sessões, XP, tempo, simulados, revisão
│       ├── dados/nuvem.js          sincronização com a nuvem quando o perfil tem conta
│       ├── componentes/base.js     ícones, cabeçalho, rodapé, cartões, barras, textos de questão, utilitários
│       ├── servicos/sessoes.js     sessões de estudo e recomendação
│       ├── servicos/desempenho.js  períodos e cálculo de desempenho
│       ├── paginas/                landing, inicio, perfil, desempenho, questoes, provas, simulados, caderno, revisao, conta
│       └── nucleo/app.js           roteador, tema, menu, recompensas, inicialização
├── docs/
│   ├── CONTRATOS.md          ★ contratos de dados e donos dos arquivos
│   ├── RELATORIO-REVISAO.md  relatório da revisão estrutural
│   └── PLANO-v2.md
├── testes/                   servidor local + testes (Node)
├── ferramentas/provas/       pipeline PDF → JSON → banco.js (Python); veja LEIAME.md
├── ferramentas/supabase/     esquema do banco na nuvem (contas); veja LEIAME.md
├── referencias/              telas de referência do design
└── versoes/                  CÓPIAS CONGELADAS (v0, v1, v2). Não edite.
```

## 5. Como executar

- **Sem terminal (Mac):** dois cliques em `Abrir-Zenite.command`. Se o macOS bloquear: botão direito → Abrir → Abrir.
- **Com terminal:** `cd testes && npm start`, depois abra http://localhost:8765/app/.
  - Sem Node: `python3 -m http.server 8765` na raiz do repositório.
- **Claude Code:** `.claude/launch.json` já define a configuração `zenite`.
- Abrir o `index.html` direto (`file://`) **não funciona direito**: o navegador bloqueia as texturas do rasgo. Use sempre um servidor.

## 6. Como testar

```bash
cd testes
npm install                 # só na primeira vez
npx playwright install chromium   # só na primeira vez
npm test                    # tudo: módulos → validação → banco → importação → contratos → navegação → simulados → contas → fluxos → responsivo (~6 min)
npm run rapido              # módulos, banco e ferramentas, sem navegador (~3 s)
```

| Teste | O que garante |
|---|---|
| `modulos.js` | todo arquivo está ligado no `index.html`; sintaxe; cada nome pego de `window.Z` foi publicado antes; nenhum nome publicado duas vezes |
| `validacao.js` | cada JSON de prova segue o contrato; gabaritos oficiais guardados batem; `banco.js` em dia com os JSON |
| `auditoria.js` | banco sem ids repetidos, duplicatas, gabarito inválido, texto de apoio ou imagem faltando, lacuna na numeração |
| `importacao.js` | as ferramentas de `ferramentas/provas/` pegam cada tipo de erro e nunca deixam o banco pela metade (roda numa cópia) |
| `contratos.js` | `Store.ext`, `extra` nas tentativas e rotas com `rota: true` (docs/CONTRATOS.md §5) |
| `contas.js` | 31 verificações com um Supabase de mentira: entrar, link do e-mail, dois aparelhos juntando sem duplicar XP, salvas, sem conexão, sair, perfis, cópia de segurança |
| `fluxos.js` | 59 verificações: usuário novo, sessões, retomada, provas, simulados, revisão, desempenho, XP sem duplicar, migração do formato antigo, duas abas, inatividade |
| `responsivo.js` | nenhuma página rola na horizontal em iPhone 13, iPad e desktop 1440; sem erros no console |

Os testes servem `app/` sozinhos, sem precisar de `npm start`. Capturas de tela e resultados vão para `testes/saida/` (ignorada pelo Git).

**Toda branch passa em `npm test` antes de ser integrada.** Funcionalidade nova vem com teste novo em `testes/` (arquivo próprio, ex. `testes/confianca.js`, ligado em `executar.js`).

## 7. Estrutura dos dados

O detalhe completo está em **`docs/CONTRATOS.md`**. Em resumo:

- **Banco** (`ZBank`): `provas[]`, `textos{}`, `questoes[]`. `questao.id` é estável e é a chave de tudo.
- **Aluno** (`localStorage` `zenite:v3:<perfil>`): `attempts[]` só cresce e é a fonte de toda estatística. Também `sessions{}`, `xp[]` (com `ref` única), `study{dia: segundos}`, `saved`, `sims`, `srs`, `ext{}`.
- O formato antigo (`zenite-v2`) é migrado e mantido como cópia.
- **Extensões sem mexer na Store:** use `Store.ext('<funcionalidade>')` para dados próprios e `Store.answer(q, pick, { sid, extra })` para dados de uma resposta.
- **Página nova sem mexer no roteador:** registre `Pages.<rota> = { rota: true, … }`.

## 8. Regras de desenvolvimento

1. **Não simplifique o site e não remova funcionalidades**, imagens, avatares, animações, questões, provas, gabaritos ou temas. Na dúvida, pergunte.
2. **Nunca use dados de demonstração.** Estatística vem de `Store.attempts`; questão vem de `ZBank`.
3. **Respostas só por `Store.answer`.** Não escreva no `localStorage` direto nem mexa em `Store.data`.
4. **XP:** 5 por acerto, 100 por prova concluída. A sequência de dias fica. **Sem ranking.**
5. **Cada um nos seus arquivos.** A tabela de donos está em `docs/CONTRATOS.md` §1. Arquivo compartilhado: só adição, em mudança pequena e separada (§7 do contrato).
6. **Não edite `versoes/`.** São cópias congeladas. Tudo acontece em `app/`.
7. **Não edite `app/provas/banco.js` à mão.** Prova nova ou corrigida entra por `node ferramentas/provas/importar.js`; gabarito oficial por `gabarito.js` (veja `ferramentas/provas/LEIAME.md`).
8. **CSS:** a ordem dos `<link>` no `index.html` é a cascata, então não reordene. Regras de uma página ficam em `css/paginas/<página>.css`; uma funcionalidade nova pode ter o próprio `css/recursos/<nome>.css`, ligado no fim.
9. **JS:** arquivo novo = IIFE + `'use strict'` + `const {…} = Z;` + `Object.assign(Z, {…})`. Rode `npm run modulos`.
10. **Textos em português do Brasil**, no tom do site (direto, segunda pessoa "tu"). Comentários de código podem ser em português ou inglês.
11. **Commits pequenos**, mensagem em português no imperativo ("Adiciona grau de confiança na resposta").

### Git: branches e worktrees

- `main` é a linha integrada e sempre passa em `npm test`. Ninguém comita direto nela.
- Cada tarefa tem uma branch: `claude/<tarefa>` ou `codex/<tarefa>` (nomes em `TASKS.md`).
- Para trabalhar ao mesmo tempo sem um mexer na pasta do outro, use **worktrees**:

```bash
# a partir da pasta do repositório
git fetch origin
git worktree add ../zenite-codex-confianca -b codex/confianca origin/main
git worktree add ../zenite-claude-contas  -b claude/contas  origin/main
git worktree list
# terminou e integrou:
git worktree remove ../zenite-codex-confianca
```

- Mantenha a branch atualizada com `git fetch origin && git merge origin/main` (sem `rebase` de branch já publicada, e nunca `push --force` na branch do outro).
- Integração: `npm test` verde na branch → PR para `main` → revisão → merge. Mudanças em arquivo compartilhado entram **antes**, em PR própria.
- Conflito em arquivo do outro: **não resolva sobrescrevendo**. Pare e registre em `TASKS.md`.
- Em worktrees paralelas, rode o servidor em portas diferentes: `node testes/servidor.js 8766`.

## 9. Padrões visuais a preservar

- **Visual "feito por programador", profissional:** limpo, tipográfico, sem enfeite gratuito, sem emoji na interface.
- **Tipografia:** Arimo (texto, 400/500) e Tinos (títulos em serifa, classe `.serif`, também em itálico).
- **Cores:** sempre pelas variáveis de `css/base.css`, nunca hex solto.
  - Fundo `--bg`, cartões `--card`, texto `--ink`/`--muted`, azul `--blue`, marinho `--navy`.
  - Tons por área: `--t-blue|green|purple|orange|red|teal` (com `-bg` e `-i`).
  - `--ufrgs` azul e `--pucrs` laranja.
  - Acerto `--ok`/`--ok-bg`, erro `--bad`/`--bad-bg`.
- **Tema claro e escuro:** `[data-theme="dark"]` redefine as variáveis. Todo componente novo funciona nos dois.
- **Céu:** `assets/ceu.webp` (claro) e `assets/ceu-noite.webp` (escuro) nos banners. Avatares e texturas do rasgo ficam em `assets/`.
- **Papel rasgado** (`js/efeitos/tear.js`) nas bordas de banners e da landing.
- **Botões em pílula**, cabeçalho flutuante em pílula, cartões com `--shadow` suave e cantos arredondados.
- **Animação:** entradas suaves com `data-a`, números contando com `data-count`, XP voando até o nível e cena de subida de nível. Respeite `prefers-reduced-motion`, que já está no CSS.
- **Responsivo:** iPhone, iPad e desktop sem rolagem horizontal (o teste `responsivo.js` cobra isso).
- **Gamificação sóbria:** XP, nível (Aurora → Cometa → Constelação → Zênite), missões diárias, metas da semana e sequência. **Sem ranking nem comparação com outros alunos.**
