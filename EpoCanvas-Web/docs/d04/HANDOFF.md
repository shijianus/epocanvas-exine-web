# EpoCanvas Web · Folio D04

Product 2.2.0，候选修订 WEB-D04，NC-003 隔离环境。解压发行物的来源标记为 source-export。请用 build-identity.json 的 sourceFingerprint 对照验收记录。外层档案校验值涵盖设计证据，内层代码指纹只涵盖工程材料。二者用途不同。

## 设计裁决和审批

普通交互调整包括列表阅读节奏、搜索焦点、附件返回、输入区跟随、消息菜单、权限栏折叠、表单反馈作用域和长文本换行。原始风险标签、危险色、层级标识、双语半公开告知、原始品牌及专属图形沿用原资产。客户端发行、TLS、Layer-0、设备及回滚仍各自取投影，浏览器不提供原生资格。没有变更协议、权限继承、正式视觉登记或后端服务。

Folio 的普通颜色、字号与字族用法、间距密度、导航宽度、新增图标和动效仅在隔离产品内运行。任何与冻结基线不同的品牌用法、图形、字体、主题 Token 和布局需批准后才能替换规范。见 [逐项差异](TOKENS.md) 和 [运行对比](../../evidence/comparison)。禁用在生产路径复用候选开关。有色状态带文字或几何标志。高对比选择改用青色和边线，黄色仍专用于环境警示等既有用途。

### 两个连续的使用情境

1. 在 Maya 的历史消息上按 Shift + F10 或右键，回复并输入多行。进入搜索，再到关闭按钮按 Esc。搜索退出，原草稿和引用仍归属原会话。查看附件，完成下载及预览，再通过返回按钮或 Esc 回到聊天。浏览器只允许合成附件。确认导出后下载的是两个无真实密码学效力的样本文件。发出消息以后，「来源服务接受」不等于对端收到、阅读或真实性证明。
2. 打开 Harbor Collective，进入 Projects 下的 website-refresh。独立频道列只按当前投影显示管理入口。选择成员可看其角色作用范围，不延伸推断其他授权。切换 announcements，发送区给出只读理由。进入 introductions 查看双语披露并按指定控件接受。复阅关闭不改变有效 ACK，失效时按原有披露绑定重新判断。群组治理与频道操作分开，引用本身不授权。

## 实现定位

| 使用情境 | Web 实现，路径自 products/web/src 起 | 控件、资源与证据 |
|---|---|---|
| 全局导航和锁定 | app/App.tsx | GroupRail、隐藏屏障、合成 Owner。Q13 对照延迟锁定 |
| 私聊与引用 | features/chat/ChatView.tsx | 键盘菜单、reply、send-record、reference，evidence/d04/flows |
| 组织治理 | features/navigation/OrganizationNavigation.tsx、OrganizationEditor.tsx | GroupOverview、Space 引用、ChannelContext、MemberList、审阅确认，evidence/web/14–18 |
| 设置及主题 | features/workspace/SettingsWorkspace.tsx、theme-preference.ts | PreferencePane、ReadingPreview、ConversationDensityPreview，evidence/web/03–10 |
| 设备与恢复 | features/workspace/SecurityWorkspace.tsx、features/inspector/TrustInspector.tsx | DeviceDetail、Requirements、四个事实，evidence/web/11–13、Q01–06 |
| 风险披露 | features/flows/FlowPanel.tsx、consent-intent.ts、app/App.tsx | RiskDisclosure、ConsentFacts、原有勾选及指定确认，evidence/web/19–20 |
| 字体与图标 | styles/folio.css、ui/primitives.tsx | scripts/web-symbols.mjs 将图标编入首文档。原文件在 public/assets 下 |

