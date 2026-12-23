# R2.1224a · 設定功能驗收

初版阻斷樣式表時顯示未排版表單，保留 first-attempt.log 和 debug.log。終版啟動結果見 startup.log。prior.py 對照前版，upgrade.py 需在同源 /old/ 及 /new/ 分別供應 R2.1223 與本次建置，這兩項有外部前置條件，不在一般重播中。

逐項表沿用 R2.1222b 的 131 筆寫入索引。logs 指向 replay.zip 內的 logs 目錄或根目錄。verdict 是測試寫出的分項結果。第 004 項以 verify.py 的兩份獨立記錄核對，050、051 另見 announcement.log、lab-announcement.json 與舊版遷移驗證 upgrade.log。AV 解碼記錄 av.log 以 0、1、2 依次標記接收端 Alex、Maya、Grace。

請使用乾淨的臨時工作樹、Node 24、Python Playwright 和合成資料。按 EpoCanvas-Web 的說明執行 npm ci 和 npm run build。將可執行的 Chromium 連結至 /tmp/chromium 並安裝 Playwright 錄影依賴。從本目錄執行下列指令。測試會在臨時瀏覽器清除合成資料並覆寫解壓後的日誌。

```sh
mkdir rerun
cd rerun
unzip ../replay.zip
ln -s ../../../EpoCanvas-Web updated
bash replay.sh
```

suite 以五個並行工作行程執行 31 組場景。其他測試依序驗證權限衝突、公告實發與撤權、音視訊及動態版面。sweep.log 每列記錄範圍、頁名、寬度、水平超出量、高度、標題寬及越界控制。rails.log 記錄主題、編輯狀態、寬度及通知列邊界與對比。實測結果與限制見[版本說明](../../EpoCanvas-Web/R2-1224a.md)。
