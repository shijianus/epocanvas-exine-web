# R2.1222a · 設定動態審計

本輪複核上輪 A 至 E。下文為 R2.1222 的原始進度與歷史記錄，不併入本輪數量。

- [x] 查閱 GitHub Primer FormControl、Figma SDS 的 Switch、Input 與自動佈局文件。既有圖檔受 Starter 讀取限制。
- [x] A　主題、鎖定與編輯狀態、焦點及色彩實測。
- [x] B　五類設定實際操作。下級項目展開後繼續點選，查驗草稿、取消、保存、重載、失權及衝突。
- [x] C　未讀及雙方同意的開關和撤回回歸。
- [x] D　實際網頁連續操作與視覺審查。展開、捲動、窄版、放大、切換。
- [x] E　跨日搜尋、日期定位與會話切換回歸。
- [ ] 本機通過後才同步 GitHub 和原站，分別回讀。

發佈前快照。測試結果及適用範圍見 [R2-1222a](R2-1222a.md)。遠端回讀另記於交付清單。

## 上輪快照

# EpoCanvas Web · R2.1222 驗收清單

2026-12-22。下方附原表快照，既有記錄不當成本輪新測。上次 5.6 的 Figma 回讀仍未確認，本輪依指定只發佈兩端。

- [x] 查閱 GitHub Primer 顏色使用指引、Primer primitives 及 Figma 官方 Simple Design System 的 Switch 和 Code Connect 定義。查閱 Signal 互惠回條及 Discord 外觀設定。對應落點與測試須一併存檔。
- [x] A　選取、文字、界線、警示、主操作和預覽用色。檢查明暗、高對比、放大及窄版。
- [x] B　個人、私聊、房間、組織、頻道等設定分組直出。點按鎖定、編輯、草稿、取消、儲存與下級操作。
- [x] C　實看消除未讀。驗證只開導覽、新訊息、刷新、雙方預設與四組開關、撤回及隔離服務。
- [x] D　左右基準與版面密度。實測尺寸、逐圖檢視、修正重測。
- [x] E　多日合成對話，檢查日期分段、查找與定位。
- [x] 本機通過後同步 GitHub 與既有測試站，回讀版本與下載。Figma 僅查閱。

## 2026-12-22 發佈後回讀

