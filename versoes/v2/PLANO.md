# Zênite v2 — plano

A v2 começou como cópia da v1 (`versoes/v1`). As telas de referência estão em
`referencias/v2-claro-escuro/` (01–10, cada uma em `-claro` e `-escuro`), com os textos
exatos em `textos.txt`. Seguir as telas quase à risca; pequenos ajustes pra ficar mais
elegante são bem-vindos.

## Pedidos do Marco para a v2

1. Seguir o PDF claro/escuro (mais gamificado).
2. **Uma transição diferente pra cada troca de aba**, nada de transição padrão única.
   Início→Questões é uma, Questões→Provas é outra, e assim por diante.
3. **Tirar o ranking** (Liga, posição, "subiu 14 posições"). Manter a **sequência**.
4. **XP de verdade**: questão certa = 5 XP, prova concluída = 100 XP, e outras regras
   (abaixo). Nível sobe com XP.
5. **Desempenho bem detalhado**: quantas questões de cada matéria e de cada conteúdo
   (ex.: Química Inorgânica, Química Geral…), acertos, erros e taxa; tópicos com mais
   erros dizendo a matéria e quantas errou de quantas.
6. Escrever "PUCRS" (sem hífen), como no PDF novo.

## Estado

- [x] `js/data.js`: 25 questões de Citologia, desempenho por matéria/conteúdo
  (515 questões, 78 erros, 85%), provas, fila de revisão. `perf(v)` e `pairs()`
  calculam tudo, então os números sempre fecham.
- [x] `assets/`: `ceu-noite.webp`, `atena-noite.webp` (modo escuro) e
  `aluno-comemora.webp` (personagem comemorando, aparece no acerto).
- [x] `js/store.js`: XP, nível, sequência, respostas, missões (localStorage `zenite-v2`).
- [x] `css/app.css`: novo visual (tokens abaixo).
- [x] `js/pages.js`: reescrever as telas.
- [x] `js/tear.js`: estilos de véu por transição (`uStyle`, `uDir`, `uOrigin`) e
  texturas por tema.
- [x] `js/app.js`: mapa de transições, troca de tema remontando a página,
  animação "+5 XP" voando até o avatar, tela de subida de nível.
- [x] Testar claro/escuro, todas as rotas, celular.

## Testado (13/12/2026)

Todas as rotas em claro e escuro (1440×900), celular (iPhone 13), os 9 estilos de rasgo,
acerto com "+5 XP" voando até o avatar, subida de nível (24 → 25) com o cartão, troca de
tema mantendo as respostas. Nenhum erro no console, sem rolagem horizontal no celular.

## Tokens (medidos no PDF, página 1440 de largura)

| | claro | escuro |
|---|---|---|
| fundo | `#f5f8ff` | `#0a101e` |
| superfície (cartões, cabeçalho) | `#ffffff` | `#131e31` |
| campo / trilho | `#e9eff9` | `#202d44` |
| linha | `#e3e7eb` | `#2b394b` |
| texto | `#101f3a` | `#f4f5fe` |
| texto apagado | `#485975` | `#b2bdcd` |
| azul (botão primário) | `#1d58d5`, texto branco | `#92baff`, texto `#0a101e` |
| botão escuro | `#101f3a` | `#f4f5fe` com texto escuro |
| painel navy (Perfil/Revisão) | `#081c33` | `#14253c` |
| botão branco no navy | `#ffffff` | `#c0d6fc` |
| avatar fundo | `#cbdff6` | `#354567` |
| item de nav ativo | `#e1edff` / `#1d58d5` | `#192f54` / `#92baff` |
| sequência (pílula) | `#ffebcf`, ponto `#ef8d34`, texto `#974809` | `#402e23`, `#f3c78d`, `#ffc381` |
| alternativa | `#f3f6fb` | `#1b263c` |
| selecionada | `#eaf3ff` / azul | `#1a3253` / `#92baff` |
| certa | `#e3f4ec` / `#147653` | `#112f2b` / `#80dfbc` |
| errada | `#fbe9e5` / `#ab3328` | `#40232a` / `#ffa49b` |

Tons dos cartões (fundo / texto / ícone ou barra):

- azul `#e1edff / #1956c6 / #2c71ee` — escuro `#192f54 / #99c2ff`
- verde `#d6f5e7 / #066954 / #12a37c` — escuro `#103a35 / #77e3bf`
- roxo `#ebe5ff / #6544c2 / #8665e8` — escuro `#302749 / #c9b2ff`
- laranja `#ffebcf / #974809 / #ef8d34` (ícone `#d07432`) — escuro `#402e23 / #ffc381`
- vermelho `#ffe3e2 / #ac3349 / #f06879` — escuro `#432638 / #ff9ba8`
- teal (barra) `#259bb8` — escuro `#70d8eb`
- UFRGS `#1d58d5` / PUCRS `#d07432` — escuro `#92baff` / `#e6ac78`

Medidas: cabeçalho flutuante x31 y10, 1378×72, raio 36. Conteúdo 1324 (margem 58).
Cartões brancos 1372 (24 px pra fora do conteúdo), raio 25. Cartões de número raio 24,
cartões de link raio 22, botões em pílula 52 de altura (raio 26), banners raio ~32.
Fontes: Times New Roman (Tinos) e Helvetica Neue (Arimo).

## Gamificação

- Acertar questão **+5 XP**; acertar uma que tinha errado **+10**; missão do dia **+25**;
  simulado terminado **+50**; prova concluída **+100**; dia a mais na sequência **+10**.
- XP pra passar do nível n pro n+1: `210 + 20·n` (nível 24 → 690, como no PDF).
- Títulos por nível: Aurora (1–9), Cometa (10–19), Constelação (20–29), Zênite (30+).
- Sem ranking. Onde o PDF tem Ranking: Início → cartão "Sequência"; Perfil → "XP total";
  aba Ranking → "Conquistas" e "XP e níveis".
- Avatar do cabeçalho com anel de progresso do nível; "+5 XP" voa até ele; ao subir de
  nível, cartão com o personagem comemorando.

## Transições (véu de papel rasgado)

Saída da página de origem + entrada da de destino + direção pela ordem do menu,
então cada par é diferente:

| página | saída (cobre) | entrada (revela) | papel |
|---|---|---|---|
| landing | sobe de baixo | abre na horizontal (pálpebra) | céu |
| início | varre de lado | rasga do centro | céu |
| questões | tiras (fragmentadora) | furos que se juntam | céu |
| provas | diagonal (rasgo da Atena) | racha no meio | Atena |
| simulados | íris fechando | tiras | céu |
| desempenho | cai de cima | colunas subindo (gráfico) | céu |
| revisão | do canto | diagonal | Atena |
| perfil | íris no avatar | íris abrindo do avatar | céu |

Tema: círculo crescendo do botão de tema e abrindo do mesmo ponto; a página é
remontada embaixo do véu com as imagens noturnas.
