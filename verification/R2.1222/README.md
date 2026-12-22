# Chromium · R2.1222

僅使用一次性本機測試資料。請先進入 EpoCanvas-Web，執行 npm ci 和 npm run build。安裝 Python Playwright，將 Chromium 路徑寫入 env，或使用 /tmp/chromium。下列指令在本目錄執行，輸出會覆寫本地記錄，請先複製到獨立工作樹。

```sh
ln -s ../../EpoCanvas-Web updated
bash run visual.py >visual.log
python contrast.py
bash run deep.py
bash run invite.py
bash run verify.py
. ./env
python verify.py lab
bash rerun.sh
bash webqa.sh
```

rerun 內為 48 個設定頁的控件盤點和 333 筆個別操作。inspect 的三筆空白邀請以 invite.py 另測，詳見 invite.log。主題對比值及實測版面見 contrast.json、visual.log。完整截圖另存於交付證據包。
