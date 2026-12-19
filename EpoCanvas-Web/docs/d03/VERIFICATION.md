# WEB-D03 · 交付复验

本记录针对从源码包解压的独立目录。平台为 Linux x64，Node 24.24.0、npm 11.21.3、Playwright 1.65.2 和 Chromium 158.0.8127.0。浏览器安装镜像无法下载 Playwright 默认浏览器，因此使用兼容的 Chromium 及 CHROMIUM_PATH。普通构建与启动不依赖测试浏览器。

| 检查 | 结果与证据 |
|---|---|
| 依赖和构建 | [npm ci](../../evidence/d03/install.txt)、[Web 和本地运行时构建](../../evidence/d03/build.txt) 均成功。包内没有 node_modules、dist 或其他开发机缓存 |
| 构建身份 | [源码指纹](../../evidence/d03/build-identity.json) 为 84296cb8d8637d0483c75e8a1b53e81aa4d0f5422c80ddb35908e9e9a4c8deed。导出目录无 Git 历史，身份为 source-export，不能据此主张原始提交签名或祖先关系 |
| 类型和安全 | [类型和测试](../../evidence/d03/tests.txt)、[边界检查](../../evidence/d03/security-check.json)。类型检查通过，106 项静态检查通过。仅覆盖代码与配置断言 |
| 自动化测试 | [Vitest](../../evidence/d03/vitest-results.json) 20 个文件、336 项通过。涵盖合成授权、撤回、失效、草稿、积压、擦除和原操作核对 |
| 设计变量 | [原始](../../evidence/d03/frozen.json) 60 对，冻结参考 9 项。[候选](../../evidence/d03/design.json) 48 对，均通过各自脚本的门槛。没有声明全页面符合 WCAG |
| 半公开频道 | [Playwright](../../evidence/d03/playwright-results.json) 3 项通过，覆盖两个入口复阅、保留焦点和草稿、退出、关闭未接受披露后禁止发言 |
| 启动与真实点击 | [主流程](../../evidence/web/report.json) 从 Node 启动进程，访问健康检查及 Web 页面。输入、点击、独立管理、发送、主题及拒绝生产连接均有断言，共 31 个截图检查点 |
| 独立任务 | [27 组记录](../web-review/observations.json) 通过，包括配对、迁移、撤销、擦除、备份还原、授权差异与披露。断言和截图按任务定位，不折算为完整产品通过率 |
| 重排 | [6 组复核](../../evidence/sizes/results.json) 通过。360×640、360×740、390×844、768×1024、1024×768、1440×900。主流程另有 430×860、1920×1080。200% 仅在指定两组执行。历史修复过程见 [前后对照](../interaction-review/README.md) |
| Figma | 历史 A/B 链接见覆盖表。本轮无法读取当前节点或写入新增设计，未验收正式原型 |

## 主流程提供的补充证据

[主流程脚本](../../scripts/verify-web.mjs) 和 [独立任务表](../web-review/COVERAGE.md) 属于不同测试。空白测试栏仅说明独立的 B 系列没有登记该项。以下屏幕定位到本次补测。图片只说明捕获时刻，操作及断言范围以脚本为准。

| 编号 | 实际操作与画面 |
|---|---|
| A01、A03、A05 | [登出](../../evidence/web/26-logout.png) → [空白身份练习](../../evidence/web/27-genesis.png) → [五题结束和清除](../../evidence/web/28-cleared.png)。不覆盖真实密码、失联登录结果或身份签发 |
| M02、M04、M09 | [授权联系人](../../evidence/web/24-authorized.png) → 置顶、[私聊详情](../../evidence/web/25-private-details.png)、输入法组合事件、会话间切换、引用发送。未用实机输入法 |
| G01、G08 | [组织概览](../../evidence/web/14-group.png) → [独立频道](../../evidence/web/15-channel.png) → [审阅](../../evidence/web/16-review.png) → [结果](../../evidence/web/17-confirm.png) |
| P05、P06 | 打开 [连接](../../evidence/web/09-connection.png) 和 [关于](../../evidence/web/10-about.png)。通过指定查询参数重启 [同源服务并发送](../../evidence/web/22-service.png)。未验证所有错误网络组合 |
| E01、E02 | 生产连接请求被拒。返回本地隔离会话。真实发行、加密与信任资格均未验证 |
| X02 | [大屏深色](../../evidence/web/21-wide-dark.png)、[繁中平板](../../evidence/sizes/768-1024-100-zh-TW-channel.png)、[窄屏长文](../../evidence/web/23-compact.png) 及 [200% 菜单](../../evidence/sizes/360-740-200-en-US-menu.png) |

证据中的绝对工作目录已相对化。导出后未运行原生、真实后台、旧站点诊断套件、实机软键盘、跨浏览器兼容及屏幕阅读器测试。保留的旧脚本不能作为本轮通过记录。
