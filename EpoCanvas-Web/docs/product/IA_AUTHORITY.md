# Organization authority and permission experience — Product 2.1

Verified on 2026-12-13 (Asia/Taipei). This note describes the implemented product-facing model, executable synthetic authority, and the negative tests. It does **not** qualify a real Core, native Owner, account, key distribution, or production permission service.

## 1. Scope and normative mapping

The original Product 2.0 snapshot exposed a flat conversation list. It had no Group, local Space, independent Channel membership, or scoped capability projection. Group overview and permission context could not be constructed from that interface without inventing facts in the UI. Product 2.1 adds an Owner/application projection in `shared/core-ports/organization.ts`; feature code consumes this typed projection and never imports fixtures or adapters.

The source of the following requirements is the sealed `docs/baseline/ECCP_V8_0_COMPLETE_ARCHITECTURE.md` and `docs/baseline/ECCP_V8_0_UI_UX_SPEC.md`, version27/r29.

| Normative requirement | Implemented representation and enforcement |
|---|---|
| §28.1 / §30.20: Group is a Master DAG, without a message timeline | `GroupProjection`; selecting a Group clears `snapshot.selected`. Group `send` is always denied. A Group ID cannot enter the composer, draft or message path. |
| §28.1 / §30.20: Space is Group-local declarative organization | `SpaceProjection` has a parent Group and `authority: group-local-display-only`. Selecting a foreign Group's Space is rejected. Space selection never grants Channel access. |
| §28.4.2: independent exact authorization | Every Group and Channel supplies its own six scoped decisions. No calculation copies a Group role into Channel permissions. |
| §28.1 / §28.13: Channel has independent membership and authority | Channel inclusion is based on its own grant. A permitted Channel remains readable/sendable when its parent Group metadata is not disclosed. Its projected `groupId` and `spaceId` are `null`. |
| §30.20: independent Sovereign rooms | Contact-to-room mappings are explicit account Owner facts. A shared Group does not manufacture a private room or a contact grant. |
| §28.7: semi-public consent | Current account ID, device ID and exact Channel ID bind the disclosure. An ACK for one Channel or an old account never authorizes another. |
| §30.21: separate trust facts | Organization authority is labeled `synthetic-unverified`; no permission decision becomes a release/TLS/Layer-0/device trust score. Existing trust and disclosure flows remain separate. |
| Frozen ECIPC/1 | Draft/save/send/read/query continue through the existing framed JCS client. Organization display intentions are application/Owner intentions, not additional ECIPC methods or frames. |

This iteration implements discovery projections, Group/Space navigation, member visibility, permission explanations, independent Channel selection, local preferences, and existing conversation operations. It does not implement Group governance mutation, policy changes, binding/tombstone authorization, invite acceptance, or new Channel joins. A displayed management capability is an authority fact; it does not claim the corresponding production mutation is wired. Exact dual-scope grants and the normative one-use expiry rules remain requirements for that future Owner binding.

## 2. Product-facing contract

`OrganizationProjection` contains `authority`, `revision`, current Group/Space IDs, current account/device identity, and the already-authorized Group/Space/Channel/contact collections. Its synthetic implementation is `SyntheticOrganizationAuthority` under `adapters/testing/organization/`.

Each `EffectivePermissions` record has these keys:

- `metadata`: permission to disclose this object’s directory metadata.
- `read`: permission to read the exact Group structure or Channel history.
- `send`: permission for the exact conversation to submit a new message. Groups always deny it.
- `viewMembers`: permission to disclose this object's own member list.
- `manageMembers`: an exact-scope member-management capability fact.
- `managePolicy`: an exact-scope policy-management capability fact.

Every decision has `{allowed, reason, scope: {kind, id}}`. The role label is not the authorization algorithm. Independent grants are used to calculate every decision. Runtime release/TLS/session/device/consent restrictions are then checked separately before a write; an ACL permission alone does not bypass these prerequisites.

An absent member list means the current principal lacks its disclosure capability. It is not represented as an empty list, a hidden total count, or a loading list that accidentally reveals names. Directory-only Channel cards have no Core handle, preview, unread count, member list, or content. Undiscoverable records are absent entirely.

The new `ProductServices.organization` port accepts only:

```ts
{ type: 'select-group', groupId }
{ type: 'select-space', groupId, spaceId } // spaceId may be null
{ type: 'select-independent-channels' }
{ type: 'open-contact', contactId }
{ type: 'conversation-preference', conversationId,
  preference: 'pinned' | 'archived' | 'muted', value }
```

The latter operation changes local account preferences. It is not a message or a server governance operation. The strict HTTP test parser rejects extra members and unknown action kinds.