[原设计文件](https://www.figma.com/design/Gjw5S9I8x4Kd00MWCAyPra/EpoCanvas-Web-Product-Design) 保留历史方案。Starter 限额阻止工具读取分区和写入。D04 新建页面、变量、组件、实例、交互均为零，历史节点也未重新核验。前表是实际代码与视觉证据定位，不代表任何 Figma 节点。主题映射 [variables.json](variables.json) 可作为后续对照，未声称已导入。

## 布局、键盘及动效

| 条件 | 实际处理 |
|---|---|
| 窗口 ≥1220，标准字号 | 聊天全局栏 176px，设置及安全 76px。会话列起始 312px，分隔条有键盘及拖动入口，范围 280–440px |
| 聊天内容容器 ≥836px 且标准字号 | 普通加密频道可用 232px 授权栏。收起后让出阅读空间，仍保留权限入口。大字号或更窄时使用已有详情抽屉 |
| 800–1219px | 收窄组织导航、保留列表及当前内容。窄屏工作区的主题缩略图换行 |
| <800px | 单栏切换，列表、内容、详情分层返回。焦点回到标题或选中项，指针激活标题时不加键盘焦点环 |
| 键盘 | Ctrl/⌘ + K 搜索列表，Ctrl/⌘ + F 查当前消息，Shift + F10 打开消息菜单，方向键或 Home、End 定位。Esc 逐层退出 |
| 动效 | 短反馈 100ms、面板 160ms、视图 220ms，遵循系统或显式减少动态效果。锁定、退出和披露撤回即时换树，未确认的结果不提供解锁或自动重试危险操作 |

## 接回原工程

在干净副本操作，保留原 monorepo 的根依赖、工作区、发布入口及平台测试。使用本目录的 web-only.patch 针对原始 9e46420f9630 文件树。已在副本应用并逐文件比对，见 web-only.files。该补丁包含 Web 及它实际依赖的业务边界、合成适配器、验证和资源，不包含替换 monorepo 的根清单。如起点已是完整 D03 ZIP，只使用 D03-to-D04.patch。两者不可叠用。

```sh
git apply --check web-only.patch
git apply web-only.patch
npm ci
npm run build:web
```

D03 增量使用同样的 git apply 命令并替换补丁名，然后按根 README 构建。回退优先使用干净基线或在没有后续修改时用 git apply -R --check 检查后反向应用。工作区的局部 Git 提交只用于追溯，不能代替原始来源身份。

正式接线仍经 ProductServices、UiOwnerPort、WorkbenchPort 与现有组织投影和管理端口。拒绝采用角色猜测权限。高风险流程只显示合成检查和原生前提。SHBF 本地条件不等于服务器资格、账户资格或已开通托管。MIHR 受管版、设备物理擦除、真实注册、密钥输入、个人文件和外部恢复均没有得到 Web 资格。来源证据只能说明相应状态，未向 ECIPC 添加方法。

## 研究到实现

- 用户提供的三张 Unigram 客户端截图体现了列表顶部搜索和分类在 Topics 上下文中仍然可达。参考 [Unigram](https://github.com/TelegramMessenger/Unigram)、[Telegram 文件夹](https://telegram.org/blog/folders)、[Desktop 历史模块](https://github.com/telegramdesktop/tdesktop/blob/dev/Telegram/SourceFiles/history/history_widget.cpp)、[滚动问题](https://github.com/telegramdesktop/tdesktop/issues/27189)、[Web K](https://github.com/morethanwords/tweb)、[Web A](https://github.com/Ajaxy/telegram-tt)。采用返回原位置、近底部跟随和上下文菜单。未复制壁纸及代码。
- [Discord 权限帮助](https://support.discord.com/hc/en-us/articles/206029707-Setting-Up-Permissions-FAQ) 与 [Element Web](https://github.com/element-hq/element-web) 用于区分组织入口、频道访问和当前成员。严禁移植角色继承。
- [Signal 设备帮助](https://support.signal.org/hc/en-us/articles/360007320551-Linked-Devices) 与 [Signal Desktop](https://github.com/signalapp/Signal-Desktop) 用于检查操作发起设备和目标。EpoCanvas 保留独立成熟条件、撤销及擦除结果。
- [Fluent 按钮](https://fluent2.microsoft.design/components/web/react/core/button/usage)、[Material 颜色角色](https://m3.material.io/styles/color/roles)、[Apple 色彩](https://developer.apple.com/design/human-interface-guidelines/color)、[WCAG 2.2](https://www.w3.org/TR/WCAG22/) 用于核查普通与危险动作、键盘焦点、控件命中与颜色冗余。部分文档在检索端只返回脚本入口，未据此宣称已完整阅读或达到无障碍认证。
- 按提供的 epocanvas-product-design、epocanvas-no-slop-ui 及公开 Frontend Design 指导进行实景复核。运行 Impeccable 的源码规则并查阅 UI/UX Pro Max 的 UX 结果。正则扫描提示若干侧边标线，本轮保留表示选中和引用的标线以辅助非色彩辨认。运行记录在 evidence/d04/audit。正则检查不能代替视觉验收。
