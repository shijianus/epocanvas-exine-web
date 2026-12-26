# EpoCanvas Web

繁體中文與英文通訊工作區，支援私聊、Room、Group 與獨立授權的 Channel。**R2.1226 · 隔離測試版**，沿用 Product 2.2.0 / WEB-D04 工程與凍結契約。

[線上試用](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [本輪清單](checklist-progress-R2.1226.md) · [設計依據](docs/R2.1226-design.md) · [手工布局稿](docs/R2.1226-Home.svg) · [交付憲法](CONSTITUTION.md)

## 工作區

| 頻道 | 主要操作 |
| --- | --- |
| 文字 | 訊息、附件、引用與整行多選；不提供頻道通話 |
| 音視 | 領用房間、邀請、加入與結束；每次場次獨立，舊紀錄只供曾參與者 |
| 論壇 | Gesture 主帖、SubGesture 回覆及針對主帖／回覆的文字 Boost |
| 公告 | 獨立發布權限、公告與關聯 SubRoom 評論；隱藏掛載不公開其他歷史 |
| 活動 | 排程、報名、立即開始與結束；文字、音訊、視訊或共同觀影模式 |

一般聊天輸入區最多佔可視高度三分之一，長文在內部捲動，超出才顯示右欄展開鍵，支援純文字及部分 Markdown 預覽。預設 Enter 送出、Ctrl/⌘+Enter 換行；個人及指定對話可各自設定。設定依任務分組，以「編輯 → 儲存」套用；未儲存內容保留為本機草稿。

## 快速開始

需要 **Node.js 24** 與 npm。

```sh
npm ci
npm run build
npm start
```

開啟終端顯示的 `http://127.0.0.1:4186/`，選擇合成帳號和「一般」情境。同一瀏覽器可另開分頁使用不同帳號。Harbor Collective 目錄提供五類頻道。點 Group 只切換目錄；點其 Channel 或 Space 才切換主要內容。

請使用合成資料與公開測試檔。靜態版的同源帳號共享本機隔離資料；這不是正式帳號服務。私聊已讀分享預設關閉，只有雙方都開啟時才能互看；查看消息仍會清除自己的未讀提示。

## 本機跨帳號服務

```sh
npm run build
npm run lab
```

服務只監聽 `127.0.0.1`，終端提供 Alex、Maya、Grace 三個一次性入口，請以各自的瀏覽器設定檔開啟。入口憑據不要轉傳或納入備份。通話需使用者允許相機／麥克風與受支援的 Chromium 媒體能力。

服務具有獨立場次准入、租約、邀請與撤權檢查；訊息與操作記錄在伺服器留存，事件摘要與既有簽署／見證記錄核對。未參與者不能讀取其他場次歷史。檢查或寫入失敗時停止承諾成功。正式網際網路部署、正式身分及 ECCP 生產接線仍受 NC-003 限制。

| 執行入口 | 資料與通話邊界 |
| --- | --- |
| `npm start` / 線上 Site | 同源隔離資料；通話只有本機預覽，無遠端服務時不製造遠端參與者 |
| `npm run lab` | 既有私聊／Room 加上 `meet`、`events` 的已認證隔離服務與獨立場次 |
| `ARTIFACT=integration npm start` | 需合格 Exine 配接器；未提供時拒絕載入，不以樣本假裝正式接線 |

## 驗證

```sh
npm run check
npm run check:design
node --test tests/lab-channel-sessions.test.mjs tests/lab-channel-http.test.mjs
node scripts/check-lab.mjs
node scripts/check-receipts.mjs
node scripts/check-mail.mjs
```

逐項點按與視覺證據見 [本輪清單](checklist-progress-R2.1226.md) 與 `evidence/R2.1226/`。原生服務封包測試、瀏覽器操作與實體媒體裝置測試分別報告，不能互相代替。

## 工程結構

- `products/web/rebuild/`：目前 Web UI、應用埠、隔離資料配接器。
- `scripts/lab*.mjs`：回環隔離服務、記錄、信箱及場次管理。
- `shared/`、`contracts/`：既有跨平台語義與凍結契約。
- `tests/`、`evidence/`：行為回歸與實際驗證資料。
- `docs/`、`handoff/`、`legacy/`、其他平台：保留既有設計與工程，不作為本輪新驗收。

不公開開發主機，不攜帶帳號憑據、SDK 快取或 `node_modules`。完整來源、隔離與整合建置、檢查記錄分開保存，下載包帶 SHA-256 清單。
