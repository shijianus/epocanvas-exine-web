# Telegram 权限设置完整复刻规格

> 核查日期：2026-12-18（Asia/Taipei）
> 一手来源：Telegram 官方 MTProto API 文档（Layer 225）、Telegram Bot API 10.5（2026-11-22）、TDLib 官方文档、Telegram 官方 Bot Features / FAQ。
> 本文是官方资料复刻规格，不是登入某个私人 Telegram 群组/频道后的逐画面截图审计；客户端菜单文案与分组会随版本与平台变化，字段名、bit 位与语义以官方 API 为准。
> 标注约定：**官方事实** = 官方文档直接写明；**推导** = 由官方字段/方法语义推出的实现规则；**复刻建议** = 为 EpoCanvas 等自有产品落地的建议，不是 Telegram 官方行为。

---

## 0. 先说结论：TG 权限不是 Discord 式角色引擎，而是「每聊天一份名单」

Telegram 与 Discord 的权限哲学完全不同，复刻时不要混用：

| 维度 | Discord | Telegram |
|---|---|---|
| 授权主体 | 角色（Role），成员可叠加多个角色 | 没有角色；权限直接挂在「某个用户在某个聊天」上 |
| 权限来源 | 服务器基础权限 + 分类/频道三态覆写 | 聊天默认成员权限 + 单个成员例外（Exceptions）+ 单个管理员权利 |
| 层级 | 角色位置决定谁能管谁 | 只有 Owner（Creator）> Admin > Member；管理员之间靠「谁提拔了谁」的来源链限制 |
| 频道级覆写 | 有（Allow / Inherit / Deny） | 无。每个群组/频道是独立权限域，话题（Topic）没有独立权限表 |
| 成员限制 | Timeout 为主 | 细粒度部分封禁（partial ban）：可只禁贴纸、只禁媒体、只读等，并可设到期时间 |
| 账号级隐私 | 相对弱 | 很强：14 个隐私键 × 12 类规则主体，另有全局隐私设置 |
| Bot | OAuth scope + 受管理角色 | Bot 是普通成员/管理员；另有 Privacy Mode、建议管理员权利、Business Bot 权利 |

一句话模型：

```text
每个聊天（基本群组 / 超级群组 / 频道）独立维护：
  1 名 Owner（Creator，全部管理员权利 + 所有权专属操作）
  N 名 Admin（每人一份独立的管理员权利开关组 + 可选自定义头衔）
  1 份默认成员权限（对所有普通成员生效）
  N 份成员例外（对单个成员的完整权限覆盖，可带到期时间）
  N 名被封禁者（不能查看、不能回来，可带到期时间）
  1 套聊天级策略（慢速模式、入群审批、反应、内容保护、反垃圾等）
账号层另有：
  14 个隐私键（谁能看/谁能联系我）+ 8 项全局隐私 + 封锁名单
Bot 层另有：
  Privacy Mode / 能否进群 / 建议管理员权利 / Business Bot 14 项权利 / 指令作用域
```

---

## 1. 对象模型：聊天类型决定权限能力

### 1.1 聊天类型（官方事实）

| 类型 | 英文 | 人数上限 | 权限能力要点 |
|---|---|---|---|
| 私聊 | Private chat | 2 | 无管理员体系；靠账号隐私、封锁、内容保护、自动删除 |
| 基本群组 | Basic group | 200 | 管理员只有「是/否」二值，不能细粒度分配；可设全局默认成员权限；不能对单个成员细粒度限制，只能移除 |
| 超级群组 | Supergroup | 200,000 | 完整体系：细粒度管理员权利、默认权限、成员例外、部分封禁、慢速模式、话题、管理员日志 |
| 频道 | Channel | 无上限 | 广播型：只有管理员能发帖；订阅者默认不能发消息；管理员权利含发帖/编辑他人帖子等频道专属项 |
| 论坛超级群组 | Forum supergroup | 同超级群组 | 超级群组 + 话题；话题本身无独立权限表，靠 `manage_topics` / 创建话题权限控制 |
| 超大群组 | Gigagroup | >200,000 | 超级群组单向转换而来；只有管理员能发言；不能邀请他人；语音聊天参与者默认静音 |
| 频道私信区 | Monoforum（Direct messages） | — | 频道附属的私信/投稿区；管理员用 `manage_direct_messages` 管理 |
| 社区 | Community | — | 2026 年新增：把多个超级群组、频道、Bot 关联成集合；权限仍在各聊天内独立计算（推导） |

基本群组升级为超级群组是单向操作，升级后才解锁细粒度权限；复刻时应把「基本群组」实现为超级群组的受限子集，而不是两套引擎（复刻建议）。

### 1.2 成员状态：6 种（官方事实，Bot API `ChatMember`）

| 状态 | API 值 | 含义 |
|---|---|---|
| 所有者 | `creator` | 拥有全部管理员权利；可匿名（超级群组）；可有自定义头衔 |
| 管理员 | `administrator` | 有一份独立权利开关组；`can_be_edited` 表示当前操作者能否修改其权利 |
| 普通成员 | `member` | 无额外权利、无限制；可有成员标签（tag）；订阅入群者带到期时间 |
| 受限成员 | `restricted` | 仅超级群组；带一份完整权限开关组 + 到期时间；`is_member` 表示当前是否仍在群内 |
| 已离开 | `left` | 当前不在群内，但可自行重新加入 |
| 已封禁 | `kicked` | 被封禁，不能回来、不能看消息；带到期时间，0 = 永久 |

