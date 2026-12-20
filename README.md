# EpoCanvas Web · R2.1220d

[試用隔離站](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) · [版本與下載](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) · [完整工作區 ZIP](https://github.com/shijianus/epocanvas-exine-web/archive/refs/heads/main.zip) · [設計與建置](releases/R2.1220d/) · [互動驗證](verification/) · [憲法](EpoCanvas-Web/CONSTITUTION.md)
[Figma 程式圖層](https://www.figma.com/design/lHox5zPQWFg5Uv0X7iTi1E?node-id=2-3) · [首頁手繪構圖](releases/R2.1220d/Home-Sketch.svg) · [本輪變更](EpoCanvas-Web/R2-1220d.md)

使用合成帳號和公開測試檔。不要輸入真實憑證、密鑰或私人內容。正式 Exine 尚未接通。根目錄 index.html 與 assets 是本次隔離建置。下載 ZIP 後進入 **EpoCanvas-Web**，Node 24 下執行以下指令。

```sh
npm ci
npm run build
npm start
```

開啟 http://127.0.0.1:4186/ 。選 Alex Lin、一般。搜尋「我」可試日期跳轉，搜尋「河濱」可試檔案定位。個人設定的聊天與輸入管理標籤，外觀切換頭像及捲軸。左鍵與右鍵均可操作，Shift + F10 開啟訊息操作。

[本版說明](EpoCanvas-Web/R2-1220d.md) · [Exine 原接線](delivery/Exine.md) · [權限基線](delivery/Permissions.csv) · [實際頁面](releases/R2.1220d/EpoCanvas-Review.pdf) · [離線可編輯設計](releases/R2.1220d/EpoCanvas-R2.1220d.fig)

離線設計僅核對結構，尚未通過 Figma 官方匯入和試播。雲端代碼圖層不能替代設計。delivery、restore.mjs 是 f066534 舊版資料。不要用舊版分卷還原本次更新。回退時請單獨簽出該提交。

### 互動與權限

在訊息上按右鍵試用[選單](releases/R2.1220d/X-Menu.png)，按向下箭頭展開[表情](releases/R2.1220d/X-Palette.png)。五個常用回應有獨立繪製的分件，其餘表情按類別和語意安排節奏。個人設定可調整[雙向上線狀態](releases/R2.1220d/X-Privacy.png)，頻道可查[摘要](releases/R2.1220d/X-Summary.png)與[高風險權限](releases/R2.1220d/X-Risk.png)。[本輪點按記錄](verification/changes.log)

### 封面與共享內容

左下帳號選「我的主頁」，設定封面與受眾。相同瀏覽器設定檔、同一站開另一分頁選 Maya 查看 Alex，切回 Alex 在「隱私與例外」調整個人封面例外。Room、Channel 由各自授權管理者設定。隔離環境使用同源本機資料，未接通跨裝置服務。

[受眾](releases/R2.1220d/P-Audience.png) · [可見](releases/R2.1220d/P-MayaSeesAlex.png) · [排除](releases/R2.1220d/P-Denied.png) · [房間](releases/R2.1220d/P-RoomMember.png) · [頻道](releases/R2.1220d/P-ChannelMember.png) · [無往來](releases/R2.1220d/P-Empty.png)。離線設計以分層向量、文字和圖片建立，字型、遮罩、捲動及裁切可能有差異，僅部分狀態有連線。回退到上一版請獨立簽出 183f8f5。
