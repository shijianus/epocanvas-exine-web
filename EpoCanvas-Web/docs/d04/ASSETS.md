# D04 可交付资产

[沿用的原始品牌、独立安全标志与 D03 头像说明](../d03/ASSETS.md) 继续适用。原始图形以 public/assets/original 和 docs/d03/icon_geometry.json 为准。新增原创轮廓不替换 ECCP 专用图形。未使用竞品图形或商标。

| 名称 | 首次使用位置 | 意义 |
|---|---|---|
| hide-scope、open-scope | ChannelContext | 收起、恢复频道授权侧栏 |
| build-sheet | SecurityHome | 客户端发行资料 |
| transport-link | SecurityHome | 仅传输层连接 |
| device-history | SecurityHome | 当前设备与回滚状态 |

原始文件在 public/assets/folio，24 × 24，1.75 单位笔画，圆角端点，currentColor。图标跟随文字色。用按钮的可访问名称承担动作说明，切换与错误同时保留文字、位置或形状区别。运行 node scripts/folio-icons.mjs 可重写同名原创 SVG。npm run build 将符号内联于首文档，核对证据见 scripts/verify-web.mjs 与 evidence/d04/design.json。

DM Sans 拉丁可变字体取自 [@fontsource-variable/dm-sans 5.3.1](https://www.npmjs.com/package/@fontsource-variable/dm-sans/v/5.3.1)，原样自托管 latin-wght-normal.woff2。[SIL Open Font License 1.1](DM-Sans-OFL.txt)。汉字使用平台字体。合成附件为 mock-core 中的固定 DEMO_TEXT，经可选 Python 维护脚本 scripts/export-fixture.py 生成两个固定文件的下载内容，非密码学回执。正常安装、构建与使用不需要 Python。