注意命名陷阱：Bot API 里封禁状态叫 `kicked`，但语义是「封禁」而非「踢出一次」。踢出 = 封禁后立即解封（用户可重新加入）。

### 1.3 两个权限开关组，不要混淆

Telegram 有两套方向相反的开关组，复刻时最容易写反：

| 开关组 | 适用对象 | 方向 | 官方结构 |
|---|---|---|---|
| 管理员权利 | 单个管理员 | 正向：置位 = 允许 | MTProto `chatAdminRights`（17 个 flag）/ Bot API `ChatAdministratorRights`（18 字段） |
| 成员权限 | 默认成员 / 单个受限成员 | MTProto 为反向：置位 = 禁止；Bot API 为正向：`true` = 允许 | MTProto `chatBannedRights`（22 个 flag）/ Bot API `ChatPermissions`（16 字段） |

---

## 2. 权限计算规则

### 2.1 生效顺序（推导自官方字段语义）

```text
1. 若用户是 Owner → 全部管理员权利 + 所有权专属操作（转让、删除聊天、内容保护开关等）
2. 若用户是 Admin → 按其个人管理员权利开关组判定；不受默认成员权限与慢速模式约束
3. 若用户被封禁（view_messages 被禁）→ 不能查看、不能加入，直到到期或被解封
4. 若用户有成员例外（restricted）→ 按例外开关组判定（可比默认更严，也可比默认更宽）
5. 否则 → 按聊天默认成员权限判定
6. 再叠加聊天级策略：慢速模式、付费消息、反应白名单、内容保护、话题关闭状态等
7. 最后叠加账号级隐私：对方的隐私键决定你能否私聊/致电/邀请/看资料
```

### 2.2 关键语义（官方事实）

- **管理员不受成员权限约束**：默认权限关掉媒体，管理员仍可发媒体；管理员自动忽略慢速模式、免付费发消息（`can_manage_chat` 隐含）。
- **`can_manage_chat` 是隐含权利**：任何一项管理员权利都会隐含它。它包含：查看管理员日志（Recent Actions）、看助力名单、看隐藏的成员名单、举报垃圾消息、忽略慢速模式、免 Stars 发消息。MTProto 里对应 `other` flag——「没有任何其他权利但仍是管理员」时单独置位。
- **提拔链限制**：有 `can_promote_members` 的管理员只能授予不超过自己权利子集的权利；只能降级自己直接或间接提拔的管理员，不能动 Owner 和别人提拔的管理员。
- **到期时间怪癖**：限制/封禁的 `until_date` 若距现在 <30 秒或 >366 天，一律视为永久。复刻时必须照抄这个边界，否则会出现「设了 400 天却变永久」的行为差异被当成 bug。
- **独立权限蕴含**（Bot API 9.4 起）：默认模式下 `can_send_other_messages` 与 `can_add_web_page_previews` 蕴含全部基础发送权限，`can_send_polls` 蕴含 `can_send_messages`；传 `use_independent_chat_permissions=true` 才逐项独立。客户端 UI 的父子开关（媒体总开关展开子项）就是这个蕴含关系的可视化。
- **公开超级群组忽略两项**：`can_change_info`、`can_pin_messages` 在公开超级群组对普通成员不生效（防抢改群资料/置顶）。
- **解除限制 = 全部置 true**：Bot API 没有「删除例外」方法，把 16 项全设为 `true` 即恢复普通成员。
- **解封不自动回群**：`unbanChatMember` 后用户只是「可以再加入」，不会被拉回；且默认会把仍在群内的该用户移出，`only_if_banned=true` 才避免。

### 2.3 所有权专属操作（官方事实）

以下操作不属于任何管理员权利开关，只有 Owner 能做：

- 转让所有权（需开启两步验证并输入密码；密码修改后 24 小时内不能转让；不能转给 Bot 或已删除账号）
- 删除群组/频道
- 开关内容保护（`noforwards`，禁止转发/复制/截图/保存媒体）
- 开关论坛模式（`toggleForum`）
- Owner 离开时：超级群组/频道 7 天后由系统选定的管理员继任（期间 Owner 回来可取消）；基本群组立即继任

---

## 3. 管理员权利全清单

### 3.1 Bot API `ChatAdministratorRights`（18 字段，官方事实）

