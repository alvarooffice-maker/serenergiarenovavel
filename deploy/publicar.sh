#!/usr/bin/env bash
# Publica o site na VPS: gera o site, envia e troca de uma vez (a versão anterior continua guardada).
# Uso (no Mac, na pasta do projeto): bash deploy/publicar.sh
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
COPYFILE_DISABLE=1 tar -czf - -C dist . | ssh -i "$HOME/.ssh/hostinger_vps" root@179.197.80.94 /opt/site-ser/receber.sh

# Avisa o Bing (IndexNow) de todas as páginas do sitemap depois de publicar. Chave em public/<chave>.txt; falha aqui não desfaz a publicação.
CHAVE_INDEXNOW=2343c41fbe7c94e6b3940a1ff3674fc6
URLS=$(curl -s https://serenergiarenovavel.com.br/sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g' | python3 -I -c "import sys,json;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))") || URLS='[]'
curl -s -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -X POST https://api.indexnow.org/indexnow -H "Content-Type: application/json; charset=utf-8" \
  -d "{\"host\":\"serenergiarenovavel.com.br\",\"key\":\"$CHAVE_INDEXNOW\",\"keyLocation\":\"https://serenergiarenovavel.com.br/$CHAVE_INDEXNOW.txt\",\"urlList\":$URLS}" || true
