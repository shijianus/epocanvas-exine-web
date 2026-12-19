# 2026-12-19 · Web 隔離端回歸

測試對象為 EpoCanvas-Source.zip 解開的工程，掛載 EpoCanvas-Isolated.zip 對應的建置。執行環境為 Chromium，測試資料來自瀏覽器本機。使用獨立測試帳戶，不要以正式服務或真實媒體執行腳本。

## 重現

先在 EpoCanvas-Web 目錄依說明建置並啟動，在另一個終端進入本目錄。使用 Python 3、Playwright、Chromium。如需指定 Chromium，可設定 EPO_CHROMIUM。預設本機網址為 http://127.0.0.1:4186/ 。

```sh
python -m pip install playwright
python -m playwright install chromium
python deep.py
python filters.py
python journeys.py
```

deep、filters、journeys 使用本目錄的 check 與 review 共用函式，啟用 Chromium 測試音訊、影像及假裝置授權。可在 deep 子目錄查看當次截圖。原本的 review、sweep、check、more 日誌則對應 EpoCanvas-Web/handoff/browser 中未修改的腳本。

## 核對範圍

- 原測試點開 48 個設定子頁，核對非空內容、導覽、視窗寬度和關閉。另有 18 組瀏覽器操作，範圍見 check、more 與交付矩陣。
- 追加 17 組，包含四項信任詳情、裝置及撤銷確認、復原順序、遷移確認、全部新建入口、回覆與編輯、通話控制、12 個通信物件、8 個頻道及選單、訊息詳情、6 個物件篩選與 12 個內容篩選、搜尋開啟、來電、7 種寬度的外觀與安全及隱私、備份還原鎖定、共享及參與者顯隱、切換通話、邀請與記錄、接龍、檔案和圖片。
- 先前腳本中錯用靜音初始值、訊息詳情文字及隱藏的返回按鈕選擇器，已按實際操作修正並重跑。搜尋「專案」須選 Space，全部範圍不列出該空間。搜尋「design」有同名組織，第一筆是 Design Studio，精確頻道原文定位另由 check 測試。
- 原始 PDF 的校驗值有差異。本次 60 頁版本的 57 個內頁截圖與原始測試圖解碼像素一致。此項不等於整份 PDF 位元相同。
- 這些測試不涵蓋全部角色排列、每一個控制項與失敗組合，不能證明正式 Exine 權限、真實媒體傳輸、裝置擦除或生產發行資格。Figma 匯入和公開 GitHub 檔案存放不等於 Figma 完成預覽。站點發布前已在託管預覽點開主要導覽和設定，完整測試在相同隔離建置的本機副本執行。
