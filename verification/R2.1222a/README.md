# 設定與下級互動 · R2.1222a

測試使用 Chromium、Python Playwright 和合成媒體。請先在 EpoCanvas-Web 執行 npm ci 和 npm run build。用臨時工作樹執行，測試會重設本機合成資料並覆蓋記錄。將 Chromium 可執行檔連結至 /tmp/chromium，安裝 Playwright 對應的 ffmpeg 錄影依賴。從本目錄執行下列指令。

```sh
ln -s ../../EpoCanvas-Web updated
bash regress.sh
. ./env
python verify.py lab
bash rerun.sh
bash branches.sh "Account security pairing tag privacy" "Group rights sub members fullrules" "Room rights sub members fullrules"
bash branches.sh "Channel revokeView fullrules members" "Channel rights sub"
bash other.sh "Account avatar filecheck connection" "Chat chat" "Room avatar links" "Group avatar links" "Channel avatar links"
bash run boundaries.py
bash run tour.py
bash webqa.sh
```

rerun 內含 48 筆盤點、335 筆控件操作。以輸入、狀態變化和可用時重開核值為依據。另查 invite.log、Account-security-pairing-tag-privacy.log 的邀請及標籤合法輸入。branches、other 和 boundaries 分別檢查下級選項、檔案與帳號、退出邊界。請檢查各 log 內 PASS 與錯誤及 JSONL 中 failure、errors，不能只看 shell 回傳值。sweep 每列依序為範圍、頁名、視窗寬度、水平溢出量、頁高、標題寬度和越界控制項。tour 紀錄來自實際瀏覽器連續操作，幀數依環境變動。詳細結果與限制見 EpoCanvas-Web/R2-1222a.md。
