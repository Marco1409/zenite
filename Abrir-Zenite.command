#!/bin/bash
# Zênite — abre o site no navegador com um duplo clique (macOS).
# Sobe um servidor local na porta 8765 e abre http://localhost:8765/app/.
# Para parar: feche esta janela do Terminal.
cd "$(dirname "$0")" || exit 1
PORTA=8765
URL="http://localhost:$PORTA/app/"
if lsof -iTCP:$PORTA -sTCP:LISTEN >/dev/null 2>&1; then
  echo "O Zênite já está rodando. Abrindo $URL"
  open "$URL"; exit 0
fi
if command -v node >/dev/null 2>&1; then
  ( sleep 1; open "$URL" ) &
  echo "Zênite em $URL — feche esta janela para parar."
  exec node testes/servidor.js $PORTA
elif command -v python3 >/dev/null 2>&1; then
  ( sleep 1; open "$URL" ) &
  echo "Zênite em $URL — feche esta janela para parar."
  exec python3 -m http.server $PORTA --bind 127.0.0.1
else
  echo "Não achei Node nem Python 3 neste Mac."
  echo "Instale o Node em https://nodejs.org e abra este arquivo de novo."
  read -r -p "Enter para fechar." _
fi
