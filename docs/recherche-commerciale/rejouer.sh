#!/bin/sh
set -eu
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -r avant ./*.mjs "$work/"
for test in courses regles mesures evaluation contrats recherche limites regression
do
 (cd "$work" && node "$test.mjs" --avant > "$test.jsonl")
 case "$test" in
 courses|mesures) cat "$work/$test.jsonl" ;;
 *) cmp "$test.jsonl" "$work/$test.jsonl" ;;
 esac
 echo "OK $test"
done