| # | 字段 | 中文 | 适用 | 说明 |
|---|---|---|---|---|
| 1 | `is_anonymous` | 保持匿名 | 超级群组 | 不出现在成员名单；只能以群组名义（或自己拥有的频道名义）发言，不能用个人账号直接发 |
| 2 | `can_manage_chat` | 管理聊天（基础） | 超级群组/频道 | 管理员日志、助力名单、隐藏成员、举报垃圾、忽略慢速、免付费；被任一其他权利隐含 |
| 3 | `can_delete_messages` | 删除他人消息 | 全部 | 删除其他用户/管理员的消息 |
| 4 | `can_manage_video_chats` | 管理视频聊天/直播 | 全部 | 创建与管理语音/视频聊天、直播；强制静音非管理员参与者 |
| 5 | `can_restrict_members` | 封禁/限制成员 | 全部 | 限制、封禁、解封成员；查看超级群组统计；设置默认成员权限与慢速模式也归它管 |
| 6 | `can_promote_members` | 添加新管理员 | 全部 | 只能授予自己权利的子集；只能降级自己提拔链上的人 |
| 7 | `can_change_info` | 修改聊天信息 | 全部 | 标题、头像、简介、公开/私密、用户名、反应设置、讨论组关联等设置项 |
| 8 | `can_invite_users` | 通过链接邀请 | 全部 | 创建/管理邀请链接、批准入群申请 |
| 9 | `can_post_stories` | 发布故事 | 频道/超级群组 | 以聊天名义发 Stories |
| 10 | `can_edit_stories` | 编辑故事 | 频道/超级群组 | 编辑他人故事、置顶故事、看故事存档 |
| 11 | `can_delete_stories` | 删除故事 | 频道/超级群组 | 删除他人发布的故事 |
| 12 | `can_post_messages` | 发布消息 | 仅频道 | 发帖、批准投稿（suggested posts）、看频道统计 |
| 13 | `can_edit_messages` | 编辑他人消息 | 仅频道 | 编辑其他管理员的帖子，并可在频道置顶 |
| 14 | `can_pin_messages` | 置顶消息 | 基本群组/超级群组 | 置顶/取消置顶 |
| 15 | `can_manage_topics` | 管理话题 | 仅超级群组（论坛） | 创建、改名、关闭、重开、删除话题；关闭话题里只有话题创建者和此权利者能发言 |
| 16 | `can_manage_direct_messages` | 管理频道私信 | 仅频道 | 管理私信区（monoforum）、拒绝投稿 |
| 17 | `can_manage_tags` | 管理成员标签 | 基本群组/超级群组 | 修改普通成员的标签（tag，0–16 字符，不可含 emoji） |
| 18 | `can_send_welcome_messages` | 管理欢迎消息 | 全部 | 2026 年新增；管理入群欢迎消息，Bot 则可直接发送 |

### 3.2 MTProto `chatAdminRights`（17 flag，Layer 225，官方事实）

```text
chatAdminRights#5fb224d5 flags:#
  change_info:flags.0?true        post_messages:flags.1?true
  edit_messages:flags.2?true      delete_messages:flags.3?true
  ban_users:flags.4?true          invite_users:flags.5?true
  pin_messages:flags.7?true       add_admins:flags.9?true
  anonymous:flags.10?true         manage_call:flags.11?true
  other:flags.12?true             manage_topics:flags.13?true
  post_stories:flags.14?true      edit_stories:flags.15?true
  delete_stories:flags.16?true    manage_direct_messages:flags.17?true
  manage_ranks:flags.18?true
= ChatAdminRights;
```

| bit | MTProto 名 | Bot API 对应 | 备注 |
|---|---|---|---|
| 0 | `change_info` | `can_change_info` | |
| 1 | `post_messages` | `can_post_messages` | 频道 |
| 2 | `edit_messages` | `can_edit_messages` | 频道，含置顶 |
| 3 | `delete_messages` | `can_delete_messages` | |
| 4 | `ban_users` | `can_restrict_members` | |
| 5 | `invite_users` | `can_invite_users` | |
| 6 | （空缺） | — | 历史遗留，勿占用 |
| 7 | `pin_messages` | `can_pin_messages` | |
| 8 | （空缺） | — | 历史遗留，勿占用 |
| 9 | `add_admins` | `can_promote_members` | 只能授予相同或更少权利 |
| 10 | `anonymous` | `is_anonymous` | 超级群组 |
| 11 | `manage_call` | `can_manage_video_chats` | |
| 12 | `other` | `can_manage_chat` | 基础管理员身份；任一权利置位即隐含 |
| 13 | `manage_topics` | `can_manage_topics` | |
| 14 | `post_stories` | `can_post_stories` | |
| 15 | `edit_stories` | `can_edit_stories` | |
| 16 | `delete_stories` | `can_delete_stories` | |
| 17 | `manage_direct_messages` | `can_manage_direct_messages` | 频道 |
| 18 | `manage_ranks` | `can_manage_tags` | rank = tag 的旧名 |

差异点：Bot API 的 `can_send_welcome_messages` 在 MTProto Layer 225 的 `chatAdminRights` 中尚无对应 flag（欢迎消息由服务端/Bot 侧处理）；复刻时若双端都要，建议预留 bit 19（复刻建议）。

### 3.3 自定义头衔与标签

- 管理员/Owner 自定义头衔 `custom_title`：0–16 字符，不可含 emoji，显示在名字旁；Bot 只能给自己提拔的管理员设置。
- 普通成员标签 `tag`（旧名 rank）：0–16 字符；成员可否改自己的标签由成员权限 `can_edit_tag` 控制；管理员改他人标签需 `can_manage_tags`。
- 头衔/标签只是展示，不产生任何权限——与 Discord 角色名不同，不要把它做成授权依据（复刻建议）。

### 3.4 基本群组管理员（官方事实）

基本群组管理员没有细粒度开关，固定拥有：编辑/删除他人消息、添加成员、封禁普通成员、管理视频聊天。复刻时用一份固定权利模板表示即可。

---

## 4. 成员权限全清单（默认权限 + 成员例外共用）

### 4.1 Bot API `ChatPermissions`（16 字段，官方事实）

