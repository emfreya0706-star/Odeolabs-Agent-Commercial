#!/bin/sh
set -eu
cd "$(dirname "$0")"
test "$(id -u)" != 0
umask 077
root=$PWD/node_modules/@embedded-postgres/linux-x64/native
tmp=$(mktemp -d /tmp/nj18b.XXXXXXXX)
finish(){
 if test -s "$tmp/db/postmaster.pid"; then
 "$root/bin/pg_ctl" -D "$tmp/db" -w -m immediate stop >/dev/null || return 1
 fi
 rm -rf "$tmp"
}
trap finish EXIT
for lib in "$root"/lib/libicu*.so.60.2; do ln -s "$lib" "$tmp/$(basename "$lib" .2)"; done
export LD_LIBRARY_PATH="$tmp:$root/lib"
export PGHOST=127.0.0.1 PGUSER=lab PGDATABASE=postgres
export PGPORT=$(node -e "const s=require('net').createServer();s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")
export PGPASSWORD=$(node -p "require('crypto').randomBytes(32).toString('hex')")
echo "$PGPASSWORD" > "$tmp/pass"
"$root/bin/initdb" -D "$tmp/db" --no-locale -E UTF8 -U lab --auth=scram-sha-256 --pwfile="$tmp/pass" >/dev/null
"$root/bin/pg_ctl" -D "$tmp/db" -w -l "$tmp/log" -o "-p $PGPORT -c listen_addresses=127.0.0.1 -c unix_socket_directories=''" start >/dev/null
unset LD_LIBRARY_PATH
NJ18_TEMP=yes node panne.ts > pannes.jsonl