`WorkbenchSnapshot.organization` remains optional for the unchanged standard/empty legacy test profiles. The product composition root explicitly selects `community`. This preserved the existing protocol tests and native/CLI fixtures without silently changing their test meanings.

## 3. Actual fixture size and authority differences

The following counts were obtained by initializing the real `createWorkbench({fixture:'community'})` services and switching principals through the external test control. They are saved in `verification/product/organization-authority/fixture-counts.json`.

| Current principal | Groups | Spaces | Disclosed Channels | Readable Channels | Directory-only | Parent-undisclosed Channel | Contacts | Conversations | History messages | Unread events |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Alex | 4 | 9 | 34 | 33 | 1 | 0 | 12 | 45 | 568 | 18 |
| Maya | 5 | 10 | 36 | 36 | 0 | 0 | 11 | 47 | 564 | 16 |
| Sam | 2 | 5 | 5 | 4 | 1 | 1 | 5 | 9 | 136 | 5 |

These are fresh isolated-session counts, not a production scale or performance claim. Unread is calculated from admitted fixture events, sender identity and that test account's last-opened sequence. Opening a conversation advances the local watermark. It does not forge a remote read receipt.

The fixture includes neighborhood studio work, walks, meals, a shared home, reading, photography, printing and a garden. Maya/Alex have 40 unique chronological messages. Each Channel has purpose-specific text and a description. Channel event creation requires an explicit writer grant on that Channel; a read-only Alex does not publish seed announcements merely because Alex administers the Group. Private fixture history has an account owner so switching accounts cannot relabel another account's 1:1 transcript.

The fixture deliberately includes these counterexamples:

- Alex administers Harbor Collective but cannot see `harbor-board`, cannot send in `harbor-budget`/`harbor-announcements`, and cannot inspect those read-only Channel member lists.
- Maya can moderate `harbor-studio` while lacking Harbor Group member-management authority.
- `harbor-open-call` can be discovered but is not joined; it supplies no timeline or composer access.
- Sam can read and send in `independent-garden` (`herb-table`) without Cedar Group metadata. Parent Group and Space IDs/names/rosters are omitted. The presentation uses Other channels, not a fabricated Group.
- A separate undisclosed Group and Channel provide negative metadata-leak fixtures for Alex.

## 4. Source history, account switching and drafts

The isolated service now owns a mutable outgoing event store. The real application send path records a submitted operation, then updates that same record when the actual MockCore result and synthetic Owner admission are observed. The UI does not select a prewritten success scenario.

An admitted private record is scoped to the originating synthetic account. Switching to another account clears current projections, composition, read positions, traces and selection before publishing the new account's authorized state. Returning to the original account restores its admitted history and explicitly saved drafts. Submitted drafts are not resurrected as new unsent drafts. Local pinned/archived/muted preferences are also account-local.

An admitted Channel record can be projected to another account only when that second account independently has read permission for the Channel. The second account sees the sender and content, but not the author's operation handle or the author's outgoing receipt state. A private transcript is never shared this way. An unacknowledged submission is visible only to its originating account.

If an outstanding operation loses its active account context, its restored presentation is `send.uncertain`. Its original operation reference can be reconciled through the existing `operation.query`; the tests assert a single original send and no resend/re-encryption path. Account switching preserves separate in-memory MockCore draft and operation stores and changes the actual synthetic account/runtime epoch. A Channel revocation uses an admission/disclosure fence; it does not pretend that a Channel membership change is an account switch.

This persistence lasts for the isolated service/workbench session. It is not a production database, encrypted storage, cross-session persistence, or cross-device interoperability result. Closing/resetting the test service intentionally destroys the fixture state.

## 5. Revocation, asynchronous work and metadata disclosure

Authority changes advance the application generation before observer notifications. Revoked conversation content, member metadata, saved drafts, transient composers, viewport state, selection, pending presentation and inspectable traces are removed from the active projection. Locked sessions omit the complete organization projection as well as conversation metadata.

Draft writes and sends capture their original generation and conversation before awaiting Core results, and validate again before publishing. Message reads and attachment disclosure check the same generation after the stream resolves. A saved draft cannot be rebound to a newly selected account. A late response is redacted in the inspector; stale frame payloads cannot restore an old transcript.

The MockCore test authority also rejects direct unauthorized `message.read`, `draft.save` and `message.send` calls, so bypassing a disabled button does not defeat the contract test. Held responses from a retired admission generation return the existing binding error rather than disclosing their old result. The channel stays alive for legitimate new operations.

The HTTP application test service captures the active generation **before awaiting the incoming request body**. This closes the old-account request-body race even when a caller omitted optional generation headers. Requests that arrive under a retired account are rejected; they are not executed as the newly selected account.

