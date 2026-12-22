set -e
. ./env
export EPO_TEST_URL=http://127.0.0.1:4492/
python -m http.server 4492 --bind 127.0.0.1 -d updated/dist/isolated >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep 1
for f in visual deep invite verify sweep;do
 echo "$f"; python -u "$f.py" >"$f.log" 2>&1 || echo "$f failed"
done
python contrast.py
