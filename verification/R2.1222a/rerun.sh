set -e
export EPO_TEST_URL=http://127.0.0.1:4495/isolated/ EPO_CHROMIUM=${EPO_CHROMIUM:-/tmp/chromium}
python -m http.server 4495 --bind 127.0.0.1 -d updated/dist >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep .5
pids=""
for s in Account Room Channel Group Chat; do
 python -u repeat.py "$s" >rerun/$s.log 2>&1 & pids="$pids $!"
done
for p in $pids;do wait "$p";done
wc -l rerun/*.jsonl
