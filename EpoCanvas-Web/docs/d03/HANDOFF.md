# EpoCanvas Web · 开发交接

## 通信对象决定工作区

选用 Folio 作为本次 Web 候选。左侧显示真实身份和可见组织，第二列会随上下文切换为私聊、频道或偏好分类。私聊不经过 Group，输入区标明 1:1 的通信边界。进入 Group 默认先看角色、成员管理、可见 Space 和接续入口。频道再独立判断能看什么、能否发言、可否管理。宽屏侧栏紧邻频道，角色与成员从选中的 ChannelProjection 读取。无成员查看权时不显示人数和名单。

旧版可操作业务保留在原 React 树。两种历史 Figma 候选未改动，当前工具额度及 WebGL 限制阻止再次核验节点。本包没有声称把组件、变量和原型写入 Figma。开发者可从 [覆盖表](../web-review/COVERAGE.md) 找到业务状态和实际代码，从 [检查记录](VERIFICATION.md) 追溯运行画面。

## 布局与操作规则

| 条件 | 行为 |
|---|---|
| 浏览器宽度 ≥ 1220px | 具名导航栏通常 198px，会话栏初始 328px，可调。聊天阅读宽度上限 780px。权限摘要按内容区可用宽度决定 |
| 工作区宽度 ≥ 900px | 普通加密频道展示 252px 权限侧栏。150% 与 200% 字号留出阅读空间，详情仍可由标题和权限入口打开 |
| 800 至 1219px | 导航栏紧缩，减少层级占宽。侧边详情以抽屉打开 |
| 小于 800px | 列表和详情单面切换，返回保留对应上下文。目录只展示 Owner 已披露的对象。小屏菜单限制高度并可滚动 |
| 内容区不足 530px | 标题和操作换行，信任结果分行。大字号允许外层与时间线分别滚动，时间线至少保留 min(42dvh, 230px) |
| 系统或应用要求减少动效 | 停止过渡及动画。普通状态颜色约 100ms，内容进入约 160ms。锁定、撤销与披露撤回直接切换 |

私聊选中、静音、草稿和未读各有独立语义。引用正文本身不可编辑。只发送用户新写的文本，结果归属原操作。合成服务接纳不推断已送达或已读。积压、撤销和未同意均可阻止新发送。半公开频道采用冻结文案、复选框及指定确认动作。有效 ACK 复阅只显示详情和退出，不重复申请。失效和并发转换另见 tests/consent-intent.test.ts。

设置将语言与键入行为放在一般页。主题单选，密度分段，字号按有界档位调整。外观使用同一套颜色变量与密度状态。连接切换需明确确认并重载，不能跨越隔离边界。常规偏好保存在当前会话内。安全中心从本人和设备开始，分别说明发行、TLS、Layer-0、设备与回滚，每一项单独下钻，不合成评分。设备擦除只承诺请求、接收和无法确认清除的结果。

## 视觉变更待批准

未变动 contracts、冻结的 tokens.css、原始品牌、安全图形或原始 SVG 几何。候选样式作为 styles/folio.css 在 Web 最后加载，会覆盖基线的普通视觉变量。完整的 63 条不同值或新增值见 [design.json](../../evidence/d03/design.json) 的 pending，空来源表示新增角色。规范仍以 version27/r29 为准。

| 项目 | UI01-R2 | WEB-D03 候选及理由 |
|---|---|---|
| 画布与主文字 | #F7F6F2、#172522 | #F5F6FA、#21283D，分开消息底与内容表面 |
| 强调色 | #166A5B | 亮色 #AE3E23，暗色 #FFAD89。用于选择及主要动作，风险必须保留语义图形和文字 |
| 导航 | 紧缩入口为主 | #1E253B 具名组织栏和选中边线，减少切换时猜测 |
| 消息 | 旧气泡及背景 | 白色接收与浅杏色发送，近发言人侧 4px、远侧 16px，连续消息 3px 间隔。两侧时间均可读 |
| 排版 | Segoe UI 优先 | 本机 Inter 或 Segoe UI Variable，繁中按系统字体回退。正文 16px，辅助约 14px，重点用字重与位置区分 |
| 图标与控件 | 旧图标和卡片 | 新增非冻结图形，工具栏与行内动作按用途区分。导航和设置采用平面行，风险操作独立确认 |

