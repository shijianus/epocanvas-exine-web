# 設定與下級互動 · R2.1222b

測試使用 Chromium、Python Playwright 和合成媒體。請先在 EpoCanvas-Web 執行 npm ci 和 npm run build。用臨時工作樹執行，測試會重設本機合成資料並覆蓋記錄。將 Chromium 可執行檔連結至 /tmp/chromium，安裝 Playwright 對應的 ffmpeg 錄影依賴。從本目錄執行下列指令。

```sh
ln -s ../../EpoCanvas-Web updated
bash regress.sh
. ./env
python verify.py lab >lab.log
bash rerun.sh
bash allB.sh
bash writes.sh
bash run effects.py >effects.log
bash run axis.py >axis.log
mkdir -p videos
bash run tour.py >tour.log
bash webqa.sh
python certify.py
```

rerun 內含 48 筆盤點、335 筆操作。cases.json 對應前版 200 個需補驗項目。evidence.py 實際寫入或觸發相應操作，結果記在 results 和 check-*.log。persist.py 在乾淨環境重開 131 個儲存案例，另測標籤的合法輸入，邀請表單由 invite.py 及 evidence.py 驗證。攝影機採用瀏覽器當次識別，失效時檢查警告和重選。certify.py 對照三組互斥的操作索引與補驗結果，產生 verified.json 和 R2.1222b-Audit.csv。sweep 逐行為範圍、頁名、寬度、水平超出量、頁高、標題寬和越界項目。詳細結果與限制見 EpoCanvas-Web/R2-1222b.md。
