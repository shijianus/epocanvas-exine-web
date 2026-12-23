# EpoCanvas Web

繁體中文與英文通訊工作區，支援私聊、Room、Group 和獨立授權的 Channel。**R2.1224a 隔離測試版**。此目錄保留 D04 Product 2.2.0 的測試邊界。

[驗收清單](checklist.md) · [本輪驗證](R2-1224a.md) · [跨帳號操作](R2-1221b.md) · [變更記錄](CHANGELOG.md) · [交付憲法](CONSTITUTION.md)

在一般情境開兩個同源分頁，分別選 Alex、Maya。兩人於「個人設定 → 隱私與例外」各自啟用並儲存「分享已讀狀態」，再互傳新訊息。預設均關閉。

## 首次使用

一般情境預設為 Alex Lin。選取帳號後按「進入工作區」，同一瀏覽器可另開分頁切換到其他測試帳號。網路中斷時，連線恢復後可按「重新載入」。重設資料會清除各個測試帳號的本機演練資料，請勿用來處理連線問題。

## 試發公告

在同一瀏覽器開三個同源分頁，分別以 Grace、Alex、Maya 進入一般情境。Grace 在 Harbor Collective 的「公告」發布。Alex 在「個人設定 → 通知」分別修改公告的接收方式與預覽，每次儲存後回到其他對話。讓 Maya 留在其他對話作對照。靜音仍累積未讀，隱藏預覽仍可開啟原文。

新工作區的頻道「編輯」角色可發言。舊資料升級預設保留唯讀。可由 Alex 在「公告 → 更多 → 設定 → 權限與例外」編輯，啟用完整權限模式，選取「編輯」角色，切換「發送訊息」並確認儲存。

## 本機啟動

需要 Node.js 24、npm 及支援 WebCodecs 與可寫入媒體軌的 Chromium。只用合成帳號和測試媒體，勿輸入憑證、復原密鑰或私人檔案。

```sh
npm ci
npm run build
npm run lab
```

以三個隔離的瀏覽器設定檔開啟終端列出的不同入口。不要轉傳一次性網址。只有回環服務提供 Alex 與 Maya 的私聊文字、跨帳號媒體和伺服器簽署的事件記錄。裝置須由參與者自行開啟。Ctrl+C 停止。

| 入口 | 用途 |
| --- | --- |
| `npm run lab` | 127.0.0.1 上的文字回執、雙人及三人通話與操作摘要 |
| `npm start` | 靜態演練。開啟 http://127.0.0.1:4186/ ，選「多日期搜尋」核對日期分組。同一設定檔的帳號共用本機測試資料 |
| `ARTIFACT=integration npm start` | 未提供合格配接器時拒絕載入資料。未開放正式帳號及網際網路服務 |

## 檢查

```sh
npm run check
npm run check:design
node scripts/check-lab.mjs
node scripts/check-receipts.mjs
node scripts/check-mail.mjs
```

介面在 `products/web/rebuild`，本機隔離服務在 `scripts/lab.mjs`。舊版 `products/web/src` 及既有 handoff 資料留作對照，不能用作本版驗收。瀏覽器測試與逐項結果見本輪證據包。發佈前需重新通過清單及視覺檢查。
