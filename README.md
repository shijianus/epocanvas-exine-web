# EpoCanvas Web · R2.1220

[試用隔離站](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [版本與下載](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) · [完整工作區 ZIP](https://github.com/shijianus/epocanvas-exine-web/archive/refs/heads/main.zip) · [設計與建置](releases/R2.1220/) · [互動驗證](verification/) · [憲法](EpoCanvas-Web/CONSTITUTION.md)

使用合成帳號和公開測試檔。不要輸入真實憑證、密鑰或私人內容。正式 Exine 尚未接通。根目錄 index.html 與 assets 是本次隔離建置。下載 ZIP 後進入 **EpoCanvas-Web**，Node 24 下執行以下指令。

```sh
npm ci
npm run build
npm start
```

開啟 http://127.0.0.1:4186/ 。選 Alex Lin、一般。搜尋「我」可試日期跳轉，搜尋「河濱」可試檔案定位。個人設定的聊天與輸入管理標籤，外觀切換頭像及捲軸。左鍵與右鍵均可操作，Shift + F10 開啟訊息操作。

[本版說明](EpoCanvas-Web/R2-1220.md) · [Exine 原接線](delivery/Exine.md) · [權限基線](delivery/Permissions.csv) · [實際頁面](releases/R2.1220/EpoCanvas-Review.pdf) · [離線可編輯設計](releases/R2.1220/EpoCanvas-R2.1220.fig)

離線設計僅核對結構，尚未通過 Figma 官方匯入和試播。雲端代碼圖層不能替代設計。delivery、restore.mjs 是 f066534 舊版資料。不要用舊版分卷還原本次更新。回退時請單獨簽出該提交。

### 資料主頁

進入工作區後，按 Maya Chen、週末走讀或 design 的對話標題。按左下帳號選「我的主頁」。[改版前](releases/R2.1220/Before-1219b.png) · [聯絡人](releases/R2.1220/14-Profile.png) · [本人](releases/R2.1220/P-Self.png) · [房間](releases/R2.1220/P-Room.png) · [頻道](releases/R2.1220/P-Channel.png)。離線圖稿由瀏覽器幾何重建，文字、向量及圖片分層，網頁遮罩、字型、裁切與捲動請以實際程式為準。回退可獨立簽出 8807268。
