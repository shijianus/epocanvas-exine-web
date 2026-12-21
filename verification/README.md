# R2.1221c · 隔離複核

- [CLI 驗證](../X03/README.md) 包含可重建程式、終端解碼及原生互動測試。實測 43 個 Go 測試、94 個整合案例與 20 個獨立輸出檢查。Ubuntu Base Bash 在 Linux PTY 中執行，非正式本機席位。
- [Web](../EpoCanvas-Web/README.md) 複驗 453 項測試、48 頁設定及 277 次下級操作。[清單](../EpoCanvas-Web/checklist.md) 記錄發佈前快照，未代填雲端回讀。
- [審計畫面及校驗值](../releases/R2.1221c/) 與 [回退方式](../EpoCanvas-Web/R2-1221c.md)。

# R2.1220e · 瀏覽器驗收

在 EpoCanvas-Web 完成建置並執行 npm start，另開終端機，從本目錄以 Python 3、Playwright 和 Chromium 執行。

```sh
python -m pip install playwright
python -m playwright install chromium
export EPO_TEST_URL=http://127.0.0.1:4186/
for suite in version management changes review sharing sweep cover filters; do
  python "$suite.py" || exit 1
done
```

每個腳本啟動獨立瀏覽器。僅限本機隔離資料，部分案例會重設儲存。測試使用模擬裝置。version 包括通話、關鍵幀篡改、導覽、分類搜尋、設定、權限及詳情，management 覆蓋角色與失權。sweep 逐一開啟五種設定範圍。並非所有欄位及權限排列均經測試。只以上述八組同名 log 為本次結果，其他腳本和記錄保留歷史用途，部分也提供共用函式。

sample-frames.json 來自隔離版匯出。checkpoint.log 記錄測試摘要。先保留倉庫中的樣本再重跑，重跑將產生新時間及雜湊。可執行下列指令核對目前樣本。

```sh
node ../EpoCanvas-Web/scripts/verify-frames.mjs sample-frames.json "$(head -1 checkpoint.log | cut -d' ' -f2)"
```

此測試未配置獨立信任來源。二進位設計檔已做本機結構檢查，仍待官方匯入驗證。
