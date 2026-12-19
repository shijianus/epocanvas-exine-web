# Discord 权限设置完整复刻规格

> 用途：把 Discord（下称 DC）服务器权限体系整理成可直接交给产品、设计、前端、后端与测试复刻的一手资料规格。  
> 核查日期：2026-12-18（Asia/Taipei）。  
> 一手来源：Discord 官方 Developer Documentation 与 Discord Help Center；来源清单见文末。  
> 范围：服务器（Guild）角色、频道/分类权限覆写、成员处置、服务器安全设置、AutoMod、应用/Bot/Webhook/指令权限、审计日志，以及复刻时的数据模型、计算算法、UI 结构和验收用例。  
> 边界：本文不复刻 Discord 的商标、视觉资产或专有文案；权限名称、代码、位值与行为语义按官方公开资料整理。未登入私人服务器逐画面截图，因此个别客户端分组、实验功能与文案可能随版本、地区、服务器类型而变化；凡属推导或建议，均明确标注，不与官方事实混写。

---

## 0. 先说结论：DC 权限不是“管理员/成员”二分，而是一套可叠加的授权引擎

DC 的核心不是给人贴一个等级，而是五件事同时成立：

1. **角色是权限容器**：一个成员可同时拥有多个角色；服务器层权限取所有角色的并集。
2. **频道可覆写**：同一角色在不同频道可以被允许、拒绝或继承；还可以对单个成员做例外覆写。
3. **层级限制“能管谁”**：角色排序不决定频道权限胜负，但决定能否编辑/指派角色、踢人、封禁、改昵称等管理动作。
4. **管理员是绕过开关**：`ADMINISTRATOR` 不是“权限很多”，而是拥有全部权限并绕过频道覆写；服务器拥有者更在体系之外。
5. **权限之外还有状态门**：验证等级、规则筛选、Timeout、AutoMod、慢速模式、年龄限制、应用指令覆写等，会在权限位之外再改变实际可执行动作。

复刻时必须把下面四层分开实现，不能只做一个 `is_admin` 布尔值：

| 层 | 回答的问题 | 典型对象 |
|---|---|---|
| 基础授权 | 这个成员在服务器默认能做什么？ | `@everyone` + 成员所有角色 |
| 资源覆写 | 在这个分类/频道里，例外是什么？ | 角色覆写、成员覆写 |
| 管理层级 | 他能对谁、哪个角色执行管理动作？ | 最高角色位置、拥有者、管理员 |
| 状态与策略门 | 即使有权限，现在是否被暂时/条件性禁止？ | Timeout、待审核、验证等级、AutoMod、慢速模式、2FA 要求 |

---

## 1. 术语与对象模型

### 1.1 术语对照

| Discord 术语 | 中文建议 | 说明 |
|---|---|---|
| Guild / Server | 服务器 / 社群空间 | API 称 Guild，客户端称 Server；是角色与频道的主要隔离边界 |
| Role | 角色 / 身分组 | 权限、颜色、排序、是否单独显示、是否可提及的集合 |
| `@everyone` | 全体成员基础角色 | 每位成员隐含拥有；其 ID 与服务器 ID 相同；不可删除 |
| Member | 服务器成员 | 用户在某服务器中的成员记录，不等于全局用户账号 |
| Category | 频道分类 | 组织频道；本身也可带权限覆写，子频道可与分类同步 |
| Channel | 频道 | 文字、公告、论坛、媒体、语音、舞台等 |
| Thread / Post | 讨论串 / 帖子 | 继承父频道权限，但发送消息有单独权限 |
| Permission Overwrite | 权限覆写 | 对某频道内某角色或某成员的 allow/deny 例外 |
| Hoist | 单独显示 | 在成员列表中把该角色成员单独成组 |
| Mentionable | 可被提及 | 是否允许一般成员用 `@角色` 通知该角色 |
| Managed Role | 受管理角色 | 由 Bot、集成、订阅、关联账号等系统维护的角色 |
| Timeout | 禁言 / 暂时限制沟通 | 暂时失去绝大多数沟通权限 |
| Audit Log | 审计日志 | 管理动作记录 |
| AutoMod | 自动审核 | 按规则拦截、告警、Timeout 或隔离 |
| Integration / App | 集成 / 应用 | Bot、指令、Webhook、外部服务连接等 |
| Stage Moderator | 舞台主持/版主 | 舞台频道中的主持角色语义；不是独立的全局权限位 |

### 1.2 核心实体

#### Server / Guild

至少需要：

```text
id
owner_id
name
icon / banner / description
verification_level
explicit_content_filter
mfa_level                    # 是否要求管理动作使用 2FA
default_message_notifications
system_channel_id / rules_channel_id / public_updates_channel_id / safety_alerts_channel_id
features[]                   # COMMUNITY、DISCOVERABLE、INVITES_DISABLED 等
afk_channel_id / afk_timeout
premium_tier
nsfw_level
incidents_data               # 暂停邀请、暂停 DM 等安全动作状态
```

#### Role

官方 Role 对象字段：

| 字段 | 类型 | 复刻说明 |
|---|---|---|
| `id` | snowflake/string | 角色 ID；`@everyone` 的 ID 等于服务器 ID |
| `name` | string | 最长 100 字符（API 创建/修改约束） |
| `colors.primary_color` | integer | 主色；0 表示无颜色，不参与成员最终颜色计算 |
| `colors.secondary_color` | integer? | 渐变第二色；需服务器具备 Enhanced Role Colors 功能 |
| `colors.tertiary_color` | integer? | 全息样式第三色；官方 API 对全息色有固定值约束 |
| `hoist` | boolean | 是否在成员列表单独成组 |
| `icon` | string? | 角色图标；需服务器具备 Role Icons 功能 |
| `unicode_emoji` | string? | 用标准 emoji 作角色图标 |
| `position` | integer | 层级位置；数值越大越高；同位置按 ID 排序 |
| `permissions` | string | 权限位集，序列化为十进制字符串，必须用 BigInt 处理 |
| `managed` | boolean | 是否由集成管理 |
| `mentionable` | boolean | 是否可被一般成员提及 |
| `tags` | object? | Bot、集成、Booster、订阅、关联角色等来源标记 |
| `flags` | integer | 例如 `IN_PROMPT = 1 << 0`，表示可在入群引导问题中被选择 |

角色标签 `tags` 的官方类型：

| 标签 | 含义 |
|---|---|
| `bot_id` | 该角色属于某个 Bot |
| `integration_id` | 该角色属于某个集成 |
| `premium_subscriber` | 服务器 Booster 角色 |
| `subscription_listing_id` | 角色订阅商品/列表 |
| `available_for_purchase` | 可购买角色 |
| `guild_connections` | 关联账号/Linked Role |

#### Member

至少需要：

```text
guild_id
user_id
nick
avatar / banner        # 服务器内资料
roles[]                # 不含 @everyone，计算时再加入
joined_at
premium_since          # 开始 Boost 的时间
deaf / mute            # 服务器语音状态
flags
pending                # 是否尚未通过成员筛选/规则同意
communication_disabled_until  # Timeout 到期时间
```

#### Channel / Category

与权限直接相关的字段：

```text
id
guild_id
type
parent_id              # 子频道指向分类；讨论串指向父频道
position
name
topic
nsfw
permission_overwrites[]
rate_limit_per_user    # 慢速模式秒数，0–21600
user_limit             # 语音人数上限
bitrate
rtc_region
video_quality_mode
default_auto_archive_duration
default_thread_rate_limit_per_user
available_tags[] / applied_tags[]   # 论坛/媒体
flags
```

官方频道类型：

| 类型 | ID | 权限语义 |
|---|---:|---|
| `GUILD_TEXT` | 0 | 文字频道 |
| `DM` | 1 | 私聊，不使用服务器角色体系 |
| `GUILD_VOICE` | 2 | 语音频道，同时可有文字聊天 |
| `GROUP_DM` | 3 | 群组私聊，不使用服务器角色体系 |
| `GUILD_CATEGORY` | 4 | 分类，最多容纳 50 个频道 |
| `GUILD_ANNOUNCEMENT` | 5 | 公告频道，可被其他服务器关注/转发 |
| `ANNOUNCEMENT_THREAD` | 10 | 公告讨论串 |
| `PUBLIC_THREAD` | 11 | 公开讨论串 |
| `PRIVATE_THREAD` | 12 | 私密讨论串；被邀请者及有 `MANAGE_THREADS` 者可见 |
| `GUILD_STAGE_VOICE` | 13 | 舞台语音频道 |
| `GUILD_DIRECTORY` | 14 | Hub 目录频道 |
| `GUILD_FORUM` | 15 | 论坛频道，只能容纳帖子/讨论串 |
| `GUILD_MEDIA` | 16 | 媒体频道，只能容纳帖子/讨论串 |

#### Permission Overwrite

```json
{
  "id": "role_or_member_id",
  "type": 0,
  "allow": "1024",
  "deny": "2048"
}
```

- `type = 0`：角色覆写。
- `type = 1`：成员覆写。
- `allow`、`deny` 都是权限位集字符串。
- 同一权限位不应同时出现在 allow 与 deny；UI 的三态必须保证互斥。
- 某权限既不在 allow 也不在 deny，就是“继承/中性”，不是拒绝。

---

## 2. 权限计算：必须逐字复刻的规则

### 2.1 位集存储

- 每项权限占一个 bit。
- 角色权限、覆写 allow/deny、Bot 请求权限、指令默认成员权限都使用位集。
- API v8+ 一律把权限序列化为字符串；实现时使用 64 位整数或 BigInt，禁止用 JavaScript 普通 `Number` 做位运算。
- 当前官方表共有 **52 项权限**，bit 0–52，其中 **bit 47 未分配**。
- 52 项全开的值为：

```text
8866461766385663
0x1F7FFFFFFFFFFF
```

注意：全开值不是 `2^53 - 1`，因为 bit 47 是空缺。

### 2.2 服务器基础权限

