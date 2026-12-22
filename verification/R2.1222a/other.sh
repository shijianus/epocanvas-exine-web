set -e
. ./env
export EPO_TEST_URL=http://127.0.0.1:4489/
python -m http.server 4489 --bind 127.0.0.1 -d updated/dist/isolated >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep .5
pids=""
for s in "$@";do
 python -u other.py $s >"${s// /-}.log" 2>&1 & pids="$pids $!"
done
for p in $pids;do wait "$p"||echo failed;done
