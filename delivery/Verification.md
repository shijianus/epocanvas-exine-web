# Web REBUILD 1 · 驗證記錄
2026-12-19 · 獨立分支 dot/rebuild1

## 封存與重建

原始碼提交 4b157c4c3c1164588065caf97c534b7ba276606c，交接內容提交 78d3f5c418d23f9d4380a71ae5ae18962d79b3e9，皆為本地副本。原始碼 ZIP 保留 921 個檔案和包內 SHA-256 清單，不攜帶 node_modules。使用全新暫存目錄解壓後，逐一核對包內檔案。Node 24.24.0、npm 11.21.3、Linux，沿用環境套件快取。沒有執行離線空快取測試或跨作業系統安裝。

| 動作 | 觀察 |
|---|---|
| npm ci --no-fund --no-audit | 從 lockfile 安裝，未使用原目錄依賴 |
| npm run build | isolated、integration 都成功。重新建置後的檔案與兩個建置 ZIP 解壓出的資源逐位元組相同 |
| ECCP_PRODUCT_PROFILE=production npm run build | 按 NC-003 拒絕。日誌中的這個錯誤是預期結果 |
| integration 檢查 | 比對已知合成人名、組織名、儲存鍵、情境事件及人物檔名均未發現命中。無配接器時瀏覽器停留在未接線畫面。沒有正式資格或全面洩漏檢查結論 |
| npm run typecheck | TypeScript 通過，JSX 經 Vite 編譯及瀏覽器操作 |
| npm test | 21 檔、436 項通過，含基線 341 項和本輪 95 項，其中 83 項為設定鍵共用規則檢查 |
| npm run check:security 與 npm run check:design | 沿用 D04 既有腳本範圍。不能推論新增 JSX 已通過正式隔離稽核或完整 WCAG |
| npm start 與獨立接線埠 | Chromium 158.0.8127.0 重新整理保留草稿、發送、Room、Group、頻道、個人設定、關閉後返回原頻道。另測未接線阻斷 |

## 瀏覽器

同份建置另以 Python Playwright 跑 review.py、check.py、more.py 與 sweep.py。實際瀏覽器截圖放在 handoff/browser/shots。Routes.csv 的 48 列設定路徑核對進入、標題、頁面內容、欄位與寬度。另 18 列為特定路徑，請看腳本內的操作和斷言。沒有把頁面可達等同所有設定保存、失敗、撤回及端對端能力。最後一次乾淨解壓運行的是 smoke.py。

螢幕代表值為 1920、1440、1366、1024、768、390 和 320。截圖中的 200% 為產品內文字偏好。多行中文使用瀏覽器填值，不代表實體中文輸入法組字測試。定位先拒絕，再以測試座標授權，僅檢查精度和沒有落地保存。沒有實地距離、真人通話、外部服務或生產金鑰測試。

## 交接邊界

完整輸出見 Log 目錄。D04-original 為舊工程畫面。其餘 PNG 是同一應用隔離入口。兩份權限規格第 14 節共 60 個原始案例已登記，沒有全部執行。原型、未接服務和未驗證行為詳見 Scope.md 與 Spec14.csv。產品是否通過仍需使用者驗收。