成员在服务器层的基础权限：

```text
base = permissions(@everyone) OR permissions(role_1) OR permissions(role_2) OR ...
```

关键语义：

- 多角色是**并集**，不是覆盖。
- 服务器层没有“拒绝”开关；只要任一角色授予，成员就拥有。
- 想收回某权限，只能从所有授予它的角色中移除，或在具体频道用覆写拒绝。
- 角色位置高低不影响基础权限并集，也不影响频道覆写胜负。

### 2.3 频道覆写顺序

官方顺序如下，后一步覆盖前一步：

1. 应用 `@everyone` 的服务器基础权限。
2. 应用成员所有角色的服务器基础权限。
3. 应用频道对 `@everyone` 的 deny。
4. 应用频道对 `@everyone` 的 allow。
5. 合并成员所有角色在该频道的 deny 并应用。
6. 合并成员所有角色在该频道的 allow 并应用。
7. 应用成员个人覆写的 deny。
8. 应用成员个人覆写的 allow。

由此得到三个最容易做错的结论：

- **同一层多个角色冲突时，allow 胜过 deny**。因为先处理全部角色 deny，再处理全部角色 allow。
- **成员个人覆写最强**，可以推翻角色覆写。
- **角色排序不参与频道权限冲突裁决**。低位角色的 allow 也能推翻高位角色的 deny。

伪代码：

```ts
function computeChannelPermissions(member, guild, channel): bigint {
  if (guild.owner_id === member.user_id) return ALL_PERMISSIONS;

  let permissions = rolePermissions(guild.everyoneRole);
  for (const role of member.roles) permissions |= role.permissions;

  if ((permissions & ADMINISTRATOR) !== 0n) return ALL_PERMISSIONS;

  const everyoneOverwrite = findOverwrite(channel, guild.id, ROLE);
  if (everyoneOverwrite) {
    permissions &= ~everyoneOverwrite.deny;
    permissions |= everyoneOverwrite.allow;
  }

  let roleAllow = 0n;
  let roleDeny = 0n;
  for (const role of member.roles) {
    const overwrite = findOverwrite(channel, role.id, ROLE);
    if (!overwrite) continue;
    roleAllow |= overwrite.allow;
    roleDeny |= overwrite.deny;
  }
  permissions &= ~roleDeny;
  permissions |= roleAllow;

  const memberOverwrite = findOverwrite(channel, member.user_id, MEMBER);
  if (memberOverwrite) {
    permissions &= ~memberOverwrite.deny;
    permissions |= memberOverwrite.allow;
  }

  return permissions;
}
```

### 2.4 拥有者与管理员

- 服务器拥有者拥有全部权限。
- 任一角色带 `ADMINISTRATOR`，成员即拥有全部权限，并绕过所有频道覆写。
- 因此，私密频道对管理员并不私密；UI 若做“私密频道”提示，必须明示管理员仍可进入。
- 管理员不能被 Timeout；拥有者也不能被 Timeout。
- 管理员仍受“谁是拥有者、谁能转移所有权、删除服务器”等拥有者专属边界约束，不能把管理员等同拥有者。

### 2.5 隐含权限与依赖

权限位算出来，不等于每个动作都能执行。官方明确的隐含规则：

| 条件 | 实际效果 |
|---|---|
| 无 `VIEW_CHANNEL` | 该频道其他权限基本被忽略；成员看不到频道，也不能靠其他权限绕过 |
| 无 `SEND_MESSAGES` | `MENTION_EVERYONE`、`SEND_TTS_MESSAGES`、`ATTACH_FILES`、`EMBED_LINKS` 一并失效 |
| 语音/舞台无 `CONNECT` | 其他语音权限通常失效，包括在该频道行使 `MANAGE_CHANNELS` |
| 已在语音频道内但无 `CONNECT` | 例外：若有 `SET_VOICE_CHANNEL_STATUS`，仍可设置当前语音频道状态 |
| 讨论串 | 继承父频道权限，但 `SEND_MESSAGES` 不继承；必须有 `SEND_MESSAGES_IN_THREADS` |
| 看讨论串 | 必须先有父频道 `VIEW_CHANNEL`；被提及或被加入讨论串也不能绕过 |
| 私密讨论串 | 只有被邀请/加入者与有 `MANAGE_THREADS` 者可见 |
| 分类可见性 | 任一子频道可见，分类即显示；没有可见子频道时分类不显示 |

复刻建议：服务端每次执行动作时做“有效权限 + 动作前置条件”双重校验，前端隐藏按钮只是体验优化，不能作为安全边界。

### 2.6 Timeout、待审核与验证状态

#### Timeout

- 被 Timeout 的成员暂时只保留 `VIEW_CHANNEL` 与 `READ_MESSAGE_HISTORY` 的沟通相关能力。
- 不能在文字/讨论串发送或反应，不能在语音/舞台说话。
- 拥有者与管理员豁免。
- API 设置的 Timeout 最长到未来 28 天；设为 `null` 解除。
- AutoMod 的 Timeout 动作最长 2,419,200 秒，即 4 周。

#### 成员筛选 / 规则同意

- 开启 Membership Screening / Rules Screening 后，新成员在同意规则前处于 `pending`。
- Pending 成员不能正常发言、反应或私聊服务器成员。
- 管理员可在成员页手动验证以绕过该要求。

#### 验证等级

验证等级是“能否开始发言”的门，不是角色权限位：

| 值 | 等级 | 要求 |
|---:|---|---|
| 0 | None | 无限制 |
| 1 | Low | 账号邮箱已验证 |
| 2 | Medium | 邮箱已验证且账号注册超过 5 分钟 |
| 3 | High | 满足 Medium 且加入本服务器超过 10 分钟 |
| 4 | Highest / Very High | 满足 High 且手机号已验证 |

已验证手机号可满足其他验证要求。复刻时应在发送动作处统一检查，并给出明确的未满足原因与预计可发言时间。


---

## 3. 全部 52 项权限清单

### 3.1 读表说明

- **代码**：官方 API 权限名，复刻时建议原样保留，避免与资料、日志、Bot 生态脱节。
- **客户端名**：Discord 客户端常见英文名；个别名称会随版本调整。
- **频道覆写**：`T` = 文字/公告/论坛/媒体，`V` = 语音，`S` = 舞台；“服务器”表示不能在频道层覆写，只能由角色授予。
- **2FA***：官方表以星号标记的权限。若服务器开启“管理动作要求 2FA”，使用这些权限时还受 2FA 策略约束；官方脚注特别指出拥有者账号需启用双重验证。复刻时不要只在 UI 上标星，必须在服务端执行策略。
- **风险**：本文为复刻与安全评审补充的分级，不是 Discord 官方字段。

### 3.2 通用服务器权限（General Server Permissions）

| Bit | 代码 | 客户端名 / 中文 | 十进制值 | 频道覆写 | 2FA* | 实际能力与复刻要点 | 风险 |
|---:|---|---|---:|---|---|---|---|
| 10 | `VIEW_CHANNEL` | View Channels / 查看频道 | 1024 | T、V、S |  | 查看频道；文字频道可读消息，语音频道可看见并进入的前提。频道层通常显示为单数 View Channel。无此权限时其他频道权限基本失效 | 中 |
| 4 | `MANAGE_CHANNELS` | Manage Channels / 管理频道 | 16 | T、V、S | 是 | 创建、编辑、删除频道与分类，调整名称、主题、慢速模式、人数、码率等。频道覆写只影响该频道的管理范围 | 高 |
| 28 | `MANAGE_ROLES` | Manage Roles / 管理角色；频道层称 Manage Permissions / 管理权限 | 268435456 | T、V、S | 是 | 创建、编辑、删除、排序、指派低于自身最高角色的角色；也用于编辑频道权限覆写。不能授予自己没有的权限 | 极高 |
| 43 | `CREATE_GUILD_EXPRESSIONS` | Create Expressions / 创建表情与声音 | 8796093022208 | 服务器 |  | 创建自定义 emoji、贴纸、Soundboard 声音，并编辑/删除自己创建的项目 | 中 |
| 30 | `MANAGE_GUILD_EXPRESSIONS` | Manage Expressions / 管理表情与声音 | 1073741824 | 服务器 | 是 | 编辑/删除所有人创建的 emoji、贴纸、Soundboard 声音 | 高 |
| 7 | `VIEW_AUDIT_LOG` | View Audit Log / 查看审计日志 | 128 | 服务器 |  | 查看服务器管理动作记录；也可用于查看封禁列表 | 中 |
| 19 | `VIEW_GUILD_INSIGHTS` | View Server Insights / 查看服务器洞察 | 524288 | 服务器 |  | 查看社区服务器洞察/分析数据 | 中 |
| 41 | `VIEW_CREATOR_MONETIZATION_ANALYTICS` | View Server Subscription Insights / 查看订阅洞察 | 2199023255552 | 服务器 | 是 | 查看角色订阅/创作者变现分析 | 高 |
| 29 | `MANAGE_WEBHOOKS` | Manage Webhooks / 管理 Webhook | 536870912 | T、V、S | 是 | 创建、编辑、删除 Webhook；Webhook 可用自定义名称/头像发消息，泄露 URL 等同泄露发言凭据 | 极高 |
| 5 | `MANAGE_GUILD` | Manage Server / 管理服务器 | 32 | 服务器 | 是 | 修改服务器设置、邀请、安全、AutoMod、集成等；加入 Bot/应用通常需要此权限；批量封禁还需与 `BAN_MEMBERS` 同时具备 | 极高 |

### 3.3 成员权限（Membership Permissions）