| # | 字段 | 中文 | 说明 |
|---|---|---|---|
| 1 | `can_send_messages` | 发送消息 | 文字、富文本、联系人、抽奖、发票、位置、地点 |
| 2 | `can_send_audios` | 发送音频/音乐 | |
| 3 | `can_send_documents` | 发送文件 | |
| 4 | `can_send_photos` | 发送照片 | |
| 5 | `can_send_videos` | 发送视频 | |
| 6 | `can_send_video_notes` | 发送视频消息（圆视频） | |
| 7 | `can_send_voice_notes` | 发送语音消息 | |
| 8 | `can_send_polls` | 发送投票/清单 | 默认蕴含 `can_send_messages` |
| 9 | `can_send_other_messages` | 发送贴纸/GIF/游戏/组件/内联 Bot | 默认蕴含全部基础发送 |
| 10 | `can_add_web_page_previews` | 嵌入链接预览 | 默认蕴含全部基础发送 |
| 11 | `can_react_to_messages` | 添加反应 | 省略时默认等于 `can_send_messages` |
| 12 | `can_edit_tag` | 编辑自己的标签 | 省略时默认等于 `can_pin_messages` |
| 13 | `can_change_info` | 修改群信息 | 公开超级群组忽略 |
| 14 | `can_invite_users` | 邀请用户 | 直接添加成员进群 |
| 15 | `can_pin_messages` | 置顶消息 | 公开超级群组忽略 |
| 16 | `can_manage_topics` | 创建话题 | 论坛群组；省略时默认等于 `can_pin_messages`。注意：普通成员只有「创建」，改名/关闭/删除归管理员 `can_manage_topics` |

历史注记：Bot API 9.4（2026-02）把旧的 `can_send_media_messages` 拆成上面 2–7 六个媒体子项。复刻新系统直接用拆分后的 16 项，不要再引入媒体总开关字段，UI 上可以做父子折叠但存储要逐项。

### 4.2 MTProto `chatBannedRights`（22 flag，反向语义，官方事实）

```text
chatBannedRights#9f120418 flags:#
  view_messages:flags.0?true      send_messages:flags.1?true
  send_media:flags.2?true         send_stickers:flags.3?true
  send_gifs:flags.4?true          send_games:flags.5?true
  send_inline:flags.6?true        embed_links:flags.7?true
  send_polls:flags.8?true         change_info:flags.10?true
  invite_users:flags.15?true      pin_messages:flags.17?true
  manage_topics:flags.18?true     send_photos:flags.19?true
  send_videos:flags.20?true       send_roundvideos:flags.21?true
  send_audios:flags.22?true       send_voices:flags.23?true
  send_docs:flags.24?true         send_plain:flags.25?true
  edit_rank:flags.26?true         send_reactions:flags.27?true
  until_date:int
= ChatBannedRights;
```

**置位 = 禁止**。逐项对照：

| bit | MTProto 名（置位=禁止） | Bot API 对应（true=允许） | 备注 |
|---|---|---|---|
| 0 | `view_messages` | （无） | 封禁本体；默认权限里禁用此项 |
| 1 | `send_messages` | `can_send_messages` 的总闸 | 与 bit 25 配合见下 |
| 2 | `send_media` | 六个媒体子项的总闸 | 旧总开关，与子项并存 |
| 3 | `send_stickers` | 并入 `can_send_other_messages` | |
| 4 | `send_gifs` | 并入 `can_send_other_messages` | |
| 5 | `send_games` | 并入 `can_send_other_messages` | |
| 6 | `send_inline` | 并入 `can_send_other_messages` | 内联 Bot |
| 7 | `embed_links` | `can_add_web_page_previews` | |
| 8 | `send_polls` | `can_send_polls` | |
| 9 | （空缺） | — | |
| 10 | `change_info` | `can_change_info` | |
| 11–14 | （空缺） | — | |
| 15 | `invite_users` | `can_invite_users` | |
| 16 | （空缺） | — | |
| 17 | `pin_messages` | `can_pin_messages` | |
| 18 | `manage_topics` | `can_manage_topics`（创建话题） | |
| 19 | `send_photos` | `can_send_photos` | |
| 20 | `send_videos` | `can_send_videos` | |
| 21 | `send_roundvideos` | `can_send_video_notes` | |
| 22 | `send_audios` | `can_send_audios` | |
| 23 | `send_voices` | `can_send_voice_notes` | |
| 24 | `send_docs` | `can_send_documents` | |
| 25 | `send_plain` | `can_send_messages`（纯文字） | bit 1 是「一切消息」总闸，bit 25 只禁纯文字 |
| 26 | `edit_rank` | `can_edit_tag` | |
| 27 | `send_reactions` | `can_react_to_messages` | |

复刻要点：MTProto 层比 Bot API 层更细（贴纸/GIF/游戏/内联分开、纯文字与总闸分开）。若目标是「学 TG 完整权限」，存储层应按 MTProto 22 项建模，Bot API 16 项只是它的投影（复刻建议）。

### 4.3 部分封禁的典型组合（官方能力，组合为复刻建议）

| 处置 | 开关组合 | 效果 |
|---|---|---|
| 只读模式 | 关 `can_send_messages` 及全部发送项，保留查看 | 能看不能说，适合冷静期 |
| 禁媒体 | 只关六个媒体子项 | 能打字不能刷图 |
| 禁贴纸/GIF | MTProto 关 bit 3/4（Bot API 只能连带关 `can_send_other_messages`） | 防刷屏 |
| 禁链接预览 | 关 `can_add_web_page_previews` | 防引流卡片 |
| 禁邀请 | 关 `can_invite_users` | 防拉人进群打广告 |
| 完全封禁 | `view_messages` 禁止 | 移出且不能回来、不能看 |
| 踢出 | 封禁后立即解封 | 移出但可重新加入 |

每种处置都可带到期时间（1 小时/1 天/1 周/自定义/永久为客户端预设，服务端只存 `until_date`）。