- [GitHub main](https://github.com/shijianus/epocanvas-exine-web/commit/bf37cb7477365dd8dc060bff7dc0bf290b923b5a) 已核對，原始碼提交 2fe13e3e62a4dfbe57d9147fa691751398d290a6，交付提交 bf37cb7477365dd8dc060bff7dc0bf290b923b5a。回讀 README、憲法、設定、回執服務、下載頁及校驗表。庫中清單為發佈前快照，本檔補記回讀。
- [原測試站](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/) 第 10 版，16b55ed3b52f4dd2b66536fe94d315cb79268c7d，部署成功。線上點按週末走讀，未讀由 2 消除。隱私頁分享已讀預設關閉，編輯及儲存通過。兩個 JS 和 CSS 與驗收建置逐位元組一致。[下載頁](https://epocanvas-exine-web-r2.heisp01-3243.chatgpt.site/downloads/) 內容含站方附加腳本，所有連結與發佈稿相符。
- [研究和範圍](https://github.com/shijianus/epocanvas-exine-web/blob/bf37cb7477365dd8dc060bff7dc0bf290b923b5a/EpoCanvas-Web/R2-1222.md)。Figma 僅查閱公開的 Simple Design System、Switch、Code Connect 與變數文件，未寫入設計或程式展示。舊版 5.6 的雲端驗證不作追認。
- Chromium 48 頁、333 筆控件操作，另測 3 類邀請有效儲存、13 項隱私例外、衝突、失權。8 個視窗寬度，另測 200% 字體。三主題 30 組配色樣本最低 5.467 比 1。453 個自動測試通過。兩種環境各測雙帳號四組分享狀態及撤回。結果限合成樣本及本輪改動，不涉及正式帳號或正式服務。

## 歷史資料

# EpoCanvas · R2.1221c 發佈前清單

2026-12-21。原表 203 項，沿用 197 項，補核 5 項，待三端回讀 5.6。既有條目的測試資料、路徑及次數仍按原版本解讀，不重算為本次測試。執行環境及範圍見 R2-1221c.md。實體本機憑證席位及正式服務均未認證。

| 節 | 原數 | 沿用 | 本輪 | 待核 |
|---|---:|---:|---:|---:|
| 1 | 7 | 7 | 0 | 0 |
| 2 | 3 | 3 | 0 | 0 |
| 3 | 10 | 10 | 0 | 0 |
| 4 | 5 | 5 | 0 | 0 |
| 5 | 6 | 4 | 1 | 1 |
| 6 | 48 | 48 | 0 | 0 |
| 7 | 56 | 55 | 1 | 0 |
| 8 | 21 | 21 | 0 | 0 |
| 9 | 47 | 44 | 3 | 0 |

## 1　先解决跨账号通话及留存

- [x] 1.1 两个独立账号主动邀请、明确接听，双向视频解码、音频收包与播放，拒接与挂断
  - 沿用并复核 · live/log、voice。双向解码与播放，拒接后独立再拨。
- [x] 1.2 至少三个账号真实入会，各方向音视频统计，独立离会与重进，未授权者不可加入
  - 沿用并复核 · live/directions.json、ledger。会议、重入、房间各 6 个方向，核对未授权请求。
- [x] 1.3 主副交换、并排、网格、调整比例、记忆、窄屏和账号栏高度
  - 已核 · audited/run.log 与同目录十二张布局图。36% 比例重开保留，底栏 68 px。
- [x] 1.4 麦克风、镜头、播放静音、分享、权限拒绝、断开和退出后停止轨道
  - 沿用并复核 · live/log、live/loss.log。分享与镜头切换、拒绝、断线及释放。
- [x] 1.5 加入、接听、结束、中断、失败、设备、布局和通话中操作按人按会话记录。比对事件清单
  - R2.1221 已核 · latest 下的 exact、negativeG、loss、report、badack、deviceG。对齐 51 条正常操作和另组 19 条拒绝与失败事件。断网补回 blocked。丢包、回执丢失和签名损坏后，4 次操作各归原通话一次，跨通话无重记。只覆盖浏览器已捕捉并能保留的操作。
- [x] 1.6 后端校验主体与参与范围，持久追加、顺序、重启、历史可见、导出，无媒体与私密原文
  - 沿用并复核 · ledger、audited。重启回读，退出后导出复核，参与范围外拒绝。
- [x] 1.7 编辑、删行、重排、截尾、错误检查点、无权限读取、落盘失败均有验证。声明可防护边界
  - 沿用并复核 · ledger、receipt、live/loss.log。11 个字段逐一改写、重排、回滚、写锁、见证缺失均拒绝。限制见开头。

## 2　设置与风险

- [x] 2.1 按账号、对象、页面独立草稿。灰色锁定、编辑、预览、保存、还原、取消、切换、刷新和跨账号隔离
  - R2.1221 已核 · final/sheets、last/pending、controlsG、rightsG。个人 9 页、私聊 1 页、Room／Group／Channel 各 7 页编辑并切换，Maya 不继承 Alex 草稿，重开后逐页恢复和丢弃。按控件分测保存及取消。
- [x] 2.2 优先内联展示详情和例外，单一完整模式开关。高风险单独确认，明示对象、影响、允许、拒绝、混合与未指定
  - R2.1221 已核 · last/states、rightsG、deep/*HighRisk。3 类资源各 9 个对象的首条规则切换允许、禁止、未指定和组合混合，另测高风险提示、取消及模式。没有把一条规则当成全量权限组合。
- [x] 2.3 权限更改差异审阅、冲突、拒绝、重试、失权即时收回。不可逆独立命令核对取消与失败
  - R2.1221 已核 · last/pending、last/states、management、verifyMember。原值 25、当前 40、草稿 65，重载后人工复核。拒绝后保留重试。提交中撤权或退出管理时清除对应草稿，保留外观页。具名移出可取消且回执丢失时只核对原操作。

## 3　聊天、搜索与整体交互

- [x] 3.1 普通及收窄列表、频道选中左标与行等高，无书签切角。人像、房间、方形组织可区分
  - 沿用并复核 · version。普通行、组织窄栏和频道测高。
- [x] 3.2 搜索框前全部只筛当前列表。搜索独立筛选，退出仅 ×，取消日期输入。封存一级入口，自定义标签浅隐
  - 已核 · basic、filters、version、nested、interaction。列表作用域互不跳转、封存与标签。
- [x] 3.3 空查询最近实际对象最多五项，各类预览相同上限，无在线标志，有类型图标、预览、高亮与空结果
  - 已核 · version、filters、basic。历史夹具按分类检查五条上限、图标与无在线点，另查少量和空结果。
- [x] 3.4 12 天与 11 种分类测试。日期二级标题、日期网格、贴滑块刻度、悬停提示、点击跳转、键盘和图示细密间隔
  - 沿用并复核 · version、basic。日期分组、跳转与当前日期，键盘记录沿用 f。
- [x] 3.5 内容、轨道、滑块独立命中，仅滑块悬停或拖动加粗。所有滚动区复核
  - R2.1221 已核 · morebars、native、thumbs。五个自绘区域均按内容、轨道、命中、拖动、离开测出 3、3、8、8、3 像素。原生设置导航、权限、表情、弹层、对话框逐类实测悬停与拖动。限 Chromium。
- [x] 3.6 附加菜单锚定点击、长按或焦点，可遮挡，四边翻转限高。表情面板首帧不漂移，展开保持关联
  - R2.1221 已核 · edges、surfaces。六个点击点、键盘和长按。短窗四方向各点一次再展开，弹层不越界。修复右下方展开后下边缘离开鼠标，触控首 15 帧坐标不变。
- [x] 3.7 全部默认表情有各自自主动作。不可见暂停、减少动态。快捷操作贴气泡，焦点不跨整行
  - R2.1221b 已核 · emoji、pick、surfaces、edges。8 類共 1,870 個按鈕逐一觸發並核對輸入。擷取 1,870 組不同的局部關鍵幀，另驗停止、減動與觸控。36 組動作規則與 5 個手繪 SVG，不代表逐個手繪或所有裝置字型均相同。
- [x] 3.8 图片选择、粘贴、拖入均先预览，增删、留言、取消，显式发送，跨会话与失权不误发
  - 已核 · attachments、branches、basic。三种入口与留言、移除、撤销权限、切换和明确发送。
- [x] 3.9 消息分组、历史位置、引用、多选、转发、编辑撤回、本机删除、未读、发送失败、中文输入和长文本
  - 已核 · basic、backlog、interaction、controlsG、messageG。分组、引用、重试、撤回、删除和位置恢复。长文本和短消息多选转寄，目标各收到一份。
- [x] 3.10 本人聊天隐藏在线。互享、双向例外、拒绝和封锁优先，变更提示
  - R2.1221 已核 · last/flows、surfaces。互享开关、双向例外、拒绝、封锁与本人角标。

## 4　详情、组织与隐私

- [x] 4.1 本人、访客、联系人、新账号优先身份、关系与行动，压缩历史和图片，避免空白与假内容
  - 已核 · version、cover、sharing。本人、访客、Maya、Yuna 不同资料与空内容。
- [x] 4.2 个人、Room、Channel 封面差异化。裁切、更换、保存、取消、移除、跨账号查看、限制、例外及撤权
  - 已核 · cover、sharing。个人、房间、频道裁切及授权。跨账号为同一隔离数据源切换身份，未接跨设备服务。
- [x] 4.3 媒体、文件、链接、成员分类，预览、连续浏览、定位返回，撤回和权限收回后清除预览与计数
  - R2.1221 已核 · final/withdraw、上版 sharing。两账号预览时逐一撤回，图片和文件从 2 变 1、链接从 1 变 0。频道被收回后关闭预览，检查成员入口和定位返回。
- [x] 4.4 Group 只开目录，保持原聊天和草稿。Space 展开与选择分离，Channel 明确切换。Room 与频道详情一致
  - 沿用并复核 · version。保持草稿，目录展开、空间选择和频道独立进入。
- [x] 4.5 管理、邀请、成员、角色、引用及独立授权。禁止由 Group 推断频道权限，拒绝时无元数据
  - R2.1221 已核 · last/org、effective、sorting、verifyMember、ports。组织管理者看不到 design，未加入目录无历史及成员，独立频道不透露父级。成员操作与角色测试另见 rightsG 和上版 invitations。

## 5　体系与交付

- [x] 5.1 沿用 Folio、原创 SVG 及手工完整主页，统一控件、主题、密度、字号、动效和风险色，清理冗余
  - R2.1221b 已核 · 手工首頁 SVG、矩陣 48 張、設定 48 張、表情 62 組三幀與收發詳情。修正回執下緣遮擋、表情接縫與失權焦點。淺色、深色、高對比、200% 字號及風險狀態分別檢查。
- [x] 5.2 桌面 1920、1440、1366、1024、平板 768、手机 360 至 430，深浅和高对比、键盘、触控、缩放及中英文视觉复查
  - R2.1221 已核 · matrix、surfaces、last/flows。8 种宽度各有浅色中文、深色英文、高对比中文的聊天和搜索。另测 200% 应用文字、触控长按、键盘。未声称物理设备或所有组合的独立浏览器缩放验收。
- [x] 5.3 四项信任事实、半公开披露和 ACK、会话失效、备份迁移、设备、SHBF 及 MIHR 依冻结限制，不伪造成功
  - 已核 · focused、safety、owner、interaction。四轴、确认与失效、设备与迁移，恢复仅隔离限制。
- [x] 5.4 核查下列每页控件及原任务、状态、登记，记录不适用或阻断原因。构建、负例、实际截图与修复复验
  - R2.1221b 已核 · 逐頁紀錄見 controls.md。對照第 6 至 9 節原始 48 頁、56 任務、21 登記、47 狀態，保留既有證據和未執行原生案例。檢查構建、453 項測試、對比、隔離負例與截圖。核查完成不代表每個平台通過。
- [x] 5.5 全部通过后交付宪法、草图、源码、隔离包、集成包、审计证据、PDF、校验及可回退说明
  - R2.1221c · 源碼、手工首頁圖、隔離版、整合版、終端、證據、PDF、SHA-256、回退及適用範圍見 R2-1221c.md。
- [ ] 5.6 GitHub 主分支与精简 README 回读，Figma 原生可编辑与代码展示分别回读，chatgpt.site 实际上线点验
  - R2.1221c · 發佈前快照。GitHub main、Figma 雲端設計及程式展示、線上站點須分別回讀。

## 6　逐页控件范围

每页清点全部可用控件，含展开后的下级选项。记录点击前后、保存或取消及重新进入结果。禁用项记原因，空列表不得计作验证。

- [x] S01 Account / 帳號與個人資料
  - 已核 · 首层 10 项，rerun/Account0.png。finalExtras、controlsG、version。名称简介状态、头像六预设与重设、错误文件、缩放位置、保存再读，锁定退出。
- [x] S02 Account / 聯絡人與申請
  - 已核 · 首层 8 项，rerun/Account1.png。controlsG、addressG 的 people 分支。八人逐个申请、重载、取消、封锁和解除。既有联系人另查移除取消与确认。
- [x] S03 Account / 隱私與例外
  - 已核 · 首层 26 项，rerun/Account2.png。Account.drill、privacyG。13×8 例外三态，交错设置允许和拒绝，保存重启后逐格回读。
- [x] S04 Account / 安全與裝置
  - 已核 · 首层 12 项，rerun/Account3.png。safety、focused、controlsG、owner。详见第 7 节 S 与 R。禁用资格用拒绝测试核验。
- [x] S05 Account / 聊天與輸入
  - 已核 · 首层 3 项，rerun/Account4.png。nested、controlsG、extraAudit。标签新建排序、取消删除、重开自动规则、删除确认、换行与收合。
- [x] S06 Account / 訊息操作與記錄
  - 已核 · 首层 2 项，rerun/Account5.png。extraAudit。两种操作呈现与预选同步开关保存回读。实际历史筛选另见第 6 节 S24、S35、S45。
- [x] S07 Account / 通知
  - 已核 · 首层 5 项，rerun/Account6.png。finalExtras。三档通知、预览隐藏、选 Maya 与继承。
- [x] S08 Account / 音訊與視訊
  - 已核 · 首层 5 项，rerun/Account7.png。nested、devices/run.log、replay。保存三种设备并用于真实通话。指定扬声器拒绝时停播，重试后恢复。设备均为合成。
- [x] S09 Account / 外觀
  - 已核 · 首层 11 项，rerun/Account8.png。controlsG、finalExtras。四主题、两密度、三种头像、五档滚动、字号、减动与恢复确认。
- [x] S10 Account / 語言與無障礙
  - 已核 · 首层 3 项，rerun/Account9.png。controlsG、Account.drill。200% 字号、减动、英中切换与重入。
- [x] S11 Account / 儲存與下載
  - 已核 · 首层 6 项，rerun/Account10.png。transfer、branches、controlsG。下载与来源、取消和清理、图片偏好草稿。
- [x] S12 Account / 連線
  - 已核 · 首层 1 项，rerun/Account11.png。controlsG、outboxG。上下线复检、队列重试与原结果核对，返回后计数归零。缺同源服务成功分支，另列 P05。
- [x] S13 Account / 關於
  - 已核 · 首层 1 项，rerun/Account12.png。controlsG。版本与图标授权。
- [x] S14 Chat / 基本資料
  - 已核 · 首层 5 项，rerun/Chat0.png。controlsG。备注重入，移除、申请与取消、封锁解除、检举本地回读。
- [x] S15 Chat / 通知
  - 已核 · 首层 3 项，rerun/Chat1.png。finalExtras。三档、隐藏预览与恢复继承取消及确认。
- [x] S16 Chat / 共享內容
  - 已核 · 首层 2 项，rerun/Chat2.png。controlsG。逐条进入图片和文件原对话。
- [x] S17 Room / 基本資料
  - 已核 · 首层 5 项，rerun/Room0.png。finalExtras、branches。图标预设和重设、非法文件、缩放与偏移、保存读回，成员和权限入口。
- [x] S18 Room / 成員
  - 已核 · 首层 8 项，rerun/Room1.png。children、branches、invitations、rightsG。七人逐个打开，搜索与资料、自身限制，处置与撤销。Group 另验同级拒绝。
- [x] S19 Room / 角色
  - 已核 · 首层 8 项，rerun/Room2.png。children、nested、rightsG。新建与复制、六个成员全选和清除、改名、移至顶部、取消删除、确认删除及保存回读。
- [x] S20 Room / 權限與例外
  - 已核 · 首层 13 项，rerun/Room3.png。focused、*.drill、management、backlog、rightsG。逐项开关、全部分组允许和拒绝，九种对象、六人成员等级和四档期限、重置及审阅回读。组合失权另列 2.3。
- [x] S21 Room / 邀請與審核
  - 已核 · 首层 2 项，rerun/Room4.png。nested、invitations、extraAudit。创建复制、撤销、拒绝后再批、用量。暂停与模拟过期后均拒绝，成员及用量未变。
- [x] S22 Room / 安全與審核
  - 已核 · 首层 5 项，rerun/Room5.png。nested、branches。准入、转寄、拦截字词及慢速四档保存回读。
- [x] S23 Room / 應用與指令
  - 已核 · 首层 4 项，rerun/Room6.png。nested、branches、extraAudit。Webhook 显示名取消与修改、两个开关保存重入、命令角色选择和规则保存删除。未向外发送。
- [x] S24 Room / 操作記錄
  - 已核 · 首层 1 项，rerun/Room7.png。invitations。四条变更逐条打开、过滤与重新进入。
- [x] S25 Room / 共享內容
  - 已核 · 首层 1 项，rerun/Room8.png。messageG、sharing。逐条点击当前共享条目，核对原消息定位及文件详情返回。查看中撤回与总数另列 4.3。
- [x] S26 Room / 通知
  - 已核 · 首层 3 项，rerun/Room9.png。finalExtras。所有、提及、静音、隐藏预览、取消恢复、确认继承。
- [x] S27 Room / 退出
  - 已核 · 首层 1 项，rerun/Room10.png。children、branches。取消、唯一管理员阻断、非所有者退出。
- [x] S28 Group / 基本資料
  - 已核 · 首层 4 项，rerun/Group0.png。rerun/Group、branches。名称与简介修改回读、成员与目前权限。
- [x] S29 Group / 成員
  - 已核 · 首层 8 项，rerun/Group1.png。children、branches、invitations、rightsG。七人逐个打开，搜索与资料、自身限制，处置与撤销。Group 另验同级拒绝。
- [x] S30 Group / 角色
  - 已核 · 首层 8 项，rerun/Group2.png。children、nested、rightsG。新建与复制、六个成员全选和清除、改名、移至顶部、取消删除、确认删除及保存回读。
- [x] S31 Group / 權限與例外
  - 已核 · 首层 10 项，rerun/Group3.png。focused、*.drill、management、backlog、rightsG。逐项开关、全部分组允许和拒绝，九种对象、六人成员等级和四档期限、重置及审阅回读。组合失权另列 2.3。
- [x] S32 Group / 邀請與審核
  - 已核 · 首层 2 项，rerun/Group4.png。nested、invitations、extraAudit。创建复制、撤销、拒绝后再批、用量。暂停与模拟过期后均拒绝，成员及用量未变。
- [x] S33 Group / 空間與頻道
  - 已核 · 首层 24 项，rerun/Group5.png。children、extraAudit。四种布局、移动和排序保存回读。未披露引用边界由原组织适配器另验。
- [x] S34 Group / 應用與指令
  - 已核 · 首层 4 项，rerun/Group6.png。nested、branches、extraAudit。Webhook 显示名取消与修改、两个开关保存重入、命令角色选择和规则保存删除。未向外发送。
- [x] S35 Group / 操作記錄
  - 已核 · 首层 1 项，rerun/Group7.png。invitations。四条变更逐条打开、过滤与重新进入。
- [x] S36 Group / 通知
  - 已核 · 首层 3 项，rerun/Group8.png。finalExtras。所有、提及、静音、隐藏预览、取消恢复、确认继承。
- [x] S37 Group / 退出
  - 已核 · 首层 1 项，rerun/Group9.png。children、branches。取消、唯一管理员阻断、非所有者退出。
- [x] S38 Channel / 基本資料
  - 已核 · 首层 5 项，rerun/Channel0.png。finalExtras、branches。图标预设和重设、非法文件、缩放与偏移、保存读回，成员和权限入口。
- [x] S39 Channel / 成員
  - 已核 · 首层 8 项，rerun/Channel1.png。children、branches、invitations、rightsG。七人逐个打开，搜索与资料、自身限制，处置与撤销。Group 另验同级拒绝。
- [x] S40 Channel / 角色
  - 已核 · 首层 8 项，rerun/Channel2.png。children、nested、rightsG。新建与复制、六个成员全选和清除、改名、移至顶部、取消删除、确认删除及保存回读。
- [x] S41 Channel / 權限與例外
  - 已核 · 首层 13 项，rerun/Channel3.png。focused、*.drill、management、backlog、rightsG。逐项开关、全部分组允许和拒绝，九种对象、六人成员等级和四档期限、重置及审阅回读。组合失权另列 2.3。
- [x] S42 Channel / 邀請與審核
  - 已核 · 首层 2 项，rerun/Channel4.png。nested、invitations、extraAudit。创建复制、撤销、拒绝后再批、用量。暂停与模拟过期后均拒绝，成员及用量未变。
- [x] S43 Channel / 安全與審核
  - 已核 · 首层 5 项，rerun/Channel5.png。nested、branches。准入、转寄、拦截字词及慢速四档保存回读。
- [x] S44 Channel / 應用與指令
  - 已核 · 首层 4 项，rerun/Channel6.png。nested、branches、extraAudit。Webhook 显示名取消与修改、两个开关保存重入、命令角色选择和规则保存删除。未向外发送。
- [x] S45 Channel / 操作記錄
  - 已核 · 首层 1 项，rerun/Channel7.png。invitations。四条变更逐条打开、过滤与重新进入。
- [x] S46 Channel / 共享內容
  - 已核 · 首层 2 项，rerun/Channel8.png。messageG、sharing。逐条点击当前共享条目，核对原消息定位及文件详情返回。查看中撤回与总数另列 4.3。
- [x] S47 Channel / 通知
  - 已核 · 首层 3 项，rerun/Channel9.png。finalExtras。所有、提及、静音、隐藏预览、取消恢复、确认继承。
- [x] S48 Channel / 退出
  - 已核 · 首层 1 项，rerun/Channel10.png。children、branches。取消、唯一管理员阻断、非所有者退出。

## 7　原始任务对照

来自 docs/d04/coverage.json。原限制是适用性依据，受限与禁止项核验阻断行为，不开放生产能力。

- [x] E01 启动与环境分流 · startup。打开 Web，等待当前身份被允许显示。连接失败时核对配置。 限制为 隔离 Web。禁止生产构建、生产登录、真实密钥及私人文件。
  - 已核 · controlsG。正常进入与未绑定集成重连，不加载身份。
- [x] E02 准入、失效和本地读取 · startup。分别验证运行完整性阻断、资格不足、需更新、更新拒绝、策略过期。 限制为 测试未覆盖所有准入排列。原生安装签章不可由浏览器证明。
  - R2.1221 已核 · final/boundary。运行时、资格拒绝不披露历史，需更新、拒绝更新、过期均复核历史和发送入口。
- [x] E03 原生安装合格声明 · startup。尝试在隔离适配器授予 verified，必须拒绝。 限制为 不得给 Web 提供合格安装标识。
  - 已核 · clean-check。隔离适配器拒绝伪造安装资格。
- [x] A01 账号、当前设备与退出 · settings/account。设置 → 账号 → 身份详情，检查设备与账号。退出先取消，再重新确认。 限制为 退出撤下受保护内容。新隔离会话不会证明真实账号已经登录。
  - 已核 · controlsG、safety。检查设备、退出取消及确认。
- [x] A02 切换身份与撤回旧数据 · settings/account。通过隔离测试切换主体，检查旧名称、历史、草稿、成员与未决操作的隔离。 限制为 现有正式普通路径没有任意切换测试主体的能力。
  - R2.1221 已核 · final/boundary。Alex 未决操作期间换成 Maya，检查旧会话、草稿与迟到操作隔离。
- [x] A03 返回登录及原结果核对 · account/login。退出后查看登录入口。隔离会话已结束时只能重新开始。丢失回包时核对原结果。 限制为 禁止真实密码及 TOTP。现有隔离重启不续接旧登录。
  - 已核 · controlsG、owner。退出后重新进入；原结果恢复和退出拒绝在适配器验证。
- [x] A04 配对与初始化 · account/login。安全 → 连接设备 → 独立核对 → 转移 → 启用。另查取消、到期及原结果取回。 限制为 仅合成传入。配对阶段无一般业务资格，期限不展延。
  - 已核 · safety、focused。配对核对、过期、资格失效、找回原结果。
- [x] A05 创建身份的边界 · account/create。退出 → 创建身份 → 新的空白隔离会话 → 无效标签练习 → 五题核对 → 清除。 限制为 不生成真实身份。登出状态不得绕过资格门槛，合成标签本身也不代表注册成功。
  - R2.1221 已核 · final/identity。空白练习、无效演示词、答错、五题正确、清除。未创建真实身份。
- [x] A06 恢复来源 · account/recover。账号 → 恢复 → 比较备份、恢复密钥或受管来源的适用条件。 限制为 不接收真实恢复短语，不将失败转为新身份。
  - 已核 · safety、focused。备份、密钥与受管来源限制。
- [x] A07 锁定与本地解锁 · security/unlock。锁定并检查当前消息、弹层和敏感展示撤下。再单独请求解锁。 限制为 本机解锁不授予频道或设备资格。锁定不得等待过渡。
  - 已核 · controlsG、owner。锁定撤下内容，解锁及设备撤销阻断。
- [x] M01 列表、搜索、分类与空结果 · chats。切换已授权会话，筛选未读、草稿、封存。搜索名称或正文，清空无结果查询。 限制为 仅检索已披露记录。未读和已读回执独立。
  - R2.1221 已核 · last/flows。未读、草稿、封存、正文命中与空结果均操作。
- [x] M02 新建私聊 · chats。新建 → 选择已披露联系人 → 返回列表。 限制为 不提供任意地址簿、陌生主体发现或跨群会话。
  - 已核 · interaction。选择 Grace 建立并返回。
- [x] M03 Sovereign 1:1 历史与定位 · conversation。选中私聊，滚动、搜索、跳回最新，切换后恢复位置。 限制为 仅当前授权历史。共同群组不赋予私聊访问。
  - 已核 · messageG、backlog。搜索定位恢复、切换会话后返回 30 px、回到最新检查底部。
- [x] M04 引用、菜单与输入法 · conversation。引用历史消息，定位或移除只读原文。组合输入选字与发送分开。 限制为 引用原文不得进入输入缓冲区。浏览器事件不代表物理输入法验收。
  - 已核 · interaction、controlsG。引用只读、回跳与合成组合输入。
- [x] M05 草稿与本地编辑 · conversation。编辑 → 切换 → 返回 → 保存。另验超限、离线和更晚编辑。 限制为 会话缓冲、draft.save 确认和消息接纳分开。合成缓存不证明加密存储。
  - R2.1221 已核 · last/delay。超 8192 字节不覆盖原草稿，页内换会话保留缓冲。离线编辑，失败重试不覆盖较晚编辑。
- [x] M06 发送与来源接纳 · conversation。发送后查看消息状态和详情，核对源服务、目标及已读的证据。 限制为 只显示返回的级别。没有目标证据时不得推断送达或阅读。
  - R2.1221b 已核 · live/final、mailtest.py。Alex 和 Maya 各自用一次性入口登入。目標端未連接時只顯示接納。接收端送達、捲動未讀、手動已讀、反向確認均實測。錯誤憑證、跨帳號、已讀重放及回應丟失均做負例。合成私聊新純文字限定。
- [x] M07 等待、压力与未确认 · conversation。在隔离测试中延迟回复。达到 30 秒时核对原操作，检查无把握时不能重发。 限制为 待确认不等于失败。只有已有 operation_handle 才可查询原操作。
  - R2.1221 已核 · last/delay。32 秒延迟，30 秒后才标结果不明，只核对原操作，迟到成功未重复发送。
- [x] M08 服务状态与本地访问 · conversation。区分本地持久化、等待独立检查点、恢复冻结及离线。复查允许的历史、草稿与发送限制。 限制为 隔离状态无法证明真实持久化或回滚资格。需逐态复核，不得将恢复冻结等同普通断网。
  - R2.1221 已核 · final/boundary、last/delay。逐测离线、独立检查点等待、恢复冻结的历史与草稿可读、发送受限，正常后恢复发送。仅隔离投影。
- [x] M09 私聊详情与整理 · conversation/settings。打开私聊详情，切换置顶、静音、封存后从相应筛选返回。 限制为 只修改对应会话的个人偏好。
  - 已核 · interaction。置顶、静音、封存、还原。
- [x] G01 独立群组概览 · group/overview。从私聊选择群组，查看角色、组织与成员，切换群组后返回。通过明确的继续入口恢复已授权频道。 限制为 概览无聊天输入框。继续前重新检查原频道可读性。
  - R2.1221 已核 · last/flows、last/org。选择群组只展开目录，明确打开概览和继续入口，核查角色及成员。
- [x] G02 空间引用及导航 · group/space。展开、收起空间，切换空间及重复引用的同一频道，检查当前导航路径。 限制为 引用不增加成员资格，不应累加同一频道的未读数。
  - R2.1221 已核 · last/org。展开、收起、两条引用、显示路径、单一未读计数和同时撤销。
- [x] G03 加密频道 · conversation。选频道 → 查看保密模式 → 在具有发送授权时发送。再切换只读频道。 限制为 以频道自己的读写资格为准。群组管理员可同时是只读频道成员。
  - R2.1221 已核 · proposals、effective。design 加密模式标明模拟，发送后转到只读公告。未执行正式加密转换。
- [x] G04 成员与有效权限 · conversation/settings。群组和频道分别打开成员、权限，核对可见性、阅读、发送、成员列表、成员管理及政策管理。 限制为 以独立决策而非角色名授权。未披露成员时不显示名单或数量。
  - R2.1221 已核 · effective、last/org、ports。三账号查看目录、写入、名单与管理能力。只读频道管理员也不能发言，未披露频道无入口，公开目录无成员数。
- [x] G05 独立频道与目录 · group/overview。进入已授权但父群组不公开的频道，另验可发现但未加入的目录。 限制为 不能透出隐匿上级、历史或成员。端口未定义通用自助加入动作。
  - R2.1221 已核 · last/org。herb-table 可写，无隐藏上级。open-call 目录无成员、历史、搜索结果。
- [x] G06 成员邀请、移除、退出 · conversation/settings。在当前群组或频道按可用权限填写变更。检查具名目标、确认、取消、过期及不确定结果。 限制为 Alex 可在 Harbor 群组及 website-refresh 频道分别管理。邀请仅记在本机会话，不授予成员资格。
  - R2.1221 已核 · verifyMember、上版 invitations、extraAudit。逐对象取消、移出并丢失回执，只查原操作。重开成员名单，展开具名变更仅一条。邀请、过期和退出沿用分测证据。
- [x] G07 空间整理 · group/space。选择已有空间，检查名称、排序和可引用频道，再提交审阅。 限制为 仅在 Harbor 编辑已披露引用。无权看到的引用保持不变，布局不签发频道权限。
  - R2.1221 已核 · sorting。Grace 审阅调整可见顺序，Alex 核查隐藏 design 仍为第三位，Grace 再开无新增披露。移动、排序入口见上版 children、本版 sheets。
- [x] G08 频道资料与保密提案 · conversation/settings。选择当前频道，按有效政策权限编辑或提出保密模式变更，审阅与取消。 限制为 website-refresh 的名称可更新。提案只在本机记录，实际转换、epoch 和后续确认由独立 Owner 判断。
  - R2.1221 已核 · proposals。按现有提案字段在 design 频道草拟、审阅、取消、保存和重载，未变更保密模式、epoch 或 ACK。频道资料编辑见 rightsG。
- [x] C01 首次进入、拒绝与只读 · group/consent。进入 introductions → 核对双语披露及目标 → 保持未勾选 → 关闭。检查输入区保持阻断。 限制为 阅读仍取决于独立许可。不得以滚动、默认勾选或 TLS 替代同意。
  - 已核 · interaction。中英披露与只读路径。
- [x] C02 显式确认与复查 · group/consent。勾选并使用规定接受控件。收到相同上下文的 ACK 后编辑；从标题和输入区分别复查、关闭。 限制为 复查不变更同意，发送区持续提醒。测试 ACK 不证明真实持久化或签名。
  - 已核 · interaction、backlog。勾选后确认，复查保留 ACK。
- [x] C03 退出、失效与晚到响应 · group/consent。核对退出结果。切换主体、撤权、改变 epoch 或延迟 ACK，检查已失效的同意不能恢复输入资格。 限制为 退出与关闭不同。变化端仅能由测试适配器或权威投影触发。
  - R2.1221 已核 · last/flows、last/org、final/boundary。延迟接受期间失权、epoch 改变、退出和不同主体的确认状态均隔离。
- [x] P01 界面语言 · settings/language。在设置中选择 English 或繁體中文，检查导航、内容和系统标签。 限制为 消息正文与专名保持原文。
  - 已核 · controlsG、Account.drill。繁中、英文及重入。
- [x] P02 输入与快捷键 · settings/typing。改用 Ctrl 或 ⌘ 加 Enter 发送。检查 Enter、Shift、长按、组合输入和快捷键说明。 限制为 只更改输入法辅助行为，不改变发送权限。
  - 已核 · controlsG、basic。组合键、换行、组合输入与说明，合成触摸长按进入选择并 Esc 退出。
- [x] P03 主题与密度 · preferences。切换浅色、深色、系统和高对比，再切换列表密度并返回聊天比对。 限制为 主题与安全事实独立。系统主题须同时检查浏览器媒体偏好。
  - 已核 · controlsG。四主题、系统偏好切换与列表密度。
- [x] P04 文字、动效、高对比 · settings/accessibility。调整文字至 200%，开启减少动效，开关高对比后检查原主题。 限制为 减少运动不能延迟安全阻断。独立浏览器缩放及实体辅助技术需另验。
  - R2.1221 已核 · last/flows、surfaces。应用文字 200%、深色转高对比后还原深色、减少动态。
- [x] P05 连接 · settings/connection。选择本地或同源隔离服务，先核对会话影响，再重连。 限制为 同源服务需独立运行；不可接受生产模式与任意地址。
  - R2.1221b 已核 · live/final、standalone。選擇、檢視影響、Esc、取消、確認、斷網失敗、重連、切回本機均點驗。未綁定及唯讀帳號拒絕，異源被拒，production 啟動失敗。
- [x] P06 关于与发行 · settings/client。打开关于，检查当前 Web 发行及验证详情。 限制为 查看建置记录和资格边界。Web 无安装资格。
  - 已核 · controlsG、clean-check。版本与图标授权、安装资格拒绝。
- [x] S01 安全与会话 · security-home。打开安全，查看当前账号、会话和设备。选择某项验证、设备或恢复操作。 限制为 不汇总安全分；设备与会话资格分开。
  - 已核 · focused、controlsG。账号设备与受限操作。
- [x] S02 四项独立信任 · security-home。分别检查发行、TLS、Layer-0、设备及防回滚。按轴查看证据与适用范围。 限制为 合成作用域不证明真实浏览器证书、服务方身份、内容机密性或 RWC。
  - 已核 · focused、owner。四项详情，故障分别注入。
- [x] S03 设备登记与观察期 · security/devices。区分当前及其他登记设备，查看观察期并选择设备。 限制为 成熟度与敏感操作资格分开。不得根据显示天数自行授权。
  - 已核 · safety。Web、Pixel、观察期。
- [x] S04 具名撤销 · security/device。复核设备名和发起者，先取消再单独确认。查看撤销状态并检查当前设备锁定。 限制为 撤销不删除已有副本。敏感操作依赖独立验证。
  - 已核 · safety、focused、owner。取消、确认，当前设备锁定由适配器验证。
- [x] S05 远程擦除 · security/device。核对目标，确认后检查同时撤销、待接收、命令交付、结果未知，防止重复提交。 限制为 §30.3.6 命令交付无法证明物理删除。浏览器不收二级密码。
  - 已核 · safety。撤销、等待、交付、未知，未承诺物理擦除。
- [x] R01 备份检查 · backup。检查合成来源与进度；在完成检查前不能还原。 限制为 未接入真实目标绑定、生成、外部存储或读回验证。
  - 已核 · safety、focused。合成进度与检查。
- [x] R02 备份还原 · backup/restore。检查后进入还原审阅，取消或明确确认。确认后进入锁定上下文。 限制为 没有真实数据发布、旧棘轮迁移或设备资格继承。
  - 已核 · safety、focused。还原取消、确认与锁定。
- [x] R03 SHBF 暂时托管 · backup。查看托管边界与符号，查询账号资格，检查不合格时的反馈。 限制为 仅核对合成本机先决条件。服务器资格未提供，账户资格未确认，未开通或迁移临时托管。
  - 已核 · safety。查询资格，未授予托管。
- [x] R04 MIHR 受管恢复 · managed/recovery。查看受管档案及资格限制，返回允许的恢复来源。 限制为 独立合格受管档案未接通。当前 Web 不可取得受管恢复能力。
  - 已核 · focused、safety。受管恢复资格限制。
- [x] R05 恢复密钥复看与清除 · security/recovery-key。独立验证后展示无效合成标签。离开、答错、到期或锁定时清除。 限制为 只演练阅读及五题核对。真实轮换、真实 RK 与物理防截屏均不适用。
  - 已核 · safety、clean-check。合成复看与清除，时钟及锁定为适配器测试。
- [x] R06 V7.4 迁移与切换 · account/migrate。检查计划，准备新设备，选择保留或替换来源，复核目标并取消或确认。 限制为 只演练迁移，不读取真实 V7.4 数据库。未授予源设备继承资格。
  - 已核 · safety、focused。保留或替换来源，取消与确认。
- [x] R07 旧发件箱 · account/migrate。查看未知历史结果并核对原操作，检查未新增发送。 限制为 与 V8 新发结果分离。不得批量重发。
  - 已核 · safety。核对旧发件箱，不重发。
- [x] F01 附件传输 · attachment。打开合成附件。下载、暂停、续传、取消，验证完成后才开启预览。 限制为 不读取私人文件。下载达到 100% 不代表验证完成。
  - 已核 · transfer。暂停、继续、取消与待验。
- [x] F02 受限预览 · attachment。查看 Owner 回传的受限文本，关闭并检查撤权。检查 PDF 等不支持状态。 限制为 仅限授权的合成文本。未授权格式不可交给外部查看器。
  - 已核 · transfer。文本、撤权清空、不支持 PDF。
- [x] F03 来源与历史 · attachment/provenance。展开来源详情，分别查看精确绑定、签章、签署者信任、已声明历史、辅助关联。 限制为 历史部分可用、缺失、吊销、冲突独立表示。辅助线索不能覆盖绑定失败。
  - 已核 · transfer。部分、缺失、吊销、冲突及完整声明。
- [x] F04 明文导出与取消 · attachment。可预览后检查明文导出风险，撤销或确认。旧版来源另需身份披露。 限制为 确认后可下载固定无签名合成文件对。未执行真实受保护导出、原子发布或身份背书。
  - 已核 · transfer。取消及两次实际下载，旧来源披露。
- [x] F05 新来源生成 · attachment/provenance。在隔离测试核查生成不可用及权限不提升。 限制为 PV_GENERATION_UNQUALIFIED 属原有诊断，非新增目录状态。
  - 已核 · transfer、clean-check。禁止生成新来源。
- [x] X01 菜单、焦点、弹层与反馈 · app。从键盘与指针打开菜单、上下文及抽屉，取消或 Esc 后恢复焦点。锁定时立即撤下。 限制为 组件存在仅表明有实现，覆盖需看具体调用点及浏览器结果。
  - R2.1221b 已核 · keyboard、edges、standalone、live/final。滑鼠、鍵盤、Shift+F10、表情、個人資料、主設定、Room／Group／Channel 角色行內操作與真對話框，點取消或 Esc 後焦點恢復。撤權退到可見會話，鎖定只剩解鎖。
- [x] X02 响应式与主题 · app。检查 1920、1440、1024、768、430、390、360 宽度下的外壳、滚动、输入与提示。 限制为 Web 视口验收不能替代原生设备或真实辅助技术。
  - R2.1221 已核 · matrix。48 张截图，8 种宽度，聊天与搜索，多行输入和 Tab。未发现外壳横向溢出。
- [x] X03 命令行输出与终端限制 · cli。无 Web 入口。 僅 CLI，本輪原生補核。
  - R2.1221c · Ubuntu Base Bash + Linux 真實 PTY，合成服務連線、狀態、收發與退出。補核範圍依本輪指示，無 Web 入口。見 native/revised、native/pty/X03。

## 8　屏幕登记

- [x] startup · §31 authenticated release/admission/runtime; build/profile manifest, §22 negotiation, §7 runtime health, §3 trust
  - 已核 · controlsG、owner。环境分流及阻断。
- [x] settings/client · §31 release/update and local-read admission owners
  - 已核 · controlsG。关于与版本。
- [x] account/create · §4.3 registration and §4.4.1 Genesis ceremony
  - R2.1221 已核 · 对应 A05。仅验证隔离身份练习。
- [x] account/login · §4.3 password-attempt/TOTP state
  - 已核 · controlsG、safety。隔离登录与配对。
- [x] account/recover · §§4.3–4.7, §15, §16.1
  - 已核 · focused、safety。可用及受限来源。
- [x] security/unlock · §7.3 bootstrap state
  - 已核 · controlsG。解锁。
- [x] security/recovery-key · §4.4.1 maturity/presence and §6.1
  - 已核 · safety。无效演练标签。
- [x] security/devices · §23.4.9 registration and §§4.4.1/9
  - 已核 · safety。设备登记与观察期。
- [x] security/device · Same registration plus verified transfer/wipe record
  - 已核 · safety。具名操作。
- [x] chats · Committed local message index plus §8 applied sync state
  - 已核 · basic、version。分类及日期。
- [x] conversation · §§13/16/23/28 message and current access owners
  - 已核 · interaction、backlog。消息与定位。
- [x] conversation/settings · Current signed room state, §13 or §28
  - 已核 · rerun、branches。私聊及治理设置。
- [x] group/overview · §28 Group Master authorization DAG
  - R2.1221 已核 · 对应 G01。明确继续入口和目录切换实测。
- [x] group/space · §28 declared hierarchy
  - 已核 · version、children。空间选择与引用。
- [x] backup · §§4.5/15 export, provider and readback records
  - 已核 · safety。检查限制。
- [x] backup/restore · §15 staging/validation/publication state
  - 已核 · safety。还原审核。
- [x] account/migrate · §14 signed migration and target account owner
  - 已核 · safety。迁移切换。
- [x] attachment · §29 verified descriptor projection and local journal
  - 已核 · transfer。传输、预览及导出。
- [x] managed/recovery · §4.8 qualified isolated build and wrapper results
  - 已核 · focused。资格阻断。
- [x] group/consent · §28.7 exact tuple and disclosure version
  - 已核 · interaction。显式确认与复看。
- [x] attachment/provenance · §32 bounded verifier and explicitly labeled §29 legacy reader
  - 已核 · transfer。来源明细与旧版披露。

## 9　组件状态及所属任务

- [x] login.existing-proof → A03 · login
  - 已核 · owner。合成会话与原结果核对。
- [x] login.bootstrap → A04 · login
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] login.result-retrieval → A03 · login
  - 已核 · owner。合成会话与原结果核对。
- [x] login.expired → A04 · login
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] migration.history-staging → R06 · migration
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] migration.new-device → R06 · migration
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] migration.cutover-pending → R06 · migration
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] migration.unknown-outbox → R07 · migration
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] send.draft-saved → M05 · send
  - 已核 · navigation-v2、primitives-v2。原组件已存草稿与来源接纳状态，非新版点击。
- [x] send.witness-pending → M07 · send
  - R2.1221b 已核 · live/final/pending.png、mail.log。暫停獨立見證程序實測等待與 30 秒後查原操作，等待期間無接收端投遞或新記錄。恢復後才送達。另測重啟時缺記錄、改原文和已讀缺送達。僅為同機程序驗證。
- [x] send.source-admitted → M06 · send
  - 已核 · navigation-v2、primitives-v2。原组件已存草稿与来源接纳状态，非新版点击。
- [x] send.backlog → M07 · send
  - 已核 · folio。适配器压力状态保留草稿并阻止新发送。
- [x] send.uncertain → M07 · send
  - 已核 · backlog。未确认后查原结果。
- [x] service.standard → M08 · service
  - R2.1221 已核 · service。连接页从隔离 Owner 读取 standard，检查正常、等待、恢复、离线及回到正常，逐次点击重新检查，核对历史和发送限制。仅指合成状态。
- [x] service.hardened-wait → M08 · service
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] service.recovery → M08 · service
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] service.unreachable → M08 · service
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] content.sovereign → M03 · content
  - 已核 · chat-ui、navigation-v2。原组件语义测试，非本轮加密传输证明。
- [x] content.group-e2ee → G03 · content
  - 已核 · chat-ui、navigation-v2。原组件语义测试，非本轮加密传输证明。
- [x] content.semi-public → C01 · content
  - 已核 · interaction。披露、只读与引用检查。
- [x] consent.required → C01 · consent
  - 已核 · interaction。披露、只读与引用检查。
- [x] quote.readonly → M04 · composer
  - 已核 · interaction。披露、只读与引用检查。
- [x] attachment.placeholder → F01 · attachment
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] attachment.paused → F01 · attachment
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] attachment.text-ready → F02 · attachment
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] attachment.unsupported → F02 · attachment
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] source.partial-history → F03 · provenance
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] source.absent → F03 · provenance
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] export.confirm → F04 · export
  - 已核 · transfer。传输、来源、预览及导出分支。
- [x] device.current → S03 · device
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] device.observation → S03 · device
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] device.mature → S03 · device
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] device.retired → S04 · device
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] device.uv-unavailable → S04 · device
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] trust.tls-error → S02 · trust
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] trust.crl-expired → S02 · trust
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] trust.shbf-temporary → R03 · trust
  - 已核 · safety、focused。安全流程逐步操作，托管仅核资格。
- [x] cli.sanitized → X03 · cli
  - R2.1221c · 逐位元組核對 OSC 52、OSC 8、CSI、C1、雙向控制與未終止序列。見 native/pty/bytes.jsonl、Sanitized.png。
- [x] cli.metadata-only → X03 · cli
  - R2.1221c · JSON、批次、管道、重導向和 SSH 標記拒絕明文。重導向檔 0 位元組，退出 3。見 Metadata.png 及 Recovery.png。
- [x] cli.capture-limit → X03 · cli
  - R2.1221c · 清屏前後及 help terminal、history 實測。畫面和歷史不含測試訊息，PTY 原始紀錄仍可回讀。見 Read、Capture 及 full.pty。
- [x] client.test-only → E01 · client
  - 已核 · controlsG。测试标识及版本。
- [x] client.unqualified → E02 · client
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] client.installation-verified → E03 · client
  - 已核 · clean-check。拒绝将 Web 标成合格安装。
- [x] client.update-required → E02 · client
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] client.update-rejected → E02 · client
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] client.runtime-integrity-blocked → E02 · client
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
- [x] client.policy-stale-restricted → E02 · client
  - 已核 · owner。适配器注入该状态并验证拒绝，非真实故障。
