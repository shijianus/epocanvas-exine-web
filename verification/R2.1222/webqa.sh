set -e
export EPO_TEST_URL=http://127.0.0.1:4499/isolated/ EPO_CHROMIUM=/tmp/chromium
python -m http.server 4499 --bind 127.0.0.1 -d updated/dist >/dev/null 2>&1 & server=$!
trap 'kill $server' EXIT
sleep .5
python -u review.py >webqa.log 2>&1
