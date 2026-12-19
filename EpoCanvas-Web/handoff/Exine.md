# EpoCanvas Web · Exine 接線說明

2026-12-19 ｜ 客戶端提議邊界 ｜ 隔離環境

## 入口與分層

- products/web/rebuild/main.jsx 使用同一套 Home、Settings、Composer 與 Stage。isolated 模式才匯入 isolated.ts、fixtures.ts 和合成人物。integration 僅呼叫 window.epoTestClient。缺少這個非同步工廠、初始化失敗或 owner.kind 不為 synthetic-owner 時不載入工作區。此檢查不能證明遠端身分。
- port.ts 定義 ExineClient、Snapshot、Resource、Request、Failure。旁附 Exine.json 為同份 TypeScript 的機器可讀摘錄。既有 shared/core-ports/ui-owner 與 adapters/testing/synthetic-owner 提供裝置、鎖定、備份及知情同意語義。新介面沒有分配 ECIPC 編號，沒有新增 HTTP 路由。沒有實際 Exine 地址、憑證、正式後端配接器或生產回退。
- 在另一個獲准的 **test** 宿主內，把工廠實作為同源外部模組，於應用入口前載入。以 factory 提供 snapshot、subscribe、submit、search、upload、reconcile、dispose 和 owner。不要注入行內腳本或把密鑰交給 renderer。頁面目前 CSP 只允許同源。不可直接連正式服務。

## 操作與回應

1. snapshot 只可返回對主體、裝置和資源獨立授權後的投影。Space 為引用。隱藏對象、計數、名單、搜尋與通話參與者在配接器側裁剪。缺席的資源不可由快取補回。只取得 Group 管理權不等於能查看其頻道。
2. subscribe 在撤權、同意版次、裝置、連線或可見內容變更時通知 UI 重新讀取。撤權先隱藏敏感內容，取消過期任務。真實宿主仍須實作跨分頁、帳戶世代、裝置、重放與在途操作隔離。現有 browser storage 僅限無機密合成資料，不能作為權限根。
3. submit 帶 actor、device、resource、op、type 和 data。資源管理修改帶 version。op 是該主體原操作識別，未知結果使用 reconcile 查原操作，不能另造一次寫入。accepted 表示本地介面接納，無法推斷送達或閱讀。管理衝突保留 base、當前與草稿，經使用者重新確認後再提交。測試配接器沒有分散式交易或跨裝置共識。
4. 搜尋以 query、scope、type、source、day 和 page 分流，返回 resource、anchor 或 space。一天以本機日期解讀。本機以每頁 30 筆的累積窗口示範。全文限當前可見文字及檔名。不能自動外送明文，沒有 PDF 全文索引。文件目前直接用合成 URL 預覽與下載，真正的下載應由服務檢查當下可讀性及內容驗證，發出短期受限參照並處理失效。
5. policy.diff 使用 default、角色 ID 或成員 ID 加權限鍵。簡潔與完整畫面共用同一草稿。非本機可判定的鍵僅供配置。角色順序、預設值與例外只說明本機操作，管理授權仍看配接器。level、power 和 postLevel 為隔離的 0–100 範例，不把 50 或 80 寫成所有資源的歷史門檻。遠端需提供可編輯範圍、實際來源、時間、版本、最終有效資格及內容金鑰資格。
6. 偏好、通知、聯絡人關係與標籤共用 prefer.diff。標籤可選明確包含，或自動加入並排除指定會話。報告與申請僅在本機記錄。媒體請求由瀏覽器處理，沒有遠端信令、混音、遠端參與、精確位置傳輸或共享金鑰。通話 roster 由快照提供。聲量來自本機分析器或標明為合成的參與者狀態。真實版本需提供後端媒體資格和獨立的信令、設備、網路及撤回事件。
7. 錯誤以 Error.message 對應 Failure。斷線可重試，拒絕與失權不可套用，unknown 不可直接重送，AbortSignal 用於取消過期檢索和傳輸。測試用事件 epo-scenario 僅在 isolated 監聽。可參考 browser/check.py 的 action 函式。測試開關不可作為接線環境的授權來源。

## 最短接線檢查

先啟動 integration 檢查無工廠時停在未接線頁。另於 isolated 啟動 Alex 後進入週末走讀，選版本衝突情境，以 tests/catalog.test.ts 檢查版本重核、限時例外、禁言、邀請額度、受限檢索和未知結果。真實 Exine 測試不可直接替換這些本地斷言，還需驗證正式事件序列及隔離要求。
