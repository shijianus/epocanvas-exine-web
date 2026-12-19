# Quiet Exchange / 靜序協作 — product implementation rules

## Source of truth

Retain the mandatory version27/r29 design tokens, catalog semantics, original 34 assets and distinct confidentiality/trust icons. `contracts/ui_catalog.json`, the original UI specification and `products/web/src/styles/tokens.css` determine the light palette. Layout refinements, ordinary avatar colors and grouping do not silently revise a mandatory token.

| Role | Existing light value / rule |
|---|---|
| Canvas | `#F7F6F2` |
| Primary surface / alternate surface | `#FFFFFF` / `#EEF2ED` |
| Primary / secondary text | `#172522` / `#53625D` |
| Brand emphasis | `#166A5B`; never a global security verdict |
| Focus | `#245D9E`, visible outline in addition to selection fill |
| Rhythm | 4 px basis, 16/24 body and risk copy, 14/20 labels, 12/18 metadata |
| Pointer/touch target | At least 44 px in the Web design; native platform equivalents verified separately |
| Reading width | Message bubble maximum 560 px; long content wraps without losing selection/copy behavior |
| Decorative motion | 100 / 160 / 220 ms only; user/system reduced motion can remove it |

Dark and high-contrast presentations preserve semantic distinctions and non-color text. They require platform-rendered contrast and accessibility verification; adding a palette is not certification. Sovereign, encrypted Channel and server-readable Channel use their own frozen icon/color identities. Layer-0, TLS, release, device maturity/rollback, SHBF and MIHR are separate claims.

## Information hierarchy

The stable outer rail retains private chats and independent Group entries. Selecting a Group replaces the navigation context with its name, overview and authorized Spaces/Channels while preserving a way out. The governance overview presents membership and exact responsibilities and has no message composer. Current Group/Space/Channel and privacy mode are visible in conversation context.

Conversation rows devote their first line to identity and actual time and their second to the latest authorized preview or draft. Unread, pin and mute indicators supplement text and selection. Unknown time is not manufactured. Message dates/grouping come from supplied timestamps; missing timestamps yield an honest history label. Consecutive grouping never crosses author, account/context, date or an excessive time gap.

The input begins as one line and grows naturally. Attachment, draft and send controls remain on one compact row. Quotes are immutable history outside the editable buffer. Character/byte-limit information appears when relevant; protocol explanations do not permanently occupy the composer. Pending, source-admitted, backlog, partial, unknown and failed results retain their own meanings.

## Context and management

Trust, members, permissions and conversation preferences open beside or over the current conversation with focus restoration. Long settings and security workflows have explicit return/cancel paths. Native menus, sheets and back gestures supplement visible controls, never replace the only route.

Management forms are contextual application components. The exact resource and current account are shown before review. A prepared Owner review is confirmed through a fresh nonaffirmative control. Uncertain results reconcile the same opaque operation. UI previews, role names, local flags and successful transport are never authority.

## Safety and accessibility

- Immediate security retirement overrides all decoration. Lock, revocation, account change and consent invalidation remove protected content without an exit animation.
- Both complete co-normative §28.7 disclosures remain available in the review, before the exact Chinese accept control. The persistent server-readable warning survives acknowledgment. A UI click is not durable ACK.
- The isolated Web marker stays inside every modal. The background can be inert without hiding the only environment disclosure.
- Use semantic buttons/labels, keyboard-visible focus, explicit state text and bounded overlays. Escape/close restores a useful focus target. Test 200% text, narrow windows, Chinese/English, long content and input composition separately.
- Do not put frozen secrets, protected file handles, passwords, recovery phrases or test control tokens in the URL, ordinary storage, screenshots or logs.
- User-facing errors explain the failed action and safe next step. Internal fault selectors and test results belong to the external test environment and evidence pages.

## Research-derived decisions

Telegram/Unigram informed list efficiency, outer/inner context and compact native input; Discord informed organization/management separation; Element informed disposable shared projections; Signal informed input and contextual identity review. No competitor assets, wallpapers, code or authorization policy were imported. Actual source revisions/URLs and rejected recommendations are recorded in `WEB_R30.md`, `DESKTOP_R30.md`, `MOBILE_RESEARCH.md` and `R30_RESEARCH_SKILLS.md`.

These decisions are implemented in actual platform code. Browser responsive evidence qualifies Web only. Qt offscreen evidence qualifies those observed widget tasks only. Native OS, hardware, IME and assistive-technology qualification remain separate.

## Quality remediation acceptance rules (2026-12-14)

The approved engineering baseline is not a visual acceptance. Compare the actual previous and current program with the same fixture, selected resource, account, window, theme and language. Reviewers must operate navigation, input, menus and return paths. A static image cannot close an interaction defect. Preserve failures and clearly distinguish independent agent review from human usability research.

Use one contextual conversation header, an 800 px reading region, compact inline metadata and a growing native input. Ordinary settings use categories; members, effective permissions and management have separate destinations. Group-master entry always opens governance; returning to a remembered Channel requires its explicit, currently authorized continuation action. Account/device retirement reconstructs navigation from the new disclosed selection before painting.

At enlarged text and narrow widths, allocate full width to text entry and reflow navigation rather than shrinking typography. Keep the send/return controls reachable. Position latest-message affordances relative to the actual timeline, never a guessed composer height. Empty/revoked states give an accurate next step without revealing retired metadata.

The full server-readable warning stays near the composer after acknowledgment at 16/24. Native/client status messages must describe the current user state rather than echo adapter names or another renderer's implementation. All other original normative rules continue to apply.

## Canonical time presentation

Conversation activity, message clocks, date separators and details derive from the supplied canonical timestamp in the device time zone. Re-entering a conversation cannot change the displayed instant. Details include that instant's actual UTC offset, including daylight-saving changes. This presentation does not change Owner timestamps, ordering, deadlines or protocol fields. A missing canonical field may use the legacy time label without inventing a timezone; an explicitly invalid value must not. Existing zero-valued conversation activity means no history, while a message timestamp of zero is a valid epoch instant.
