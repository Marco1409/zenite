# Como uma prova entra no banco

Cada prova vira um JSON em `app/provas/<id>.json`. Todas juntas viram `app/provas/banco.js`, que é o arquivo que o site carrega. O formato do JSON está em `docs/CONTRATOS.md` §2.

Todos os comandos abaixo são rodados **na raiz do repositório**. `versoes/*/provas/` são cópias congeladas: não mexa nelas.

## O fluxo

**A. Do PDF ao JSON** (Python 3 + Pillow + `pdftotext`/`pdftoppm` do Poppler), numa pasta `trabalho/` fora do Git:

1. `python3 ferramentas/provas/order.py prova.pdf trabalho/o2027.txt` monta o texto do PDF na ordem de leitura (coluna da esquerda, depois a da direita), com marcas `@@PAGE n`.
2. `sh ferramentas/provas/show.sh trabalho/o2027.txt 1 200` mostra as linhas numeradas, para achar onde começa e termina cada texto, citação e figura.
3. `python3 ferramentas/provas/crop.py prova.pdf página x y largura altura trabalho/fig/<arquivo>.webp` recorta uma figura (medidas na página renderizada a 110 dpi).
4. O arquivo `specAAAA.py` diz, para cada questão, a matéria, o conteúdo, a dificuldade, a resposta e o que precisa ser reescrito à mão (fórmulas, tabelas, figuras).
   - Modelos da PUCRS: `spec26.py` e `spec27.py`.
   - Modelos da UFRGS: `specu1.py` e `specu2.py`.
5. `PROVAS=trabalho python3 ferramentas/provas/build.py spec27.py trabalho/pucrs-2027.json` gera o JSON e lista os problemas que encontrou. Para as provas da UFRGS o construtor é o `build_u.py`, com o mesmo uso.

**B. Do JSON ao site** (só Node, sem dependências):

6. `node ferramentas/provas/validar.js trabalho/pucrs-2027.json` confere o JSON contra o contrato. Corrija até não sobrar erro.
7. `node ferramentas/provas/importar.js trabalho/pucrs-2027.json --figuras trabalho/fig --pdf prova.pdf` coloca a prova no banco, nesta ordem:
   - valida o JSON;
   - copia as figuras para `app/provas/<id>/` e o PDF para `app/provas/pdf/<id>.pdf`, que é o arquivo que o botão Baixar PDF entrega;
   - grava o JSON;
   - refaz o `banco.js`;
   - valida o banco inteiro.

   Se algo falhar, **nada muda**. Para corrigir uma prova que já está no banco, use `--substituir`. A substituição é recusada se algum id de questão sumir, porque é pelo id que o histórico dos alunos encontra a questão.
8. `cd testes && npm test`: tudo verde antes de integrar.

## Gabarito oficial

Enquanto as respostas forem nossas, a prova fica com `"gabarito": "zenite"` e o `validar.js` mostra um aviso. Quando o gabarito oficial sair:

1. Escreva um `.txt` com uma linha por questão, `<questão> <letra>`. Exemplos: `12 C`, `es3 B` (línguas da PUCRS), `33 ANULADA`. Linhas com `#` são comentário.
2. `node ferramentas/provas/gabarito.js <id-da-prova> gabarito.txt` mostra as diferenças sem gravar nada.
3. `node ferramentas/provas/gabarito.js <id-da-prova> gabarito.txt --aplicar` faz o resto:
   - grava as respostas e as anuladas no JSON;
   - marca a prova como `"oficial"`;
   - guarda o arquivo em `ferramentas/provas/gabaritos/<id>.txt`;
   - refaz o `banco.js`.
4. Corrija também o `specAAAA.py` da prova, senão um novo `build.py` desfaz a correção. Se isso acontecer, o `validar.js` acusa, porque compara cada prova com o gabarito guardado em `gabaritos/`.

**Gabarito incompleto** (por exemplo, saiu só o de uma língua): `gabarito.js <id> parcial.txt --parcial --aplicar`. As questões que estão no arquivo ganham `"gabarito": "oficial"`; a prova continua `"zenite"` até o resto chegar. Um próximo gabarito parcial soma ao que já está guardado. O site mostra "gabarito oficial em X de N".

Nos alunos, as tentativas antigas da questão corrigida são recorrigidas sozinhas na próxima vez que abrem o site. O XP não é retirado.

Gabaritos guardados hoje:
- PUCRS Verão 2026 e 2027: oficiais, completos.
- UFRGS 2027 1º dia: oficial, completo. A questão 05 foi anulada.
- UFRGS 2027 2º dia: oficial **parcial**, 38 de 45. Faltam Literatura 38–44. A questão 14 passou de A para C e a 32 foi anulada.

## Questões fora do banco de propósito

A prova pode declarar números que existem no papel mas não estão no banco: `"pendente": { "questoes": [16, …, 30], "motivo": "…" }` no JSON (no spec: `pendente=` no `EXAM` e `PULAR = range(16, 31)`; o `build_u.py` pula essas questões e os textos usados só por elas). O validador aceita esse buraco na numeração e o caderno mostra o motivo.

Hoje: UFRGS 2027 2º dia, questões 16–30. A prova de Alemão foi retirada a pedido do Marco (2026-12-14) e a de Inglês ainda não foi transcrita. Para tirar questões que já estavam no banco, `importar.js` exige `--aceitar-remocao`.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `order.py`, `show.sh`, `crop.py` | texto e figuras do PDF |
| `build.py`, `build_u.py`, `spec*.py` | PDF + spec → JSON (PUCRS, UFRGS) |
| `banco-lib.js` | leitura, montagem e validação do banco (usada pelos scripts abaixo e pelos testes) |
| `validar.js` | valida JSON(s) e confere se o `banco.js` está em dia |
| `importar.js` | coloca uma prova no banco com segurança |
| `gabarito.js` | confere e aplica o gabarito oficial |
| `empacotar.js` | refaz o `banco.js` a partir dos JSON (`--conferir` só verifica); substitui o antigo `pack.py` |
| `gabaritos/` | gabaritos oficiais guardados, um por prova |

Os testes destas ferramentas estão em `testes/importacao.js` e rodam numa cópia temporária do banco.
