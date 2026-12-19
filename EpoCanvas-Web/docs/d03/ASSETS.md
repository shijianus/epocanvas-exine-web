# 图标与来源

正文和动作优先用文本。图标提供定位，安全事实必须同时具备可读名称与具体结果。按钮的可访问名称由控制组件提供，装饰路径从辅助技术中隐藏。

| 文件组 | 来源和用途 |
|---|---|
| public/assets/original | 原工程随附的 version27/r29 品牌、专用图标和参考图。保留原文件与清单。屏幕参考图只随资料保留，不参与页面渲染 |
| public/assets/extensions | 原工程通用扩展，按原命名和几何保留 |
| public/assets/folio | 本次手绘 23 个 SVG。原始路径在 scripts/folio-icons.mjs。人像 people.webp 来自本项目历史 Figma 中生成的合成头像组，仅作虚构联系人和账号演练。未从通信客户端截图提取用户照片 |
| 依赖 | 版本、完整性和可用的许可证字段见 package-lock.json。安装后的各依赖自带许可证。react 与 react-dom 为 MIT，TypeScript 与 Playwright 为 Apache-2.0。未分发浏览器或系统字体 |

原有资产沿用提供方的项目授权，不授予新的外部分发许可。新增图形供本工程使用。发布前应由权利人核定品牌、合成头像及其他资产的对外许可。没有引入 Telegram、Discord、Signal 或 Element 的图标、代码、截图、商标或聊天壁纸。

## 几何与引用

- 新增图形采用 24 × 24 视框，1.75 单位线宽，圆角连接及端点。主体落在 2–22 单位之间。行内辅助采用 16–18px，导航及操作通常 20–24px。交互面积独立于笔画，常规触控以 44px 为目标。
- SVG 继承 currentColor。深浅色和高对比由语义层给色。选中同时改变背景、文字或边线。禁止通过颜色单独表达保密等级、授权或验证成功。
- 构建时 scripts/web-symbols.mjs 将本地符号编入首个文档，ui/primitives.tsx 使用同文档引用。专用品牌图形仍加载原始资源。检查现有文件名和符号 ID 无冲突，再运行 node scripts/folio-icons.mjs、npm run build、npm run check:design 和 npm run verify:web。
- 下表是可用库。部分图形预留给对应状态，不能据此判断相关业务已经实现。冻结图形以原目录、清单及 icon_geometry.json 为准。

| 语义 | 原始 SVG |
|---|---|
| 物件权限范围 | [access-scope](../../public/assets/folio/access-scope.svg) |
| 外观 | [appearance](../../public/assets/folio/appearance.svg) |
| 归档 | [archive-tray](../../public/assets/folio/archive-tray.svg) |
| Cedar组织 | [cedar](../../public/assets/folio/cedar.svg) |
| 详情抽屉 | [drawer](../../public/assets/folio/drawer.svg) |
| FieldNotes组织 | [fieldnotes](../../public/assets/folio/fieldnotes.svg) |
| 组织成员 | [group-members](../../public/assets/folio/group-members.svg) |
| Harbor组织 | [harbor](../../public/assets/folio/harbor.svg) |
| 无匹配结果 | [no-results](../../public/assets/folio/no-results.svg) |
| 个人资料 | [personal](../../public/assets/folio/personal.svg) |
| 置顶 | [pin](../../public/assets/folio/pin.svg) |
| 私聊入口 | [private-pair](../../public/assets/folio/private-pair.svg) |
| 阅读字号 | [read-scale](../../public/assets/folio/read-scale.svg) |
| 跨空间引用 | [reference](../../public/assets/folio/reference.svg) |
| 保存草稿 | [save-draft](../../public/assets/folio/save-draft.svg) |
| 频道入口 | [scope-channel](../../public/assets/folio/scope-channel.svg) |
| 安全中心 | [security-center](../../public/assets/folio/security-center.svg) |
| 发送记录 | [send-record](../../public/assets/folio/send-record.svg) |
| 工作站会话 | [session](../../public/assets/folio/session.svg) |
| 静音 | [silent](../../public/assets/folio/silent.svg) |
| 键入 | [typing](../../public/assets/folio/typing.svg) |
| Weekend组织 | [weekend](../../public/assets/folio/weekend.svg) |
| 发起对话 | [write](../../public/assets/folio/write.svg) |
