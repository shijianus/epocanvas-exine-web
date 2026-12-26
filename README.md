# EpoCanvas

繁體中文與英文通訊工作區，整合私聊、Room、Group 與五類 Channel。此儲存庫保存 Web 工程、其他既有產品程式碼、版本下載與驗證記錄。

**R2.1224b · 隔離測試版 · 2026 年 12 月 26 日**

[開啟 Web](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [版本與下載](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) · [開發說明](EpoCanvas-Web/README.md) · [本輪清單](EpoCanvas-Web/checklist-progress-R2.1224b.md)

## 下載

| 檔案 | 內容 |
| --- | --- |
| [Full.zip](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) | 完整工程、Web 建置、文件、證據與手工布局 SVG；保留既有產品及歷史原生材料 |
| [Source.zip](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) | 產品原始碼、測試、文件與依賴鎖定檔，適合繼續開發 |
| [Isolated.zip](releases/R2.1224b/Isolated.zip) | 可由 HTTP 服務載入的瀏覽器隔離版 |
| [Integration.zip](releases/R2.1224b/Integration.zip) | 需要合格 Exine 宿主配接器的整合建置 |
| [Evidence.zip](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) | 本輪清單、證據及設計依據；歷史記錄另行標註 |
| [SHA256.txt](releases/R2.1224b/SHA256.txt) | 下載檔案的 SHA-256 校驗值 |

大型 ZIP 在下載頁會自動合併。離線備份可執行 `node releases/R2.1224b/restore.mjs` 還原並核對三個壓縮檔。

每個 ZIP 內另含 `ARCHIVE-SHA256.txt`，可核對成員檔案。舊版下載繼續保留在 [releases](releases/)；舊驗收資料保留在 [verification](verification/)。

## 本機啟動

需要 Node.js 24 與 npm。從完整工程或 Source.zip 解壓後執行：

```sh
cd EpoCanvas-Web
npm ci
npm run build
npm start
```

依終端顯示的網址開啟瀏覽器，使用合成帳號及測試檔案。靜態 Isolated.zip 可另以本機 HTTP 服務提供，請勿直接以 `file://` 開啟。

| 使用方式 | 執行範圍 |
| --- | --- |
| 線上 Web、`npm start`、Isolated.zip | 同源隔離資料與合成帳號；未連接遠端服務時只提供本機媒體預覽 |
| `npm run lab` | 回環位址上的多帳號服務；以分開的瀏覽器設定檔使用各自的一次性入口 |
| Integration.zip | 由合格 Exine 宿主提供正式接線；缺少配接器時拒絕載入 |

本機服務入口憑據不屬於下載包。正式網際網路部署、正式身分及 ECCP 生產接線仍遵循 [工程說明](EpoCanvas-Web/README.md) 的 NC-003 邊界。

## 工作區與設定

文字、音視、論壇、公告與活動頻道各有明確用途。公告發布與評論分開授權；音視房間按場次分配，歷史存取依參與身分決定。點選 Group 先切換目錄，選擇其中的 Channel 或 Space 才改變主要內容。

聊天提供整行多選、有界輸入區與全螢幕編輯。預設 Enter 送出、Ctrl/⌘+Enter 換行，可在個人或指定對話中調整。設定以任務分類、同頁編輯與明確儲存呈現，未儲存內容保留為本機草稿。

## 驗證與設計

[本輪 checklist](EpoCanvas-Web/checklist-progress-R2.1224b.md) 記錄逐項狀態；[本輪證據](EpoCanvas-Web/evidence/R2.1224b/) 保存實際結果。瀏覽器操作、服務協定測試、原生終端與實體相機／麥克風驗收分別判定。封裝校驗通過只表示下載包完整，不代表這些驗收全部通過。保留的 X03 和原生 PTY 記錄為歷史材料。

[設計依據](EpoCanvas-Web/docs/R2.1224b-design.md) · [手工布局草圖](EpoCanvas-Web/docs/R2.1224b-Home.svg) · [交付憲法](EpoCanvas-Web/CONSTITUTION.md) · [第三方聲明](EpoCanvas-Web/THIRD-PARTY-R2.txt)

詳細架構、啟動方式與驗證指令見 [EpoCanvas-Web/README.md](EpoCanvas-Web/README.md)。
