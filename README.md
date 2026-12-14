# Zênite

Banco de questões dos vestibulares de Medicina da **UFRGS** e da **PUCRS**. Tem provas reais de 2026 e 2027, separadas por matéria e conteúdo, além de simulados no formato do caderno, revisão, desempenho, XP e nível.

O site é feito com HTML, CSS e JavaScript puros: sem build, sem framework, sem dependências para rodar.

## Abrir no computador

- **Mac, sem terminal:** dê dois cliques em `Abrir-Zenite.command`. O navegador abre em http://localhost:8765/app/. Para parar, feche a janela do Terminal que apareceu. Se o macOS avisar que o arquivo é de desenvolvedor não identificado: botão direito → **Abrir** → **Abrir**.
- **Com terminal:** `cd testes && npm start`, ou `python3 -m http.server 8765` na raiz. Depois abra http://localhost:8765/app/.

Precisa de servidor local: aberto direto do arquivo (`file://`), o navegador bloqueia as texturas do efeito de papel rasgado.

## Pastas

- `app/`: **o site atual**, onde se desenvolve. Está dividido em `js/{dados,servicos,componentes,paginas,nucleo,efeitos}`, `css/` e `provas/` (o banco).
- `testes/`: servidor local e testes automáticos (`npm test`).
- `docs/`: contratos de dados (`CONTRATOS.md`) e relatórios.
- `ferramentas/provas/`: transforma o PDF de uma prova no banco (veja `LEIAME.md`).
- `versoes/`: cópias congeladas das versões anteriores (v0, v1, v2). Não edite.
- `referencias/`: telas de referência do design.

## Desenvolvimento com mais de um agente

O Zênite é desenvolvido em paralelo pelo Claude Code e pelo Codex, em branches e worktrees separadas.

- `AGENTS.md`: arquitetura, como rodar e testar, regras e padrões visuais. Os dois agentes leem.
- `TASKS.md`: quem faz o quê, nomes das branches e ordem de integração.
- `docs/CONTRATOS.md`: formato dos dados, quem é dono de cada arquivo e os pontos de extensão.
