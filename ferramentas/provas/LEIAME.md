# Como uma prova entra no banco

Cada prova vira um JSON em `app/provas/` e todas juntas viram `app/provas/banco.js`, que o site carrega.

1. `python3 order.py prova.pdf trabalho/o2027.txt` monta o texto do PDF na ordem de leitura (coluna da esquerda, depois a da direita), com marcas `@@PAGE n`.
2. `sh show.sh trabalho/o2027.txt 1 200` mostra as linhas numeradas, pra achar onde começa e termina cada texto, citação e figura.
3. `python3 crop.py prova.pdf página x y largura altura saida.webp` recorta uma figura (medidas na página renderizada a 110 dpi).
4. O arquivo `specAAAA.py` diz, pra cada questão, matéria, conteúdo, dificuldade, resposta e o que precisa ser reescrito à mão (fórmulas, tabelas, figuras). Veja `spec26.py` e `spec27.py` (PUCRS) e `specu1.py` e `specu2.py` (UFRGS).
5. `PROVAS=trabalho python3 build.py spec27.py trabalho/pucrs-2027.json` gera o JSON e lista os problemas encontrados. Pras provas da UFRGS o construtor é o `build_u.py`, com o mesmo uso.
6. `python3 pack.py ../../app/provas trabalho/*.json` junta tudo no `banco.js`. As figuras vão em `app/provas/<id da prova>/` e o PDF original em `app/provas/pdf/` (é ele que o botão Baixar PDF entrega).

O gabarito de cada prova está marcado como `"gabarito": "zenite"` enquanto as respostas forem nossas. Quando sair o oficial, troca a resposta no spec e o campo pra `"oficial"`.

Depois de juntar, rode a auditoria do banco (sem navegador): `node testes/auditoria.js`. Ela confere ids, duplicatas, gabaritos, textos de apoio, numeração e se cada imagem existe. `versoes/v2/provas/` é uma cópia congelada: não mexa nela.