| Bit | 代码 | 客户端名 / 中文 | 十进制值 | 频道覆写 | 2FA* | 实际能力与复刻要点 | 风险 |
|---:|---|---|---:|---|---|---|---|
| 0 | `CREATE_INSTANT_INVITE` | Create Invite / 创建邀请 | 1 | T、V、S |  | 为服务器/频道创建邀请链接。邀请可带过期、次数、临时成员、指定角色等参数；指定角色时还需 `MANAGE_ROLES` 且不能越权 | 高 |
| 26 | `CHANGE_NICKNAME` | Change Nickname / 修改自己的昵称 | 67108864 | 服务器 |  | 修改自己在本服务器的昵称 | 低 |
| 27 | `MANAGE_NICKNAMES` | Manage Nicknames / 管理昵称 | 134217728 | 服务器 |  | 修改其他成员昵称；仍受角色层级限制 | 中 |
| 1 | `KICK_MEMBERS` | Kick Members / 踢出成员 | 2 | 服务器 | 是 | 把成员移出服务器；对方可凭新邀请再加入。只能处理最高角色低于自己的成员 | 高 |
| 2 | `BAN_MEMBERS` | Ban Members / 封禁成员 | 4 | 服务器 | 是 | 封禁成员并可删除其最近最多 7 天消息；解封也需此权限。只能处理最高角色低于自己的成员 | 高 |
| 40 | `MODERATE_MEMBERS` | Timeout Members / 禁言成员 | 1099511627776 | 服务器 |  | 对成员设置/解除 Timeout；管理员与拥有者不可被 Timeout。AutoMod 使用 Timeout 动作时也需要此权限 | 高 |

### 3.4 文字频道权限（Text Channel Permissions）

| Bit | 代码 | 客户端名 / 中文 | 十进制值 | 频道覆写 | 2FA* | 实际能力与复刻要点 | 风险 |
|---:|---|---|---:|---|---|---|---|
| 11 | `SEND_MESSAGES` | Send Messages / 发送消息 | 2048 | T、V、S |  | 在频道发送消息；在论坛中可创建帖子/讨论串，但不等于能在讨论串内发言 | 中 |
| 38 | `SEND_MESSAGES_IN_THREADS` | Send Messages in Threads / 在讨论串发言 | 274877906944 | T |  | 在父频道下的讨论串/帖子内发送消息 | 中 |
| 35 | `CREATE_PUBLIC_THREADS` | Create Public Threads / 创建公开讨论串 | 34359738368 | T |  | 创建公开及公告讨论串 | 中 |
| 36 | `CREATE_PRIVATE_THREADS` | Create Private Threads / 创建私密讨论串 | 68719476736 | T |  | 创建仅受邀者可见的讨论串 | 中 |
| 14 | `EMBED_LINKS` | Embed Links / 嵌入链接 | 16384 | T、V、S |  | 自己发送的链接可自动生成嵌入预览；无发送权限时失效 | 中 |
| 15 | `ATTACH_FILES` | Attach Files / 上传文件 | 32768 | T、V、S |  | 上传图片与文件；无发送权限时失效。复刻时应与文件类型、大小、病毒扫描策略分开 | 中 |
| 6 | `ADD_REACTIONS` | Add Reactions / 添加新反应 | 64 | T、V、S |  | 给消息添加新的 emoji 反应；关闭后仍可点击已有反应参与 | 低 |
| 18 | `USE_EXTERNAL_EMOJIS` | Use External Emoji / 使用外部 Emoji | 262144 | T、V、S |  | 使用其他服务器的自定义 emoji；客户端实际可用性还可能受 Nitro 等账号权益影响 | 低 |
| 37 | `USE_EXTERNAL_STICKERS` | Use External Stickers / 使用外部贴纸 | 137438953472 | T、V、S |  | 使用其他服务器的自定义贴纸；同样可能受账号权益影响 | 低 |
| 17 | `MENTION_EVERYONE` | Mention @everyone, @here, and All Roles / 提及全体与所有角色 | 131072 | T、V、S |  | 可用 `@everyone` 通知频道全体、`@here` 通知在线者，并可提及本来不可提及的角色 | 高 |
| 13 | `MANAGE_MESSAGES` | Manage Messages / 管理消息 | 8192 | T、V、S | 是 | 删除其他人的消息等消息管理动作；置顶已拆为独立权限，不能再假设它包含置顶 | 高 |
| 51 | `PIN_MESSAGES` | Pin Messages / 置顶消息 | 2251799813685248 | T |  | 置顶与取消置顶消息 | 中 |
| 52 | `BYPASS_SLOWMODE` | Bypass Slowmode / 绕过慢速模式 | 4503599627370496 | T、V、S |  | 不受频道慢速模式冷却限制。旧的管理类权限不再自动等同此权限，复刻时应独立建模 | 中 |
| 34 | `MANAGE_THREADS` | Manage Threads / 管理讨论串与帖子 | 17179869184 | T | 是 | 删除、归档、重命名、锁定讨论串，查看全部私密讨论串，管理论坛帖子与慢速模式等 | 高 |
| 16 | `READ_MESSAGE_HISTORY` | Read Message History / 读取消息历史 | 65536 | T、V、S |  | 查看加入频道前或较早的历史消息。关闭时通常只能看到进入后/近期内容，精确呈现由客户端与服务端共同决定 | 中 |
| 12 | `SEND_TTS_MESSAGES` | Send Text-to-Speech Messages / 发送语音朗读消息 | 4096 | T、V、S |  | 发送 `/tts` 消息；无发送权限时失效 | 中 |
| 31 | `USE_APPLICATION_COMMANDS` | Use Application Commands / 使用应用指令 | 2147483648 | T、V、S |  | 使用斜杠指令与右键菜单指令；还受应用/指令级权限覆写约束 | 中 |
| 46 | `SEND_VOICE_MESSAGES` | Send Voice Messages / 发送语音消息 | 70368744177664 | T、V、S |  | 发送语音消息 | 中 |
| 49 | `SEND_POLLS` | Create Polls / 创建投票 | 562949953421312 | T、V、S |  | 发送投票 | 低 |
| 50 | `USE_EXTERNAL_APPS` | Use External Apps / 使用外部应用 | 1125899906842624 | T、V、S |  | 允许用户自装应用在频道公开回复；关闭时仍可使用，但回复只对使用者可见（ephemeral）。不适用于同时已安装到服务器的应用 | 中 |

### 3.5 语音与舞台权限（Voice / Stage Permissions）

| Bit | 代码 | 客户端名 / 中文 | 十进制值 | 频道覆写 | 2FA* | 实际能力与复刻要点 | 风险 |
|---:|---|---|---:|---|---|---|---|
| 20 | `CONNECT` | Connect / 连接语音 | 1048576 | V、S |  | 加入语音/舞台频道。无此权限时其他语音权限通常失效 | 中 |
| 21 | `SPEAK` | Speak / 发言 | 2097152 | V |  | 在语音频道说话。舞台频道发言还受主持人邀请/上台状态约束 | 中 |
| 9 | `STREAM` | Video / Stream / 视频与直播 | 512 | V、S |  | 开摄像头或 Go Live 分享画面 | 中 |
| 39 | `USE_EMBEDDED_ACTIVITIES` | Use Activities / 使用活动 | 549755813888 | T、V |  | 使用带 Embedded 标记的应用活动 | 中 |
| 42 | `USE_SOUNDBOARD` | Use Soundboard / 使用音效板 | 4398046511104 | V |  | 在语音频道播放 Soundboard 声音 | 中 |
| 45 | `USE_EXTERNAL_SOUNDS` | Use External Sounds / 使用外部声音 | 35184372088832 | V |  | 使用其他服务器的 Soundboard 声音 | 低 |
| 25 | `USE_VAD` | Use Voice Activity / 使用语音活动检测 | 33554432 | V |  | 允许用语音活动检测发言；关闭时可要求按键说话 | 低 |
| 8 | `PRIORITY_SPEAKER` | Priority Speaker / 优先发言 | 256 | V |  | 使用优先发言，降低其他人音量以突出自己 | 中 |
| 22 | `MUTE_MEMBERS` | Mute Members / 服务器静音成员 | 4194304 | V、S |  | 把其他成员设为服务器静音 | 高 |
| 23 | `DEAFEN_MEMBERS` | Deafen Members / 服务器拒听成员 | 8388608 | V |  | 把其他成员设为服务器拒听 | 高 |
| 24 | `MOVE_MEMBERS` | Move Members / 移动成员 | 16777216 | V、S |  | 把成员移动到其他语音频道或断开语音；移动时还需能连接目标频道 | 高 |
| 32 | `REQUEST_TO_SPEAK` | Request to Speak / 申请上台发言 | 4294967296 | S |  | 在舞台频道申请发言 | 低 |
| 48 | `SET_VOICE_CHANNEL_STATUS` | Voice Channel Status / 设置语音频道状态 | 281474976710656 | V |  | 设置语音频道状态文字。若不在频道内，API 还要求 `MANAGE_CHANNELS` | 中 |
| 44 | `CREATE_EVENTS` | Create Events / 创建活动 | 17592186044416 | V、S |  | 创建预定活动，并编辑/删除自己创建的活动。非语音/舞台地点的活动需要服务器层权限 | 中 |
| 33 | `MANAGE_EVENTS` | Manage Events / 管理活动 | 8589934592 | V、S |  | 编辑/删除所有人创建的预定活动；可由服务器层或相关频道覆写授予 | 高 |

### 3.6 高级权限（Advanced Permissions）

| Bit | 代码 | 客户端名 / 中文 | 十进制值 | 频道覆写 | 2FA* | 实际能力与复刻要点 | 风险 |
|---:|---|---|---:|---|---|---|---|
| 3 | `ADMINISTRATOR` | Administrator / 管理员 | 8 | 服务器 | 是 | 拥有全部权限并绕过频道覆写。不能用频道 deny 限制管理员；只能移除带此权限的角色或关闭该开关 | 极高 |

### 3.7 空缺位与未来扩展

- Bit 47 当前未分配，复刻时保留空缺，不要把新权限塞进该位后宣称与 DC 兼容。
- 未知 bit 必须原样保留并透传；客户端不认识时应显示“未知权限”，不能在保存角色时静默清掉。
- 权限表应做成可版本化注册表：`code / bit / group / channel_types / requires_2fa / description / introduced_at / deprecated_at`。


