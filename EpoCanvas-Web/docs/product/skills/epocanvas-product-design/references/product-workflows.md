# Complete product workflows

## Contents

- Coverage and ownership
- Account and application entry
- Everyday communication
- Group, Space and Channel
- Safety, devices and recovery
- Settings
- Motion and interaction
- Product/test separation

## Coverage and ownership

Build a capability matrix from the actual Screen Registry, 47-state r29 UI Catalog, Component State Matrix, state/error map and machine contracts. The six review screens are illustrations, not the full application inventory. Do not equate catalog-state screenshots with completed workflows.

For each workflow record: applicable platforms; routes/screens and return path; input validation; owning Feature/application service; typed Owner/Core call; authorization source; normal/empty/loading state; actual pending/success/failed/denied/revoked/unavailable/uncertain outcomes; cancellation and reconciliation; accessibility; tests and remaining binding. Apply only states meaningful to the operation.

Complete the entry, page, menu, form, dialog, detail, confirmation, result and next action. A visible button with no continuation is not coverage. Undefined protocol capability cannot be invented because a competitor supports it. A formally defined but unbound capability needs real reusable UI plus truthful unavailable handling, not omitted UI or pretend success.

## Account and application entry

Implement startup/admission, first use, client/version state, supported connection configuration, identity/account detail, create versus recover choice, login/logout, unlock, device initialization/pairing and supported recovery. Keep selected instance and account context visible where decisions depend on it.

Separate the four credential purposes: login password, TOTP, second-tier password and 24-word RK mnemonic. Never reuse one input as another factor. Ordinary password/TOTP supports paste and applicable password managers; protected display/input follows its precise Owner exception. Do not put secrets in generic state, routes, history, logs or live regions.

Keep immutable test/native environment admission and distribution identity separate from account authorization. Missing Owner binding is unavailable, not a bad password or empty account. Startup integrity blocking has no continue-anyway path. Login success is not a device registration, pairing, maturity, unlock or recovery success.

## Everyday communication

Implement searchable authorized conversation lists, new-conversation and contact entry, supported categories, selected state, identity/avatar, real preview/time/unread/draft/pin/mute/send-state projections where formally supported. No frontend-fabricated counters or universal repetitive preview text. Opening a conversation alone does not create a protocol read receipt.

Preserve search scope, filters, drafts, valid selection and history position. Distinguish empty inbox, no filter results, loading, failure, denial and offline cache. Implement accessible click and keyboard search entry, result navigation and a clear return path. Derive lists/search/counts from authorized projections, not all objects with CSS hiding.

Create a readable timeline with day separators, sensible consecutive-sender groups, bounded long text/multilingual layout, visible sender distinction, precise timestamps and send states. Make quote, source jump, context actions, attachments, history loading, new-message affordance and failure/original-operation reconciliation usable. New events do not forcibly scroll an older reading position.

Start the composer at a compact single line and grow naturally within a bound. Preserve focus, IME composition and multiline shortcuts. Keep attachments/send in stable positions. Put read-only reply cards above and outside the editable buffer, with remove/jump actions. Save drafts through their actual owner; a saved draft is not sent. Do not fill the composer with permanent technical help.

Keep source admission, all required durable enqueues, target delivery, read state, partial result, unknown result and failure distinct. A 30-second optimistic boundary cannot become indefinite success-like progress. Reconcile the original operation when uncertain; do not silently re-encrypt or retry all targets. Do not claim a click completed cryptography.

## Group, Space and Channel

Treat a Group as independent governance without message composer; a Space as declared organization/references; a Channel as independently authorized communication. Sovereign 1:1 stays distinct. A deleted Space does not delete its Channels. Repeated Channel references do not duplicate authority.

Provide Group switching and overview, Space expansion, Channel navigation/details, members/effective permissions, supported join/leave and scoped management, history-access scope, permission changes, posture changes and exact consent. Put routine conversation apart from management without hiding the current role and capability context.

Explain effective read/post/member-management/high-risk eligibility from the current Owner. Group admin does not imply Channel membership or administration; Channel admin does not imply Group admin. Do not reveal undiscoverable names, counts, members, previews or reasons. Recheck authority when dispatching and committing every operation, including alternate keyboard/attachment/CLI paths.

