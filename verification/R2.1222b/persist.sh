set -e
. ./env
export EPO_TEST_URL=http://127.0.0.1:4496/
python -m http.server 4496 --bind 127.0.0.1 -d updated/dist/isolated >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep .5
pids=""
for s in "$@";do
 python -u persist.py $s >"persist-${s// /-}.log" 2>&1 & pids="$pids $!"
done
failed=0; for p in $pids;do wait "$p"||failed=1;done;exit $failed
