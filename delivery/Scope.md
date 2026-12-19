# REBUILD 1 · Web 實作範圍與缺口

以 2026-12-19 使用者要求與 Web START 為準。來源 D04 Product 2.2.0 原 ZIP SHA-256 為 9101378b0fffd8680ea1f95d3076b5df3ff3cf4b4f0ea84d44b38a3d7f882187。R2 Handoff 為 b6e3f2b5514099283aa6d3e7f16fdddcbf3a69c2d18e7db3306e2c553db1a2c7，與指定值相符。外部與包內 .fig 雜湊一致，PDF 檔案雜湊不同，28 頁文字與渲染對照相符。未見獨立 R2-Review.zip，未使用其他版本冒充。沒有在官方 Figma 編輯器試播或更改原件。

## 決策與資產

- 使用 R2 Sound、Dusk、Contrast 與跟隨系統。Juniper 只留作資料。依最新決定採圓形私聊與 Room、方形 Group、清單中的類型圖示、搜尋內「全部」、第二列標籤和展開後的平鋪篩選。R2 舊型別下拉及右側搜尋不再適用。個人、私聊、Room、組織及頻道沿用同一雙欄設定，窄屏逐層返回。中期稿只參考設定分區和反例。D04 舊畫面只供回退。
- 文字、互動、排版與媒體控件均由 React 及 CSS 呈現。art/river、blue、haze 是 R2 所附訊息與相簿中的獨立插畫內容，walk.zip 內為公開測試素材。人物合成圖和字型沿用 D04。授權及原始資產見 docs/d03/ASSETS.md、docs/d04/DM-Sans-OFL.txt、icons/LICENSE-Lucide.txt。專用 ec- 圖示沿用專案來源。通話狀態在 icons/level-*.svg、network-*.svg，正常顯示聲量，弱網優先，斷線空格加叉。聲量取樣約 90ms，圓形波紋不改佈局，減少動態時由樣式覆寫。未宣稱視覺變更已獲批准。
- NC-003 與 §31 仍限制 test。保留啟動告知及外殼小字。私聊、Room、Channel 類別不作為加密證明。半公開風險保留雙語文案，測試用轉換原因及環境只供本機。資源名稱、帳號及內容均為演練。任何權限計算均無法據以取得真實資料。

## 狀態分界

| 領域 | 這次可操作 | 未完成或未驗證 |
|---|---|---|
| 導航與搜尋 | 雙三欄、組織首頁、歷史、標籤成員、檔名、日期、結果定位、返回、撤權 | 私人文件內文索引、分散式部分結果、多條件自動標籤規則未完成 |
| 人物與偏好 | 頭像裁切、資料、訪客視角、備註、封鎖、請求、共用內容、受眾設定、通知及裝置選擇 | 無跨服務關係握手、全部受眾執行、推播、完整狀態到期與多語校對。部分設定只持久化偏好 |
| 權限與治理 | 本機角色、成員、審核、邀請、排序、頻道建立、移動空間、差異、衝突、動作紀錄 | 非所有鍵都能執行。管理、進階審核、Webhook、Bot、指令多為規則編輯。沒有正式角色階層求值、完整多重引用、實際變更保密模式、完整申訴及擁有權移交 |
| 訊息 | 本機收發、反應、轉寄、引用、投票、接龍、傳輸佇列、刪除與可選操作記錄、撤回、未知結果核對 | 無真實網路確認、跨端撤回分類、完整離線佇列、附件安全驗證與續傳。不得用本機刪除保證移除他人副本 |
| 通話與位置 | 單一通話、會議停靠、視訊排列、裝置權限、共享舞台、定位授權與預覽 | 未測真人通話或實機音視訊與螢幕共享。位置不保存、不外送。無可信雙方座標，未提供地圖、距離或即時分享 |
| 安全 | 四項事實、配對、鎖定、撤銷／清除入口、備份復原、復原順序練習、資格檢查、遷移入口 | 沿用合成 Owner。未接真實恢復密鑰、託管服務、完整密鑰輪換、抹除證明或任何生產安全事實 |
| 環境 | Chromium 無頭模式、桌面和窄視窗、英文及 200% 文字偏好、減少動態條件 | 未測瀏覽器工具列真實 200% 縮放、實機輸入法／軟鍵盤、Safari、Firefox、輔助讀屏、所有混合狀態或完整 WCAG |

Frames.csv 是 520 個 R2 索引與最近的實作入口對照。無證據的狀態一律列待核，不能按功能族推定等價。reference 內的 56 任務、75 草圖、21 登記和 47 狀態及舊 Graph 是輸入記錄。未逐一試播。Permissions.csv 含別名、相反語義及排除項，Spec14.csv 單列原規格案例，資料列測試不表示後端允許。

## 查核資料

2026-12-19 參考 Discord 官方權限與 Telegram 管理、隱私、會話資料夾、Signal 聯絡人與 WeChat 定位功能。採用分組、受眾與例外、主動授權和持續返回原位。Discord 的管理員繞過、分類同步和 Telegram 特定訂閱不作為 ECCP 授權來源。

- https://docs.discord.com/developers/topics/permissions
- https://support.discord.com/hc/en-us/articles/206029707-Setting-Up-Permissions-FAQ
- https://core.telegram.org/api/rights
- https://core.telegram.org/api/privacy
- https://telegram.org/blog/folders
- https://support.signal.org/hc/en-us/articles/6712070553754-Phone-Number-Privacy-and-Usernames
- https://apps.apple.com/us/app/wechat/id414478124