---

## 5. 聊天级策略设置（权限之外的策略门）

这些不是某个人的权利，而是整个聊天的规则，管理员按权利分工修改（官方事实为主）：

### 5.1 准入与可见性

| 设置 | 说明 | 谁能改 |
|---|---|---|
| 公开/私密 | 公开有永久用户名链接，任何人可搜到并加入；私密只能凭邀请链接 | `can_change_info` |
| 谁能发送消息 | 超级群组可设「所有人 / 仅成员」；非成员可先看再决定加入（`join_to_send`） | `can_change_info` |
| 批准新成员 | 入群需管理员批准（`join_request`），与邀请链接的审批是两条独立路径 | `can_change_info` |
| 历史消息可见性 | 新成员能否看入群前消息（`hidden_prehistory`）；关联讨论组前必须开启可见 | 管理员 |
| 隐藏成员名单 | 超级群组可隐藏成员列表，管理员仍可见（`participants_hidden`）；频道订阅者名单本来就只有管理员能看 | 管理员 |
| 地理位置群组 | 超级群组可绑定地点（geochat） | Owner/管理员 |

### 5.2 发言秩序

| 设置 | 说明 |
|---|---|
| 慢速模式 | 每人每 N 秒只能发一条；N ∈ {0, 5, 10, 30, 60, 300, 900, 3600} 秒；管理员忽略；需 `can_restrict_members` 修改 |
| 付费消息 | 普通成员发消息需付 Stars（群组/频道私信/个人私聊都可设）；管理员免付；可设助力者豁免 |
| 助力豁免限制 | 助力数达到 1–8 的成员可绕过慢速模式与成员限制（`boosts_unrestrict`，0=关闭）；需 `ban_users` 权利设置 |
| 欢迎消息 | 入群自动欢迎（2026 年新增，`can_send_welcome_messages` 管理） |
| 自动删除 | 聊天级消息 TTL（1 天/1 周/1 月等），管理员可设 |

### 5.3 内容与身份展示

| 设置 | 说明 |
|---|---|
| 内容保护 `noforwards` | 禁止转发、复制、截图、保存媒体；仅 Owner 可开关；Bot 可对单条消息设置 |
| 频道签名 | 三档：匿名（默认）/ 文字签名 / 完整资料签名（像群消息一样显示发送者，可选以所控频道身份发） |
| 反应设置 | 三档：全部允许（可含自定义 emoji）/ 仅指定 emoji / 全部禁用；另可设每帖反应种类上限、付费 Star 反应开关 |
| 讨论组关联 | 频道关联一个超级群组作评论区；频道帖子自动转发并置顶到讨论组 |
| 频道私信/投稿 | 开启后用户可私信频道、投稿（可付费）；`can_manage_direct_messages` 管理，`can_post_messages` 批准投稿 |
| 群组贴纸包/emoji 包 | 超级群组可关联专属贴纸包，成员可用 |
| 话题模式 | 超级群组转论坛；General 话题可关闭/隐藏；话题无独立权限表 |

### 5.4 反垃圾与审核

| 设置 | 说明 |
|---|---|
| 激进反垃圾 | 成员数达门槛的超级群组可开启官方自动反垃圾（Aggressive Anti-Spam）；自动删垃圾消息，误杀可在管理员日志里举报恢复 |
| 举报垃圾 | 管理员可把某用户消息举报为垃圾（`can_manage_chat` 隐含） |
| 入群申请审核 | 申请列表含申请人资料与简介（bio）；可批准/拒绝；Bot 可在 5 分钟窗口内私聊申请人核实 |

---

## 6. 邀请链接权限模型

邀请链接是独立的授权对象，不是聊天的一个字符串属性（官方事实）：

| 属性 | 说明 |
|---|---|
| 主链接（primary） | 每位管理员各有自己的主链接；重新生成即吊销旧主链接；主链接无名称/过期/人数上限 |
| 附加链接 | 可命名（0–32 字符）、设过期时间、设同时在群人数上限（1–99999） |
| 需审批链接 | `creates_join_request=true` 时点链接只产生入群申请；此时不能设人数上限 |
| 订阅链接 | 频道专用：付 Stars 按月订阅（周期固定 30 天，1–10000 Stars）；到期未续费自动移出 |
| 创建者归属 | 链接记录创建管理员；他人链接在 Bot API 里只显示截断形式，Bot 只能用自己生成的链接 |
| 用量统计 | 已加入人数、待审批数、订阅过期人数，管理员可查每个链接拉了谁进来 |
| 吊销 | 吊销后链接失效，已入群者不受影响 |

谁能管链接：`can_invite_users`。复刻要点：链接要建表（id、chat_id、creator_id、name、expire_at、member_limit、creates_join_request、subscription_pricing、revoked、usage 计数），不要只存一个 invite_code 字段（复刻建议）。

---

## 7. 管理员日志（Recent Actions）

- 超级群组与频道都有管理员日志，记录最近的管理动作；客户端展示窗口为最近 48 小时（官方 FAQ 口径）。
- 任何管理员（含只有 `other`/`can_manage_chat` 的）都能看；普通成员看不到。
- 可按事件类型与管理员过滤，可关键词搜索。
- 过滤器 20 类：`join / leave / invite / ban / unban / kick / unkick / promote / demote / info / settings / pinned / edit / delete / group_call / invites / send / forums / sub_extend / edit_rank`。
- 事件本身记录操作者、时间、动作及前后值（如改标题的旧值/新值、提拔前后的完整权利开关组、被删消息原文）。

