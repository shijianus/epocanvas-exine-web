# EpoCanvas Web · R2.1224a recovery

This branch preserves the checked release, Web source, X03 baseline, test runner, standalone build, host integration build, site export, visual evidence and recordings. It uses ordinary Git objects. The application remains on [main](https://github.com/shijianus/epocanvas-exine-web).

在本目錄執行 `python restore.py`。只需 Python 3，無須網路。程式依序合併分片、核對 SHA-256 和 ZIP 成員，再將檔案寫入 restored。若已有不同內容的同名檔案，會停止而不覆蓋。全數成功後，解壓 R2.1224a-Source.zip 閱讀 START-HERE.md。只使用合成帳號與測試資料。

Source commit [701a74c](https://github.com/shijianus/epocanvas-exine-web/commit/701a74c8970118c27a961067c48807742b9066d0) · release [91b6be1](https://github.com/shijianus/epocanvas-exine-web/commit/91b6be176a7995f5682f94b8bc4266e0c9944e0a) · [Site v15](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/).

備份對應 Web 的隔離測試版，沒有正式服務憑證、使用者私有資料、瀏覽器快取或開發環境的套件目錄。Site.zip 含完整靜態站和設定，Published.zip 含實測記錄。可回退至 main 的 504edb7 或原站第 14 版。

程式也會建立與 ChatGPT 備份相同的 R2.1224a-Full.zip，內含 17 份檔案和校驗清單。
