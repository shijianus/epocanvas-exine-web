# EpoCanvas Web · 功能与验收对照

本表按 version27 / r29 的本地屏幕登记和实际 Web 组件编制。**21 个登记项都有追踪记录；记录存在不代表操作通过。** “受限”与“待接入”均保留缺口，不计为完整实现。

- [coverage.json](coverage.json) 提供每项任务的入口、权威归属、组件、源码路径、验证步骤、限制、测试文件与历史设计链接。可用 `id` 关联任务，以 `states[].task` 反查状态。
- [ui_catalog.json](../../contracts/ui_catalog.json) 与输入包同名源文件逐字节一致。版本号为 `ECCP-v8.0-owner-charter-integrated-r29-20261201`。各输入文件的 SHA-256 列于 JSON 的 `basis`。
- 键名来自 §30.2.1 和 [FlowRoute](../../shared/core-ports/ui-owner.ts)，属于本地语义标识。部分由同一个面板、抽屉或弹窗呈现，不能作为外部深链接直接授权。设置、信任详情和其他应用内子视图可额外出现。
- 所有验证都受 §31.3 NC-003 约束。浏览器只运行隔离场景。真实资格、密码输入、私钥、恢复短语、个人文件、真实账号及正式网络未测试且不得导入。
- 历史 [A/B 文件](https://www.figma.com/design/Gjw5S9I8x4Kd00MWCAyPra?node-id=0-1) 仅供设计对照。Figma 本轮读取受额度限制；历史私聊及频道节点只指向上轮候选，不代表最终组件绑定。其他任务没有可证实的正式画板和原型交付。

主流程另有登录入口、身份练习、联系人、消息操作、设置及跨尺寸检查，详见 [补充证据](../d04/VERIFICATION.md)。结构化数据的 supplement 独立于 B 系列编号。

## D04 补充对照

[运行记录与限制](../d04/VERIFICATION.md) 和 [逐项 B、Q 对照](../d04/tasks.csv)。本页原编号按 B 系列列出，补充记录与状态范围以 coverage.json 为准。

## 阅读方式

“测试”栏记录独立浏览器观察编号。如无编号，仅代表没有针对该项的独立运行记录，不能从相关测试源文件推定通过。单个编号仅支持记录中明确观察的行为。JSON 中的 `test_sources` 是回归定位线索，可能只涉及部分条件，也可能属于早期隔离控制环境。前端、模拟服务、生产后端和原生设备的结果须分别判定。

[observations.json](observations.json) 列有本轮独立浏览器观察、窗口和构建摘要。

| 状态 | 含义 |
|---|---|
| 合成 | 产品 UI 接隔离适配器，真实服务与密码学结果均未证明 |
| 前端 | 浏览器本地功能 |
| 受限 | 有界展示或演练，仅支持说明中的子集 |
| 待接入 | 应用端口或受管资格需另外提供 |
| 禁止 | 该路径在当前 Web 不能取得相应能力 |
| 测试专用 | 仅隔离测试驱动，不应出现在普通导航 |
| 不适用 | 非 Web |

## 从任务定位实现

### 启动与准入

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| E01 | [启动与环境分流](../../products/web/src/main.tsx) · `startup` | 合成 | 隔离 Web。禁止生产构建、生产登录、真实密钥及私人文件。 | [B01](browser/B01.jpg) |
| E02 | [准入、失效和本地读取](../../products/web/src/app/App.tsx) · `startup` | 受限 | 测试未覆盖所有准入排列。原生安装签章不可由浏览器证明。 | — |
| E03 | [原生安装合格声明](../../products/web/src/features/inspector/TrustInspector.tsx) · `startup` | 禁止 | 不得给 Web 提供合格安装标识。 | — |

### 账号、身份与配对

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| A01 | [账号、当前设备与退出](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/account` | 合成 | 退出撤下受保护内容。新隔离会话不会证明真实账号已经登录。 | — |
| A02 | [切换身份与撤回旧数据](../../products/web/src/app/App.tsx) · `settings/account` | 测试专用 | 现有正式普通路径没有任意切换测试主体的能力。 | — |
| A03 | [返回登录及原结果核对](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `account/login` | 受限 | 禁止真实密码及 TOTP。现有隔离重启不续接旧登录。 | — |
| A04 | [配对与初始化](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `account/login` | 合成 | 仅合成传入。配对阶段无一般业务资格，期限不展延。 | [B15](browser/B15.jpg) |
| A05 | [创建身份的边界](../../products/web/src/features/flows/FlowPanel.tsx) · `account/create` | 受限 | 不生成真实身份。登出状态不得绕过资格门槛，合成标签本身也不代表注册成功。 | — |
| A06 | [恢复来源](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `account/recover` | 受限 | 不接收真实恢复短语，不将失败转为新身份。 | [B10](browser/B10.jpg) |
| A07 | [锁定与本地解锁](../../products/web/src/app/App.tsx) · `security/unlock` | 合成 | 本机解锁不授予频道或设备资格。锁定不得等待过渡。 | [B12](browser/B12.jpg)、[B16](browser/B16.jpg)、[B21](browser/B21.jpg) |

### 私人通信与消息周期

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| M01 | [列表、搜索、分类与空结果](../../products/web/src/features/navigation/ProductNavigation.tsx) · `chats` · 候选 | 合成 | 仅检索已披露记录。未读和已读回执独立。 | [B01](browser/B01.jpg) |
| M02 | [新建私聊](../../products/web/src/app/App.tsx) · `chats` | 合成 | 不提供任意地址簿、陌生主体发现或跨群会话。 | — |
| M03 | [Sovereign 1:1 历史与定位](../../products/web/src/features/chat/ChatView.tsx) · `conversation` · 候选 | 合成 | 仅当前授权历史。共同群组不赋予私聊访问。 | [B01](browser/B01.jpg) |
| M04 | [引用、菜单与输入法](../../products/web/src/features/chat/ChatView.tsx) · `conversation` · 候选 | 前端 | 引用原文不得进入输入缓冲区。浏览器事件不代表物理输入法验收。 | — |
| M05 | [草稿与本地编辑](../../products/web/src/features/chat/ChatView.tsx) · `conversation` | 合成 | 会话缓冲、draft.save 确认和消息接纳分开。合成缓存不证明加密存储。 | [B04](browser/B04.jpg) |
| M06 | [发送与来源接纳](../../products/web/src/features/chat/ChatView.tsx) · `conversation` | 合成 | 只显示返回的级别。没有目标证据时不得推断送达或阅读。 | [B01](browser/B01.jpg)、[B23](browser/B23.jpg) |
| M07 | [等待、压力与未确认](../../products/web/src/features/chat/ChatView.tsx) · `conversation` | 测试专用 | 待确认不等于失败。只有已有 operation_handle 才可查询原操作。 | — |
| M08 | [服务状态与本地访问](../../products/web/src/features/chat/ChatView.tsx) · `conversation` | 受限 | 隔离状态无法证明真实持久化或回滚资格。需逐态复核，不得将恢复冻结等同普通断网。 | — |
| M09 | [私聊详情与整理](../../products/web/src/app/App.tsx) · `conversation/settings` · 候选 | 合成 | 只修改对应会话的个人偏好。 | — |

### 群组、空间与频道

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| G01 | [独立群组概览](../../products/web/src/features/navigation/OrganizationNavigation.tsx) · `group/overview` | 合成 | 概览无聊天输入框。继续前重新检查原频道可读性。 | [B02](browser/B02.jpg)、[B03](browser/B03.jpg) |
| G02 | [空间引用及导航](../../products/web/src/features/navigation/OrganizationNavigation.tsx) · `group/space` · 候选 | 合成 | 引用不增加成员资格，不应累加同一频道的未读数。 | [B02](browser/B02.jpg)、[B25](browser/B25.jpg) |
| G03 | [加密频道](../../products/web/src/features/navigation/OrganizationNavigation.tsx) · `conversation` · 候选 | 合成 | 以频道自己的读写资格为准。群组管理员可同时是只读频道成员。 | [B02](browser/B02.jpg)、[B03](browser/B03.jpg) |
| G04 | [成员与有效权限](../../products/web/src/features/navigation/OrganizationNavigation.tsx) · `conversation/settings` · 候选 | 合成 | 以独立决策而非角色名授权。未披露成员时不显示名单或数量。 | [B02](browser/B02.jpg)、[B03](browser/B03.jpg) |
| G05 | [独立频道与目录](../../products/web/src/features/navigation/OrganizationNavigation.tsx) · `group/overview` | 受限 | 不能透出隐匿上级、历史或成员。端口未定义通用自助加入动作。 | — |
| G06 | [成员邀请、移除、退出](../../products/web/src/features/navigation/OrganizationEditor.tsx) · `conversation/settings` | 合成 | Alex 可在 Harbor 群组及 website-refresh 频道分别管理。邀请仅记在本机会话，不授予成员资格。 | [B24](browser/B24.jpg) |
| G07 | [空间整理](../../products/web/src/features/navigation/OrganizationEditor.tsx) · `group/space` | 合成 | 仅在 Harbor 编辑已披露引用。无权看到的引用保持不变，布局不签发频道权限。 | [B25](browser/B25.jpg) |
| G08 | [频道资料与保密提案](../../products/web/src/features/navigation/OrganizationEditor.tsx) · `conversation/settings` | 合成 | website-refresh 的名称可更新。提案只在本机记录，实际转换、epoch 和后续确认由独立 Owner 判断。 | [B26](browser/B26.jpg)、[B27](browser/B27.jpg) |

### 半公开频道

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| C01 | [首次进入、拒绝与只读](../../products/web/src/app/App.tsx) · `group/consent` | 合成 | 阅读仍取决于独立许可。不得以滚动、默认勾选或 TLS 替代同意。 | [B04](browser/B04.jpg)、[B05](browser/B05.jpg) |
| C02 | [显式确认与复查](../../products/web/src/app/App.tsx) · `group/consent` | 合成 | 复查不变更同意，发送区持续提醒。测试 ACK 不证明真实持久化或签名。 | [B04](browser/B04.jpg) |
| C03 | [退出、失效与晚到响应](../../products/web/src/app/App.tsx) · `group/consent` | 合成 | 退出与关闭不同。变化端仅能由测试适配器或权威投影触发。 | [B06](browser/B06.jpg) |

### 设置

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| P01 | [界面语言](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/language` | 前端 | 消息正文与专名保持原文。 | [B23](browser/B23.jpg) |
| P02 | [输入与快捷键](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/typing` | 前端 | 只更改输入法辅助行为，不改变发送权限。 | [B23](browser/B23.jpg) |
| P03 | [主题与密度](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `preferences` | 前端 | 主题与安全事实独立。系统主题须同时检查浏览器媒体偏好。 | [B14](browser/B14.jpg) |
| P04 | [文字、动效、高对比](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/accessibility` | 前端 | 减少运动不能延迟安全阻断。独立浏览器缩放及实体辅助技术需另验。 | [B14](browser/B14.jpg) |
| P05 | [连接](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/connection` | 受限 | 同源服务需独立运行；不可接受生产模式与任意地址。 | — |
| P06 | [关于与发行](../../products/web/src/features/workspace/SettingsWorkspace.tsx) · `settings/client` | 受限 | 版本信息不是安装资格。正式原生签章、更新与回滚不可由测试渲染器授予。 | — |

### 安全与设备

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| S01 | [安全与会话](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security-home` | 合成 | 不汇总安全分；设备与会话资格分开。 | [B07](browser/B07.jpg)、[B12](browser/B12.jpg) |
| S02 | [四项独立信任](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security-home` | 合成 | 合成作用域不证明真实浏览器证书、服务方身份、内容机密性或 RWC。 | [B07](browser/B07.jpg) |
| S03 | [设备登记与观察期](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security/devices` | 合成 | 成熟度与敏感操作资格分开。不得根据显示天数自行授权。 | [B08](browser/B08.jpg)、[B18](browser/B18.jpg) |
| S04 | [具名撤销](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security/device` | 合成 | 撤销不删除已有副本。敏感操作依赖独立验证。 | [B08](browser/B08.jpg)、[B19](browser/B19.jpg)、[B21](browser/B21.jpg) |
| S05 | [远程擦除](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security/device` | 合成 | §30.3.6 命令交付无法证明物理删除。浏览器不收二级密码。 | [B08](browser/B08.jpg)、[B18](browser/B18.jpg) |

### 备份、恢复与迁移

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| R01 | [备份检查](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `backup` | 受限 | 未接入真实目标绑定、生成、外部存储或读回验证。 | [B09](browser/B09.jpg)、[B22](browser/B22.jpg) |
| R02 | [备份还原](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `backup/restore` | 合成 | 没有真实数据发布、旧棘轮迁移或设备资格继承。 | [B09](browser/B09.jpg)、[B22](browser/B22.jpg) |
| R03 | [SHBF 暂时托管](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `backup` | 受限 | 仅查资格。未开通托管，没有真实外部副本迁移及原件删除。 | [B09](browser/B09.jpg) |
| R04 | [MIHR 受管恢复](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `managed/recovery` | 待接入 | 独立合格受管档案未接通。当前 Web 不可取得受管恢复能力。 | [B10](browser/B10.jpg) |
| R05 | [恢复密钥复看与清除](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `security/recovery-key` | 受限 | 只演练阅读及五题核对。真实轮换、真实 RK 与物理防截屏均不适用。 | [B17](browser/B17.jpg) |
| R06 | [V7.4 迁移与切换](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `account/migrate` | 合成 | 只演练迁移，不读取真实 V7.4 数据库。未授予源设备继承资格。 | [B11](browser/B11.jpg)、[B20](browser/B20.jpg) |
| R07 | [旧发件箱](../../products/web/src/features/workspace/SecurityWorkspace.tsx) · `account/migrate` | 合成 | 与 V8 新发结果分离。不得批量重发。 | [B11](browser/B11.jpg) |

### 附件与来源

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| F01 | [附件传输](../../products/web/src/features/flows/FlowPanel.tsx) · `attachment` | 合成 | 不读取私人文件。下载达到 100% 不代表验证完成。 | [B13](browser/B13.jpg) |
| F02 | [受限预览](../../products/web/src/features/flows/FlowPanel.tsx) · `attachment` | 受限 | 仅限授权的合成文本。未授权格式不可交给外部查看器。 | [B13](browser/B13.jpg) |
| F03 | [来源与历史](../../products/web/src/features/flows/FlowPanel.tsx) · `attachment/provenance` | 合成 | 历史部分可用、缺失、吊销、冲突独立表示。辅助线索不能覆盖绑定失败。 | [B13](browser/B13.jpg) |
| F04 | [明文导出与取消](../../products/web/src/features/flows/FlowPanel.tsx) · `attachment` | 受限 | 测试输出仅代表合成动作；不承诺实际生成受保护文件、DASW 或有效收据。 | — |
| F05 | [新来源生成](../../products/web/src/features/flows/FlowPanel.tsx) · `attachment/provenance` | 禁止 | PV_GENERATION_UNQUALIFIED 属原有诊断，非新增目录状态。 | — |

### 横向验收与排除项

| 编号 | 任务及入口 | 状态 | 验收边界 | 测试 |
|---|---|---|---|---|
| X01 | [菜单、焦点、弹层与反馈](../../products/web/src/ui/primitives.tsx) · `app` | 前端 | 组件存在仅表明有实现，覆盖需看具体调用点及浏览器结果。 | [B04](browser/B04.jpg)、[B08](browser/B08.jpg) |
| X02 | [响应式与主题](../../products/web/src/app/App.tsx) · `app` | 前端 | Web 视口验收不能替代原生设备或真实辅助技术。 | — |
| X03 | [命令行输出与终端限制](../../products/web/src/app/App.tsx) · `cli` | 不适用 | 仅 CLI，排除于本轮。 | — |

## 独立浏览器复查

在 Web 包根目录先运行 `npm ci`、`npm run build:web`，然后执行 `node docs/web-review/review.cjs`。使用已安装的 Playwright Chromium，也可用 `CHROMIUM_PATH` 指定本机 Chromium 可执行文件。测试期间只允许访问本机临时 Web 服务，使用每次加载重建的隔离 community 数据。脚本在系统临时目录保存新的运行记录和截图，不覆写既有证据。

本轮使用 Chromium 158.0.8127.0，视口 1440 × 900，时区 Asia/Taipei。27 条受限交互记录覆盖 38 个任务中的部分步骤。每条记录对应脚本的同名断言和结束画面。图像不证明整个交互过程，输入历史、网络结果和未触发的异常路径须另行核验。

下列记录仅对应 [构建标识和资源哈希](observations.json)。后续打包若指纹变化，需要针对交付包复跑。浏览器独立记录只涉及当前 Web 视口，移动、触控及系统界面须看相应专项测试。

| 记录 | 任务 | 观察范围 |
|---|---|---|
| [B01](browser/B01.jpg) | E01、M01、M03、M06 | 首次进入出现双语测试标识。检索不存在词后重置，输入繁体消息并发送。当前会话最后一条取得来源接纳，未当作已读。 |
| [B02](browser/B02.jpg) | G01、G02、G03、G04 | Harbor → 收合并重开 Projects → summer-exhibition，检查群组无输入框、频道可写、有成员列表。有效权限显示可发送、不可管理。 |
| [B03](browser/B03.jpg) | G01、G03、G04 | 在 Harbor、Weekend People 间反复选择，再进入 announcements。只读提示可见，编辑器不存在。 |
| [B04](browser/B04.jpg) | C01、C02、M05、X01 | 先检查未勾选时接受按钮禁用及双语段落共两项。主动接受后输入草稿，从输入区、标题两次查看并关闭，草稿未丢失且编辑器仍可用。 |
| [B05](browser/B05.jpg) | C01 | 在首次披露中不勾选，使用 Esc 退出。正文范围仍有可读提醒，编辑框未开放。 |
| [B06](browser/B06.jpg) | C03 | 收到测试 ACK 后，从披露页选择退出频道，确认回到群组概览，频道引用和输入框均撤下。 |
| [B07](browser/B07.jpg) | S01、S02 | 安全中心打开第四轴。详情保有 4 个独立分区，检查防回滚边界。 |
| [B08](browser/B08.jpg) | S03、S04、S05、X01 | 打开 Pixel 的撤销与擦除审阅。两次确认按钮起始均禁用，分别取消，没有发送请求。 |
| [B09](browser/B09.jpg) | R01、R02、R03 | 查询 SHBF 资格，核查备份完成后进入还原审阅。未确认发布还原数据。 |
| [B10](browser/B10.jpg) | R04、A06 | 账号恢复 → 受管恢复。检查受管资格限制，并从允许入口返回备份。 |
| [B11](browser/B11.jpg) | R06、R07 | 核对旧操作后准备新设备，打开切换审阅，确认未勾选时不可提交，然后退出。 |
| [B12](browser/B12.jpg) | A07、S01 | 在私聊里输入未保存文字，进入安全中心锁定。锁定期间无会话行、编辑框或测试联系人。 |
| [B13](browser/B13.jpg) | F01、F02、F03 | 打开合成附件，下载后暂停、续传，开启受限文本并关闭，再展开来源详情。 |
| [B14](browser/B14.jpg) | P03、P04 | 设置深色及紧凑，开启再关闭高对比。检查深色与密度仍在。 |
| [B15](browser/B15.jpg) | A04 | 检查配对比对倒数，取消弹窗返回。合成继续比对、转移、启用，在连接设备页检查观察期提示。 |
| [B16](browser/B16.jpg) | A07 | 手动锁定后本机解锁，返回有资格的私聊。 |
| [B17](browser/B17.jpg) | R05 | 只在合成复看中检查仪式容器出现。关闭后容器与标签撤下，轮替操作要求受保护的原生端。 |
| [B18](browser/B18.jpg) | S03、S05 | 仅对合成 Pixel 请求擦除，检查同步撤销、待接收、命令交付及最终结果未知。无物理擦除成功声明。 |
| [B19](browser/B19.jpg) | S04 | 仅对合成 Pixel 确认撤销，再次撤销不可用。 |
| [B20](browser/B20.jpg) | R06 | 合成迁移选择替换，核对后切换。检查历史导入与合成会话分别展示。 |
| [B21](browser/B21.jpg) | S04、A07 | 合成当前工作站确认撤销后锁定。本机解锁后查看私聊，非空输入时发送仍被禁用。 |
| [B22](browser/B22.jpg) | R01、R02 | 合成备份核对后，对还原执行取消、再审阅、确认，最终锁定。 |
| [B23](browser/B23.jpg) | P01、P02、M06 | 先改用 Ctrl + Enter 发送，再切换正体中文。私聊中回车只换行，Ctrl + Enter 收到合成来源接纳。 |
| [B24](browser/B24.jpg) | G06 | 在 Harbor 管理页输入 iris，核对审阅目标，取消后再提交。检查邀请未自动给予成员资格的结果。 |
| [B25](browser/B25.jpg) | G07、G02 | 合成群组把 Projects 重命名，提交后确认导航名称更新，原频道仍在。 |
| [B26](browser/B26.jpg) | G08 | 在本人有独立管理权限的 website-refresh 提交频道改名，确认列表可见新名称。 |
| [B27](browser/B27.jpg) | G08 | 在 website-refresh 提交半公开提案。检查提案未改变当前保密模式及提醒。 |

### 复查中发现的三项问题

| 初次观察 | 已检查的变化 | 仍需区分的边界 |
|---|---|---|
| 当前主体没有其他设备，迁移缺少来源。 | B08、B11、B19、B20 在 Alex 的隔离记录核对 Pixel 并完成取消和合成操作。 | 只能使用该主体已披露的设备，不代表真实设备或迁移源已接入。 |
| 连接设备后返回对话，缺少结果提示。 | B15 复访连接页查看观察期，截图可见激活提示。 | 未实测原生双设备核对、真实设备注册或成熟度提升。 |
| 擦除请求发出后设备仍可撤销，与 §30.3.6 不符。 | B18 检查请求时撤销已生效，命令交付后最终显示结果未知，重复操作禁用。 | 命令交付不能证明物理删除。B21 另外核对撤销当前设备后的锁定和只读限制。 |

## 目录与流程

目录中的 6 个 `screens` 是跨端参考板，不能作为 Web 产品覆盖分母。47 个 `states` 在原始目录中均未声明 Web；其中 3 个 CLI 状态仅为排除记录。其余按语义对应到 Web 受限展示、隔离演练或明确禁止的状态。不能据此在浏览器展示原生合格标识。

| 流程索引 · §30.19 | 任务 |
|---|---|
| 登录与配对 | A03 A04 |
| 历史导入及设备切换 | R06 R07 |
| RWC 压力与 SSR 恢复 | M05 M06 M07 M08 |
| 只读引用 | M04 |
| CLI 受保护操作 | X03 |

### 通用视图和操作状态

以下给出可复核的情境样本。未将九个通用视图或六个操作状态与每个任务机械相乘。

| 类型 | 状态 | 任务样本 |
|---|---|---|
| 视图 | `boot` | E01 |
| 视图 | `loading` | E01 C01 F01 R01 |
| 视图 | `ready` | M01 G01 S01 |
| 视图 | `empty` | M01 G05 |
| 视图 | `offline` | M05 M08 |
| 视图 | `stale` | E02 G06 C03 |
| 视图 | `disabled` | A03 R04 F02 |
| 视图 | `permission_denied` | G04 G05 G06 S04 |
| 视图 | `error` | E01 M05 C03 G06 |
| 操作 | `idle` | M05 R01 |
| 操作 | `preparing` | C01 G06 |
| 操作 | `pending` | M07 S05 |
| 操作 | `confirmed` | M06 C02 |
| 操作 | `failed` | C03 G06 |
| 操作 | `uncertain` | M07 G06 R07 |

### Component State Matrix

逐项核对了源目录、组件状态矩阵及诊断参考表。原始诊断候选见 JSON 的 `states[].diagnostics`，只能依据同一操作收到的真实返回使用。不得发送 `LOCAL_STATE_NO_CODE`，也不得从某个状态反推失败码或授权。

| 状态 | 源目录说明 | 任务 |
|---|---|---|
| `login.existing-proof` | 證明此已登記設備 | A03 |
| `login.bootstrap` | 僅供配對，尚未取得一般業務權限 | A04 |
| `login.result-retrieval` | 正在核對原登入結果 | A03 |
| `login.expired` | 此次登入已逾期或無法接續，請重新登入 | A04 |
| `migration.history-staging` | 驗證並暫存歷史資料 | R06 |
| `migration.new-device` | 建立全新 V8 設備 | R06 |
| `migration.cutover-pending` | 替換設備仍待授權切換 | R06 |
| `migration.unknown-outbox` | 舊傳送結果未知，請勿重複傳送 | R07 |
| `send.draft-saved` | 本機草稿已加密保存，尚未傳送 | M05 |
| `send.witness-pending` | 正在等待防回滾狀態確認 | M07 |
| `send.source-admitted` | 來源服務已接納批次，仍待目標投遞 | M06 |
| `send.backlog` | 此設備已暫停新傳送 | M07 |
| `send.uncertain` | 結果尚未確認 | M07 |
| `service.standard` | Standard・本機耐久 | M08 |
| `service.hardened-wait` | 正在等待獨立耐久前綴 | M08 |
| `service.recovery` | 服務正在恢復，已暫停新外發 | M08 |
| `service.unreachable` | 目前無法連線至驗證服務 | M08 |
| `content.sovereign` | 一對一私聊・端對端加密 | M03 |
| `content.group-e2ee` | 加密頻道・端對端加密 | G03 |
| `content.semi-public` | 伺服器可讀頻道 | C01 |
| `consent.required` | 加入前，先確認誰可讀取內容 | C01 |
| `quote.readonly` | 回覆參照・唯讀 | M04 |
| `attachment.placeholder` | 中介資料已核驗・尚未下載內容 | F01 |
| `attachment.paused` | 下載因網路政策暫停 | F01 |
| `attachment.text-ready` | 本機文字已驗證・隔離預覽 | F02 |
| `attachment.unsupported` | 此格式尚無合格預覽 | F02 |
| `source.partial-history` | 目前憑據已核驗・歷史不完整 | F03 |
| `source.absent` | 未提供來源憑據 | F03 |
| `export.confirm` | 明文將離開受保護儲存空間 | F04 |
| `device.current` | 目前設備 | S03 |
| `device.observation` | 觀察期・尚未確認資格 | S03 |
| `device.mature` | 成熟設備・範圍由 owner 確認 | S03 |
| `device.retired` | 已退休來源設備・歷史紀錄 | S04 |
| `device.uv-unavailable` | 此操作缺少合格 UV | S04 |
| `trust.tls-error` | TLS 驗證失敗 | S02 |
| `trust.crl-expired` | 伺服器憑證狀態已不再新鮮 | S02 |
| `trust.shbf-temporary` | 臨時伺服器託管備份安排 | R03 |
| `cli.sanitized` | 已移除不安全的終端控制碼，僅顯示純文字 | X03 |
| `cli.metadata-only` | 此模式不提供明文輸出 | X03 |
| `cli.capture-limit` | 終端無法提供應用層防截取 | X03 |
| `client.test-only` | 僅供演示／測試 | E01 |
| `client.unqualified` | 客戶端發佈來源尚未確認 | E02 |
| `client.installation-verified` | 客戶端發佈驗證已通過 | E03 |
| `client.update-required` | 當前版本需要安全更新 | E02 |
| `client.update-rejected` | 本次更新已拒絕；未安裝 | E02 |
| `client.runtime-integrity-blocked` | 運行環境完整性檢查未通過 | E02 |
| `client.policy-stale-restricted` | 安全中繼資料不可用或已過期；目前為受限模式 | E02 |

## 工程接线

- 入口为 [main.tsx](../../products/web/src/main.tsx) 和 [bootstrap.ts](../../products/web/runtime/bootstrap.ts)。[App.tsx](../../products/web/src/app/App.tsx) 通过 [ProductServices](../../shared/core-ports/product-services.ts) 获取视图投影，渲染层不创建签名或确认结果。
- 私聊和频道均经 [WorkbenchPort](../../shared/core-ports/workbench-port.ts) 操作。消息保存、接纳和查询分别通过已有 `draft.save`、`message.send` 和 `operation.query`。丢失响应不得另建业务操作。未返回送达、已读或明确无提交证据时不展示相应结果。
- [组织导航端口](../../shared/core-ports/organization.ts) 负责选择及个人偏好。[管理端口](../../shared/core-ports/organization-management.ts) 独立处理变更，必须逐资源复核。Space 链接无继承，Group 角色不能代签 Channel 变更。账号、资源、上下文或披露世代变化时需要拒绝过期响应。[本地管理端口](../../adapters/testing/organization/management.ts) 只接隔离场景，准备单次变更后需在 60 秒内确认，真实委派与正式后端未接通。
- [本地隔离适配器](../../adapters/testing/workbench/index.ts) 与 [合成 Owner](../../adapters/testing/synthetic-owner/index.ts) 只提供测试结果。若选择同源服务则通过 [远程测试接线](../../adapters/testing/remote-application.ts) 访问。只有返回明确授权的 Owner 能决定是否恢复、撤销、发送或披露。