Preserve the three content-mode names, distinct icons and color families. Server-readable consent includes full §28.7 bilingual disclosure, exact channel/epoch/holder/recipient/scope/version, unchecked explicit acceptance and decline/back. A click is not durable ACK; only its Owner result lifts the gate. Keep the required server-readable title/composer notice visible thereafter. Changed scope invalidates prior consent.

## Safety, devices and recovery

Make current account/device and relevant safety facts reachable from the communication context. Implement identity-change handling, device list/detail, pairing, revocation, wipe where supported, high-risk prerequisites, backup, restore, migration, SHBF and isolated MIHR workflows exactly within normative applicability.

Before destructive actions show the precise actor and target, consequence, separate wipe scope where applicable and explicit confirmation. Do not silently revoke the current device. Keep operation confirmation, pending, unknown and actual retirement distinct. A retired source cannot be revived through UI.

Show current device, owner-confirmed mature scope, observation period, tentative pairing, replacement pending and retirement separately. Local age/countdown does not grant maturity; missing/stale facts remain unknown. List actual missing prerequisites for each high-risk action, not a global trusted-device privilege.

Trust Inspector has four independent sections: client release, transport TLS, Layer-0, device/rollback. Each gives source, scope, result, freshness and a permitted next step. Use plain language before technical detail. No aggregate score, universal green shield or fabricated incident.

Keep backup upload distinct from verified backup, restore staging distinct from atomic publication, recovery distinct from new identity, and migration inspection distinct from cutover. Preserve old unknown Outbox outcomes honestly. SHBF account hosting and server eligibility are separate indicators; MIHR remains the correct isolated build with its exact ingress.

Attachments expose accepted metadata before content acquisition. Separate bytes received from verified body; support owner-approved manual download/pause/cancel/resume, isolated reader and explicit export. No arbitrary file import in Web demonstration. Do not open rich formats or host viewers without qualification. Keep five provenance axes separate and preserve historical DASW identifier disclosure before export. Opening/downloading/previewing never manufactures read receipts.

## Settings

Provide normal profile/account, appearance, theme, language, accessibility, supported notifications, privacy/receipt settings, client/version/update and permitted connection settings. Use grouped user tasks and meaningful controls, not fixture toggles or protocol dashboards. Unsupported system capability has a reason and stable boundary; settings must not grant authorization or switch immutable environment.

Support English and zh-Hant consistently; preserve mandatory bilingual disclosures and exact technical names. Missing required consent translation blocks the relevant action. Use actual system fonts and independently checked light/dark/high-contrast themes.

## Motion and interaction

Implement meaningful continuity for conversation/Group/Channel switch, Space expand/collapse, details/members panels, search, menus, dialogs, mobile sheets, composer growth, reply insertion/removal, attachment phases, feedback and theme/window changes. Use 100/160/220ms decoration where appropriate; support cancellation during rapid navigation and immediate reduced motion.

Lock, revocation, account changes, security blocking and mandatory risk disclosure must act immediately. Remove old-account/inaccessible content before any exit animation. Fence late callbacks by principal/session/authorization epoch/operation and selection. Animation never proves business progress or delays a gate.

Use safe initial focus, keyboard traversal, Escape/Back according to owner rules, focus containment and return. Menus/actions must work by keyboard and touch, not only hover. Resize and 200% text must preserve controls and full disclosure. Use actual dp/pt/CSS units for the platform and record native versus browser evidence.

## Product/test separation

Use the same real product pages and components in isolated tests. Put synthetic principals, faults, scenario switches and evidence recording in a separate test service/adapter or Site controller. Test data should represent ordinary friends/family/work/interests with varied conversations, Groups/Spaces/Channels, long text, languages, attachments and real authorization differences derived through the test service.

Do not seed everyone discussing the UI, protocol or current test. Do not hardcode unread, permissions, success or trust in widgets. Preserve mandatory environment notices and synthetic identity/content labels without turning daily product interaction into diagnostics.

Web remains an immutable test build with NC-003 enforcement: no production credential fields, real keys, arbitrary private-file uploads, production connectivity or native-failure fallback. User-entered URLs, backups, QR/deep links and mutable preferences cannot cross environments.