普通布局、图标和颜色均为设计候选。不能用本包的对比度检查替代冻结规范批准或完整无障碍合格声明。

## 工程接入

1. 从 products/web/src/main.tsx 进入。products/web/runtime/bootstrap.ts 选择已有 ProductServices，App 只使用语义快照与应用端口。UI 状态、文案和样式位于 products/web/src。状态来源在 shared/view-model、shared/core-ports 与 shared/ecipc-client。
2. 默认通过 adapters/testing/workbench 使用合成 Owner 和帧级适配器。服务模式经 demo-runtime/remote 和 demo-runtime/server 连接同源测试服务。正式资格未接入。禁止把 backend 参数改造成任意生产地址或凭证开关。
3. 可选 OrganizationManagementPort 使用独立 review、confirm、reconcile、cancel。仅本地 community 模式提供本次实现。确认前检查当前授权、资源、Owner fence、设备和版本。审阅有效 60 秒。回复丢失时查询原句柄，不发新操作。邀请和提案只在会话中记录。无通用加入接口，不能把目录可见当作成员资格。
4. 在隔离适配器中，Alex 具备 Harbor 组织管理和 website-refresh 独立频道管理权。不得把示例权限或账号字符串拷贝为正式授权规则。仅合成工作站可见配套 Pixel。更换服务时应由合格 Owner 提供自己过滤后的投影与审阅，不将受保护内容、真实口令或密钥传入渲染器。
5. shared/core-ports/ui-owner.ts 的本地 DeviceProjection 补充 wipe_command_delivered 阶段。冻结的 ECIPC 方法、帧和 schema 未变。检查合并目标对三阶段设备擦除状态的穷举处理及安全撤回时序。

[web-only.patch](web-only.patch) 可用于原始 9e46420f9630 源码包目录。已对原包副本运行 git apply --check。补丁覆盖产品、共享语义、测试、运行时和脚本。为了保留原站点命令，独立包根级 package.json 与 playwright.config.ts 不在补丁内。原仓库可选用本包脚本单独构建 Web，或保留已有发布管线。合并前在独立分支执行检查，再应用并复跑。回退时反向检查及应用同一补丁或恢复原提交。不得把本包的根级启动命令直接覆盖原站点发布命令。

## 参考依据

- [Telegram Web A](https://github.com/Ajaxy/telegram-tt)、[Web K](https://github.com/morethanwords/tweb)、[Desktop](https://github.com/telegramdesktop/tdesktop)、[Unigram](https://github.com/TelegramMessenger/Unigram) 与用户提供的三张截图用于比较列表密度和搜索、分类、新建的次序。[文件夹](https://telegram.org/blog/folders) 与 [话题](https://telegram.org/blog/topics-in-groups-collectible-usernames) 启发了保留外部上下文的做法。EpoCanvas 将独立组织和私人通信分开。
- [Discord 权限](https://support.discord.com/hc/en-us/articles/206029707-Setting-Up-Permissions-FAQ) 和 [Element Web](https://github.com/element-hq/element-web) 用于审视角色、容器与房间的关系。EpoCanvas 的 Space 只提供引用，展示与操作均按精确对象授权。
- [Signal Desktop](https://github.com/signalapp/Signal-Desktop) 与 [关联设备](https://support.signal.org/hc/en-us/articles/360007320551-Linked-Devices) 用于研究设备可识别性和解除关联。擦除与回滚采用项目自己的披露要求。
- [Fluent 开关](https://fluent2.microsoft.design/components/web/react/core/switch/usage)、[Material 导航栏](https://m3.material.io/components/navigation-rail/overview)、[Apple 设置](https://developer.apple.com/design/human-interface-guidelines/settings) 用于核对即时偏好、紧缩导航与操作可预期性。验收参考 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 的焦点、回流和目标尺寸。