All these claims concern the authorized application projections, actual test service and inspected protocol traces. The static browser test build includes synthetic fixtures in its bundle; those fixtures are not private production data. The browser fixture adapter is not a security boundary against a person inspecting its own JavaScript. No production secrecy or Owner qualification is inferred from UI redaction tests.

## 6. External controls and the ordinary product boundary

`createWorkbench` exposes a testing-only `testControl` object for composition roots and tests. That object is absent from `ProductServices`. Its two actions are `switch-principal` and `revoke-channel`. Neither is part of `OrganizationAction` or the ordinary product's navigation/permission controls.

For an isolated remote session, normal `RemoteTestApplication.connect({fixture:'community'})` returns only product services. The separate `connectControlled()` factory returns `{services, testControl}` for an external Site/developer harness. It requests a distinct control token, never the normal session token, and submits to `/v1/sessions/:id/controls`. The normal `/intents` parser refuses organization test-control actions. Cross-session/control-token mismatches are rejected.

For backward compatibility, `ProductServices` still extends the existing `WorkbenchPort`, whose type includes `setHoldSend`, `fastForwardSend` and `executeCommand`; `UiOwnerPort` still includes test fault actions used by adapters. Therefore the current claim is that the actual ordinary product component graph has no call sites for those diagnostics, not that every legacy port type is free of test facilities. Organization test controls are separately typed and absent from the product port.

The service is same-origin guarded, bounded, session-scoped and expiring. A control may retire authority during an outstanding product operation; the old operation is then fenced. The control parser accepts neither arbitrary host commands nor production identities. Existing general fault injection remains a test-runtime capability, not an ordinary product UI control or production Owner interface.

## 7. Actual tests and evidence

Executed in the repository with the installed Node/TypeScript/Vitest environment:

```powershell
npm run typecheck
npm test -- tests/organization-authority.test.ts tests/workbench.test.ts tests/protocol.test.ts tests/product-runtime.test.ts tests/product-runtime-races.test.ts tests/organization-ui.test.ts
```

The focused execution passed **121/121 tests, 0 failures**: 28 authority tests, 37 frozen-protocol tests, 22 workbench tests, 10 application-service tests, 9 asynchronous remote-service tests and 15 organization presentation tests. The authority suite's complete real Vitest assertion results are in `verification/product/organization-authority/test-results.json`. Broader final release testing is reported separately; this note does not substitute these Node tests for native or browser execution.

The 28 authority assertions executed were:

| # | Actual test name | Result |
|---:|---|---|
| 1 | admits rich history through a test authority and derives unread from actual fixture event watermarks | PASS |
| 2 | opens a Group Master DAG as an overview with no timeline/composer or send | PASS |
| 3 | keeps Spaces display-local and rejects a Space from another Group without changing selection | PASS |
| 4 | does not disclose hidden Groups, Channel names, refs, member lists or IDs anywhere in the projection or trace | PASS |
| 5 | projects a discoverable non-member directory card without content, unread, members, Core handle or send rights | PASS |
| 6 | does not turn Group administration into Channel send, policy, member-list or management authority | PASS |
| 7 | enforces the same independent permission at the framed Core test adapter against bypassed UI checks | PASS |
| 8 | scopes every capability independently and omits member lists unless that exact scope permits it | PASS |
| 9 | switches independent accounts only through external controls and resets all old identity disclosures | PASS |
| 10 | allows a Channel moderator without inferring Group management | PASS |
| 11 | honors an independent Channel grant without disclosing or requiring its parent Group metadata | PASS |
| 12 | admits every seeded Channel message under an explicit write grant and gives Maya a nonrepeating two-person history | PASS |
| 13 | retains admitted private history and saved drafts for the original account without exposing them to another account | PASS |
| 14 | publishes actual admitted Channel events to another separately authorized account, without sharing author operation handles | PASS |
| 15 | restores an uncertain original operation after account return and reconciles it once without a new send | PASS |
| 16 | keeps private rooms separate and preserves authorized draft/viewport when navigating Groups | PASS |
| 17 | changes only authorized local conversation preferences without a new protocol method | PASS |
| 18 | binds semi-public consent to each actual Channel and current account/device | PASS |
| 19 | removes revoked content, member metadata, selection, drafts, composers, traces and Core access atomically | PASS |
| 20 | fences a held draft acknowledgement after Channel revocation without sending or leaking late trace data | PASS |
| 21 | fences a held send result and does not replay or re-encrypt the original operation after revocation | PASS |
| 22 | keeps an unrelated Channel functional after a revocation and keeps frozen methods unchanged | PASS |
| 23 | redacts the organization, principal and selected context during lock and restores only authorized facts | PASS |
| 24 | rejects cross-conversation quote fabrication while preserving the original readonly authorized message | PASS |
| 25 | strictly separates closed organization intentions from test controls and new wire methods | PASS |
| 26 | executes community selection/send through actual HTTP business paths and retains independent session isolation | PASS |
| 27 | rejects an old account request body after a concurrent external authority change even without optional headers | PASS |
| 28 | runs the same remote ProductServices and keeps its control object outside the product port | PASS |

