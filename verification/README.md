# R2.1219 · 2026-12-19
以 da555f4 的 EpoCanvas-Web 工作樹製作 ZIP，空目錄解壓、清單校驗、npm ci、npm run build、npm run check、npm run check:design、npm start。Chromium 連接這份隔離建置。所有資料、角色、帳號均為測試樣本。請勿使用正式或私人資料。

執行需要 Python 3 與 Playwright。先在 EpoCanvas-Web 執行 npm start，再於此目錄逐一執行 python review.py、check.py、more.py、sweep.py、deep.py、filters.py、journeys.py、controls.py、extra.py、granular.py。可用 EPO_TEST_URL、EPO_CHROMIUM 指定本機網址及 Chromium 路徑。各腳本獨立建立瀏覽器與測試帳戶。相同名稱的 .log 是對應結果。

- sweep 逐一點擊五個範圍共 48 頁，檢查內容、寬度與離開，並保存每頁截圖。granular 額外逐個切換週末走讀、Harbor Collective、design 在此身分下可見的完整模式開關並切回，檢查 12 種隱私設定及個別例外、偏好、Esc 與對話框。僅驗證草稿切換，非 183 筆遠端授權。
- controls 驗證六類選單的兩種入口、搜尋結果日期快跳、返回位置、拖入與預覽、清空、留言、表情、右鍵和觸控指標事件、多選、卷軸、頭像對齊及設定。filters 另查六種範圍、十二種內容及多視窗。extra 覆蓋封存、標籤、在地化權限搜尋、私人通話和窄屏。
- check、deep、journeys、more 驗證失權、衝突、風險同意、失敗復原、裝置、配對、復原、搜尋定位、編輯、會議、共享、成員、邀請、附件與活動等。測試使用 Chromium 假裝置，不能證明實際通話、定位或送達。未逐一窮舉每個控制項的所有權限、錯誤、跨裝置與後續組合。
- 本版離線 .fig 從同源版面幾何、文字、向量與圖片素材建立，含元件、實例及部份示例連線。長頁只同步當時視窗內可見部分。排版、圖示與裁切仍需在官方編輯器核驗。請勿視為完整雲端設計或可執行後端。下載頁與站點測試分開。
