#!/usr/bin/env bash
# Contrôle hors produit de la preuve PostgreSQL de la PR 7.
set -euo pipefail
umask 077
test "$(uname -sm)" = "Linux x86_64" || { echo "Linux x86-64 requis" >&2; exit 2; }
test "$(id -u)" != 0 || { echo "Utiliser un compte sans privilèges" >&2; exit 2; }
for tool in git npm node; do command -v "$tool" >/dev/null; done
tmp=$(mktemp -d /tmp/odeo-l0.XXXXXXXX)
trap 'rm -rf -- "$tmp"' EXIT
cd "$tmp"
export npm_config_cache="$tmp/cache" npm_config_update_notifier=false
export npm_config_registry=https://registry.npmjs.org/
unset PGPASSWORD PGHOST PGPORT PGDATABASE PGUSER PGSERVICE PGSERVICEFILE PGPASSFILE PGOPTIONS PGSSLMODE PGHOSTADDR
sha=54279ed6f29ffa1cac0edde3c442d550bdb8a15a
git init -q source
git -C source fetch -q --depth=1 https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial.git "$sha"
test "$(git -C source rev-parse FETCH_HEAD)" = "$sha"
git -C source archive "$sha:docs/fondations-l0" > source.tar
# Le lanceur original utilise un binaire Linux et un cluster temporaire privé.
# Télécharger les outils dans le dossier jetable, sans installation globale.
npm install --prefix "$tmp/tools" --no-audit --no-fund --ignore-scripts --save-exact node-linux-x64@24.24.0 npm@11.21.3
export PATH="$tmp/tools/node_modules/node-linux-x64/bin:$tmp/tools/node_modules/.bin:$PATH"
test "$(node --version)" = v24.24.0
test "$(npm --version)" = 11.21.3
echo "$sha · $(node --version) · npm $(npm --version)"
for cycle in 1 2; do
  mkdir "$tmp/run-$cycle"
  (
    cd "$tmp/run-$cycle"
    tar -xf "$tmp/source.tar"
    args=()
    if [ "$cycle" = 2 ]; then args+=(--offline); fi
    npm ci --ignore-scripts --no-audit --no-fund "${args[@]}"
    npm test --silent | tee obtenu.jsonl
    node --input-type=module <<'NODE'
import {readFileSync} from 'node:fs'
import {deepStrictEqual} from 'node:assert'
const read = file => readFileSync(file,'utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x))
deepStrictEqual(read('obtenu.jsonl'),read('resultats.jsonl'))
NODE
  )
done
cmp "$tmp/run-1/obtenu.jsonl" "$tmp/run-2/obtenu.jsonl"
echo 'Deux exécutions concordantes du laboratoire. Aucun contrôle produit certifié.'