复刻要点：日志事件要存结构化前后值而非渲染好的文本；48 小时是展示策略，服务端保留期可更长，但要意识到 TG 把它定位为「近期动作」而非永久审计——若 EpoCanvas 需要长期审计，这是要主动偏离 TG 的地方（复刻建议）。

---

## 8. 账号隐私权限（TG 独有的一整层）

Discord 几乎没有这一层，TG 把它做成了完整的「隐私键 × 规则主体」矩阵。

### 8.1 14 个隐私键（官方事实，MTProto Layer 225）

| # | 隐私键 | 控制什么 |
|---|---|---|
| 1 | `StatusTimestamp` | 谁能看我的确切最后上线时间（互惠规则：我对谁隐藏且非 Premium，我也看不到对方的确切时间） |
| 2 | `ChatInvite` | 谁能把我拉进群组/频道 |
| 3 | `PhoneCall` | 谁能给我打语音/视频电话 |
| 4 | `PhoneP2P` | 通话时是否允许 P2P 直连（关掉走中继，防 IP 泄露） |
| 5 | `Forwards` | 转发我的消息时是否匿名（不显示来源账号） |
| 6 | `ProfilePhoto` | 谁能看我的头像 |
| 7 | `PhoneNumber` | 谁能看我的手机号 |
| 8 | `AddedByPhone` | 谁能通过手机号把我加为联系人 |
| 9 | `VoiceMessages` | 谁能给我发语音/圆视频消息（Premium 功能） |
| 10 | `About` | 谁能看我的简介 |
| 11 | `Birthday` | 谁能看我的生日 |
| 12 | `StarGiftsAutoSave` | 收到的礼物是否自动展示在主页 |
| 13 | `NoPaidMessages` | 付费私信开启时，谁可以免付费给我发消息（白名单） |
| 14 | `SavedMusic` | 谁能看我主页置顶的音乐 |

### 8.2 12 类规则主体（官方事实）

每个隐私键的值是一组规则的组合，主体包括：

```text
AllowAll / DisallowAll                    所有人
AllowContacts / DisallowContacts          我的联系人
AllowUsers[] / DisallowUsers[]            指定用户名单（例外）
AllowChatParticipants[]                   指定群组的成员
DisallowChatParticipants[]                排除指定群组的成员
AllowCloseFriends                         亲密好友名单（仅 Stories 等场景）
AllowPremium                              Premium 用户
AllowBots / DisallowBots                  Bot
```

客户端 UI 把它收敛成三档（所有人 / 我的联系人 / 无人）+ 「始终允许」名单 + 「始终禁止」名单；服务端存的是规则数组，单键规则总数上限 1000。复刻时存储层用规则数组，UI 做三档收敛（复刻建议）。

### 8.3 8 项全局隐私设置（官方事实）

| 字段 | 说明 |
|---|---|
| `archive_and_mute_new_noncontact_peers` | 非联系人新会话自动归档并静音 |
| `keep_archived_unmuted` | 已归档会话保持未静音状态 |
| `keep_archived_folders` | 归档文件夹保持显示 |
| `hide_read_marks` | 隐藏已读标记（Premium） |
| `new_noncontact_peers_require_premium` | 非联系人必须 Premium 才能私聊我 |
| `noncontact_peers_paid_stars` | 非联系人私聊我需付的 Stars 数 |
| `display_gifts_button` | 是否显示送礼按钮 |
| `disallowed_gifts` | 拒绝接收的礼物类型 |

### 8.4 封锁与联系人例外

- 封锁用户：对方不能私聊、不能看我的在线状态与头像更新；封锁名单独立于隐私键。
- 封锁匿名管理员：可封锁某超级群组的匿名管理员身份，之后收不到其以群名义发的讨论回复。
- Stories 隐私：每条故事可单独设可见范围（所有人/联系人/亲密好友/指定名单），并可单独禁止某些人看我的故事（`blocked_my_stories_from`）。
- 内容保护（私聊）：可对单个私聊开启禁止转发/复制/截图，需对方确认流程。

---

## 9. Bot 权限体系

### 9.1 Bot 在聊天中的身份

Bot 是普通成员的一种：进群默认是普通成员，受默认成员权限约束；被提拔为管理员后按管理员权利开关组行事，与真人管理员无区别。Bot 不能成为 Owner。

### 9.2 Bot 自身设置（BotFather / `setMySettings`，官方事实）

| 设置 | 说明 |
|---|---|
| Privacy Mode（默认开） | 群内只收到：明确 @ 它的指令、它最后发言时的通用指令、经它发送的内联消息、对它消息的回复；服务消息、私聊、所在频道消息不受此限。关闭后收到全部群消息（需重新拉进群生效）。Bot 管理员永远收到全部消息 |
| 能否被拉进群 | `can_join_groups`；关掉则只能私聊 |
| 内联模式 | 能否被 @ 内联调用；可要求附带位置 |
| 建议管理员权利 | Bot 可预设两套建议权利（群组版/频道版），用户拉它当管理员时以此为可编辑默认值；深链里带的权利优先于预设 |
| 指令作用域 | 指令菜单可按作用域设置：默认 / 私聊 / 群组 / 群管理员 / 指定聊天 / 指定聊天管理员 / 指定用户 |
| Bot-to-Bot 通信 | 默认 Bot 互不可见；开启后可收到其他 Bot 的指令/回复，管理员或关 Privacy 时可收到全部 Bot 消息 |
| Guest Mode | Bot 可被以用户名在任意非保密聊天里召唤，即使不是成员（内容保护群除外） |
| 私聊话题模式 | Bot 私聊可开论坛式话题，可控制用户能否自建话题 |

