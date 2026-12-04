#!/bin/sh
# Gera docs/app.js (script clássico IIFE, three.js embutido) e docs/index.html.
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
npx esbuild src/main.js --bundle --format=iife --target=es2018 --minify --legal-comments=none --outfile=docs/app.js --log-level=warning
sed "s/__VERSAO__/$V/" src/index.html > docs/index.html
touch docs/.nojekyll
printf 'User-agent: *\nDisallow: /\n' > docs/robots.txt
ls -la docs/app.js