---

## 4. 角色设置 UI 复刻规格

### 4.1 入口与权限门

桌面/网页典型路径：

```text
服务器名称下拉菜单 → Server Settings（服务器设置）→ Roles（角色）
```

移动端路径在不同版本略有差异，但核心仍是：

```text
服务器名称/设置 → Roles → 选择角色 → Display / Permissions / Manage Members
```

谁能进入与编辑：

- 拥有者、管理员可完整管理。
- 有 `MANAGE_ROLES` 者可创建、编辑、删除、排序、指派**低于自己最高角色**的角色。
- 有 `MANAGE_ROLES` 者只能授予自己已经拥有的权限，不能借建角色给自己提权。
- 频道层有 `MANAGE_ROLES`（Manage Permissions）者可编辑该频道覆写，但仍只能 allow/deny 自己在服务器或父频道拥有的权限；例外与限制见第 5.5 节。
- 无权限者不应看到可编辑控件；服务端仍须拒绝越权请求并记录审计。

### 4.2 角色列表页

复刻时至少包含：

| 元素 | 行为 |
|---|---|
| 搜索框 | 按角色名过滤；搜索时暂时禁用拖拽排序，避免误改层级 |
| Create Role | 新建角色并进入编辑器 |
| 角色行 | 颜色点/图标、名称、成员数、编辑入口、更多菜单 |
| 拖拽手柄 | 调整层级；只能拖动自己可管理的角色，不能越过自己的最高角色边界 |
| `@everyone` | 固定在底部；可编辑基础权限与显示，但不可删除、不可改名成普通角色、不可指派/移除 |
| 受管理角色标记 | Bot、集成、Booster、订阅、关联角色显示来源；部分字段或成员关系不可手动改 |
| 更多菜单 | Edit、View Server As Role、Delete 等；危险动作需确认 |
| 未保存提示 | 修改后出现保存条；离开页面时提示保存/放弃 |

排序语义必须在 UI 上说清：

- 越靠上层级越高。
- 成员显示颜色取其最高位有颜色角色。
- 若角色开启单独显示，成员按其最高位 hoist 角色分组。
- 排序影响管理边界与显示，不影响频道覆写冲突胜负。

### 4.3 新建角色默认值

官方 API 语义：

- 新角色默认名称为 `new role`（客户端会引导改名）。
- 未指定权限时，默认继承 `@everyone` 当前权限。
- 新角色放在层级底部、`@everyone` 之上。
- `hoist = false`、`mentionable = false`、无图标、无颜色为 API 默认。
- `@everyone` 是新角色模板；若 `@everyone` 权限过宽，新角色会一起过宽，UI 应在创建时提示检查。

复刻建议：提供“空白角色 / 复制现有角色 / 从模板创建”三种入口；复制时必须复制权限、显示设置与可提及状态，但默认不复制成员。

### 4.4 编辑角色：Display 页

| 设置 | 说明 | 校验/边界 |
|---|---|---|
| Role Name | 角色名 | 1–100 字符；允许重名，但 UI 应提示同名角色易混淆 |
| Role Color | 预设色或自定义颜色 | 无颜色时不参与成员颜色计算 |
| Enhanced Role Styles | 渐变或全息样式 | 依赖服务器功能；普通单色与渐变/全息要能互转并保留原色 |
| Role Icon / Emoji | 自定义图标或标准 emoji | 依赖服务器功能；图标与 emoji 二选一 |
| Display separately | 在成员列表单独显示该角色成员 | 对 `@everyone` 无意义，应隐藏或禁用 |
| Allow anyone to @mention | 允许任何人提及该角色 | 关闭时，只有有 `MENTION_EVERYONE` 者或管理员等可绕过提及限制；角色本身仍可被显示与搜索 |
| View Server As Role | 以该角色视角预览服务器 | 官方说明该功能面向拥有者与管理员；可多选角色看组合效果 |

成员最终显示规则：

- 颜色：最高位且有颜色的角色决定。
- 单独分组：最高位且 `hoist=true` 的角色决定。
- 角色图标：通常取最高位带图标角色；复刻时应把该规则写进设计稿并做多角色测试，不要让前端各页面自行猜测。

### 4.5 编辑角色：Permissions 页

UI 结构：

```text
搜索权限
├─ General Server Permissions
├─ Membership Permissions
├─ Text Channel Permissions
├─ Voice Channel Permissions
└─ Advanced Permissions
    └─ Administrator（危险区样式）
```

每项权限行至少包含：

- 名称。
- 一句话说明，说明“能做什么”，不只重复名称。
- 开/关开关；服务器角色层只有开/关，没有三态。
- 危险标记：管理员、管理服务器、管理角色、管理频道、管理 Webhook、提及全体等应有风险提示。
- 依赖提示：例如关闭 View Channels 后，其他频道权限在多数频道将无实际效果。
- 搜索命中时保留分组标题。

保存规则：

- 修改后统一 Save Changes，不应每点一个开关就静默落库。
- 保存前做越权校验：操作者不能授予自己没有的权限，不能编辑同级/更高角色。
- 若开启 `ADMINISTRATOR`，弹出二次确认，明确写出“将绕过所有私密频道限制”。
- 若批量关闭关键权限，提示可能导致角色看不到频道或无法发言。
- 保存成功后刷新成员有效权限、频道可见性与审计日志。

### 4.6 编辑角色：Manage Members 页

至少包含：

- 当前拥有该角色的成员列表与人数。
- 搜索成员并添加。
- 移除成员的角色。
- 显示受管理角色不可手动增删成员的原因。
- 批量添加时逐项返回成功/失败，不能整批静默失败。

其他指派入口也要复刻：

- 成员资料卡 → Roles → `+` 添加/移除。
- 服务器设置 → Members → 选择成员 → 添加角色。
- 右键成员 → Roles 子菜单勾选。
- 邀请链接可预置角色；创建者需 `MANAGE_ROLES`，且不能指派越权角色。
- 入群引导、关联账号、订阅、集成可自动发角色，但必须在角色页标明来源。

### 4.7 删除角色

- 需要 `MANAGE_ROLES` 且目标角色低于操作者最高角色。
- `@everyone` 不可删除。
- 受管理角色通常不能直接删除，需先移除对应 Bot/集成/订阅来源。
- 删除前确认框应显示：成员数、将失去的权限摘要、受影响的频道覆写数量。
- 删除后：成员自动失去该角色；频道中指向该角色的覆写应清理或标记失效；审计日志保留角色名与 ID。

---

## 5. 分类与频道权限 UI 复刻规格

### 5.1 入口

```text
右键频道/分类 → Edit Channel / Edit Category → Permissions
或悬停频道 → 齿轮图标 → Permissions
```

编辑权限需要 `MANAGE_ROLES`；编辑频道基本资料需要 `MANAGE_CHANNELS`。复刻时不要把两者混成一个“频道管理员”。

### 5.2 私密频道开关

频道权限页有 Private Channel / Role-exclusive 语义：

- 开启私密时，系统把 `@everyone` 的 `VIEW_CHANNEL` 设为 deny。
- 再通过 Add members or roles 给特定角色/成员 allow `VIEW_CHANNEL`。
- 列表显示当前有访问权的角色/成员。
- 管理员与拥有者仍可进入，UI 必须明示。
- 关闭私密不应悄悄删除所有覆写；应让用户确认是恢复 `@everyone` 可见，还是清除全部覆写。

### 5.3 三态覆写控件

每个角色/成员在频道内对每项适用权限有三态：

| 状态 | 图标语义 | 数据表示 |
|---|---|---|
| Allow | ✓ | bit 在 `allow` 中 |
| Inherit / Neutral | / | bit 既不在 allow 也不在 deny |
| Deny | ✗ | bit 在 `deny` 中 |

复刻要点：

- 中性不是拒绝，文案必须写“继承服务器/角色设置”。
- 切换状态时同步维护 allow/deny 互斥。
- 角色层权限是二态，频道覆写是三态；同一组件要支持两种模式。
- 只显示适用于当前频道类型的权限；不适用权限不要显示为可点但无效。
- 对 `@everyone`、角色、成员分组展示，并标明冲突裁决顺序。
- 提供“查看有效结果”预览：选择某成员，逐项显示最终 allow/deny 及来源链。

### 5.4 分类同步（Permission Syncing）

DC 不是简单的父子继承，而是“同步”：

- 子频道覆写与父分类完全相同时，视为已同步。
- 修改分类权限时，所有已同步子频道一起更新。
- 修改子频道自身权限后，它与分类脱钩，之后分类修改不再影响它。
- 已同步与未同步频道可共存于同一分类。
- 把频道移动到新分类时，询问是否同步到新分类权限。
- 频道权限页显示 Synced / Not Synced，并提供 Sync Now 重新同步。
- 重新同步会用分类覆写覆盖子频道覆写，必须二次确认并展示差异。

数据实现建议：不要只存 `synced=true` 布尔值；应比较覆写集合是否相等，并保存同步来源与最后同步版本。否则分类改名、移动、并发编辑时容易出现假同步。

### 5.5 谁能改频道覆写

官方 API 约束：

- 编辑频道覆写需要 `MANAGE_ROLES`。
- 操作者只能 allow/deny 自己在服务器或父频道拥有的权限。
- 若操作者在该频道有 `MANAGE_ROLES` 覆写，则有额外例外空间；复刻时应把该例外做成显式策略并写测试，不要在前端放宽、后端收紧。
- 创建频道并设置覆写时，只能设置自己拥有的权限；在频道中设置 `MANAGE_ROLES` 覆写仅限服务器管理员。
- 删除某个角色/成员的全部覆写也需要 `MANAGE_ROLES`。

### 5.6 频道类型与可覆写权限

