# R2.1220d · 2026-12-20
以 063830c 的 EpoCanvas-Web 工作樹製作 ZIP，空目錄解壓、清單校驗、npm ci、npm run build、npm run check、npm run check:design、npm start。Chromium 連接這份隔離建置。所有資料、角色、帳號均為測試樣本。請勿使用正式或私人資料。

執行需要 Python 3 與 Playwright。先在 EpoCanvas-Web 執行 npm start，再於此目錄逐一執行 python review.py、check.py、more.py、sweep.py、deep.py、filters.py、journeys.py、controls.py、extra.py、granular.py、revision.py、delivery.py、flow.py、profiles.py、profile_paths.py、cover.py、detail.py、surface.py、sharing.py、changes.py。可用 EPO_TEST_URL、EPO_CHROMIUM 指定本機網址及 Chromium 路徑。各腳本獨立建立瀏覽器與測試帳戶。相同名稱的 .log 是對應結果。

- sweep 逐一點擊五個範圍共 48 頁，檢查內容、寬度與離開，並保存每頁截圖。granular 額外逐個切換週末走讀、Harbor Collective、design 在此身分下可見的完整模式開關並切回，檢查 13 種隱私設定及個別例外、偏好、Esc 與對話框。僅驗證草稿切換，非 183 筆遠端授權。
- controls 驗證六類選單的兩種入口、搜尋結果日期快跳、返回位置、拖入與預覽、清空、留言、表情、右鍵和觸控指標事件、多選、卷軸、頭像對齊及設定。filters 另查六種範圍、十二種內容及多視窗。extra 覆蓋封存、標籤、在地化權限搜尋、私人通話和窄屏。
- check、deep、journeys、more 驗證失權、衝突、風險同意、失敗復原、裝置、配對、復原、搜尋定位、編輯、會議、共享、成員、邀請、附件與活動等。測試使用 Chromium 假裝置，不能證明實際通話、定位或送達。未逐一窮舉每個控制項的所有權限、錯誤、跨裝置與後續組合。
- 本版離線 .fig 從同源版面幾何、文字、向量與圖片素材建立，含元件、實例及部份示例連線。長頁只同步當時視窗內可見部分。排版、圖示與裁切仍需在官方編輯器核驗。請勿視為完整雲端設計或可執行後端。下載頁與站點測試分開。

- revision 逐一檢查普通清單與搜尋範圍、訪問記錄、日期刻度、待送圖片、表情位置、減少動態及通知。delivery 使用實際 PNG 位元組模擬貼上及拖入，直接選檔空留言確認送出，按訊息 ID 驗證未重送。另驗證日期刻度、拖曳與三種窄屏中的輸入框。

- profiles 及 profile_paths 覆蓋身分區、共享內容、返回與草稿、訪客可見性、撤權關閉預覽、撤回或刪除後的摘要、通話、陌生人、成員跳轉、縮放及主題。首次並行載入曾超時，限制並發並延長測試驅動程式的等待時限後重跑。圖片預覽要等解碼後才斷言實際尺寸。重跑不更改產品碼。本次使用 Before-Maya 等四張 R2.1220b 實測對照。
- cover.py、surface.py 與 detail.py 驗證裁切、錯檔、取消、訪客、跨帳號、移除、失權、無往來、分類、搜尋與返回、成員、下載、撤回、外連無 referrer/opener。使用合成檔案。外部網址由瀏覽器攔截，未檢驗對方網站。簡化篩選錯誤的重現方法為在同一訊息放兩個網址，再搜尋其中一個網域。新版已回歸只剩一個命中。

縮小間距後，1440 × 900 的初始對話視窗高度和內容高度同為 754，原有捲動前提不成立。check.py 在原視窗完成搜尋與返回，再縮至 1440 × 650，要求內容溢出且先捲至 30 px，之後在設定往返比對。未改動儲存位置的邏輯。
- changes.py 涵蓋六個滑鼠位置、鍵盤開啟、等高標線、五個動態回應、八類表情的動作配置、減少動態、雙分頁狀態互享、權限審閱及取消放棄。
- sharing.py 驗證個人例外、封鎖、房間和頻道的對象權限、雙分頁撤回與移除、圖輯切換、新聯絡人的附件候選。另需可讀取 EpoCanvas-Web/products/web/rebuild/art 下的範例圖。均為同源合成帳號。首輪跨頁測試改用顯式瀏覽器環境，之後在固定建置上重跑。
