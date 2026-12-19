# EpoCanvas Web · REBUILD 1

**隔離測試，僅使用合成帳號和公開測試檔。** 不輸入真實憑證、金鑰或私人資料。這個版本沒有接入正式 Exine、遠端傳輸或生產安全服務。

[下載整個工作區](https://github.com/shijianus/epocanvas-exine-web/archive/refs/heads/main.zip) · [設計同步副本](https://www.figma.com/design/lHox5zPQWFg5Uv0X7iTi1E) · [審閱 PDF](delivery/EpoCanvas-Review.pdf) · [測試截圖與記錄](delivery/EpoCanvas-Evidence.zip) · [實作範圍和限制](delivery/Scope.md)

[開啟帳戶限定測試站](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site) · [完整展開的原始碼](EpoCanvas-Web/) · [瀏覽器複驗腳本與日誌](verification/)

## 在本機試用

根目錄的 index.html 和 assets 是已建置的隔離版，請用 HTTP 啟動。從瀏覽器開啟 http://127.0.0.1:4186/ ，選 Alex Lin、一般、進入工作區。搜尋「河濱」可試用檔案定位和返回。

```sh
python3 -m http.server 4186 --bind 127.0.0.1
```

## 取得原始交付

可直接進入 EpoCanvas-Web 執行 npm ci、npm run build、npm start。若需取回原交付 ZIP，下載整個工作區並解壓，或 git clone 後執行以下指令。第一步合併六個分卷，核對原始碼壓縮檔後寫入 delivery，再逐檔驗證。已經存在的壓縮檔不會被覆寫。使用 Node 24.x。

```sh
node restore.mjs
unzip delivery/EpoCanvas-Source.zip -d local
cd local/EpoCanvas-Web
npm ci
npm run build
npm start
```

[隔離版](delivery/EpoCanvas-Isolated.zip) 與 [整合版](delivery/EpoCanvas-Integration.zip) 使用同一套 UI。後者需要宿主注入合適的測試介面，缺少服務不會自動模擬成功。參閱 [Exine 接線](delivery/Exine.md)、[權限矩陣](delivery/Permissions.csv)、[頁面](delivery/Frames.csv)、[操作](delivery/Routes.csv) 和 [驗證紀錄](delivery/Verification.md)。

本次取回的 60 頁 PDF 與先前清單雜湊不同。保留 ORIGINAL-SHA256SUMS.txt 供核對，SHA256SUMS.txt 按實際取得的 PDF 更新。其餘 21 個檔案符合原始清單。