| 频道类型 | 应显示的权限组 |
|---|---|
| 文字/公告 | 通用频道权限、邀请、全部文字权限、应用指令、活动等适用项 |
| 论坛/媒体 | 查看、邀请、管理权限、Webhook、发帖、讨论串发言、创建公开帖子、附件、反应、提及、管理消息/帖子、历史、指令、投票、慢速模式绕过等 |
| 语音 | 查看、连接、发言、视频、活动、音效板、外部声音、语音活动、优先发言、静音/拒听/移动、状态、活动创建/管理、文字聊天相关权限、邀请、Webhook |
| 舞台 | 查看、连接、申请发言、视频、静音/移动、活动创建/管理、文字聊天相关权限、邀请、Webhook；主持人能力由舞台状态与管理权限共同决定 |
| 分类 | 显示其子频道可能用到的覆写集合；保存时只同步已同步子频道 |

论坛/媒体特别注意：

- `SEND_MESSAGES` 在论坛中代表创建帖子/讨论串。
- 在帖子内回复需要 `SEND_MESSAGES_IN_THREADS`。
- 标签、置顶帖子、要求标签、默认排序、默认布局是频道设置，不是独立权限位；谁能改由 `MANAGE_CHANNELS` / `MANAGE_THREADS` 等动作校验决定。

### 5.7 复制频道与模板

- Duplicate Channel 会复制频道及其权限设置。
- 复刻时复制对话框应让用户选择：只复制结构、复制权限、复制主题/慢速模式/标签等设置；默认不复制消息历史与成员个人覆写时要明示。
- 频道模板应保存覆写集合与同步状态，套用后生成审计记录。

### 5.8 不可见频道的信息泄露边界

- 无 `VIEW_CHANNEL` 的成员不应在频道列表看到该频道。
- 分类下无可见子频道时，分类不显示。
- API/Gateway 对无权查看的频道应省略或混淆元数据，不能把私密频道名、主题、覆写列表发给无权成员。
- 搜索、提及补全、活动、通知、深链打开都必须做同一可见性校验。
- 已连接语音频道是可见性例外：成员已在语音内时，即使覆写变化，也要处理其当前连接与状态设置权限。

---

## 6. 成员管理与处置动作

### 6.1 层级规则

以下动作都受最高角色层级约束：

- 编辑、删除、排序、指派角色。
- 踢出成员。
- 封禁/解封成员。
- 修改他人昵称。
- Timeout 他人。
- 语音静音、拒听、移动、断开。

规则：

- 只能处理最高角色**低于**自己的成员；同级与更高不可处理。
- 拥有者可处理所有人；管理员仍不能处理拥有者。
- 权限位与层级缺一不可：有 `BAN_MEMBERS` 但对方层级更高，仍不能封禁。
- Bot 同样受层级约束；Bot 的最高角色位置决定它能管到哪一层。

### 6.2 动作表

| 动作 | 所需权限 | 额外约束 | 审计 |
|---|---|---|---|
| 添加/移除角色 | `MANAGE_ROLES` | 目标角色低于操作者最高角色；不能授予自己没有的权限；受管理角色不可手动改 | 是 |
| 修改自己昵称 | `CHANGE_NICKNAME` | 长度与内容策略 | 是 |
| 修改他人昵称 | `MANAGE_NICKNAMES` | 对方层级更低 | 是 |
| Timeout / 解除 | `MODERATE_MEMBERS` | 最长 28 天；管理员/拥有者豁免 | 是 |
| 踢出 | `KICK_MEMBERS` | 对方层级更低；可填理由 | 是 |
| 封禁 | `BAN_MEMBERS` | 对方层级更低；可删除最近 0–7 天消息 | 是 |
| 批量封禁 | `BAN_MEMBERS` + `MANAGE_GUILD` | API 单次最多 200 人；客户端批量操作可能要求再次验证 2FA/密码 | 是 |
| 解封 | `BAN_MEMBERS` | 查看封禁列表可用 `BAN_MEMBERS` 或 `VIEW_AUDIT_LOG` | 是 |
| 清理不活跃成员 Prune | `MANAGE_GUILD` + `KICK_MEMBERS` | 若服务器开启 `PRUNE_REQUIRES_ADMIN`，则需管理员；默认不清理有角色者，可指定包含角色；天数 1–30 | 是 |
| 服务器静音 | `MUTE_MEMBERS` | 目标需在语音中 | 是 |
| 服务器拒听 | `DEAFEN_MEMBERS` | 目标需在语音中 | 是 |
| 移动语音成员 | `MOVE_MEMBERS` | 还需能连接目标频道；设为空可断开 | 是 |
| 查看成员页 | 管理员、`MANAGE_GUILD`、`MANAGE_ROLES`、`MANAGE_NICKNAMES`、`BAN_MEMBERS`、`MODERATE_MEMBERS` 或 `KICK_MEMBERS` 之一 | 具体动作仍按各自权限与层级校验 | 视动作 |

### 6.3 成员页信号

复刻成员管理页时，可把权限与风险信号放在同一视图：

- 加入时间、加入方式、邀请来源。
- 当前角色与最高角色。
- Timeout / AutoMod 隔离状态。
- 异常私聊、异常账号活动等安全信号。
- 消息量与历史入口。
- 批量选择、批量封禁、清理不活跃成员。
- Mod View 类详情面板，但必须按查看者权限裁剪字段。


---

## 7. 服务器安全设置：权限之外的策略门

### 7.1 Safety Setup 应包含的设置

| 设置 | 选项/语义 | 与权限的关系 |
|---|---|---|
| Verification Level | None / Low / Medium / High / Highest | 决定新成员何时能发言，不改变角色位集 |
| Explicit Media Content Filter | 不扫描 / 扫描无角色成员 / 扫描全部成员 | 内容策略；社区服务器通常默认更严格 |
| DM and Spam Protection | 私聊与垃圾信息防护、规则筛选等 | 影响 pending 成员与私聊能力 |
| Rules Screening | 成员必须接受规则后才能发言或私聊 | 产生 pending 状态；最多 16 条服务器规则（官方 Help Center） |
| Raid Protection and CAPTCHA | 突袭警报、警报频道、临时 CAPTCHA | 自动安全动作；警报可见性受管理权限约束 |
| 2FA Requirement for Moderation | 是否要求管理动作使用双重验证 | 与带星号权限共同生效 |
| Pause Invites | 暂停全部邀请 | 服务器功能 `INVITES_DISABLED`；需要 `MANAGE_GUILD` |
| Pause DMs | 暂停非好友服务器成员间私聊 | 安全事件处置；应带持续时间与自动恢复 |
| Activity Alerts | 异常活动横幅与警报频道 | 拥有管理员、踢人、Timeout、封禁或管理服务器任一权限者可接收 |
| Age-Restricted Channel | 频道年龄限制开关 | 与成员年龄/地区策略共同决定可见性 |
| Spoiler Channel | 需主动选择才查看内容 | 频道标记，不是权限位；与年龄限制互斥的约束需按官方字段校验 |

### 7.2 显式内容过滤等级

| 值 | 代码 | 语义 |
|---:|---|---|
| 0 | `DISABLED` | 不扫描媒体内容 |
| 1 | `MEMBERS_WITHOUT_ROLES` | 扫描无额外角色成员发送的媒体 |
| 2 | `ALL_MEMBERS` | 扫描全部成员发送的媒体 |

复刻时注意：这是服务器内容扫描策略，不等于用户个人敏感内容显示偏好。两者应分开建模。

### 7.3 MFA / 2FA 等级

| 值 | 代码 | 语义 |
|---:|---|---|
| 0 | `NONE` | 管理动作无服务器级 2FA 要求 |
| 1 | `ELEVATED` | 管理动作要求 2FA |

带星号权限包括：踢人、封禁、管理员、管理频道、管理服务器、管理消息、管理角色、管理 Webhook、管理表情与声音、管理讨论串、查看订阅洞察。复刻时应在动作执行点统一校验，并给出“需先启用 2FA”的可恢复错误，而不是只把按钮变灰。

### 7.4 入群引导与默认可见频道

社区服务器的 Onboarding 与权限强相关：

- 设置默认频道，决定新成员初次看到的频道列表；但默认频道不等于授权，仍须有 `VIEW_CHANNEL`。
- 设置入群问题，答案可自动授予角色；角色可带 `IN_PROMPT` 标记。
- 设置服务器规则与欢迎屏。
- 配置入群引导通常需要 `MANAGE_GUILD` + `MANAGE_ROLES`。
- 若默认频道对 `@everyone` 不可见，UI 应警告新成员可能看不到任何频道。
- 自动发角色必须遵守最小权限：引导问题不应直接发管理员或高危管理角色。

### 7.5 邀请设置

邀请不是单纯链接，至少包含：

```text
code
channel_id
inviter_id
max_age_seconds        # 0 = 永不过期；API 上限 604800 秒（7 天）
max_uses               # 0 = 不限；API 上限 100
temporary              # 临时成员，离线后可能被移除
unique
target_type / target_user_id / target_application_id
role_ids[]             # 接受邀请后自动授予的角色
```

权限规则：

- 创建邀请需目标频道 `CREATE_INSTANT_INVITE`。
- 查看频道邀请列表需 `MANAGE_CHANNELS`。
- 邀请预置角色需 `MANAGE_ROLES`，且不能授予高于创建者能力的角色。
- 暂停邀请后，新邀请与既有邀请都应被策略门拦截；已加入成员不受影响。
- 邀请应可撤销、可审计、可显示创建者与使用次数。

---

## 8. AutoMod 复刻规格

### 8.1 权限要求

- 访问与管理 AutoMod 规则需要 `MANAGE_GUILD`。
- 规则包含 Timeout 动作时，还需要 `MODERATE_MEMBERS`。
- 警报频道本身必须对版主可见；否则规则触发了也无人处理，UI 应警告。

### 8.2 规则结构

```text
id
guild_id
name
creator_id
event_type
trigger_type
trigger_metadata
actions[]
enabled
exempt_roles[]       # 最多 20 个
exempt_channels[]    # 最多 50 个
```

