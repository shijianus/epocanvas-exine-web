# EpoCanvas Web

瀏覽器版通訊工作區，支援私聊、Room、Group 與獨立授權的 Channel。**R2.1220e** 為隔離測試版，僅使用合成帳號與公開測試檔。

[線上試用](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [版本下載](releases/R2.1220e/) · [操作指南](EpoCanvas-Web/R2-1220e.md) · [視覺驗收](releases/R2.1220e/EpoCanvas-Review.pdf) · [設計副本](releases/R2.1220e/EpoCanvas-R2.1220e.fig)

![雙人通話的主副畫面](releases/R2.1220e/E-Private.png)

## 本機執行

使用 Node.js 24 與 npm。在儲存庫根目錄執行以下指令。

```sh
cd EpoCanvas-Web
npm ci
npm run build
npm start
```

開啟 [本機工作區](http://127.0.0.1:4186/)，選 Alex Lin。一般情境可交換通話主畫面、展開組織目錄和編輯設定。選「多日期搜尋」可用「河岸」檢查日期索引與 11 類內容。

## 開發與驗證

- [Web 原始碼](EpoCanvas-Web/products/web/rebuild/) 包含畫面、樣本和隔離配接器。根目錄的 HTML 與 assets 由隔離建置產生。
- 在 EpoCanvas-Web 執行 `npm run check` 和 `npm run check:design`。另見 [瀏覽器回歸](verification/) 與 [變更記錄](EpoCanvas-Web/CHANGELOG.md)。
- [下載校驗碼](releases/R2.1220e/SHA256SUMS.txt) 與各版本分開保存。回退可在獨立工作樹簽出 `8694c77`。delivery 與 restore.mjs 僅供歷史版本使用。

## 資料範圍

同源測試帳號共用本機資料。通話使用本機預覽，沒有遠端音視訊服務。活動摘要可核對雜湊鏈，沒有伺服器簽署或不可覆寫保證。整合建置需要既有 Exine 宿主。[接線說明](delivery/Exine.md) · [交付憲法](EpoCanvas-Web/CONSTITUTION.md)
