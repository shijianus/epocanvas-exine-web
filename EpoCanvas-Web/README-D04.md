# EpoCanvas Web · WEB-D04

**Product 2.2.0 · Folio 设计候选 · 僅供演示／測試 · TEST ONLY**

从 D03 完整源码包继续开发，保留 UI01-R2 工程边界。使用合成数据与隔离 Owner。任何真实账号、凭证、恢复词、密钥或私人文件均不得输入。没有生产 Web 发行资格。没有修改线上站点或其他平台。

## 运行

需要 Node.js 24.x、npm 和首次安装时可访问 npm registry 的网络。解压后进入包含本文件及 package-lock.json 的目录。不要双击 HTML。

```sh
npm ci
npm run build
npm start
```

打开 [http://127.0.0.1:4174/web/](http://127.0.0.1:4174/web/)。Ctrl+C 结束。端口可由环境变量 PORT 覆盖。构建生成 build/web 与 build/runtime。服务只监听回环地址。无需任何外部后端、Figma 账号、令牌或数据库。更改源码后重新构建并重启。

- 默认使用内存里的合成账号 Alex。重新加载会清除临时偏好、会话内修改及草稿。请在不同会话之间切换来验证草稿恢复。
- [同源合成服务](http://127.0.0.1:4174/web/?backend=service) 使用同一个 UI，经本包 Node 运行时调用隔离服务。也可在设置的连接页确认切换。未实现管理端口时，审阅会明确拒绝应用。要验证管理修改请用默认本地模式。
- [空白工作区](http://127.0.0.1:4174/web/?fixture=empty) 和 [独立的身份练习](http://127.0.0.1:4174/web/?entry=create&fixture=empty&lang=zh-Hant) 均在新会话中启动。身份练习只展示无效标签，不能创建真实身份。
- 按浏览器语言初始化界面。Settings → General 可选择繁中或英文、Enter 或 Ctrl/⌘+Enter 发送。应用语言不翻译消息内容。

## 建议亲手检查的路径

| 入口 | 如何操作 | 应观察到的结果 |
|---|---|---|
| 私聊 | 写草稿、切换会话再回来、引用一条消息后发送 | 原文不能编辑。来源接纳与对方收取分开显示 |
| Harbor Collective | 从概览展开 Projects，进入 website-refresh，再开 Manage channel | 此处有独立的频道管理权。编辑名称、审阅、勾选确认，列表同步更新 |
| 同一 Group | 转入 announcements 或 studio-lounge | 分别只读或可发言。Group 管理员身份不授予频道管理权 |
| Harbor → Members & access | Manage → Space layout 或邀请合成联系人 iris | 空间修改不改变授权。邀请只在本机记录，不产生新成员 |
| introductions | 完整阅读披露，先返回，再确认。写草稿并从发送区重看 | 未同意不可发送。有效 ACK 的复阅无需再次勾选，关闭后保留草稿 |
| 外观 | 对照真实消息预览切换主题和密度，进入辅助使用调整字号 | 预览反映当前设置。跟随系统响应明暗切换。大字窄屏可滚动阅读 |
| 安全 | 逐项打开四条验证记录。设备 → Pixel → 擦除审阅 | 可先取消。合成请求成立时撤销，接收命令后仍无法确认物理删除 |
| 安全 → 恢复 | 打开备份检查、复原金钥、受管恢复和迁移 | 可操作范围由对应资格决定。无法取得真实受管资格或个人文件 |
| 账号 | 登出、创建身份练习、答完五题 | 不恢复前一会话。标签和选项撤下，不产生真实身份 |

## D04 交付范围

- [运行与验收记录](docs/d04/VERIFICATION.md) 对照同一源码指纹和不同运行批次。对照图片在 evidence/comparison。没有开通生产 Web。
- [逐项覆盖](docs/d04/coverage.json) 包含实际程序位置、操作、状态来源与证据。历史资料和中间构建保留在 docs/d03、docs/interaction-review、docs/d04/interaction-review 及 docs/d04/authority-review。最终版本以 evidence/d04、evidence/sizes、evidence/web 和 docs/web-review/observations.json 为准。
- [现有 Site 部署與回退](docs/d04/DEPLOY.md)。本包不改变线上版本。端口、安装依赖、文件名和浏览器路径均无须沿用验收机的路径。

## 工程导航

- [设计与接入说明](docs/d04/HANDOFF.md) 记录方案、设计差异、实际代码位置、合成服务边界及回退。
- [图标与来源](docs/d04/ASSETS.md) 和 [主题差异及资产摘要](evidence/d04/design.json) 列出语义、几何、颜色及来源。
- [功能与验证矩阵](docs/web-review/COVERAGE.md) 与 [结构化数据](docs/web-review/coverage.json) 按登记项、任务、状态追溯。另见 [交付复验](docs/d04/VERIFICATION.md)。
- [历史 Figma A/B](https://www.figma.com/design/Gjw5S9I8x4Kd00MWCAyPra/EpoCanvas-Web-Product-Design?node-id=0-1) 本轮没有写入 WEB-D04。Figma Starter 调用额度已用尽。最终画板、绑定变量、图标组件及原型均未在该文件内验收。
- [变更记录](CHANGELOG.md) 适用于本 Web 导出。PRODUCT.md、DESIGN.md、docs/product 和 tests/e2e/README.md 随原基线保留供追溯，其中旧构建、原生与 Site 发布说明不适用于本包。docs/r29 保留本轮采用的规范和状态资料。

## 复跑

单元测试中的源码身份用例要求安装 Git。浏览器套件使用 Playwright，需要先安装匹配的 Chromium 或将 CHROMIUM_PATH 指向已有的兼容 Chromium。Linux 需有浏览器依赖和支持繁体中文的字体。请先停止手工启动的服务，避免占用测试端口。

```sh
npm run check
npm run check:design
npx playwright install chromium
npm run test:e2e
npm run verify:d04
npm run verify:tasks
npm run verify:sizes
```

test:e2e 运行同意专项及 Web 主流程。verify:tasks 输出独立临时目录，verify:sizes 写入 evidence/sizes。运行会更新证据文件，建议先在未修改的解压副本核对 SHA256SUMS。旧版全站 workbench.spec.ts 和 product-tasks-v2.spec.ts 仍保留，含原站点 /demo/、早期导航与诊断入口，不计入 Web 独立包通过数。

## 边界

授权、合成身份及测试结果仅在隔离环境内有效。邀请与隐私提案仅记录待办，不投递邀请，不决定成员资格或改变保密模式。没有通用自助入群或任意切换账号的正式端口。附件仅使用合成传输。正式 MIHR、SHBF 迁移、真实恢复及生产服务仍需合格 Owner。旧版覆盖关系中的“受限”或“待接入”不可作为完整能力验收。
