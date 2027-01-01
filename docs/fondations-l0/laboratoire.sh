#!/bin/sh
set -eu
cd "$(dirname "$0")"
[ "$(id -u)" != 0 ] || { echo 'Utiliser un compte non root'; exit 1; }
p="$PWD/node_modules/@embedded-postgres/linux-x64/native"
# Installation sans scripts npm. Compléter les alias ICU dans une copie temporaire.
tmp=$(mktemp -d /tmp/odeo.XXXXXXXX)
cleanup(){
 if test -f "$tmp/data/postmaster.pid"; then "$p/bin/pg_ctl" -D "$tmp/data" -m immediate -w stop >/dev/null || return 1; fi
 rm -rf "$tmp"
}
trap cleanup EXIT
for f in "$p"/lib/libicu*.so.60.2; do
 name=$(basename "$f" .2)
 ln -s "$f" "$tmp/$name"
done
umask 077
export PGPASSWORD=$(node -p "require('node:crypto').randomBytes(24).toString('hex')")
printf '%s\n' "$PGPASSWORD" > "$tmp/pw"
export PGPORT=$(node -e "const s=require('net').createServer();s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")
export LD_LIBRARY_PATH="$tmp:$p/lib"
"$p/bin/initdb" -D "$tmp/data" -U lab_admin --auth=scram-sha-256 --pwfile="$tmp/pw" --no-locale -E UTF8 > /dev/null
"$p/bin/pg_ctl" -D "$tmp/data" -l "$tmp/pg.log" -o "-c listen_addresses=127.0.0.1 -c unix_socket_directories='' -p $PGPORT" -w start >/dev/null || { cat "$tmp/pg.log";exit 1; }
export PGHOST=127.0.0.1 PGDATABASE=postgres
LD_LIBRARY_PATH="" LAB_TEMP=yes node dist/preuve.js