### 8.3 触发类型

| 类型 | 值 | 语义 | 每服务器上限 |
|---|---:|---|---:|
| `KEYWORD` | 1 | 自定义关键词/正则 | 6 |
| `SPAM` | 3 | 通用垃圾信息 | 1 |
| `KEYWORD_PRESET` | 4 | 官方预置词库 | 1 |
| `MENTION_SPAM` | 5 | 单条消息唯一提及过多 | 1 |
| `MEMBER_PROFILE` | 6 | 成员资料包含自定义关键词 | 1 |

事件类型：

| 类型 | 值 | 语义 |
|---|---:|---|
| `MESSAGE_SEND` | 1 | 成员发送或编辑消息 |
| `MEMBER_UPDATE` | 2 | 成员编辑资料 |

触发元数据：

- `keyword_filter`：最多 1000 个子串，每项最长 60 字符。
- `regex_patterns`：最多 10 个正则，每项最长 260 字符；官方为 Rust 风格正则。
- `allow_list`：关键词规则最多 100 项，预置词库规则最多 1000 项。
- `presets`：脏话、性内容、侮辱性称呼等预置类别。
- `mention_total_limit`：唯一提及上限，最大 50。
- `mention_raid_protection_enabled`：是否自动检测提及突袭。
- 关键词支持 `*` 前缀、后缀、任意位置与整词匹配，且不区分大小写。

### 8.4 动作类型

| 动作 | 值 | 语义 | 约束 |
|---|---:|---|---|
| `BLOCK_MESSAGE` | 1 | 阻止消息发出，可显示自定义说明 | 自定义说明最长 150 字符 |
| `SEND_ALERT_MESSAGE` | 2 | 把触发内容记录到指定警报频道 | 必须指定频道 |
| `TIMEOUT` | 3 | 对成员 Timeout | 仅关键词与提及垃圾规则可用；最长 4 周；需 `MODERATE_MEMBERS` |
| `BLOCK_MEMBER_INTERACTION` | 4 | 阻止成员文字、语音等互动，即隔离 | 应在成员页显示隔离状态与解除路径 |

### 8.5 豁免与误伤控制

- 每条规则可豁免最多 20 个角色、50 个频道。
- 豁免不是权限位，不能用管理员身份自动替代全部豁免设计；是否豁免管理员应由产品策略明示。
- 规则测试器应支持输入样例消息/资料，显示命中规则、动作与豁免原因。
- 触发记录进入审计/警报时，应保存规则名、触发类型、频道、成员与动作结果；敏感原文的保留与可见范围要单独定策略。

---

## 9. 应用、Bot、Webhook 与指令权限

### 9.1 三种授权不要混淆

| 机制 | 决定什么 | 例子 |
|---|---|---|
| OAuth2 Scope | 应用代表用户或安装流程能访问什么数据/做什么 | `identify`、`guilds.join`、`applications.commands` |
| Bot 角色权限 | Bot 作为服务器成员能做什么 | `SEND_MESSAGES`、`MANAGE_MESSAGES` |
| 指令权限覆写 | 哪些成员/角色/频道能使用某个应用的某条指令 | 禁止普通成员在公告频道用 `/poll` |

### 9.2 Bot 安装与受管理角色

- 把应用安装到服务器通常需要 `MANAGE_GUILD`。
- 安装时请求的权限位集会成为 Bot 角色的基础权限。
- Bot 角色是受管理角色，不能像普通角色一样随意删除；移除应用后才清理。
- Bot 的最高角色位置决定它能管理哪些角色与成员。
- Bot 也受频道覆写约束；管理员 Bot 会绕过频道覆写，风险极高。
- 应用可安装到服务器，也可安装到用户账号；用户安装的应用主要提供指令，不应获得服务器管理权限。
- `USE_EXTERNAL_APPS` 决定用户自装应用的回复能否公开显示。

### 9.3 OAuth2 Scope 清单

官方当前列出的 Scope 包括：

| Scope | 用途 |
|---|---|
| `activities.read` / `activities.write` | 读取/更新活动状态；官方标注并非对一般应用开放 |
| `applications.builds.read` / `applications.builds.upload` | 读取/上传应用构建；上传仅限批准伙伴 |
| `applications.commands` | 向服务器添加应用指令；Bot Scope 默认包含 |
| `applications.commands.update` | 用 Bearer Token 更新指令；仅限 client credentials |
| `applications.commands.permissions.update` | 更新指令权限 |
| `applications.entitlements` | 读取应用权益 |
| `applications.store.update` | 读取/更新应用商店数据 |
| `bot` | 把 Bot 加入用户选择的服务器 |
| `connections` | 读取关联的第三方账号 |
| `dm_channels.read` | 读取私聊/群聊信息；仅限批准伙伴 |
| `email` | 读取邮箱 |
| `gdm.join` | 把用户加入群组私聊 |
| `guilds` | 读取用户所在服务器基本信息 |
| `guilds.join` | 把用户加入服务器 |
| `guilds.members.read` | 读取用户在某服务器的成员信息 |
| `identify` | 读取基本身份，不含邮箱 |
| `identify.premium` | 读取 Nitro 类型；仅限批准伙伴 |
| `messages.read` | 本地 RPC 读取消息 |
| `relationships.read` | 读取好友、待处理请求与封锁列表；受 Social SDK 条款约束 |
| `role_connections.write` | 更新用户关联角色元数据 |
| `rpc` 及 `rpc.*` | 本地客户端控制、活动、通知、语音读写；多为批准伙伴 |
| `voice` | 代表用户连接语音并查看语音成员；仅限批准伙伴 |
| `webhook.incoming` | 生成并返回 Webhook |

复刻时，授权页必须逐项展示 Scope 的人话说明、数据范围、是否可撤销；不能把 Scope 与服务器角色权限合并成一个模糊的“允许应用管理服务器”。

### 9.4 应用指令权限

指令权限是独立覆写系统：

- 入口：Server Settings → Integrations → 某应用 Manage。
- 顶层可按成员、角色、频道设置，默认适用于该应用全部指令。
- 单条指令可取消同步并单独设置；未同步时显示 Not Synced。
- 每条指令最多 100 条成员/角色/频道权限记录。
- 权限记录结构：`id`、`type`（1=角色、2=用户、3=频道）、`permission`（true 允许 / false 禁止）。
- 特殊 ID：`@everyone` 使用服务器 ID；All Channels 使用 `guild_id - 1`。
- 频道指令权限适用于其讨论串。
- 无权使用指令时，指令不出现在指令选择器中。
- 管理员可使用全部指令。
- 指令创建时可用 `default_member_permissions` 设置默认所需权限位集；设为 `"0"` 表示默认只有管理员可用，除非再配置覆写。
- 更新指令权限的操作者需同时具备 `MANAGE_GUILD` 与 `MANAGE_ROLES`、能运行该指令，并能管理受影响的角色/用户/频道。
- 还要叠加频道 `USE_APPLICATION_COMMANDS`；任一层禁止都应使指令不可用。

### 9.5 Webhook

- 管理 Webhook 需要服务器层或频道层 `MANAGE_WEBHOOKS`。
- Webhook 可指定频道、名称、头像；发送时不以真实成员身份出现。
- 关注公告频道到目标频道，需要目标频道 `MANAGE_WEBHOOKS`。
- Webhook URL 是凭据：列表页默认遮罩，复制与重置需确认，泄露后可删除/轮换。
- 审计日志记录 Webhook 创建、修改、删除，但不应记录完整密钥 URL。

### 9.6 集成与关联角色

- YouTube、Twitch 等集成可自动创建并维护角色。
- 受管理角色的成员关系由外部资格决定，手动添加/移除应禁用并说明来源。
- 集成可设置同步、宽限期、资格失效后移除角色或踢出等策略。
- 关联角色可按外部账号元数据自动授予；合并/配置通常需要管理员或 `MANAGE_ROLES`。
- 角色订阅、Booster 角色同理：显示来源、续期/失效处理与权限摘要。

---

## 10. 审计日志复刻规格

### 10.1 基本规则

- 查看审计日志需要 `VIEW_AUDIT_LOG`。
- 官方 API 审计记录保留 45 天；复刻产品可按自身合规要求延长，但 UI 应明示保留期。
- 每条记录至少包含：动作类型、操作者、目标、变更前后值、理由、时间。
- API 动作可通过 `X-Audit-Log-Reason` 写入理由，长度 1–512 字符；理由对有审计权限者可见。
- 高频同类动作可合并，例如消息删除、批量删除、成员移动/断开、频道/角色排序；合并时保留首条理由。

### 10.2 与权限直接相关的审计事件