### 9.3 Business Bot 权利（14 项，官方事实）

用户把 Bot 连接到自己的 Business 账号时，逐项授权：

| 字段 | 说明 |
|---|---|
| `can_reply` | 在近 24 小时有来信的私聊里发送/编辑消息 |
| `can_read_messages` | 把私聊标为已读 |
| `can_delete_sent_messages` | 删除 Bot 自己发的消息 |
| `can_delete_all_messages` | 删除托管聊天里的全部私聊消息 |
| `can_edit_name` | 改 Business 账号姓名 |
| `can_edit_bio` | 改简介 |
| `can_edit_profile_photo` | 改头像 |
| `can_edit_username` | 改用户名 |
| `can_change_gift_settings` | 改礼物隐私设置 |
| `can_view_gifts_and_stars` | 查看礼物与 Stars 余额 |
| `can_convert_gifts_to_stars` | 把礼物兑换成 Stars |
| `can_transfer_and_upgrade_gifts` | 转让/升级礼物 |
| `can_transfer_stars` | 把 Stars 转到 Bot 自己账号 |
| `can_manage_stories` | 以 Business 账号名义发/改/删故事 |

这是 TG 里最接近 OAuth scope 的设计：连接可随时停用，权利变更通过更新推送给 Bot。

### 9.4 以频道身份发言与封禁发送者聊天

- 用户可以以自己拥有的频道身份在群里发言（send_as）；匿名管理员默认以群组身份发言。
- 管理员可封禁某个「发送者聊天」：被封后其所有者不能再以任何自己拥有的频道身份在该群发言（防马甲频道刷屏）。

---

## 10. 语音/视频聊天与直播权限

| 能力 | 规则 |
|---|---|
| 创建/管理 | 需 `can_manage_video_chats`（`manage_call`） |
| 新参与者默认静音 | 管理员可开 `join_muted`，只有管理员能解除新参与者静音 |
| 强制静音 | 管理员可强制静音非管理员，被静音者不能自解（`muted` 且无 `can_self_unmute`）；自己静音则可自解 |
| 视频/屏幕共享 | 受同时开视频人数上限约束；管理员可控制谁能开 |
| 聊天消息 | 通话内文字消息可整体开关，可设付费发送 |
| 录制 | 管理员可录制并保存到 Saved Messages |
| 直播（频道） | 频道直播同理；RTMP 推流接入 |
| 参与者可见性 | 频道直播可隐藏静音听众名单 |

---

## 11. API 与服务端实现规格

### 11.1 关键方法语义（官方事实）

| 操作 | MTProto | Bot API | 权限要求 |
|---|---|---|---|
| 改管理员权利 | `channels.editAdmin`（带 rank） | `promoteChatMember`（全 false = 降级） | Owner，或有 `can_promote_members` 且目标在自己提拔链内、授予不超自己 |
| 基本群组设管理员 | `messages.editChatAdmin`（二值） | — | Owner/管理员 |
| 限制/封禁成员 | `channels.editBanned` | `restrictChatMember` / `banChatMember` | `can_restrict_members` |
| 解封 | 同上（清 view_messages） | `unbanChatMember` | `can_restrict_members` |
| 设默认成员权限 | `messages.editChatDefaultBannedRights` | `setChatPermissions` | `can_restrict_members`；默认权限不能禁 view_messages |
| 转让所有权 | `messages.editChatCreator` | — | Owner + 两步验证密码 |
| 邀请链接 CRUD | `messages.exportChatInvite` 等 | `createChatInviteLink` 等 | `can_invite_users` |
| 管理员日志 | `channels.getAdminLog` | —（Bot 无此接口） | 任一管理员 |
| 隐私键读写 | `account.getPrivacy` / `account.setPrivacy` | — | 本人 |
| 全局隐私 | `account.get/setGlobalPrivacySettings` | — | 本人 |

### 11.2 服务端校验顺序（推导，复刻建议照此实现）

```text
1. 操作者身份与会话有效性
2. 聊天存在且操作者是成员（或有公开访问权）
3. 操作者状态：Owner / Admin / Member / Restricted / Banned
4. 对应权利开关（管理员权利或成员权限）
5. 目标层级检查：不能动 Owner；管理员只能动自己提拔链内的人；不能授予超自己子集的权利
6. 聊天级策略：慢速模式计时、付费余额、反应白名单、话题关闭、内容保护
7. 账号级隐私：目标用户的隐私键（私聊/邀请/致电类操作）
8. 执行 + 写管理员日志 + 推送成员状态变更更新（old/new 对照）
```

### 11.3 实时一致性

- 成员状态变更以「旧状态 → 新状态」成对推送（Bot API `ChatMemberUpdated`，含通过哪条邀请链接加入、是否经审批）。
- 隐私变更推送到本人所有已登录会话。
- 权限被收回时，客户端应立即隐藏对应入口，但服务端校验才是准绳（复刻建议）。

---

## 12. 推荐模板（复刻建议，非 TG 官方默认）

### 12.1 公开社区超级群组

- 默认成员权限：可发文字/媒体/贴纸/投票/反应/邀请；关改群信息、置顶（公开群本就忽略）、创建话题。
- 慢速模式 10 秒；批准新成员开；激进反垃圾开（达门槛后）。
- 管理员分工：版主 = 删消息 + 封禁限制；活动运营 = 置顶 + 话题 + 邀请链接；其余权利不给。

