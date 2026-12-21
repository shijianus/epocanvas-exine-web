# EpoCanvas CLI · X03

Linux amd64 隔離驗收。以產品 2.2.0 匯出 `9e46420f96307bad1cd7efa2c3d90857bc7d5a76` 的 Go CLI 和隨附 TEST 服務為基礎。修改限於終端呈現、診斷、測試和重現指令。Go 源碼指紋見 `--json version`，X03-isolated 是本地建置標記。測試服務保留原始身分，沒有重編、增添方法或更改擁有者契約。

## 啟動與測試

需要 Linux x86-64、Go 1.27.5、Node 24、Python 3 及 pexpect。在本目錄執行。

```sh
sh build-linux.sh
python3 products/cli/tests/integration.py --port 47932
cc tests-screen.c -o /tmp/epo-screen -lvterm -l:libpangocairo-1.0.so.0 -l:libpango-1.0.so.0 -l:libcairo.so.2
python3 verify-terminal.py verification/x03 /tmp/epo-screen
```

校驗程式使用本機 Bash。若提供第三個參數，必須是解開的 Ubuntu Base 根目錄，包含 usr/bin/bash 和 usr/lib/x86_64-linux-gnu。畫面由 libvterm 0.3.3 解析原生 PTY 位元組，再交給 Pango 與 Cairo 排版，需安裝 libvterm-dev、Pango、Cairo 及 DejaVu Sans Mono。原始 .pty 檔包含終端控制序列，請在受控檢視器讀取。可直接看 .txt 與 .png。

手動檢查時在第一個終端執行 `node build/runtime/test-server.mjs --port 47831`，第二個終端執行 `products/cli/dist/epocanvas-linux-amd64 --fixture standard`。依序鍵入下列命令。

```text
connect
security status
demo osc52
demo osc8
chat select sovereign
message send --text "X03-native-check"
chat read
clear
help terminal
history
exit
```

確認訊息只在互動閱讀中顯示，清屏後仍可見截取限制，訊息不會寫入命令歷史。回到 shell，用 `products/cli/dist/epocanvas-linux-amd64 --json chat read` 和 `products/cli/dist/epocanvas-linux-amd64 chat read > /dev/null` 核對退出碼 3。只使用合成值。Unix 終端、系統或管理者仍可錄製可見文字。此測試不屬於受保護的實體本機憑證輸入認證。測畢用 Ctrl+C 停止 TEST 服務。

## 參照

核對原始匯出的 contracts/ui_catalog.json、§30.19.5、CLI_NATIVE_CONSTRAINTS、[XTerm 控制序列](https://invisible-island.net/xterm/ctlseqs/ctlseqs.html)、[Go term](https://github.com/golang/term) 及 [Command Line Interface Guidelines](https://clig.dev/)。保留既有 Go 依賴與 THIRD_PARTY_NOTICES.md。測試機上的 Ubuntu Base、libvterm、Pango、Cairo、pexpect 以及工具鏈均未打包。設計沿用 EpoCanvas，未移植第三方產品介面。