| 事件 | 值 | 说明 |
|---|---:|---|
| `GUILD_UPDATE` | 1 | 服务器设置更新 |
| `CHANNEL_CREATE` / `CHANNEL_UPDATE` / `CHANNEL_DELETE` | 10 / 11 / 12 | 频道创建、更新、删除 |
| `CHANNEL_OVERWRITE_CREATE` | 13 | 新增频道权限覆写 |
| `CHANNEL_OVERWRITE_UPDATE` | 14 | 修改频道权限覆写 |
| `CHANNEL_OVERWRITE_DELETE` | 15 | 删除频道权限覆写 |
| `CHANNEL_POSITION_UPDATE` | 16 | 频道排序 |
| `MEMBER_KICK` / `MEMBER_PRUNE` | 20 / 21 | 踢出、清理成员 |
| `MEMBER_BAN_ADD` / `MEMBER_BAN_REMOVE` | 22 / 23 | 封禁、解封 |
| `MEMBER_UPDATE` | 24 | 成员昵称、Timeout、语音状态等更新 |
| `MEMBER_ROLE_UPDATE` | 25 | 成员角色增删 |
| `MEMBER_MOVE` / `MEMBER_DISCONNECT` | 26 / 27 | 移动、断开语音成员 |
| `BOT_ADD` | 28 | Bot 加入服务器 |
| `ROLE_CREATE` / `ROLE_UPDATE` / `ROLE_DELETE` | 30 / 31 / 32 | 角色创建、编辑、删除 |
| `ROLE_POSITION_UPDATE` | 33 | 角色排序 |
| `INVITE_CREATE` / `INVITE_UPDATE` / `INVITE_DELETE` | 40 / 41 / 42 | 邀请管理 |
| `WEBHOOK_CREATE` / `WEBHOOK_UPDATE` / `WEBHOOK_DELETE` | 50 / 51 / 52 | Webhook 管理 |
| `MESSAGE_DELETE` / `MESSAGE_BULK_DELETE` | 72 / 73 | 删除单条/批量消息 |
| `MESSAGE_PIN` / `MESSAGE_UNPIN` | 74 / 75 | 置顶/取消置顶 |
| `INTEGRATION_CREATE` / `INTEGRATION_UPDATE` / `INTEGRATION_DELETE` | 80 / 81 / 82 | 应用/集成增删改 |
| `APPLICATION_COMMAND_PERMISSION_UPDATE` | 121 | 指令权限更新 |
| `AUTO_MODERATION_RULE_CREATE` / `UPDATE` / `DELETE` | 140 / 141 / 142 | AutoMod 规则管理 |
| `AUTO_MODERATION_BLOCK_MESSAGE` | 143 | AutoMod 拦截消息 |
| `AUTO_MODERATION_FLAG_TO_CHANNEL` | 144 | AutoMod 发送警报 |
| `AUTO_MODERATION_USER_COMMUNICATION_DISABLED` | 145 | AutoMod Timeout 成员 |
| `AUTO_MODERATION_QUARANTINE_USER` | 146 | AutoMod 隔离成员 |
| `ONBOARDING_*` | 163–167 | 入群引导问题与配置变更 |

### 10.3 审计 UI

至少支持：

- 按操作者、动作类型、目标、时间筛选。
- 展开查看字段级 old → new 差异；权限位集要解码成人话，不能只显示大整数。
- 显示理由、来源应用/Bot、频道上下文。
- 对删除角色、删除频道等已不存在目标，保留名称快照。
- 导出时做权限校验与脱敏；导出动作本身也应审计。


---

## 11. API 与服务端实现规格

### 11.1 关键接口语义

下表按 Discord 官方 API 语义整理；复刻自有产品时可换路径，但不要改变授权语义。

| 能力 | 官方语义 | 所需权限/约束 |
|---|---|---|
| 获取服务器角色 | 返回全部 Role 对象 | 成员可见范围需裁剪敏感字段 |
| 创建角色 | 未指定权限时继承 `@everyone` | `MANAGE_ROLES`；不能越权授予 |
| 修改角色 | 名称、颜色、hoist、图标、mentionable、permissions | `MANAGE_ROLES`；目标低于操作者最高角色 |
| 修改角色排序 | 批量提交 id/position | `MANAGE_ROLES`；只能排序可管理范围 |
| 删除角色 | 删除后成员失去角色 | `MANAGE_ROLES`；`@everyone` 与受管理角色受限 |
| 给成员加/删角色 | 单个角色增删 | `MANAGE_ROLES`；层级与受管理角色校验 |
| 修改成员 | 昵称、角色集合、静音、拒听、移动频道、Timeout、flags | 每字段对应不同权限，不能用一个总开关放行 |
| 踢出成员 | 移除成员 | `KICK_MEMBERS` + 层级 |
| 封禁/解封 | 可删除最近消息 | `BAN_MEMBERS` + 层级 |
| 批量封禁 | 最多 200 人，返回成功/失败列表 | `BAN_MEMBERS` + `MANAGE_GUILD` |
| 创建频道 | 可同时设置覆写 | `MANAGE_CHANNELS`；覆写只能设置自己拥有的权限 |
| 修改频道 | 基本资料、分类、慢速模式、标签等 | `MANAGE_CHANNELS`；移动分类需源/目标管理权与可见性 |
| 编辑频道覆写 | 对角色/成员设置 allow/deny | `MANAGE_ROLES`；只能设置自己拥有的权限 |
| 删除频道覆写 | 删除某角色/成员的覆写记录 | `MANAGE_ROLES` |
| 计算成员服务器权限 | `@everyone` 与全部角色并集 | 返回字符串位集 |
| 计算成员频道权限 | 含角色与成员覆写；讨论串用父频道覆写 | 可选是否应用隐含权限遮罩 |
| 计算角色频道权限 | 指定角色 + `@everyone`，不含其他角色与成员覆写 | 用于 View as Role/预览 |
| AutoMod CRUD | 规则增删改查 | `MANAGE_GUILD`；Timeout 动作另需 `MODERATE_MEMBERS` |
| 审计日志查询 | 分页、筛选 | `VIEW_AUDIT_LOG` |

### 11.2 服务端校验顺序

建议每个写操作统一走以下顺序，并返回可定位的错误码：

1. 身份与会话有效。
2. 服务器/频道/目标存在且操作者可见。
3. 计算基础权限与频道有效权限。
4. 检查动作所需权限位。
5. 检查角色层级与目标关系。
6. 检查状态门：pending、Timeout、验证等级、2FA、暂停邀请、AutoMod 隔离。
7. 检查资源策略：年龄限制、慢速模式、文件策略、指令覆写。
8. 执行动作。
9. 写审计日志并推送实时事件。
10. 失效相关权限缓存与频道可见性缓存。

错误响应应区分：

```text
PERMISSION_DENIED
ROLE_HIERARCHY_DENIED
CANNOT_GRANT_PERMISSION_YOU_DO_NOT_HAVE
MANAGED_ROLE_IMMUTABLE
MEMBER_TIMED_OUT
MEMBER_PENDING_SCREENING
VERIFICATION_LEVEL_NOT_MET
MFA_REQUIRED
CHANNEL_NOT_VISIBLE
COMMAND_PERMISSION_DENIED
```

前端可据此显示人话原因；不要把所有失败都写成“操作失败”。

### 11.3 缓存与实时一致性

权限变更影响面很大，复刻时至少处理：

- 角色权限变更后，持有该角色的全部成员有效权限失效。
- 角色排序变更后，管理边界、显示颜色、成员分组失效。
- 频道覆写变更后，频道可见性、搜索索引、通知订阅、讨论串可见性失效。
- 分类同步变更后，全部已同步子频道一起失效。
- 成员被 Timeout、踢出、封禁后，立即终止其发送、语音与订阅。
- Bot/集成被移除后，清理受管理角色、指令权限与 Webhook 的关联状态。
- 实时事件应带版本号，客户端收到乱序事件时能重拉取权限快照。

---

## 12. 推荐角色模板（复刻建议，非 Discord 官方默认）

以下模板用于快速落地，位集已按本文权限表计算。正式上线前应按产品功能裁剪。

### 12.1 普通成员 Member

包含：创建邀请、添加反应、查看频道、发送消息、嵌入链接、上传文件、读取历史、使用外部 Emoji/贴纸、连接/发言语音、语音活动检测、改自己昵称、使用应用指令、创建公开讨论串、使用活动、使用音效板、发送语音消息、创建投票、讨论串发言。

```text
permissions = "638715428195393"
```

注意：若服务器公开且防滥用优先，应从 `@everyone` 移除创建邀请、上传文件、嵌入链接、提及全体等高风险项，待成员通过验证或获得正式成员角色后再授予。

### 12.2 只读访客 Guest / Read-only

只含查看频道与读取历史：

```text
permissions = "66560"
```

频道层仍可用覆写进一步限制到公告、规则等少数频道。

### 12.3 频道助手 Helper

包含查看、发言、读历史、管理消息、置顶、绕过慢速模式、Timeout、管理讨论串：

```text
permissions = "6756516132629504"
```

不含踢人、封禁、管理角色、管理频道、管理服务器，适合频道级版主。

### 12.4 版主 Moderator

在 Helper 基础上增加踢人、封禁、管理昵称、语音静音/拒听/移动、查看审计日志：

```text
permissions = "6756516296207494"
```

仍不含管理员、管理服务器、管理角色、管理频道、管理 Webhook。版主角色位置应高于普通成员、低于管理员。

### 12.5 管理员 Admin

不要用“全开位集”冒充管理员语义；若确实需要 DC 式管理员，应只授予 `ADMINISTRATOR` 并理解其绕过覆写：

```text
permissions = "8"
```

更安全的复刻方案是拆分：服务器管理员、频道管理员、成员管理员、安全管理员分别授予所需权限，不给绕过私密频道的总开关。

---

## 13. 映射到 EpoCanvas 时不能照抄的地方

本节是结合 EpoCanvas 既有原则的复刻建议，不是 Discord 事实。

### 13.1 组织角色不等于频道授权

EpoCanvas 既有设计强调组织角色不应自动授予频道权限。映射时建议：

- 组织层角色只决定组织资料、成员目录、计费/治理等组织能力。
- 空间/频道层角色决定频道可见、发言、历史、密钥分发资格。
- 跨层授权必须显式建立映射并可审计，不能因为是组织管理员就自动读所有频道。

### 13.2 管理员绕过与端到端加密冲突

DC 管理员能绕过私密频道覆写；但在 E2EE 产品中，“能管理频道”不等于“持有解密密钥”。

必须分开：

| 能力 | 是否应由管理员自动获得 |
|---|---|
| 查看频道元数据与成员名单 | 可按治理策略决定 |
| 修改频道权限 | 可授予，但需层级与审计 |
| 读取历史明文 | 不应自动获得；需密钥授权 |
| 加入未来密钥轮换 | 需显式加入成员集合并完成密钥分发 |
| 导出明文 | 默认禁止或需多人审批 |
| 删除消息/频道 | 与读取明文分开授权 |

成员被移除、角色被回收、频道转为私密时，还要触发密钥轮换与历史访问策略更新；只改权限位不足以保证保密性。

### 13.3 信任轴不能被权限位吞并

