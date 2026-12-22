set -e
mkdir -p results shots
. ./env
export EPO_TEST_URL=http://127.0.0.1:4491/
python -m http.server 4491 --bind 127.0.0.1 -d updated/dist/isolated >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep .5
pids=""
for s in "$@";do
 python -u evidence.py $s >"check-${s// /-}.log" 2>&1 & pids="$pids $!"
done
failed=0; for p in $pids;do wait "$p"||failed=1;done;exit $failed