No existing protocol assertion was removed or weakened. The earlier new HTTP fixture test originally expected an admitted shared Channel message to disappear after switching to another independently authorized member. That assertion was corrected to require the actual shared message while forbidding the author's private operation handle; a separate session and private transcript remain isolated. This is a deliberate distinction between account-local data and independently authorized Channel history.

## 8. Frozen artifact identity

The baseline and Git HEAD at this verification were both `82fffb94fc8f43266294f254fdcfcca06f66f6fc`. All contract files and generated bindings/validators matched the baseline, HEAD and current working tree byte for byte. The complete comparison, including generated JavaScript validators, is in `verification/product/organization-authority/contracts-unchanged.json`.

| Frozen contract | SHA-256, identical baseline / HEAD / working tree |
|---|---|
| `contracts/ecipc1.schema.json` | `98e9efa5ef066be6e39af30e58f633c8fa1c9da581e138914be6b44f36672910` |
| `contracts/error_registry.json` | `0b15ba10586c2672e8eaf9c696c7ba7fd2dc28882626b9ba1cc11b8ea59b164b` |
| `contracts/source-receipt-v1.schema.json` | `6d9eeea223378090d94d98f01c9fc8895e1f01b0152bf8bc95702365c9283434` |
| `contracts/ui_catalog.json` | `339833bfb4ac07e98c376f06fd07f70789bd69e42f4291bdd9db1f9f5fff08fb` |

The frozen 16 methods, 9 frame kinds, 47-state catalog and central error index remain unmodified. A release commit may advance after this note; the listed artifact hashes are the verification identities, not a claim that HEAD remains at the baseline forever.

## 9. Integration and remaining limits

A real Owner must implement this projection from accepted independent Group/Channel state and real disclosure grants. It must also invalidate the application generation on revocation/account changes, authorize all protected writes, and supply legitimate per-account history/persistence. The new interface does not specify an unauthorized production HTTP protocol, replace normative DAG validation, or create encryption/key-distribution capabilities.

Current evidence is `SYNTHETIC-BACKEND-ONLY` with contract and product-logic regression coverage. It is not `INTEGRATION-VERIFIED`. The missing real Core/native Owner, native platform security qualification, real account authorization and production storage are unchanged blockers. Governance mutations and joins are unavailable until a legitimate Owner path exists. Browser bundle fixture inspection, browser tests and synthetic member records must never be promoted into production security evidence.

## 10. Focused external Runner review

A final focused check of `site/demo/main.tsx` and the actual ordinary `App` dependency graph added `tests/site-product-boundary.test.ts`. It passed **6/6 tests, 0 failures**, followed by a successful strict TypeScript check. Actual assertion evidence is saved in `verification/product/organization-authority/site-boundary-test-results.json`.

The source tests verify that the ordinary App reaches the real chat and flow components without importing the test adapters, Site, protocol inspector, fault console, state atlas or asset gallery. They also reject direct diagnostic action/member call sites in that ordinary component graph. This is a targeted static regression check, not a proof about arbitrary future computed JavaScript.

The runtime tests save a distinctive plaintext canary through the real Workbench/Core draft path, render its actual inspected frame through the real `ProtocolInspector`, then lock or restrict the release authority. The same inspector renderer receives the retired snapshot and contains neither the canary nor organization metadata. These tests cover explicit lock, unqualified release and blocked runtime integrity. They are server-rendered component and service tests, not browser interaction tests.

The Root-owned Runner change additionally closes the monitor and restores the Product view on lock, disables its monitor toggle while locked, and conditions the inspector render on unlocked state. The outer Site controls still contain public synthetic test-account labels and scenario configuration, as an external test harness. They are not a disclosure of the locked product account's transcript or member metadata.

No browser process or browser interaction was executed by this suite. Managed Site browser verification belongs to the separately recorded CUA evidence. The legacy CLI `security status` implementation was read for consistency: it reports Owner-derived Release, TLS, Session and Rollback values separately, labels synthetic transport/native qualification, keeps Layer-0 distinct, and explains SSR as durability policy. This review made no CLI feature or protocol change and does not add Group-management capability to that CLI.
