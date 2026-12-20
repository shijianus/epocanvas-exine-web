# EpoCanvas Web · R2.1220c 隔離驗證分支

[封面操作與權限](EpoCanvas-Web/R2-1220c.md) · [憲法](EpoCanvas-Web/CONSTITUTION.md) · [跨帳號實測](verification/R2-1220c.md)

請使用合成資料。這個分支的新版在 EpoCanvas-Web。倉庫根目錄靜態檔、下載頁與歷史發行包仍指向上一版。

```sh
cd EpoCanvas-Web
npm ci
npm run build
npm start
```

使用 Node 24，開啟 http://127.0.0.1:4186/ 。使用同瀏覽器設定檔的兩個分頁，分別選 Alex 與 Maya。正式 Exine 服務未接通。