EpoCanvas 的独立信任轴、无综合安全分、uncertain ≠ failed、无隐含已读回执等原则，不应被 DC 式角色等级覆盖：

- 角色高不代表设备可信。
- 有发送权限不代表消息已送达。
- 有查看权限不代表已读。
- 管理员身份不代表身份验证等级更高。
- 权限 UI 不应显示单一“安全分数”或把多个信任状态压成一个徽章。

### 13.4 历史消息权限要单独设计

DC 的 `READ_MESSAGE_HISTORY` 是开关；E2EE 场景还需回答：

- 新成员能否读加入前历史？
- 被重新邀请者能否读离开期间历史？
- 角色升级后能否追溯读取私密频道历史？
- 管理员删除消息后，本地副本、引用、搜索索引如何处理？
- 撤回/删除是否保证消除？不能把权限关闭宣传成已删除所有副本。

建议把历史访问拆成：`view_channel`、`read_history_before_join`、`read_history_after_join`、`export_history` 四个独立策略。

### 13.5 建议的 EpoCanvas 权限命名

若复刻 DC 结构但保留自身语义，建议：

```text
Space（空间）
├─ Space Role（空间角色）
├─ Category（分类）
├─ Channel（频道）
│  ├─ Role Overwrite（角色覆写）
│  └─ Member Overwrite（成员例外）
└─ Thread（讨论串，继承父频道）
```

权限代码可沿用 DC 命名以便迁移，但新增 E2EE 专属权限时应使用独立命名空间，例如：

```text
EPO_MANAGE_CHANNEL_KEYS
EPO_VIEW_MEMBER_DEVICES
EPO_APPROVE_DEVICE
EPO_EXPORT_ENCRYPTED_BACKUP
EPO_MANAGE_TRUST_POLICY
```

不要复用 bit 47 冒充 DC 权限；自有权限应进入独立注册表或更高位段并标注非 DC 兼容。

---

## 14. 验收测试矩阵

### 14.1 权限计算

| 编号 | 场景 | 期望 |
|---|---|---|
| P-01 | `@everyone` 允许发送，成员无其他角色 | 可发送 |
| P-02 | 角色 A 允许发送，角色 B 未设置 | 可发送，证明并集 |
| P-03 | 服务器层角色 A 允许、角色 B 不允许 | 可发送，服务器层无 deny |
| P-04 | 频道 `@everyone` deny 发送，角色 allow 发送 | 可发送 |
| P-05 | 频道角色 A deny、角色 B allow 同一权限 | 可发送，证明角色层 allow 胜 |
| P-06 | 频道角色 allow、成员个人 deny | 不可发送 |
| P-07 | 频道角色 deny、成员个人 allow | 可发送 |
| P-08 | 低位角色 allow、高位角色 deny | 可发送，证明排序不裁决覆写 |
| P-09 | 管理员在私密频道被 deny 查看 | 仍可查看 |
| P-10 | 无 View Channel 但 allow 发送/附件/提及 | 频道不可见且动作被拒 |
| P-11 | 有 View、无 Send，但 allow 附件/嵌入/提及 | 附件、嵌入、提及均失效 |
| P-12 | 父频道允许 Send、禁止 Send in Threads | 频道可发言，讨论串不可发言 |
| P-13 | 被加入私密讨论串但无父频道 View | 不可查看讨论串 |
| P-14 | Timeout 成员 | 只能查看与读历史，不能发送/反应/语音发言 |
| P-15 | 管理员被 Timeout | 设置失败或不生效，并返回明确错误 |

### 14.2 层级与越权

| 编号 | 场景 | 期望 |
|---|---|---|
| H-01 | 版主踢同级版主 | 拒绝，层级错误 |
| H-02 | 版主踢低位成员 | 成功并写审计 |
| H-03 | 有 Manage Roles 者创建带 Ban 的角色，但自己无 Ban | 拒绝，不能授予自己没有的权限 |
| H-04 | 有 Manage Roles 者编辑同级角色 | 拒绝 |
| H-05 | 有 Manage Roles 者把低位角色拖到自己最高角色之上 | 拒绝或自动回退 |
| H-06 | Bot 最高角色低于目标成员，Bot 尝试封禁 | 拒绝 |
| H-07 | 管理员尝试 Timeout 拥有者 | 拒绝 |
| H-08 | 频道管理者尝试 allow 自己没有的权限 | 拒绝 |
| H-09 | 普通成员尝试删除 `@everyone` | 拒绝 |
| H-10 | 手动给成员添加受管理角色 | 拒绝并说明来源 |

### 14.3 分类同步

| 编号 | 场景 | 期望 |
|---|---|---|
| C-01 | 子频道与分类覆写相同，修改分类 | 子频道同步更新 |
| C-02 | 修改子频道覆写后再修改分类 | 子频道不受分类影响，显示 Not Synced |
| C-03 | 点击 Sync Now | 子频道覆写被分类覆盖，确认框展示差异 |
| C-04 | 移动频道到新分类并选择同步 | 覆写替换为新分类 |
| C-05 | 移动频道到新分类并拒绝同步 | 保留原覆写，显示未同步 |
| C-06 | 分类下全部子频道不可见 | 分类不显示 |
| C-07 | 分类下仅一个子频道可见 | 分类显示且只列可见子频道 |

### 14.4 安全与应用

| 编号 | 场景 | 期望 |
|---|---|---|
| S-01 | 验证等级 High，新成员加入 5 分钟 | 不能发言，提示还需等待 |
| S-02 | Pending 成员尝试发言/反应/私聊 | 全部被策略门拒绝 |
| S-03 | 服务器要求 2FA，版主未启用 2FA 尝试封禁 | 拒绝并引导启用 2FA |
| S-04 | 暂停邀请后打开旧邀请 | 不能加入，提示邀请已暂停 |
| S-05 | AutoMod 命中关键词且成员在豁免角色 | 不拦截，并能在测试器看到豁免原因 |
| S-06 | AutoMod 命中且动作含 Timeout，配置者无 Moderate Members | 规则保存失败 |
| S-07 | 频道关闭 Use Application Commands | 指令不可用 |
| S-08 | 指令权限禁止某角色，但频道允许指令 | 该角色看不到/不能用该指令 |
| S-09 | Webhook URL 泄露后重置 | 旧 URL 立即失效，审计不含完整密钥 |
| S-10 | 无 View Channel 成员搜索私密频道名 | 搜索、补全、深链均不泄露 |

### 14.5 UI 与无障碍

- 三态控件不能只靠颜色区分，必须有图标、文字与键盘焦点。
- 权限搜索后仍能定位分组与当前状态。
- 未保存修改离开页面时有确认。
- 危险权限开启时有二次确认与后果说明。
- View as Role 能多选角色并退出预览。
- 移动端能完成建角色、改权限、指派成员、改频道覆写四条主流程。
- 屏幕阅读器能读出权限名、状态、分组与风险提示。

---

## 15. 一手来源

以下均为 Discord 官方资料，核查于 2026-12-18。官方开发者文档的 Permissions 页标注更新于 2026-11-30。

1. Discord Developer Documentation — Permissions  
   https://docs.discord.com/developers/topics/permissions
2. Discord Developer Documentation — Guild Resource  
   https://docs.discord.com/developers/resources/guild
3. Discord Developer Documentation — Channels Resource  
   https://docs.discord.com/developers/resources/channel
4. Discord Developer Documentation — Auto Moderation  
   https://docs.discord.com/developers/resources/auto-moderation
5. Discord Developer Documentation — Audit Logs Resource  
   https://docs.discord.com/developers/resources/audit-log
6. Discord Developer Documentation — OAuth2  
   https://docs.discord.com/developers/topics/oauth2
7. Discord Developer Documentation — Application Commands  
   https://docs.discord.com/developers/interactions/application-commands
8. Discord Help Center — Discord Roles and Permissions  
   https://support.discord.com/hc/en-us/articles/214836687-Discord-Roles-and-Permissions
9. Discord Help Center — Channel Permissions Settings 101  
   https://support.discord.com/hc/en-us/articles/10543994968087-Channel-Permissions-Settings-101
10. Discord Help Center — Channel Categories 101  
    https://support.discord.com/hc/en-us/articles/115001580171-Channel-Categories-101
11. Discord Help Center — View Server As Role Permission Guide  
    https://support.discord.com/hc/en-us/articles/360055709773-View-Server-As-Role-Permission-Guide
12. Discord Help Center — Verification Levels  
    https://support.discord.com/hc/en-us/articles/216679607-Verification-Levels
13. Discord Help Center — Rules Screening FAQ  
    https://support.discord.com/hc/en-us/articles/1500000466882-Rules-Screening-FAQ
14. Discord Help Center — How to Protect Your Server from Raids 101  
    https://support.discord.com/hc/en-us/articles/10989121220631-How-to-Protect-Your-Server-from-Raids-101
15. Discord Help Center — Activity Alerts + Security Actions  
    https://support.discord.com/hc/en-us/articles/17439993574167-Activity-Alerts-Security-Actions
16. Discord Help Center — Members Page  
    https://support.discord.com/hc/en-us/articles/15946797617431-Members-Page
17. Discord Help Center — Scheduled Events  
    https://support.discord.com/hc/en-us/articles/4409494125719-Scheduled-Events
18. Discord Help Center — Slowmode FAQ  
    https://support.discord.com/hc/en-us/articles/360016150952-Slowmode-FAQ

---

## 16. 后续维护清单

Discord 权限会持续新增或拆分。每次同步官方表时检查：

- 新增/废弃权限位与 bit 47 是否仍空缺。
- 客户端名称与分组是否变化。
- 频道类型适用范围是否变化。
- 带星号 2FA 权限集合是否变化。
- Timeout、Pending、验证等级等状态门是否变化。
- AutoMod 触发/动作上限是否变化。
- OAuth Scope 与指令权限模型是否变化。
- 审计事件与保留期是否变化。
- 用第 14 节测试矩阵跑回归，并更新本文核查日期与来源更新时间。
