# EpoCanvas Web

瀏覽器版通訊工作區，支援私聊、Room、Group 與獨立授權的 Channel。**R2.1224a** 為隔離測試版，僅使用合成帳號與公開測試檔。

[線上試用](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [下載](releases/R2.1224a/) · [驗收清單](EpoCanvas-Web/checklist.md) · [原生終端](X03/) · [版本說明](EpoCanvas-Web/R2-1224a.md)

[連續操作錄影](releases/R2.1224a/Walkthrough.mp4) · [本輪視覺複核](releases/R2.1224a/EpoCanvas-Review.pdf) · [主頁草圖](releases/R2.1224a/Home-Sketch.svg) · [131 項核對表](verification/R2.1224a/R2.1224a-Audit.csv) · [生效與撤銷結果](verification/R2.1224a/verified.json)

![Web 入口](releases/R2.1224a/Entry.png)

## 首次使用

一般情境預設為 Alex Lin。選取帳號後按「進入工作區」，同一瀏覽器可另開分頁切換到其他測試帳號。網路中斷時，連線恢復後可按「重新載入」。重設資料會清除各個測試帳號的本機演練資料，請勿用來處理連線問題。

## 試發公告

在同一瀏覽器開三個同源分頁，分別以 Grace、Alex、Maya 進入一般情境。Grace 在 Harbor Collective 的「公告」發布。Alex 在「個人設定 → 通知」分別修改公告的接收方式與預覽，每次儲存後回到其他對話。讓 Maya 留在其他對話作對照。靜音仍累積未讀，隱藏預覽仍可開啟原文。

新工作區的頻道「編輯」角色可發言。舊資料升級預設保留唯讀。可由 Alex 在「公告 → 更多 → 設定 → 權限與例外」編輯，啟用完整權限模式，選取「編輯」角色，切換「發送訊息」並確認儲存。

## 本機執行

使用 Node.js 24 與 npm。在儲存庫根目錄執行以下指令。

```sh
cd EpoCanvas-Web
npm ci
npm run build
npm start
```

開啟 [本機工作區](http://127.0.0.1:4186/)，選 Alex Lin。一般情境可交換通話主畫面、展開組織目錄和編輯設定。選「多日期搜尋」可用「河岸」檢查日期索引與 11 類內容。

私聊分享已讀預設關閉。請在兩個同源分頁分別選用 Alex 和 Maya，於「個人設定 → 隱私與例外」開啟並儲存「分享已讀狀態」。再互傳並查看新訊息。查看會消除本機未讀提示，分享則需要雙方同意。

## 開發與驗證

- [Web 原始碼](EpoCanvas-Web/products/web/rebuild/) 包含畫面、樣本和隔離配接器。根目錄的 HTML 與 assets 由隔離建置產生。
- 在 EpoCanvas-Web 執行 `npm run check` 和 `npm run check:design`。另見 [瀏覽器回歸](verification/) 與 [變更記錄](EpoCanvas-Web/CHANGELOG.md)。
- [下載校驗碼](releases/R2.1224a/SHA256SUMS.txt) 與各版本分開保存。回退可在獨立工作樹簽出 `504edb7`。delivery 與 restore.mjs 僅供歷史版本使用。

## 隔離服務

完成建置後可執行 `npm run lab`，以不同 Chromium 設定檔開啟各自的一次性入口。可測試通話、私聊送達、主動已讀與中斷重連。詳見[隔離測試邊界](EpoCanvas-Web/R2-1221b.md)。請勿公開一次性網址。

## 資料範圍

靜態入口的同源測試帳號共用本機資料。靜態版通話只提供本機預覽。活動摘要可核對雜湊鏈，沒有伺服器簽署或不可覆寫保證。整合建置需要既有 Exine 宿主。[接線說明](delivery/Exine.md) · [交付憲法](EpoCanvas-Web/CONSTITUTION.md)
