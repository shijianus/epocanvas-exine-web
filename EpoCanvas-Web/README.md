# EpoCanvas Web · REBUILD 1

2026-12-20 · R2.1220e ｜ D04 Product 2.2.0 隔離副本 ｜ dot/rebuild1 ｜ 介面與本地驗證版

本版操作、驗收及事件驗證請看 [R2.1220e](R2-1220e.md)。一般設定先編輯再儲存。未儲存草稿只留在該瀏覽器。

只在獨立的測試瀏覽器設定檔使用。所有帳號共用同一個來源的本機演練資料，切換身分用於比較不同檢視，不提供保密隔離。不要輸入真實資料、金鑰或私人檔案。R29 NC-003 未開放 Web 正式發行。

## 啟動

需 Node.js 24.x、npm 及首次可用的套件來源或完整 npm 快取。從含 package-lock.json 的目錄執行

```sh
npm ci
npm run build
npm start
```

開啟 http://127.0.0.1:4186/ ，選 Alex Lin 和「一般」，按「進入工作區」。Ctrl+C 停止。可用 PORT 環境變數修改連接埠。重新整理回到啟動器，選擇 Maya 看同一筆私聊記錄，選 Grace 檢查組織管理員看不到 design。啟動器的「重設資料」只移除這個本機樣本。尚未完成的傳輸佇列在重新整理後不保留。

- 搜尋「河濱」開啟壓縮檔或頻道原文，返回保留搜尋。從左下角齒輪進入個人設定。
- 點 Harbor Collective 只展開目錄，選擇專案或每週會議才切換內容。組織選單進入組織治理，頻道右上「更多」另有獨立設定。
- 選「版本衝突」，進入週末走讀 → 更多 → 設定 → 權限與例外，將 25 改為 50 後提交，檢查目前值 40，再選重核或放棄。完整模式使用同一份草稿。
- 只用可公開的合成材料。附件與圖示每件上限 1,500,000 bytes，資料 URL 會放大容量。空間用盡會失敗。檔案不具備正式內容驗證。測試定位只顯示在本機，不會傳給任何人。相機、麥克風、螢幕及定位需使用 localhost 或 HTTPS，瀏覽器可拒絕。請只共享測試視窗。

## 建置、接線與回退

dist/isolated 是可操作的隔離入口。dist/integration 使用相同應用元件，不含本機配接器及人物種子資料。以 ARTIFACT=integration npm start 檢查它。沒有獲准的配接器會停在未連接頁。禁止改為正式發行或對外開放。ECCP_PRODUCT_PROFILE=production 會中止建置。

兩份靜態包各自解壓到獨立空目錄。可使用 python3 -m http.server 4186 --bind 127.0.0.1 在該目錄測試。以 index.html 為入口，資源使用相對路徑，不依賴後端路由。內部靜態主機應啟用 HTTPS、正確 MIME、禁止目錄瀏覽、index.html 不長期快取，讓 assets 的缺檔回 404。不要使用 file://。替換前保留舊完整目錄和獨立瀏覽器設定檔，回退時切回舊目錄。沒有改動線上 Site。

D04 原始入口保留於 products/web/src，原指令改名 npm run baseline:build 與 npm run baseline:start。README-D04.md、docs/d03、docs/d04 與 evidence 為繼承資料，舊版發行、分數或測試結果不代表本輪。此包的新增介面位於 products/web/rebuild，沒有修改外部 ECIPC。

## 驗證

```sh
npm run typecheck
npm test
npm run check:security
npm run check:design
```

typecheck 涵蓋 TypeScript 和測試，JSX 由 Vite 編譯及瀏覽器檢查。舊安全與設計腳本只檢查其原有目錄與色彩。新增測試在 tests/catalog.test.ts。另開終端，保持預設埠的本機服務運行，從 handoff/browser 執行

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
python review.py
python check.py
python more.py
python sweep.py
```

可用 EPO_CHROMIUM 指定現有 Chromium 可執行檔。腳本使用臨時瀏覽器資料，僅限受控環境。先執行 review.py 產生裁切測試使用的公開測試圖。地理位置回應來自瀏覽器測試上下文。詳見 handoff/Exine.md、handoff/Scope.md、handoff/Frames.csv、handoff/Permissions.csv。