### 12.2 公告型频道 + 讨论组

- 频道管理员：主编 = 发帖 + 编辑他人 + 删消息；投稿审核 = 发帖 + 管私信；不要给改信息与加管理员。
- 讨论组默认权限关媒体与链接预览，只留文字与反应。

### 12.3 私密工作群组

- 私密 + 邀请链接设过期与人数上限 + 需审批。
- 默认成员权限全开（含改信息、置顶、创建话题），靠成员例外处理个别人。
- 内容保护由 Owner 开启。

---

## 13. 与 EpoCanvas 的映射注意事项（复刻建议）

1. **不要把 TG 模型与 Discord 模型叠加成双引擎**。TG 是「每聊天一份名单 + 例外」，Discord 是「角色 + 覆写」。若 EpoCanvas 两者都要学，建议以 TG 的成员状态机为底（Creator/Admin/Member/Restricted/Banned 五态清晰），角色只作「权利模板」批量套用，不做实时叠加计算——否则会出现两套语义互相打架。
2. **信任轴独立**：EpoCanvas 规格要求独立信任轴、无综合安全分。TG 的管理员权利是纯授权开关，不含信任评分，这一点可直接借用；但 TG 的「匿名管理员」「以频道身份发言」与 EpoCanvas 的身份/同意语义冲突，引入前需单独决策。
3. **uncertain ≠ failed**：TG 的限制到期、解封不回群、7 天继任等都是明确状态机，没有「不确定」态；EpoCanvas 的发送不确定语义不要套 TG 的处置模型。
4. **隐私键矩阵值得整层借用**：14 键 × 主体规则与 EpoCanvas 的同意/披露语义天然契合；但 TG 隐私是服务端可见的，EpoCanvas 若走端到端加密，隐私规则的执行点要重新设计（服务端执行 vs 客户端执行）。
5. **管理员日志保留期**：TG 只展示 48 小时；EpoCanvas 若作安全产品，建议保留更久并防篡改，这是主动偏离 TG 的点，要写进规格。
6. **到期时间怪癖**（<30 秒或 >366 天 = 永久）是 TG 历史包袱，新系统建议用显式 `permanent` 布尔 + `until_date`，不要照抄怪癖，除非要做协议兼容。

---

## 14. 验收测试矩阵（复刻建议）

| # | 场景 | 预期 |
|---|---|---|
| 1 | 默认权限关媒体，普通成员发图 | 拒绝；管理员发图成功 |
| 2 | 成员例外放宽：默认关媒体，例外成员开媒体 | 例外成员可发图，其他人不可 |
| 3 | 限制到期 1 小时 | 到期自动恢复，无需人工解除 |
| 4 | 限制设 400 天 | 按 TG 语义变永久（若决定不照抄怪癖，此条改为按 400 天到期） |
| 5 | 管理员 A 提拔 B，B 试图给 C 超过 B 的权利 | 拒绝 |
| 6 | 管理员 B 试图降级 Owner 提拔的管理员 D | 拒绝 |
| 7 | 匿名管理员发言 | 显示群组名义，不出现在成员名单 |
| 8 | 封禁后用邀请链接加入 | 拒绝；解封后可用链接加入但不自动回群 |
| 9 | 慢速模式 60 秒内连发两条 | 第二条被拒并显示倒计时；管理员不受限 |
| 10 | 需审批链接入群 | 产生申请，批准前不是成员 |
| 11 | 订阅链接到期未续费 | 自动移出 |
| 12 | 公开超级群组成员改群名 | 拒绝（can_change_info 被忽略） |
| 13 | 关闭话题里普通成员发言 | 拒绝；话题创建者与话题管理员可发言 |
| 14 | 隐私键：手机号设为「联系人 + 例外禁止某人」 | 该人即使是联系人也看不到 |
| 15 | Bot Privacy Mode 开时群内普通消息 | Bot 收不到；@ 指令能收到；提为管理员后全收到 |
| 16 | Owner 离开超级群组 | 7 天后继任者成为 Owner；期间 Owner 回来取消 |
| 17 | 内容保护开启后转发消息 | 拒绝 |
| 18 | 以频道身份发言后该频道被封禁发送者 | 其所有者不能再以任何自有频道发言 |

---

## 15. 一手来源

- Admin, banned, default rights — https://core.telegram.org/api/rights
- chatAdminRights 构造器 — https://core.telegram.org/constructor/chatAdminRights
- chatBannedRights 构造器 — https://core.telegram.org/constructor/chatBannedRights
- Telegram Bot API（10.5）— https://core.telegram.org/bots/api
- Privacy settings — https://core.telegram.org/api/privacy
- InputPrivacyKey — https://core.telegram.org/type/InputPrivacyKey
- Channels, supergroups, gigagroups and basic groups — https://core.telegram.org/api/channel
- Invite links — https://core.telegram.org/api/invites
- Admin log / Recent Actions — https://core.telegram.org/api/recent-actions
- Native antispam system — https://core.telegram.org/api/antispam
- Message reactions — https://core.telegram.org/api/reactions
- Content protection — https://core.telegram.org/api/content-protection
- Forum topics — https://core.telegram.org/api/forum
- Group calls — https://core.telegram.org/api/group-calls
- Telegram Bot Features — https://core.telegram.org/bots/features
- Bots FAQ — https://core.telegram.org/bots/faq
