## § 30 — Exine UI/UX, Interaction Rules and Vector Design Reference `[V8.0-R28-UI-NORMATIVE]`

### 30.1 Scope, precedence and numbered interface rules

This chapter supplies the missing integrated UI/UX specification: information
architecture, full user journeys, local state projections, visual semantics,
reusable SVG source, accessible interaction and a shared presentation View-Model. The architecture is parked pending V7.4 completion and the local synchronization gates; V7.4 remains the only active development line. It is part of the complete v8.0 corpus. It introduces no new
Profile, Capability-ID, primary Clause-ID, network endpoint, token/grant field,
cryptographic algorithm, signed preimage or protocol data format. UI screen
names are local navigation identifiers, not HTTP paths or authorization scope.

The operation owner in the existing numbered protocol sections remains the
source of truth. UI guards improve feedback; authorization, freshness,
idempotency, nonce discipline, atomic commit, expiry and revocation MUST still
be enforced by the owning Worker/service/storage authority at its existing
boundary. A malicious or modified UI cannot grant itself permission. An adapter
that cannot obtain a qualified owner projection MUST show an unavailable or
unknown state and cannot simulate a successful result.

The fixed labels, prototypes, SVG assets and shared View-Model are planning material, not an executed ECCP implementation. The offline review contains no cryptography, raw key ingress, real account login or network authority. Synthetic examples use fictional display data and cannot establish
trust. Production workflows here apply to qualified native desktop/mobile
clients under §31. Every Web build and this offline HTML review are TEST ONLY:
synthetic data, no production login, real key import, production connection or
replacement route. §§30.17/31–32 define the client/source boundaries. Product
integration must bind these rules to actual owners and execute the tests.

| Interface rule | Required behavior | Existing normative source |
|---|---|---|
| UI-R01 — Evidence before outcome | Confirmed success comes only from the qualified owner result for the exact operation and current context; optimistic rendering stays visibly pending | §§2.3, 4.3.2, 16.2, 16.3.4 |
| UI-R02 — Independent assurance axes | Keep client release/admission, server certificate, content encryption, device verification, connection, message progress, backup and each provenance axis separate; no aggregate truth or safety score | §§3.3–3.5, 4.2, 4.5.1, 4.8, 28.6–28.8, 31–32 |
| UI-R03 — Current disclosure | Invalidate incompatible plaintext views and privileged actions on the owner's lock/revocation/context change; stale asynchronous results cannot refill them. Separately authorized retained-history read-only access follows §9.1 and the local owner; it cannot restore sending or server authority | §§7.3, 8.2, 9, 10.5, 24 |
| UI-R04 — Uncertain is not failed | A timeout does not authorize new logical work, regenerated ciphertext or an invented rollback; reconcile the original operation under its owner | §§2.3, 7.1, 16.3.4 |
| UI-R05 — Secret boundaries | No raw key/seed enters generic UI state, telemetry, URL, storage or live region; only the owner's explicit controlled secret-display ceremony may expose its permitted value | §§4.4.1, 5.2, 7.2–7.3, 15.2, 16.1 |
| UI-R06 — Consent is exact | No prechecked consent or blanket downgrade acceptance; the specific device/room/epoch/asset/service scope remains visible and current | §§28.7–28.8, 29.3–29.6 |
| UI-R07 — Authority on every attempt | Visible/enabled buttons and cached roles are hints; dispatch and commit recheck existing authority and registered error precedence | §§4.3.2, 10.5, 28.14 |
| UI-R08 — Data publication is atomic | Backup/restore/message/attachment success follows the owning durable publication, never only upload/download progress | §§15.4, 16.3.4, 29.2, 29.7.3 |
| UI-R09 — No implicit receipts | Navigation, focus, previews, notifications or accessibility events alone are not reading evidence; only an existing explicitly enabled receipt owner can advance its state. Attachment operations never do | §§8.2, 26, 29.2, 29.7 |
| UI-R10 — Honest unsupported states | Hide unavailable creation or explain unavailability; standard DASW v2 generation/server assistance remain disabled despite stale capability flags; retain required bounded legacy read/export/recovery | §§1.3, 4.5.1, 4.8.2, 21.4, 22, 31–32 |
| UI-R11 — Safe rendering | Treat names, content, reasons, file names and external metadata as data; use safe text sinks and closed static SVG templates | §§7.4, 17, 24; §30.12 adds UI-side rejection |
| UI-R12 — Accessible equivalents | Color, animation, sound and a symbol alone never carry the only meaning; all actions and errors have textual/keyboard alternatives | §§2.3, 4.2, 28.7; §§30.6–30.9 |
| UI-R13 — State survives UI failure honestly | An interrupted view may lose presentation, never invent owner completion; recovery uses the owner's durable journal and existing schema | §§8.2, 15.4, 16.3.4, 29.7 |
| UI-R14 — Preserve original identity indicators | Brand artwork and a new theme do not replace Layer-0 shields, their precedence or the separate SHBF/MIHR owner indicators | §§4.2, 4.5.1.1, 4.8.6.1 |
| UI-R15 — Bounded renderer resources | Virtualization, decode work, cancellation and background handling protect input responsiveness while retaining security validation and user position | §§7.1, 18, 24, 29.2 |
| UI-R16 — Versioned adoption | Import presentation changes separately from persisted/wire upgrades; capability disablement cannot strand owner-required old-data access | §§15.1–15.4, 21.4, 22, 29.7.2 |

UI-R labels identify presentation predicates under existing owners; they are
not additional Clause-IDs, server error codes, audit events or permission
bits. Every required predicate applies conjunctively with its owner. When the
screen suggests an action that the owner currently forbids, the screen must be
corrected, not the authorization weakened. Existing origin/private data
boundaries also apply to notifications, accessibility APIs, logs, crash reports,
clipboard affordances and support bundles.

English is the sole normative and conflict-resolution authority. All Chinese assistance and co-normative explanations in the current package use zh-Hant and remain subordinate to the same English rule. Chinese examples are packaged UI-copy defaults, without changing their meaning,
security qualifiers, destructive scope or recipient. A stale/missing required
consent translation blocks that action under its owner; a generic UI label
may use the packaged fallback language with an explicit language indication.

**zh-Hant（共規範）：** 本章補齊完整UI／UX、狀態、流程、SVG及可執行的呈現
參考，不新增Profile、主Clause-ID、線路、grant或密碼格式。畫面路由只屬本機導航。
原owner仍在既有邊界執行授權、冪等、撤銷、期限及提交；按鈕狀態不能授權，改版
UI也不能繞過。UI-R01至16是既有條款的附加呈現驗收，不是新權限、錯誤或稽核事件。
成功只看精確操作結果，未知不當失敗，八種安全／運行狀態分軸，秘密遵守受控顯示
例外，同意不得預勾或擴大。所有輸入當資料、所有外部標記不執行；不得由下載／
焦點／通知製造已讀。能力停用仍保留原owner要求的既有資料匯出／恢復；介面主題
不取代既有信任盾牌及SHBF／MIHR指示。範例與參考控制器不等於實際產品合格。
語系可改文字，不可改授權、期限或承諾；必需同意譯文缺失依owner封閉該操作。

### 30.2 Information architecture, local screens and authoritative state

**EN normative.** This subsection specifies presentation and local navigation.
A screen name, route parameter, UI generation or flow reference below is not
an HTTP route, wire field, credential, Capability-ID, Profile or Clause-ID.
Existing protocol owners and the client/provenance boundaries in §§31–32
remain authoritative; presentation alone grants no operation.
The shared presentation projection and internal intent/event ownership are defined in §§30.10–30.12 and §30.18; the workflows below are native adapters to that shared model, not separate authorities. Missing owner bindings disable the corresponding operation.

**中文對應規則。** 以下螢幕和參數只供本地導航，不創建協議入口或授權。
所有操作仍受原協議 owner 約束；共用控制器見 §§30.10–30.12。
沒有實現或沒有映射到原 owner 的操作顯示不可用，不能由界面猜測執行。

#### 30.2.1 Screen registry and source ownership

Parameters are opaque local protected-store references. A shared/deep link
must pass the existing identity/invitation parser and current authorization
before resolving one; it cannot hydrate a trusted screen from query text.
Passwords, tokens, mnemonic words, keyRefs and signed secret-bearing payloads
MUST NOT appear in routes, navigation history or restored navigation state.
A keyRef remains in its existing owner, not in a navigable URL parameter.

| Local screen | Local input | Trusted presentation source / owner | Primary destination or action |
|---|---|---|---|
| `startup` | none | §31 authenticated release/admission/runtime; build/profile manifest, §22 negotiation, §7 runtime health, §3 trust | Continue only into an admitted native build; Web remains test-only |
| `settings/client` | installation ref | §31 release/update and local-read admission owners | Explain installed version, rejected/required update and retained local access; no Web production fallback |
| `account/create` | selected instance ref | §4.3 registration and §4.4.1 Genesis ceremony | Create the account through the current owner; verify recovery setup |
| `account/login` | selected instance/account ref | §4.3 password-attempt/TOTP state | Authenticate; then resolve device registration and local unlock |
| `account/recover` | account ref or unbound recovery session ref | §§4.3–4.7, §15, §16.1 | Select an actually supported recovery source |
| `security/unlock` | local vault ref | §7.3 bootstrap state | Unlock or enter existing recovery; no plaintext fallback |
| `security/recovery-key` | account ref | §4.4.1 maturity/presence and §6.1 | Routine audit, authorized review or explicit rotation |
| `security/devices` | account ref | §23.4.9 registration and §§4.4.1/9 | Inspect, pair, revoke or separately request supported wipe |
| `security/device` | registered-device ref | Same registration plus verified transfer/wipe record | Show exact target and authoritative operation result |
| `chats` | account ref, local list filter | Committed local message index plus §8 applied sync state | Open an authorized conversation; no automatic read action |
| `conversation` | conversation ref | §§13/16/23/28 message and current access owners | Read permitted content; compose through its actual send owner |
| `conversation/settings` | conversation ref | Current signed room state, §13 or §28 | Show membership, posture and permitted settings |
| `group/overview` | Group ref | §28 Group Master authorization DAG | Navigate Spaces/Channels; no Group message composer |
| `group/space` | Space ref | §28 declared hierarchy | List authorized Channel links; no inherited membership |
| `backup` | account/target ref | §§4.5/15 export, provider and readback records | Bind storage, create backup, select explicit restore |
| `backup/restore` | local restore-session ref | §15 staging/validation/publication state | Preflight, validate, rebind and publish only when authorized |
| `account/migrate` | source-account ref | §14 signed migration and target account owner | Prepare destination, review, announce, choose old-account fate |
| `attachment` | local APR ref | §29 verified descriptor projection and local journal | Explicit/policy download, cancel, open verified body or delete locally |
| `managed/recovery` | managed-account ref | §4.8 qualified isolated build and wrapper results | Managed login/import and individually authorized recovery operations |
| `group/consent` | current room/transition ref | §28.7 exact tuple and disclosure version | Display full disclosure; accept or decline |
| `attachment/provenance` | verified local asset ref | §32 bounded verifier and explicitly labeled §29 legacy reader | Separate exact/protected-content binding, signature, signer trust, declared history and auxiliary association; never infer truth or execution safety |

A screen may show a related link only if the current build supports it; an
unsupported optional module is not an empty inbox, failed login or upsell.
The first-use chooser distinguishes “Create a new identity” from “Recover
an existing identity”; recovery MUST NOT silently generate a replacement RK.
Display names are untrusted text: escape them, preserve the canonical account
or room identity in details, and never execute name, message or error markup.

**中文對應規則。** “創建新身份”與“恢復已有身份”必須分開；恢復失敗不能自動
生成新根密鑰。Group 總覽無訊息時間線，Space 只分組，Channel 獨立授權。
名稱按文本呈現；外來鏈接、名稱和錯誤內容不能構造可信頁面或執行代碼。

#### 30.2.2 Complete generic view states

All screens derive one of the closed `view` states in §30.10. The following
copy is fallback copy; an existing mandatory owner disclosure is displayed
in full and is never replaced by these short strings.

| View | Required behavior | 中文文案 / permitted recovery |
|---|---|---|
| `boot` | No account-scoped content until build/account context is established | “正在啟動並檢查安全環境…” |
| `loading` | Keep skeleton or previously permitted content with a loading label; no fabricated count | “正在讀取…”; cancellation only where the owner permits it |
| `ready` | Render only the verified projection; enable only currently permitted actions | Explicit action label such as “發送” or “開始驗證” |
| `empty` | Use only after a successful complete query establishes emptiness | “暫無會話” / “尚未創建備份”; offer the supported next action |
| `offline` | Identify cached content and last successful sync; keep permitted local reading/drafting | “當前離線；顯示本機已保存的資料” |
| `stale` | Current permission/state cannot be established; disable protected operations | “狀態已變化，正在重新驗證…” / “重新檢查” |
| `disabled` | Explain unsupported build, missing prerequisite or unavailable implementation | “當前構建未提供此功能” or the precise non-secret prerequisite |
| `permission_denied` | Show only the existing normalized denial; no existence or membership leak | “你目前無法執行此操作” / return to a permitted screen |
| `error` | Retain recoverable local data; show classified action and safe diagnostic reference | “操作未完成”; “重試” only for an owner-approved retry |

A network or parser failure MUST NOT become `empty`. A stale badge MUST NOT
retain a green verified meaning. `loading` does not imply account existence.
A currently unsupported operation remains disabled even if an old local
preference says enabled. During revalidation the UI hides actionable grants;
it does not assume a previously valid bearer or cached membership still works.

Operations use `idle/preparing/pending/confirmed/failed/uncertain` as defined
by §30.10. `confirmed` means the particular owner's committed outcome only;
confirming a file upload does not confirm backup integrity or message send.
At §2.3's 30-second optimistic-display boundary, show timeout/uncertain and
an applicable reconciliation action; do not leave an indefinite success-like
spinner, and do not infer that a server mutation rolled back.

**中文對應規則。** 查詢失敗不能寫成“沒有資料”；重新驗證期間不可繼續沿用舊
權限按鈕。超過 30 秒顯示“結果尚未確認”，只能按 owner 規則查證或重試。
“已提交”只代表相應操作，不等於整個嚮導、收件人閱讀或遠端擦除已經完成。

#### 30.2.3 Controller binding and sensitive surfaces

The native adapter plans a typed intent; only its trusted owner may supply result facts to the shared presentation model. The historical names `planIntent`, `reduce` and `deriveView` describe those conceptual stages, not a required JavaScript runtime or new IPC method.
The closed `begin_flow` selector is exactly:

```text
account_genesis | account_login | account_recovery | device_pair |
device_revoke | device_wipe | mnemonic | backup | restore |
account_migration | shbf_migration | mihr | history_policy | dasw
```

The retained `dasw` selector and `request_consent`/`asset_consent` vocabulary
are historical parser labels, not enabled actions. The standard guard rejects
both before owner preparation; an advertised capability cannot reactivate
generation or server assistance under §32.

Each other selector has a fixed screen/owner binding, with `inputRef` referencing
that owner's validated local form context. A DOM value cannot select an
arbitrary backend operation. `inputRef` is not a permission. The owner port's
`prepare/execute/reconcile/cancel` names denote internal adapter calls only.
The existing request schema, endpoint, operation identity, retry bytes,
authorization, expiration and error precedence are unchanged.

```text
onFlowAction(flow, inputRef):
  require flow is in the closed selector set
  require inputRef belongs to this screen's current account/context
  require an enabled, implemented owner mapping for this exact flow
  planIntent(state, {kind:'begin_flow', flow, inputRef})
  # §§30.10–30.12 own prepare, confirmation, execution and reconciliation.
  # The owner validates authority again at its original commit/release point.

onLeaveOrAccountSwitch():
  invalidate the old local view correlation through the shared controller
  close sensitive input/display surfaces and request owner cleanup
  retain only owner-permitted protected journals; never persist secret forms
  # A late committed result stays with its original owner record.
  # It cannot repaint the new account, unlock its controls or create a toast.
```

Password/TOTP inputs allow paste and applicable password-manager support;
secret values remain outside the generic reducer, diagnostics and history.
User-entered recovery material travels inward through the existing owner
input path. No ordinary owner callback exports RK/private child keys.
Mnemonic display uses only §4.4's narrow exception and the lifecycle below.
Notification previews, tooltips, titles and live-region announcements receive
only the currently authorized redacted view, never hidden or unverified text.
Closing a normal dialog differs from satisfying a security gate: Escape,
back, outside-click and route changes cannot unlock a §7.4 fatal runtime,
§7.3 unlock gate or §28.7 unconsented composer.

**中文對應規則。** 所有動作走同一控制器，遲到結果不得覆蓋新帳號或新頁面。
密碼/TOTP可粘貼和使用密碼管理器；助記詞及密鑰仍依原邊界處理。
通知、無障礙播報和圖標提示不得旁路洩露內容；關閉彈窗不產生授權。

### 30.3 Account, recovery, device trust and secret-display workflows

**EN normative.** Account access, data ownership, device registration and
Authorized Trusted Device maturity are separate facts. Every screen MUST
show the applicable distinction; successful login alone does not recover
history, prove RK possession or authorize an export. Owners: §§4.3–4.8,
5.1.1, 6.1, 7.3–7.4, 9, 15 and 16.1.

**中文對應規則。** 登入成功、持有資料密鑰、設備登記和授權可信設備成熟是不同
狀態。界面不能用一個“已驗證”勾號代替這些事實。

#### 30.3.1 General-build account creation

The form displays the selected instance, its current §3/§4.2 trust state,
canonical account-ID preview and recovery choice. Validate the §0 username
syntax locally for assistance and again at the owner; local availability is
not a reservation. The Account ID uses `name#server`, not an upstream alias.
No account password may become RK entropy or replace the local data key.

| Stage / outcome | UI behavior and copy |
|---|---|
| Form incomplete or invalid | Explain the exact field rule; “請檢查帳號格式”; submit disabled |
| Owner checks running | “正在檢查註冊條件…”; keep submitted fields stable, no duplicate submit |
| Fresh TOTP enrollment offered | Show only the ECAS enrollment QR and parameters under §4.3; “請使用支持所示參數的驗證器” |
| Genesis mnemonic required | Enter §30.3.5; no account-use success before its verification completes |
| Owner's account/device setup committed | “帳號已創建”; show actual device/recovery readiness separately |
| Name collision, expired ceremony or changed instance | Show the owner-classified rejection; reprepare the exact affected stage |
| Offline or uncertain commit | “註冊結果尚未確認”; reconcile the same operation; do not create another identity |
| User cancels uncommitted Genesis | Owner destroys only unverified temporary material; no new account-use claim |

The initial TOTP QR is the new ECAS enrollment secret, not an export of a
restored Worker-held TOTP record. Enrollment confirmation, registration and
Genesis use their existing ordering and atomicity; this wizard does not
invent a transaction spanning a provider, device and ECAS database.

**中文對應規則。** 可用名稱提示不是預留；TOTP 二維碼只來自當前新登記程序。
助記詞驗證未完成不能進入帳號使用。結果不明時查原操作，不能重生身份。

#### 30.3.2 Password plus TOTP login

Use `account_login`; the form owns transient input separately from UI state.
The fixed owner controls the password attempt and TOTP ceremony. Repeated
clicks are coalesced while pending; field edits after submission create no
change to the already-bound operation. A new attempt requires the owner's
explicit restart outcome and fresh user input.

```text
renderGeneralLogin(ownerProjection):
  switch ownerProjection.step:
    case ENTER_PASSWORD:
      show account and password inputs; allow paste/password manager
    case PASSWORD_RUNNING:
      show '正在驗證登入資訊…'; suppress duplicate submission
    case ENTER_TOTP:
      show six-digit input bound to the existing attempt
      show no token, verifier or internal account-existence diagnostic
    case TOTP_LOCKED:
      show '暫時無法驗證，請稍後重試'; display owner-provided retry boundary
    case RESTART_REQUIRED:
      clear the expired attempt input; return to ENTER_PASSWORD
    case AUTHENTICATED:
      route by actual device/local-unlock state, not directly to secret export
    case DENIED:
      show the existing non-enumerating login failure
    case CAPACITY_OR_TRANSPORT_UNAVAILABLE:
      show '服務暫時不可用'; retain account text, clear secret input on exit
    default:
      keep login blocked; request the owner's safe reconciliation path
```

The projection labels are local adapter steps, not additional server states.
§4.3 KDF admission applies before real and dummy password work. UI countdowns
never unlock a TOTP lock or extend a login attempt. At zero, display “正在
重新確認可重試時間…”, obtain current owner state, and respect 429/503 and
`EC_LOGIN_RESTART_REQUIRED`; do not run an automatic password retry loop.

**中文對應規則。** 密碼通過後仍須綁定原 TOTP 嘗試；過期須重新登入。
倒計時僅顯示，伺服器才決定能否重試；不區分不存在帳號與錯誤憑據。

#### 30.3.3 Recovery source decision and capability boundaries

The chooser lists only sources supported by the exact build and currently
available locally; unavailable sources remain clearly explained, not invented.

| Source | Existing owner / positive path | Negative or absent path |
|---|---|---|
| Still-accessible trusted device | §16.1 transcript-verified device transfer | No device reachable: offer another actual source, not server reconstruction |
| Complete mnemonic | Worker RK import; authenticate target-account binding | Invalid material or wrong binding: reject, no new key/account fallback |
| Encrypted `.epork` | §15.5 or explicit §4.8 dispatcher and one selected KDF | Unsupported version/resource tuple or failed auth: retain original file |
| Encrypted `.epbak` | §15 staging plus separately available RK source | Backup without RK: “備份文件本身不能解鎖資料” |
| TOTP unavailable, RK usable | §4.3 authorized reset or Worker-generated old OTP | Backup possession alone cannot register a device or authorize reset |
| TCR, if enabled and configured | §4.7 exact requester/quorum/notification gates | Unsupported/hardened requester build: no requester entry or partial setup |
| No usable recovery form | Explain irreversible loss boundary | “未找到可用恢復材料；無法保證恢復原有加密資料” |

A successful import shows “恢復材料已驗證”; it does not yet say “歷史已恢復”.
Target account authentication, device verification, fresh writable Local KEK
context and verified staging publication retain §15.2's ordering.
For a restored TOTP record, only the restricted Worker `generate_totp` path
is available; no “show old secret” or “export old QR” button exists.

TCR enrollment only unlocks setup, not recovery ability. Display actual
threshold, qualified contacts, cooling/expiry, notification and veto status.
A notification link is not the independent OOB verification channel. Never
represent accumulated votes, an operator proposal or a timer as completion.
A hardened build still exposes the existing owner-veto path when applicable;
it must not hide veto because requester recovery UI is absent.

**中文對應規則。** 選擇恢復來源時同時展示“能恢復什麼”和缺失條件。
只有文件沒有 RK 不等於能恢復；TCR 申請、票數和冷卻不是恢復成功。
已有帳號恢復不得變成新建身份；備份中的舊 TOTP 秘密不顯示也不導出。

#### 30.3.4 Unlock, device maturity and pairing

| Current owner fact | Required presentation | Permitted next action |
|---|---|---|
| `UNLOCK_REQUIRED` | Blocking “解鎖後繼續存取加密資料” | Existing PIN/biometric or non-exportable keystore path |
| `BOOTSTRAPPING` | “正在恢復本機加密環境…” | Cancel only to locked state; no manual keyRef reuse |
| `RECOVERY_REQUIRED` | “本機解鎖材料不可用，請選擇恢復方式” | Existing recovery workflow |
| Provisional device | “臨時設備；敏感密鑰操作尚未開放” | Ordinary authorized messaging/local decrypt remain available |
| Authorized Trusted Device | Show four-pillar status without claiming compromise-proof hardware | Only the separately authorized sensitive operation |
| Revoked device | Read-only historical local access as §9.1 permits | No new send/receive/key acquisition; explicit recovery/re-registration |
| Fatal SRI/runtime failure | §7.4 full-screen non-dismissible failure | Only existing qualified reload/recovery; no degraded crypto fallback |

Display maturity based on authoritative registration/authentication facts;
passing 30 days on a UI clock does not promote a device. The standard path
also requires first explicit 2nd-Tier verification on that device. The
The existing Genesis/import/TCR capability authorizes only its exact initialization ceremony and never promotes general maturity. Existing-key review/rotation keeps the standard maturity and fresh qualified UV gates. A headless CLI without that provider displays the supported recovery path rather than a PIN fallback. A missing integrity
signal must not be presented as “secure device verified”.

Pairing uses `device_pair`: display both actual device identities and the
same 12-digit transcript SAS on both devices; require the separate six-digit
OOB entry. Elevated posture also compares the ordered 128-bit fingerprints.
“相同，繼續配對” is enabled only after the owner has all mandatory proofs;
a mismatch uses “不一致，停止配對” and releases no bundle. The user must not
approve a displayed code merely because a remote message asks them to.
After verified import, show the committed target registration/key outcome;
transfer completion does not imply optional chat history was transferred.

**中文對應規則。** 臨時設備只限制原規範規定的敏感操作，不一律禁聊天。
配對需雙方核對同一 SAS 及獨立 OOB；不一致停止。解鎖和運行時故障不能被
Escape、返回或“稍後再說”繞過，舊 keyRef 不能因重新打開頁面而復活。

#### 30.3.5 Mnemonic three-phase lifecycle

Only `mnemonic` bound to §4.4.1 may open the dedicated ephemeral surface.
The common reducer stores neither words, choices nor guessed indices.
No clipboard control, autofill, persistence, navigation restoration, crash
payload or telemetry receives these values. Mobile capture mitigations and
their honest limits remain exactly those in §4.4; no screenshot-proof claim.

```text
mnemonicAdapter(authorizedOwnerSession):
  require all operation-specific §4.4.1 gates still hold
  switch authorizedOwnerSession.mode:
    case GENESIS_UNVERIFIED:
      show owner-issued 24-word surface; start 60-second soft reading cap
      on '我已記下': pause reading timer; enter same-session five-index quiz
      on quiz PASS: owner admits seed; close surface with both cleanup ACKs
      on quiz FAIL or explicit RESET:
        owner destroys only this unverified seed; restart fresh Genesis
      on reading-cap/cancel: invoke the owner's termination sequence
    case ROUTINE_AUDIT:
      request three random indices through the owner
      accept inbound guesses with public BIP39 dictionary assistance only
      owner returns boolean only; no word, answer or index in logs
      on FAIL: offer STEP_UP entry; do not force TCR or reset an active RK
    case EXISTING_KEY_REVIEW:
      require fresh 2nd-Tier Password AND separate qualified UV (§33.6.1)
      if no qualified provider: show V24_AUTH_FACTOR_UNSUPPORTED; preserve RK and ordinary use
      show existing words and owner quiz under the ephemeral protections
      on PASS: close surface with both cleanup ACKs
      on FAIL: destroy review/quiz buffers only; preserve active RK and DID
      another attempt requires a new fresh step-up ceremony
    case ROOT_ROTATION:
      require the same fresh 2nd-Tier Password AND qualified UV as Phase 3 review
      use §6.1's explicit rotation confirmation and owner transaction
      explain new DID/tombstone and invalidation of old paper recovery
    default:
      release no mnemonic; remain locked
```

The cap pauses during the Genesis quiz and resumes only when backing out of
that quiz. It must not erase verification authority mid-quiz. A missing
Worker/UI cleanup acknowledgement removes the view, tears down the affected
Worker and blocks later exports; show “安全清理未獲確認，請重新解鎖”, never
“所有記憶體已物理擦除”. Cleanup only covers accessible writable buffers and
released references, not immutable strings, renderer, GC, OS or camera copies.

**中文對應規則。** 初次失敗可重生尚未使用的 seed；復看失敗絕不可毀掉當前
RK/DID。Phase 3 兩條分支同時要求新輸第二層密碼及獨立合格 UV（§33.6.1），不能互相替代；無適配器明確不支持本地補救，不降級為普通 PIN，也不鎖住正常聊天。
退出需雙方清理確認；未確認則關閉並鎖住後續導出，不讓秘密持續停留。

#### 30.3.6 Device revocation, wipe and account restrictions

The device list displays registration state, last known activity with its
freshness label, and sensitive-operation maturity separately. “在線” is not
registration authority. Show the exact actor and target before confirmation;
do not allow a stale list entry to skip the server's current target check.

| Action/outcome | Required copy and behavior |
|---|---|
| Ordinary revoke preview | “撤銷後此設備不能接收或發送新訊息；已取得的資料可能仍可讀取” |
| Revoke pending | “正在撤銷設備…”; retain target, forbid duplicate mutation |
| Revoke confirmed | “設備已撤銷”; key-healing status remains its separate owner outcome |
| Wipe preview | “同時請求遠端清除；離線或被修改的設備無法保證清除” plus fresh 2nd-Tier input |
| `wipe_requested` | “設備已撤銷，清除命令待設備接收” |
| `wipe_outcome_unknown` | “命令已交付；無法驗證本機資料是否已清除” |
| Target invalid, secret invalid, cooling or unsupported | Show owner-normalized reason; retain previous registration state |
| Lost response | “撤銷結果待確認”; reconcile exact request ID, not a new wipe command |

The requester mirror always has `local_erasure_verified=false`. No “擦除完成”
state or acknowledgement is invented. Current-session revocation invalidates
its protected actions immediately; old local history follows §9.1, not a UI
assumption of remote deletion. 2nd-Tier cancellation/cooling restrictions
remain visible; ordinary login or cached unlock cannot bypass wipe gates.

**中文對應規則。** 撤銷、命令交付和物理清除分開呈現；從不顯示已驗證擦除。
撤銷失敗不能先從列表假刪設備；成功後的舊資料保留邊界仍需如實說明。

### 30.4 Chat list, conversation, sending, read state and offline behavior

**EN normative.** The local message list is a projection of committed state;
cryptographic admission, delivery journals, current room authority and
applied-cursor transactions remain owned by §§8/13/16/23/28. UI immediacy
must not rename a local intent as accepted delivery.

**中文對應規則。** 列表和訊息氣泡顯示持久結果的投影；立即反饋不等於發送、
交付或已讀。沒有相應協議證據就不顯示對應成功標誌。

#### 30.4.1 Chat list and conversation entry

Show conversation name, kind, last permitted local message summary, unread
indicator only from its actual owner, sync freshness and unresolved local
send count. A Group Master entry opens its overview, not a conversation.
A missing/deleted conversation shows the existing nondisclosing unavailable
state; do not distinguish unknown IDs from private forbidden rooms.

| Condition | List/conversation behavior |
|---|---|
| Initial load | Skeleton; no zero-unread or empty-history claim |
| Successful empty index | “暫無會話”; offer only supported create/join actions |
| Offline with local cache | “離線 · 本機歷史”; render only already permitted, decryptable local data |
| Revalidation or changed membership | Disable new protected reads/send; show “存取狀態正在確認” |
| History unavailable | Keep an explicit gap; “此段歷史不可用”; do not remove gap to imply continuity |
| Undecryptable message | “無法解密此訊息”; preserve authenticated metadata allowed by owner |
| Failed current query | Error with refresh; retain safe prior view marked stale, not empty |
| Account switch/lock | Clear former account's rendered previews, selection and notifications |

Opening, focusing, scrolling, loading icons or announcing a screen alone is
not evidence for a network read receipt. The independently authorized existing
room-read owner retains its explicit action/policy; see §30.4.4. Local unread presentation
may change only through its existing local owner and must not imply a remote
receipt. Notification settings cannot override access or cryptographic state.

**中文對應規則。** 載入失敗不是“沒有訊息”；歷史缺口不能被自動掩蓋。
打開頁面、預覽、滾動和讀屏播報本身不證明已讀；既有獨立啟用的回執政策仍歸
其原 owner。鎖屏或切換帳號清除舊內容投影，斷網本身不擦除可讀本地歷史。

#### 30.4.2 Composer eligibility and draft lifecycle

The composer shows the current room kind, encryption posture and send guard.
A draft may exist only in transient memory or the already-authorized
DSK-protected draft storage; never browser localStorage or diagnostic text.
A queued local draft is not a ratchet position until its existing owner
actually admits it. An unsupported offline queue keeps a draft instead.

| Guard | Composer state and copy |
|---|---|
| Current authority, usable crypto and send permission | Enabled; exact content/attachment limits checked before admission |
| Offline | Local draft or owner-supported local queue; “聯網並重新驗證後發送” |
| Worker locked/unavailable | Locked; “解鎖加密環境後發送” |
| Current room/member authority stale | Locked; “正在確認當前發送權限…” |
| Removed/revoked/terminal room | Locked; “目前無法在此會話發送” |
| Missing DSKR generation or required ACKs | Locked; “安全更新尚未完成，暫不能發送” |
| Semi-public consent missing | Locked; open the exact §30.5.7 disclosure |
| Active policy/cap rejects this send | Keep eligible draft; expose the owner's specific safe next action |
| Posture changed from E2EE to semi-public | Abort queued unsent old-E2EE plaintext and zeroize as §28.7 requires |

Do not silently carry a draft or attachment from an old E2EE epoch into a
server-readable epoch. A re-entered/reselected message after consent is a
new explicit user action under the new owner context. A general draft-retain
rule never overrides this mandatory old-plaintext abort.

**中文對應規則。** 離線可寫草稿不代表獲准發送；發送前仍檢查當前權限和密鑰。
半公開轉換必須終止未發舊 E2EE 明文，不可僅換徽章後繼續發出。

#### 30.4.3 Send, retry and result presentation

```text
onSend():
  planIntent(state, {kind:'send'})
  # The fixed send owner captures the validated draft/context once.
  # Admission, persistence and exact-retry bytes remain §§16.3.4/23 authority.

renderSendOutcome(ownerRecord):
  switch ownerRecord.uiMeaning:
    case LOCAL_INTENT: show '待發送（本機）'
    case WORK_IN_PROGRESS: show '正在發送…'
    case PARTIAL_SERVICE_ACCEPTANCE: show '部分發送'; show affected device count locally
    case SERVICE_ACCEPTED: show '服務已接收'; require all required enqueue ACKs
    case RECIPIENT_DEVICE_EVIDENCED: show the exact evidenced device outcome
    case EXPLICIT_READ_EVIDENCED: show only the existing receipt's scope
    case NO_COMMIT_CONFIRMED: show '發送失敗'; offer owner-approved retry/edit
    case COMMIT_UNKNOWN: show '發送結果待確認'; offer reconcile, not blind resend
    case CRYPTO_STATE_RESET_REQUIRED: show '安全會話需重新建立'
    default: show '狀態不可確認'; grant no further send permission
```

`uiMeaning` is an adapter-only closed classification of existing records;
it adds no receipt field to the protocol. A generic HTTP success, upload
receipt, push notification or an `OWNER_RESULT` for a different operation
cannot establish message acceptance. No client creates a new logical send ID
merely because its timeout fired or a button was clicked twice.

Exact retry uses the already committed original bytes and original operation
identity through its owner. The §16.2 fan-out rule remains: all target devices
in the accepted recipient snapshot must reach enqueued before full acceptance;
a permanent target rejection or the existing 30-second partial threshold
shows partially sent and preserves per-target retries. Known partial acceptance
is not erased by a generic uncertain label; identifiers are not exposed to peers.
If ratchet publication/persistence is uncertain,
the authenticated reset/re-establishment path wins; UI cannot call encrypt
again, reuse a nonce, clear a poisoned position or edit a committed payload.
To deliberately send new content, the user starts a new logical message after
the old result has been resolved or its owner permits a separate operation.

**中文對應規則。** “待發送”“服務已接收”“設備已接收”“已讀”不混用。
超時查原結果，不能自動再加密或新建訊息；已提交訊息不可當重試內容編輯。

#### 30.4.4 Delivered/read scope and attachment separation

The baseline sender view stops at service acceptance unless its actual
existing owner provides a verifiable recipient-specific acknowledgement.
§23.4 stream `delivered` means ciphertext was written to an authenticated
device stream; `acked` does not mean a person read it or every device received
it. Do not manufacture aggregate double ticks or “全部已讀”.

An explicit room-read control may invoke `mark_read` only when the current
build has the existing supported receipt operation and the user independently
requests it. A pre-existing receipt policy explicitly enabled independently
may act only under that same owner's original rules; no such policy is created
here. If absent, omit the control and the remote-read label. Never
fallback to attachment fetch/open/thumbnail/render as that action.
A denied receipt leaves the message and download states unchanged.

**中文對應規則。** 沒有實際回執就不顯示已交付／已讀。設備 ACK 不代表真人閱讀。
附件到達、下載、校驗、打開及縮略圖處理都不得觸發已讀；顯式已讀及已獨立
啟用的既有回執政策仍需其原 owner 授權，不由導航或界面推斷取代。

#### 30.4.5 Offline synchronization and return to current state

Display connectivity independently from local crypto readiness. Disconnection
alone is neither revocation nor lock: §§24–25 and the local owner's already
unlocked, readable historical copies remain available with an offline label.
Offline mode cannot reset CRL freshness or invent current server permission.
On reconnect,
refresh the existing account/device/resource authority before new protected
releases. The stream resumes from durable applied cursor, never the newest
received fragment or a UI-local timestamp. Partial UTF-8/events are buffered
by the existing parser and are not added to business messages or live regions.

```text
onReconnect():
  show '正在同步並重新驗證權限…'
  existing sync owner authenticates current stream and requested resources
  if cursor is valid: replay through the existing transactional apply path
  else if owner returns the existing cursor-expired result:
    perform its full initial-sync path; do not send an empty since value
  else: show normalized error/offline; keep applied cursor unchanged
  after each complete durable application: refresh the committed local view
  only then consider pending local intents under refreshed send authority
```

Duplicate transport events must not produce duplicate messages, rotations,
notifications or unread increments. A history-policy banner is shown before
messages governed by that policy after sync. Revocation between SSE slices
stops later unauthorized output; missing remainder does not advance applied
cursor. “已同步” requires the owner's completed applied state, not reconnect
alone. Current read denial does not automatically delete permitted local copies.

**中文對應規則。** 重連不是同步完成；完整事件持久應用後才更新遊標與界面。
斷片和重複重放不得重複應用；先顯示新政策，再顯示其下訊息。

#### 30.4.6 Room posture, membership and management

Show immutable room kind separately from current encryption/privacy posture.
For sovereign sessions, public-room symmetric server-readable operation,
E2EE Group/Channel and semi-public Channel, use the corresponding existing
owner's exact claims. Do not give every encrypted transport the same E2EE
label; server-managed PRK does not imply keys exist only on user devices.

Settings load a current authority projection before enabling member/policy
changes. A local edit is a proposal until the signed state and required
finalization commit. On conflict or lost privilege show “設置已變化，請重新
查看後提交”; never overwrite the winner or manufacture an admin role.
A voluntary leave is not held hostage to missing rekey privilege, but its
remaining-members rekey and new-chain ACK gates may keep sending blocked.
No 60-second UI timer restores old-chain sending. Member/cap errors cannot
silently change privacy posture or obtain consent for a weaker mode.

**中文對應規則。** 類型與姿態分開顯示；對稱伺服器端密鑰不冒稱端對端。
設置草稿不是定案；離群後不得發新訊息，等待換鏈不會自動降級隱私。

### 30.5 Backup, restoration, migration and adopted optional workflows

**EN normative.** These workflows expose the original owners' boundaries and
actual evidence. Visible completion is conditional on the specific durable
result, never on a file picker, provider login, progress bar or optimistic
animation. Existing mandatory disclosures are loaded verbatim from their
owner; compact copy below supplements them and never truncates them.

**中文對應規則。** 選擇文件、登入雲盤和進度到 100% 都不等於驗證完成。
原有強制風險文案完整展示，本節短文案只補充操作狀態。

#### 30.5.1 Backup targets and export

The `backup` screen separates credential connection, last backup creation,
verified readback and restore-test evidence. A connected provider badge must
not imply recoverability. Display timestamp, protected object type/version,
size, current readiness and last verified result only from existing records.
Empty target list offers existing user-controlled providers; no automatic
SHBF enrollment. Hidden/expired provider credentials use reauthorization,
never a plaintext or weaker-encryption fallback.

| Event | Required UI outcome |
|---|---|
| Snapshot preparing/encrypting/uploading | Distinct progress stage; “正在創建加密備份…” |
| Provider write accepted | “已寫入，正在驗證”; no “已可恢復” claim |
| Required readback and owner checks pass | “備份已驗證”; identify the exact snapshot |
| Quota, storage or KDF resource failure | “備份未完成”; preserve prior valid objects and local data |
| Cancel before commit | Owner-specific cleanup; do not claim remote deletion if unconfirmed |
| Lost provider/commit response | Uncertain; reconcile original export, do not re-encrypt under old nonce |
| No verified backup | “尚無已驗證的備份”; offer supported creation or target change |

New writers remain EPBAK2; the UI never disguises v1 as v2. A separate encrypted
`.epork` helps preserve recovery material but is not chat-history backup.
Plain header metadata may expose sizes and RK fingerprint under §15; do not
promise that provider storage reveals nothing about the object.

**中文對應規則。** 連接、寫入、讀回驗證和恢復演練分列；保留原有效備份。
重試交給原 owner，不因進度失敗重用 nonce 加密，也不把 epork 當歷史備份。

#### 30.5.2 Restore preflight, staging and atomic publication

The `restore` adapter accepts an opaque local file/source handle, not a
caller-provided destination database or trusted plaintext. Its selected
account/source context is fixed for the operation; switching accounts aborts
this view and requires explicit owner re-preparation.

```text
restoreAdapter(inputRef):
  parse the chosen file with the existing exact-version dispatcher
  if unsupported/ambiguous legacy format: stop before key use; keep source
  verify file bounds, supported KDF/resource tuple and recovery binding
  if resources or credentials unavailable: show prerequisite, mutate no live state
  authenticate/decompress/import only into §15 isolated staging
  validate required stores, canonical state and complete contiguous WAL prefix
  if integrity/schema/WAL failure:
    do not publish; report exact safe recovery boundary and owner error
  if staging succeeds:
    show '內容已驗證，尚未切換到恢復資料'
    authenticate exact target account and register/verify new device
    establish fresh target Local KEK epoch/journal; rewrap inside Worker
    on explicit final confirmation, request the original atomic pointer swap
  if swap confirmed: show '已恢復已驗證範圍'; describe any unavailable material
  if swap outcome unknown: reconcile durable state, never repeat a guessed swap
```

Preflight may list format, byte size and safely available metadata, but must
not trust unauthenticated header claims as recovered identity or content.
Unknown required stores fail complete restore; optional opaque retention is
explicitly disclosed. Corrupt WAL stops the chain; a verified prefix is not
“全部歷史恢復成功”. No live ratchet state is revived from backup; sessions
re-establish under §15.2/§16. Cancellation before publication retains the old
live state. After committed publication, “取消” cannot imply rollback.
Restored APRs cause no automatic remote availability probes or downloads.

**中文對應規則。** 預檢、驗證暫存、帳號重新綁定、最終切換逐步區分。
缺必需 schema、WAL 斷鏈或認證失敗不發佈半成品；原資料保留。
已提交切換不能用關閉嚮導冒充回滾，恢復附件佔位不自動聯網探測。

#### 30.5.3 Account migration and contact-side continuity

`account_migration` shows source and destination canonical accounts, retained
local history, required target login/recovery proof and separate old-account
choices from §14.3. Before signing/broadcast, show the exact target and a
consequence confirmation; ordinary navigation does not announce migration.
Query/verify the existing newer-tombstone guard. An unavailable authority or
conflicting destination cannot produce an automatic “identity verified” merge.

| Outcome | UI behavior |
|---|---|
| Target preparation incomplete | “新帳號尚未完成驗證”; no tombstone broadcast |
| Signed announcement committed | “遷移公告已提交”; distinguish per-contact delivery from creation |
| Newer/conflicting tombstone | Block automatic rebind; “發現衝突遷移，請通過獨立方式核實” |
| First-use contact key | Existing first-migration verification warning; no prior-known identity claim |
| Signature/key mismatch | Existing forged/invalid warning; preserve prior routing |
| Dual-active chosen | Display original 30-day authority deadline; source marked MIGRATION_PENDING |
| Old-account deletion chosen | Separate explicit destructive confirmation; local history follows owner |
| Response uncertain | Reconcile exact announcement; do not sign a newer timestamp to force a winner |

A UI clock never prolongs dual-active mode. Same-RK signing does not resist
an attacker who already stole that RK; the race guard detects only observed
conflicts. Show “Recovered via Trusted Contacts” for verified TCR continuity,
not ordinary cryptographic migration; community auto-merge restrictions remain.

**中文對應規則。** 遷移公告、聯繫人收到和原帳號處理分開；衝突需獨立核實。
不能重籤更晚時間強行覆蓋，也不能把 TCR 恢復偽裝成普通密鑰連續性。

#### 30.5.4 SHBF opt-in, export and verified migration

Show SHBF only when its existing deployment/account gates permit new use;
retained read-only export is independently available where §4.5.1 requires.
Use the exact storage-container badge `Server-hosted backup (temporary)` and
complete owner disclosure. It is not a Layer 0 trust shield and dismissal does
not remove the badge. Deadline reminders are soft and cannot block messaging
or retained export, imply deletion, or become TCR Beta notices.

`shbf_migration` freezes the existing account-wide target inventory, covering
all devices and both epbak/epork types. Display per-target verification and
any exact owner-signed abandonment separately. A provider PUT or one device's
first backup cannot stand for full coverage. Only after fresh external GET,
required Worker verification, complete coverage and original commit may purge
begin. Show “外部副本已驗證，原副本正在清理” until actual purge confirms;
partial/failed deletion remains pending and charged as its owner specifies.
An inventory-incomplete quarantine keeps the storage warning. Paid capacity
is displayed only through its implemented entitlement path; never invent a
price, payment flow or loss-of-export condition for declining payment.

**中文對應規則。** SHBF 明示選擇且單獨標誌；提醒不是硬期限。
遷移覆蓋全部已凍結對象，逐項讀回驗證後才能清理。清理未證實仍顯示未完成；
付費取消不得被界面變成刪除或禁止導出的理由。

#### 30.5.5 Attachment placeholder, cancellation and completion races

`attachment` receives only §29's redacted verified descriptor/APR projection;
content keys and the complete secret-bearing descriptor stay in the Worker.
A placeholder authenticates metadata, not downloaded content. Display byte
progress as “已接收，尚未完成驗證”; `verified_bytes` remains zero until
whole-object digest, AEAD and publication succeed. No partial decode/preview.

| Authoritative local state | UI copy / controls |
|---|---|
| `PLACEHOLDER_RECEIVED` | “附件尚未下載”; download or allowed local policy action |
| `DOWNLOAD_REQUESTED` | “正在準備下載…”; cancel if still this generation |
| `DOWNLOADING` | “已接收 X / Y，尚未驗證”; cancel; no open/full-file preview |
| `DOWNLOAD_RETRY_WAIT` | “連接中斷，將按既定計劃重試”; cancel; no extra retry loop |
| `DOWNLOAD_PAUSED_POLICY` | “已按網路政策暫停”; valid resume or explicit one-request override |
| `DOWNLOAD_FAILED` | “下載未完成”; owner-approved new cycle; integrity failure erases staging |
| `ATTACHMENT_UNAVAILABLE` | “附件暫不可用”; disclose no server-side cause or hidden existence |
| `DOWNLOADED` | “下載並驗證完成”; open verified local file or explicit local delete |
| `PLACEHOLDER_DELETED` | Remove local item; terminal generation cannot be revived |

```text
attachmentUiIntent(kind, aprRef):
  if kind == DOWNLOAD: shared intent 'fetch_attachment' for current APR
  else if kind == CANCEL: shared intent 'cancel'; owner arbitrates generation
  else if kind == DELETE_LOCAL: existing owner invalidates then deletes locally
  else if kind == OPEN:
    require current owner state == DOWNLOADED and published verified body exists
    use existing local open; do not mark_read
  else: reject local action without calling a transport
```

If explicit cancel wins before publication, invalidate generation, stop its
stream/timer and erase staging before showing the retained placeholder.
If whole-verified publication already won, report “下載已完成”; cancel cannot
pretend those committed bytes were rolled back. Offer a separate local delete.
Deletion wins terminally against late callbacks; it never deletes another
recipient or a shared remote object. A previously verified local body remains
available after remote expiry unless its independent local policy deletes it.

Resume uses the existing exact strong ETag/digest/length/generation. Only the
first offset-zero request with no retained prefix may use null validator.
Changed/weak/missing validators take the existing rejection path; no “continue
anyway”. Retry delays remain 5/30/120 seconds and never bypass current policy.
Remote thumbnails obey the same authorization/policy; inline thumbnails only
render after their own full verification. Neither creates a read receipt.

**中文對應規則。** 取消與完成由持久交易決定；已完成則另行刪除，不假稱撤回。
未驗證前不預覽，遲到回調不能復活已刪佔位；遠端過期不抹掉已驗證本地副本。

#### 30.5.6 MIHR isolated-build flow

Only the separately compiled `mihr-managed` build exposes `mihr`. Its fixed
GitHub/OIDC mode is not a runtime login chooser or a fallback to general TOTP.
Startup first performs §4.8.2 exact manifest/SPKI binding. First trust displays
normalized origin, full fingerprint and intermediary risk; cancellation saves
nothing. Pin mismatch blocks startup; only the separately defined host-entry
and “Replace pin and trust” ceremony can repair it.

Managed login verifies exact provider membership through the owner. Pending
invitations, an unavailable membership service or a changed policy cannot be
shown as active login eligibility. Layer 1 login never proves RK ownership
or permits listing wrappers that require a fresh Layer 2 grant.
Genesis/import uses qualified PRF or the mandatory generated-password wrapper
path, exact dispatcher and public-key/account binding. Unqualified hardware
shows unsupported; it does not reduce Argon2 parameters or switch algorithms.
Apply the complete §4.8.6 disclosure, acceptance and fresh verification before
each high-risk operation; do not reuse a prior five-minute/single-use receipt.

Always show `Managed identity recovery` and its exact four-state projection:
`PRF + PASSWORD BACKUP`, `SYNCED PRF + PASSWORD BACKUP`, `PASSWORD ONLY`, or
`RECOVERY AT RISK`. SYNCED requires actual second-device unwrap evidence;
provider marketing or a synchronized login credential is insufficient.
SHBF-only wrapper custody cannot show all-loss readiness: require the existing
independent wrapper write/readback and retrieval-credential test.

**中文對應規則。** MIHR 是獨立構建，不是普通登入旁加的按鈕。
pin不符阻斷啟動；OAuth登入不等於恢復密鑰。保留固定恢復狀態行；
未在第二設備驗證不能稱“已同步恢復”，只有SHBF副本不能稱全遺失已就緒。

#### 30.5.7 Group hierarchy, history and semi-public consent

Group overview shows authorized hierarchy and administration only. Space is
a declarative container; joining Group or seeing a Channel link does not join
that Channel. Create/link/remove/invite actions use exact existing grants,
permissions, finality and tombstones. A stale map cannot create membership.
Show quota/cap/overclock status from authoritative configuration; higher cap
never means measured performance or implied semi-public consent.

`history_policy` previews the signed history v3 choice and exact epoch or
causal endpoints, administrator and affected room. Reject unresolved,
cross-room or incomparable endpoints before confirmation. Pending policy is
not effective; preserve prior visibility until finalized. After commit show
the durable banner before the next governed message. Keys already delivered
cannot be recalled; erased keys display unavailable, not promised recovery.

```text
semiPublicConsentAdapter(currentTransitionRef):
  owner verifies current account/device/room/epoch/posture-event tuple
  lock composer; abort queued old-E2EE plaintext as §28.7 requires
  display full group-semipublic-risk-v2 text and signed transition reason
  show exact persistent badge and accessible equivalent
  on DECLINE: remain without send authority; allow owner-permitted leave/read
  on ACCEPT:
    require full disclosure shown and explicit verified interaction
    owner signs exact tuple + disclosure version + time with Device Identity Key
    persist local receipt through owner; submit via existing consent operation
    unlock only after owner's durable server ACK for the same current tuple
  on timeout/offline: show '同意尚未確認'; composer stays locked
  on changed tuple/version or revoke: invalidate this ceremony; start new disclosure
```

The persistent badge is exactly
`🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由）`; the sole accept control is
`我已知情並接受，繼續參與`. Load the complete English and Chinese owner disclosure
from §28.7 without shortening or hiding it behind a link. Receipt persistence,
button click, an older epoch's ACK or another device's consent cannot unlock
this composer. Unknown outcomes reconcile the same receipt; they do not
manufacture another consent for a new epoch.

**中文對應規則。** Group、Space、Channel 權限不繼承。歷史範圍必須確切簽定，
缺失材料不保證找回。半公開同意綁定當前設備和epoch，全文先顯示、本地存儲後
伺服器持久確認才解鎖；變更epoch或文案版本須重新同意。

#### 30.5.8 Bounded source proof, legacy verification and unavailable generation

Before exporting a historical DASW asset, the protected export confirmation MUST disclose: **“The embedded signature contains account and device identifiers that the recipient can extract; they will not be silently removed.”** Export requires the existing explicit disclosure/confirmation owner. Preserve the historical signed bytes; this notice does not authorize stripping, rewriting or generating a signature. Do not promise anonymization by omitting a sidecar.

**正體中文輔助說明。** 匯出歷史 DASW 資產前必須明確揭露：「內嵌簽章含有帳號與設備識別資訊，接收者可以提取，且不會被靜默刪除。」沿用既有確認與揭露 owner，不得據此改寫或刪除已簽署位元組，也不以省略旁車檔冒稱匿名。

§32 owns the source-proof and legacy boundary. The standard UI MUST NOT start
DASW v2 generation or server assistance, even when a stale module advertises
`media-provenance`, `flow:dasw` or `asset_consent` enabled. Weak hardware, local
failure or new consent cannot enable plaintext upload. The retained labels
preserve historical parser continuity; the guard blocks before owner prepare.

Qualified native clients may expose the bounded local/export SourceReceiptV1
owner and permitted existing-record verification. This detached proof covers
the exact file version under §32; it is not a C2PA credential and does not alter
ADP v2 transport authentication. C2PA and hidden-watermark creation remain
unavailable until their actual implementation/release evidence exists. An
unsupported source feature cannot block ordinary authorized messaging,
attachment authentication or recovery. Ordinary send uses its normal owner
without promising source signatures.

| Result / axis | Required representation |
|---|---|
| Exact file binding | `match`, `mismatch` or `not_checked`; exact-file-byte language only for that verified scope |
| C2PA binding | Name the verified protected-content scope; do not claim a hash over all final-file bytes |
| Signature | Valid, invalid or not checked; independent of signer trust |
| Signer trust | Accepted, unknown, revoked or status unavailable under current policy |
| Declared history | Not declared, complete for declared references, partial or budget exceeded; never globally complete history |
| Watermark/fingerprint | Candidate found, not found, not checked or unsupported; cannot upgrade the cryptographic verdict |
| Missing receipt | Neutral “未提供來源證明”; neither forged nor verified |
| Legacy DASW v2 | “歷史設備簽名有效” only for that validated signature; perceptual association is not exact current-file byte proof |
| Legacy server assistance | “歷史伺服器端協助；較低保證”; reading creates no new upload permission |

Display the owner's `verdict` without upgrading it. `verified` requires matching
binding, valid signature, accepted signer and completion of all required owner
checks. Malformed/time/resource failure stays unavailable/failed as classified
by that owner. A candidate watermark cannot override mismatch, invalid signature,
revocation or unresolved trust. Current-statement verification and declared
history availability are separate. Changed asset/account/device/authorization
generation invalidates old disclosure; late results cannot refill it. External
source references stay inert and cause no automatic retrieval.

A signature proves the stated signing/binding relationship, not camera capture,
depicted facts, unique authorship, absence of editing or safe execution. View,
verify, export, render and open remain read-receipt independent. §30.17 defines
the closed display projection, safe renderer and bounded resource rules.

**中文對應規則。** 標準版停用 v2 新生成與伺服器協助，舊開關和新同意均不能重啟。
保留有界歷史讀取，感知關聯不冒充精確位元組。SourceReceiptV1 是本地／導出的 ECCP
分離憑證，不是 C2PA；正式 C2PA／水印生成須另有實現證據。綁定、簽名、信任、
已聲明歷史、水印線索分軸，失敗不能靠水印加權通過。缺證明中性，未完成不報成功，
可選來源檢查不阻斷原來允許的基礎通信與恢復。

### 30.6 Visual tokens and components / 視覺變數與元件

#### 30.6.1 Scope and visual intent / 範圍與視覺方向

This section specifies the presentation of the existing ECCP v8.0 contracts. It creates no protocol capability, primary Clause-ID, wire value, authorization path, receipt, or assurance level. A screen illustration is a static design resource with fictional content; it is not an implemented client, a successful cryptographic check, or production evidence. The existing owner of a state remains authoritative. In particular, §§2.3, 3–4, 7, 9, 10, 15–16, 22, 28–29 and 31–32 control displayed facts. The terms `view`, `operation` and semantic icon keys below are presentation projections, never fields added to an existing closed wire schema.

**中文（共規範）：** 本節規定既有 ECCP v8.0 契約的呈現方式，不新增協定能力、主 Clause-ID、線路值、授權途徑、回執或保證等級。畫面使用虛構內容，屬靜態設計資源，不代表客戶端已實作、密碼驗證成功或生產證據。各狀態的既有歸屬條款仍是權威；特別是 §§2.3、3–4、7、9、10、15–16、22、28–29、31–32。本節 `view`、`operation` 與圖示語義鍵均為呈現投影，不得加進既有封閉線路物件。

The visual direction is **Quiet Exchange / 靜序協作**: warm white surfaces, deep ink typography, restrained teal for selection and primary actions, generous spacing, and a clear separation between content and application chrome. Color is not a security verdict. A neutral lock may accompany a currently established E2EE posture, but no green lock, decorative shield, logo, connection indicator, or aggregate “safe” score may imply verified identity, delivery, read state, or device-origin evidence. Existing owner-defined certificate, SHBF and MIHR visual semantics in §30.7.2 are preserved, including their required colors.

**中文（共規範）：** 視覺方向為「靜序協作」：暖白介面、深墨文字、剋制的青綠選取與主要操作、充足留白，並清楚區分內容與應用導覽。顏色不是安全結論。中性鎖形圖示可伴隨已確認的 E2EE 姿態，但綠色鎖、裝飾盾牌、品牌、連線狀態或合併「安全分數」不得暗示身分、送達、已讀或來源證據已驗證。§30.7.2 保留原歸屬條款的憑證、SHBF、MIHR 視覺語義與必要顏色。

Current resources are package-relative under UI_UX/assets and built from the shared catalog. Copy only explicitly selected local assets into a qualified native resource bundle; no network design dependency is required. Current editable SVG sources live in files, not duplicated program mirrors in this chapter. The existing generic icon geometry remains unchanged.

**中文（共規範）：** 本節資源路徑以套件中的 `assets/` 為根。所有檔案均為本地資源；整合者將提供的 `design_assets/` 內容複製到該目錄，或記錄唯一的套件路徑映射，不需連線至設計網站。下文提供完整獨立 SVG 原碼；24 個單獨通用圖示由 §30.7.5 完整 sprite 等價展開。

#### 30.6.2 Tokens / 視覺變數

`UI_UX/model/ui_catalog.json` owns the current semantic colors, foreground/background pairs, typography and component spacing. Its `tokens` object is the complete current presentation registry; generated SVG and HTML must consume it. Values are visual resources, not message/control fields. No safety score is computed from them. The existing owner symbols remain distinct from generic content-encryption icons.

Use the full token set atomically. Meaningful status needs text and shape in addition to color. Text/control contrast must be checked for each actual pairing; decorative borders do not define the only actionable boundary. Teal means completion of the named operation only, not general safety. A theme change cannot alter an owner fact or the wording of a required consent. Native dark/forced-color/high-contrast implementations require their own measured palette and platform evidence; the supplied light review is not a dark-mode qualification.

**zh-Hant。** 語義色、文字與圖示須同時表達狀態，不合成安全分數。視覺主題不得修改原 owner 事實或必要同意文字；目前圖稿不代表原生深色模式或無障礙驗收。

#### 30.6.3 Typography, density and layout rhythm / 字體、密度與版面節奏

| Element / 元素 | Exact design rule / 設計規則 | Chinese interpretation / 中文說明 |
|---|---|---|
| Typeface | System font stack from the token file; no downloaded font. Chinese uses a locally available CJK fallback. Logo lettering is paths. | 使用系統及本機中文字體；字標為路徑，無網路字體依賴。 |
| Body and risk disclosure | 16 px / 24 px minimum base; long disclosure may use 28 px leading. Weight 400. | 正文與風險至少 16 px；長說明允許更寬行距。 |
| Control label | 14 px / 20 px, weight 550–600; never all caps except inherited exact tokens. | 操作標籤清楚易讀；僅既有精確狀態使用全大寫。 |
| Metadata | 12 px / 18 px only for nonessential times or ancillary metadata. Do not place required risks, errors or consent in this tier. | 時間等次要資料可 12 px；必要風險、錯誤與同意不得縮小。 |
| Headings | 20/28, 24/32 and 32/40; hierarchy through size, weight and whitespace rather than gratuitous decoration. | 以字級、粗細與留白建立層次。 |
| Spacing | 4 px base; ordinary container padding 16 px compact, 24 px desktop; related rows 8–12 px; sections 24–32 px. | 使用 4 px 基準；相關內容靠近，章節分隔充分。 |
| Targets | 44 × 44 CSS px design target; 24 px icon centered inside. Compact glyphs remain inside an adequate, nonoverlapping target. | 圖形尺寸不等於可點擊尺寸；小圖示仍有完整操作區。 |
| Cards and fields | Controls radius 8; cards/messages 12; dialogs 16; pills 999. A decorative card border never substitutes for a control boundary. | 圓角有固定層次，不用裝飾邊線冒充輸入框。 |
| Reading width | Text paragraphs about 45–72 Latin characters, or 24–40 CJK characters where space permits; message bubble maximum 560 px. | 長段落限制行寬；手機自然換行，不強行維持桌面寬度。 |
| Motion | 100/160/220 ms for cosmetic transitions; zero delay for security blocking; reduced-motion is immediate. | 動畫不能延遲鎖定、撤銷或隱私提示；減少動態時直接完成。 |

#### 30.6.4 Component contracts / 元件契約

| Component / 元件 | Required states and presentation / 狀態與呈現 | Behavioral boundary / 行為邊界 |
|---|---|---|
| Primary/secondary/destructive button / 按鈕 | Default, hover, keyboard focus, pressed, unavailable-with-reason and busy-with-label; the action's verb stays readable. Destructive action uses danger text and an explicit verb. | A busy state blocks accidental duplicate submission through the existing idempotency owner. Cosmetic disabled state is not authorization. / 忙碌狀態與既有冪等機制配合，禁用外觀不能代替授權。 |
| Text/password field / 輸入欄位 | Persistent label, optional hint, value, focus, invalid state, reason, and correction path; error text is adjacent and programmatically associated. | Do not use a placeholder as the only label. Ordinary passwords permit password managers and paste; scoped secret-display exceptions keep their owner rules. / 提示字不能代替標籤；密碼管理器、貼上與秘密顯示例外分開處理。 |
| Navigation row / 導覽列 | Icon + title + optional secondary text; selected state has a shape/edge and `aria-current`, not color alone. | Capability-ineligible features have no action control. A legitimately discoverable but currently unavailable action includes the reason. / 不支援能力不留可操作入口；可被看見的暫不可用項目說明原因。 |
| Message / 訊息 | Sender, content, time and separate send state; local pending items are visually identifiable. Incoming skeleton becomes text only after its owner permits plaintext publication. | A failed decrypt never substitutes invented text. New content does not force scroll away from an older reading position. / 解密失敗不捏造正文；新訊息不搶走閱讀位置。 |
| Attachment card / 附件卡 | Verified metadata, type, byte count, clear action, transfer phase and optional network reason. “100% received” and “verified” remain separate. | No partial plaintext/preview before required complete validation; thumbnail validation is independent; download/open/render never synthesizes a read receipt. / 部分暫存不得預覽，縮圖獨立驗證，下載開啟渲染不產生已讀。 |
| Status chip / 狀態標籤 | Icon + explicit axis-specific label. Essential information survives without color and in forced-colors mode. | Chips have no implicit click target; provide a real labeled button when details are interactive. / 標籤本身不暗藏互動，詳情使用真正按鈕。 |
| Persistent disclosure / 持續揭露 | In-flow banner above content/composer, complete required text, current reason and explicit choices. | Security disclosures are never only a tooltip, toast, collapsed accordion or screen-reader-only text. / 必要風險不可只放提示框、暫時通知、折疊區或隱藏文字。 |
| Dialog / 對話框 | Label, explanatory body, safe initial focus, scoped actions, focus containment and return. Use a full-height scrolling page at narrow widths for long disclosure. | Ordinary dialogs may close with Escape; security owners may prohibit dismissal. §7 integrity failure cannot be escaped into normal operation. / 一般對話框可 Escape；完整性硬阻斷仍不可繞過。 |
| Progress / 進度 | Determinate only with a known total; otherwise an honest phase and elapsed/wait description. On error show the retained state and next permitted action. | No invented ETA, stalled 99%, fabricated transfer verification, or success before the owning commit. / 不捏造預估時間、驗證百分比或提交前成功。 |
| Toast / 暫時通知 | Noncritical completion feedback only, polite announcement; linked persistent history/detail if action is needed. | Permission loss, irreversible risk, failed backup and posture change require persistent in-flow treatment. / 權限喪失、備份失敗、隱私變更不能僅靠暫時通知。 |
| Empty/offline/stale/error state / 空白與異常 | A title describing the actual condition, what remains available, and a supported next action. Cached timestamps are explicit. | “No messages” must not replace loading, denied access or failure. Offline cached content never pretends to be freshly synchronized. / 空白不能掩蓋載入、拒絕或錯誤；離線快取不冒充最新。 |

Immediate feedback follows §2.3, but optimistic presentation is not confirmation. The generic optimistic state ends by 30 seconds under its owner contract; the UI shows failure, partial completion or an unconfirmed outcome, as appropriate, instead of inferring that the server did nothing. For §16.2 fan-out, every required target's durable enqueue acknowledgement is needed for `sent`; a partial acknowledgement is `partially sent` and retains the existing message identity for permitted retry. Already committed ciphertext must not be re-encrypted merely to animate a retry. An authorized long-running transfer may display honest specific progress under §29, distinct from message acknowledgement. Historical/test DASW timing examples retain their 250 ms and one-second progress bounds but grant no production generation or assistance. Bounded verification follows §32 resource/cancellation rules; a progress timer cannot enable a disabled action.

**中文（共規範）：** 即時回饋遵循 §2.3，但樂觀呈現不等於確認。一般樂觀狀態依歸屬契約在 30 秒內轉為失敗、部分完成或結果未確認，不推定伺服器端完全未執行。§16.2 扇出須全部必要目標耐久入列才顯示「已傳送」；部分 ACK 顯示「部分已傳送」，允許重試仍保留原訊息身分，不可為動畫而重新加密既有密文。合法長時間傳輸按 §29 顯示真實階段，不混同訊息 ACK。歷史／測試 DASW 保留 250 ms 與每秒更新要求，但不授權正式生成或伺服器端協助。有界驗證依 §32 資源／取消規則，進度計時不開啟停用動作。

The main thread renders, captures input and dispatches typed tasks. It does not perform the cryptographic work assigned to §7 Workers and never receives raw key material through a visual component. Attachment cards consume only the authenticated redacted metadata and opaque references already authorized by §29. A render exception must not unlock a composer, retain unauthorized plaintext, or convert a failed operation to success.

**中文（共規範）：** 主執行緒僅渲染、處理輸入與派發型別化工作，不能取代 §7 Worker 密碼運算，也不能經視覺元件取得原始金鑰。附件卡只使用 §29 已授權的驗證後去秘密中介資料及不透明參照；渲染例外不得解鎖輸入框、保留未授權明文或把失敗改為成功。

### 30.7 Brand and status icon system / 品牌與狀態圖示系統

#### 30.7.1 Brand mark, wordmark and favicon / 主標誌、字標與網站圖示

The original mark consists of two open bracket forms and two short conversational strokes. The open center represents exchange without enclosure; this is a brand metaphor, not a cryptographic claim. It must not be enclosed in an approval seal or accompanied by “certified secure”. Standard display is a monochrome ink or reversed mark. Teal is permitted on the application favicon and primary-action system; it does not indicate a room's privacy posture. Minimum normal mark size is 24 px, with 8/64 of the mark's viewBox reserved as external clear space; the favicon may be 16 px. The wordmark uses original outline letters, no font license dependency, with a preferred minimum width of 118 px. Do not stretch, skew, rotate, recolor individual strokes as safety status, or put notification/verification meaning into the negative space.

**中文（共規範）：** 原創標誌由兩個開放括弧和兩條對話短線構成；中間開口象徵交流，不是密碼保證。不得放進認證章或配上「安全已認證」。通常採深墨單色或反白；網站圖示可用青綠底，但不表示房間隱私姿態。一般標記至少 24 px、外側留白為 viewBox 的 8/64；favicon 可 16 px。字標使用原創路徑字母，建議至少 118 px 寬，無外部字體授權依賴。不得拉伸、斜切、旋轉或以單筆顏色／留白承載驗證狀態。

These files are an original R24 design proposal adopted as the reference artwork for this UI specification. They are not evidence of ownership clearance, registered trademark status, or an existing official ECCP logo. Branding approval and product distribution remain separate from drawing the assets.

**中文（共規範）：** 這些檔案是本次 R24 原創設計與 UI 規格參考圖，不構成商標已註冊、權利已審查或既有官方標誌的證據。品牌採用與產品發布是另外的工作，不由繪圖完成而推定。

**Source / 原碼：`UI_UX/assets/brand/logo-mark.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/logo-wordmark.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/favicon.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
#### 30.7.2 Preserve the existing owner-specific indicators / 保留既有專屬標誌

**Layer 0 server certificates.** §4.2 remains authoritative: OC green `Official Server`, DTC blue `Authorized Server`, valid AC gray with its expiry, and Custom Root purple with the matching local root display name. Additive precedence remains OC > DTC > AC > Custom Root after the relevant validator and freshness rules. Expired certificates/CRL degradation use the established amber treatment; known revocation and mismatch use the established red treatment. An expired, rollback-ambiguous or unverifiable required CRL cannot retain a positive valid-certificate badge. No-cert/community and explicit no-revocation paths keep their existing full warning and acknowledgement rules. These colors apply to the certificate axis, not encryption, real-world person identity or read status. The host's existing shield geometry is preserved.

**中文（共規範）：** 第零層仍由 §4.2 決定：OC 綠色官方、DTC 藍色授權、有效 AC 灰色與期限、自訂根紫色並帶本機根名稱；通過相關驗證及新鮮度條件後，加法模式仍依 OC > DTC > AC > 自訂根。到期與 CRL 降級用既有琥珀處理，已知撤銷與不符用紅色；必要 CRL 到期、回滾不明或不可驗證不得保留正向有效徽章。無憑證／社群與明示無撤銷能力仍保留原完整警告與確認。這些色彩只說明憑證，不代表加密、真實人物或已讀；宿主既有盾牌幾何保持不變。

`layer0-reference-shield.svg` below is a neutral reference for a new implementation that has no existing artwork. It is explicitly not a verified original official asset, and does not authorize replacement of an existing shield under the SHBF overlay rule. Its color and text come only from the original validator's projection. A gallery must not paint every server official green.

**中文（共規範）：** 下列 `layer0-reference-shield.svg` 僅供沒有既有美術資產的新實作參考，不冒稱已核驗官方原圖，也不授權因 SHBF 重畫原盾牌。其顏色與文字只能依原驗證器投影；展示頁不得把所有伺服器畫成官方綠。

**SHBF server eligibility.** Preserve §4.5.1's circular bucket-and-upload glyph, border gradient `#fde68a → #d97706` and fill gradient `#f59e0b → #78350f`. The glyph overlays the unchanged Layer 0 shield at its lower-right corner, without obscuring the original shield's principal identity. The dark pill sits beneath the server-indicator unit. The exact `SHBF: ALLOWED` composition has a green dot and amber border only when the authoritative coherent payload permits it. `SHBF: BLOCKED` has red text/treatment and a non-color shape distinction; an enabled but ineligible server, revocation, mismatch or relevant snapshot failure cannot render the allowed composition. Disabled/unavailable configuration follows the original HIDDEN rule. The default file is the shared glyph only, not a complete allowed or blocked state.

**中文（共規範）：** 保留 §4.5.1 琥珀圓形桶＋上傳箭頭，邊框與填色使用上述精確漸層。圖形附在未改動的第零層盾牌右下角，不遮蔽其主體，深色 pill 放在完整伺服器指示單元下方。只有權威一致負載允許，才可顯示綠點、琥珀邊框及精確 `SHBF: ALLOWED`；`SHBF: BLOCKED` 使用紅色與不同形狀，啟用但不合格、撤銷、不符或適用快照失敗不可畫成允許。設定未啟用則依既有 HIDDEN 規則；default 檔僅是共享圖形，不是完整資格狀態。

The 176×100 reference composition places its glyph center at (88,26). The host aligns this glyph anchor to the lower-right overlay anchor of the already-rendered shield; it may render the same geometry and pill through separate layout slots to avoid enlarging or distorting the shield. All gradient and accessibility IDs are remapped per instance before multiple inline copies are inserted. The standalone account badge instead has the exact title `Server-hosted backup (temporary)`, the shared circular glyph and its own Layer 3 position. It is absent for `not_opted_in`, and stays according to the original committed-state/purge rules. It must never reuse the server eligibility overlay position, shield, `ALLOWED/BLOCKED` wording or green-dot eligibility meaning. Loss of new-write eligibility does not silently remove retained read/export rights.

**中文（共規範）：** 176×100 參考組合的圓形中心為 (88,26)，宿主將此錨點對準既有盾牌右下角；可將共享幾何與 pill 放在不同版面槽位，避免拉大或扭曲盾牌。多份內嵌前，漸層與無障礙 ID 須逐實例改名前綴。獨立帳戶徽章則使用精確 `Server-hosted backup (temporary)`、共享圓形圖形及自身第三層位置；`not_opted_in` 不顯示，其後依原提交／清除規則保留。不能復用伺服器端資格覆蓋位置、盾牌、ALLOWED/BLOCKED 或綠點資格語義。新增寫入資格失效不會靜默取消保留的讀取／匯出權。

**MIHR.** Preserve the independent key-and-organization glyph, exact title `Managed identity recovery`, the four closed state tokens and their exact English accessibility labels in §4.8.6.1. A translation can be added beside the exact status, not silently replace the token. The row is persistent on the required MIHR account/recovery/RK screens and is not dismissible by preference. `SYNCED PRF + PASSWORD BACKUP` requires the existing actual second-device verification; a local success or provider promise cannot select it. This indicator is distinct from trust, SHBF, TCR and Beta.

**中文（共規範）：** MIHR 保留獨立的鑰匙＋組織圖形、精確標題、四個封閉狀態 token 與 §4.8.6.1 英文無障礙標籤。可加譯文，不可偷偷換掉精確狀態。在規定的 MIHR 帳戶／恢復／RK 畫面持續顯示，不能由偏好關閉。跨裝置已同步狀態必須有既有第二裝置實際驗證，本機成功或提供者承諾不能代用。它不與信任、SHBF、TCR、Beta 混用。

**Source / 原碼：`UI_UX/assets/brand/layer0-reference-shield.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/shbf-eligibility-badge-default.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/shbf-eligibility-badge-enabled.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/shbf-eligibility-badge-blocked.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/shbf-account-temporary.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
**Source / 原碼：`UI_UX/assets/brand/mihr-recovery-status-v1.svg`**

The current presentation source is the version-neutral UI_UX/model and UI_UX/assets tree. Historical executable and vector mirrors remain in the archived complete package; they are not current native evidence.
#### 30.7.3 Orthogonal visual states / 分軸視覺狀態

| Axis / 軸 | What it answers / 回答的問題 | Required distinction / 必要區分 |
|---|---|---|
| Server certificate / 伺服器憑證 | Which trust certificate was accepted under the current root/freshness rules? / 現行信任規則接受何種憑證？ | Original color and issuer label; not a room confidentiality badge. / 保留原顏色與發行者，不當作聊天保密徽章。 |
| Identity information / 身分資料 | Did the relevant protocol verify the current cryptographic binding? / 相關協定是否驗證當前密碼綁定？ | Unconfirmed, protocol-verified, changed and revoked differ. No invented real-world identity verification. / 未確認、協定驗證、變更、撤銷分開，不虛構真人驗證。 |
| Content visibility / 內容可見性 | Who can read newly authorized content under the current posture? / 當前姿態允許誰讀新內容？ | Neutral E2EE; prominent server-readable semi-public or escrow-assisted search disclosure; unknown is explicit. / E2EE 中性呈現，伺服器端可讀與輔助搜尋醒目披露，未知不可省略。 |
| Network / 網路 | Is the applicable connection usable, reconnecting, offline or blocked? / 連線可用、重連、離線或阻斷？ | Connected never implies synchronized, encrypted, delivered or read. / 連線不等於同步、加密、送達或已讀。 |
| Operation / 操作 | Preparing, waiting, committed, failed or uncertain? / 準備、等待、提交、失敗或未確認？ | A progress animation supplies no commit evidence. / 動畫不能提供提交證據。 |
| Message receipt / 訊息回執 | Which existing acknowledgement was actually verified? / 實際驗證哪種既有回執？ | Local queue ≠ service enqueue ≠ delivery ≠ read; partial enqueue is explicit. / 本機、伺服器端、送達、已讀分開，部分入列明示。 |
| Attachment / 附件 | Not downloaded, transferring, verifying, available, paused or unavailable? / 附件取得與驗證進度？ | Staged bytes are unverified; local verified copies follow their own retention. / 暫存未驗證，本地已驗證副本遵循自身保留規則。 |
| Client release / 客戶端發布 | Is this native installation admitted by §31? / 原生版本是否准入？ | Release/runtime/update/account permission remain separate; Web is test-only. / 發布、運行、更新、帳戶權限分開；Web 僅測試。 |
| Provenance / 來源證據 | Which §32 checks actually completed? / 實際完成哪些檢查？ | Binding, signature, signer trust, declared history and auxiliary candidates are independent; historical perceptual matching is not exact-byte proof. / 綁定、簽章、信任、歷史、候選分開；感知匹配非精確位元組。 |

A small viewport may stack these rows or move noncritical detail behind an explicitly labeled detail action. It may not hide an active degradation, uncertainty that blocks an action, account-required persistent badge, or the full disclosure needed before consent. For semi-public operation, retain the exact persistent label `🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由）` and add the plain, prominent explanation “伺服器端可讀取轉換後的新訊息 / The server can read new messages after the transition”. The supplement clarifies the existing v2 disclosure; it does not replace or soften it.

**中文（共規範）：** 小螢幕可垂直排列，或將非關鍵詳情放入具名操作；不能隱藏當前降級、阻止操作的未知狀態、帳戶強制徽章或同意前完整風險。半公開須保留既有精確持續標籤，再醒目補上伺服器端可讀新訊息的白話說明；補充只是釐清 v2 揭露，不替代或弱化原文。

Source provenance is not a photo-truth detector. SourceReceiptV1's headline
“簽署及文件位元組綁定已驗證” requires its exact eligible §32 owner verdict. For an
admitted C2PA verifier use “簽署及受保護內容綁定已驗證” and name its actual scope.
Neither proves facts, unique authorship or safe execution. Historical DASW v2
has only historical-signature/perceptual-association labels and cannot receive
these positive binding headlines. Historical server-assisted records retain
“歷史伺服器端協助；較低保證”, with no new-assistance action. Existing `provenance`
icon keys and `status-atlas.svg` retain historical meanings; §30.17 defines
current result rows. Missing proof is neutral; candidate watermarks cannot
repair failed hashes/signatures/trust.

**中文（共規範）：** 精確檔案位元組、C2PA 受保護內容、歷史感知關聯有不同標題與
範圍。原圖示鍵只保留歷史呈現，不授予生成權限。缺憑證中性；水印候選不能推翻
雜湊、簽章或信任失敗，來源有效也不代表內容事實或執行安全。

#### 30.7.4 Icon registry / 圖示對映表

All generic icons use `viewBox="0 0 24 24"`, `currentColor`, 1.75 unit strokes, round caps/joins and no embedded text. The 24 IDs below are a closed build-owned allowlist. Reusing a glyph requires an explicit axis label; it does not merge the states. MIHR, SHBF and the Layer 0 shield have their separate owner assets and must not be aliased to generic `key`, `backup` or `content-private` glyphs.

**中文（共規範）：** 通用圖示均使用 24×24 viewBox、currentColor、1.75 單位線條、圓端點／圓接角，不嵌文字。下列 24 ID 是建置端封閉白名單；共用圖形仍須明示軸與文字，不合併狀態。MIHR、SHBF 與第零層盾牌使用其獨立資源，不得別名成通用鑰匙、備份或鎖。

| ID suffix after `ec-icon-` | Label / 標籤 | Context / 適用範圍 |
|---|---|---|
| conversation | Conversation / 會話 | Conversation navigation or empty state |
| hierarchy | Spaces and channels / 空間與頻道 | Declarative hierarchy; not inherited access |
| person | Identity information / 身分資料 | Relevant verified binding or explicit unconfirmed label |
| device | Device / 裝置 | Device list and details |
| key | Recovery key / 恢復密鑰 | Generic RK management only, not MIHR badge |
| identity-change | Identity changed / 身分資料變更 | Existing change or pin-repair flow |
| content-private | E2EE state / 端對端加密狀態 | Neutral ink; no blanket security verdict |
| server-readable | Server can read / 伺服器端可讀 | Semi-public, disclosed escrow or explicit assistance context |
| network | Connection / 連線 | Connectivity only |
| offline | Offline / 離線 | Local offline mode |
| sending | Awaiting result / 等待結果 | Queue/pending/verification with exact text |
| sent | Required queues accepted / 必要佇列接收 | Sending owner; further receipt labels require their own evidence |
| partial | Partial enqueue / 部分入列 | Existing fan-out partial result |
| alert | Attention / 注意 | Warning, denial, failure or uncertainty with reason |
| attachment | Attachment / 附件 | No preview or verification implied by paperclip |
| download | Download / 下載 | Authorized body fetch action or phase |
| pause | Paused / 暫停 | Policy pause with reason |
| retry | Retry / 重試 | Only the owning contract's permitted retry |
| backup | Backup / 備份 | Generic backup navigation, not SHBF badge |
| recovery | Restore / 恢復 | Available data recovery flow |
| settings | Settings / 設定 | Preferences |
| more | More actions / 更多操作 | Real labeled menu button |
| send | Send / 傳送 | Composer action, not receipt |
| source | Source evidence / 來源證據 | Bounded provenance, never image truth |

#### 30.7.5 Current static icon sources / 現行靜態圖示源碼

`UI_UX/assets/icons.svg`, `assets/icons/` and `assets/brand/` retain the existing authored glyph geometry and the distinct Layer-0/SHBF/MIHR indicators. The local catalog maps each current state to a fixed semantic icon and explicit label. No remote SVG, dynamically supplied path, external href or user-selected symbol ID enters the renderer. UI labels do not replace the protocol's original badge precedence.

#### 30.7.6 Deterministic safe rendering pseudocode / 確定性安全渲染偽碼

The following is complete renderer pseudocode for the supplied geometry format. The build step validates and freezes the local registry. At runtime, icon names are enum values produced by the UI projection, never SVG strings supplied by a user, message, attachment, server display name or profile. General uploaded SVG remains ordinary untrusted attachment content; it must not enter application chrome or the trusted icon renderer. The full executable view/model example is owned by §30.12; this algorithm specifies the visual boundary and does not duplicate cryptographic or authorization logic.

**中文（共規範）：** 下列是對所交付幾何格式的完整渲染偽碼。建置時驗證並凍結本地登入表；執行期名稱由介面投影枚舉產生，不能來自使用者、訊息、附件或伺服器端名稱提供的 SVG 字串。使用者上傳 SVG 仍屬不可信附件，不能進入應用導覽或受信圖示渲染器。完整可執行 view/model 範例由 §30.12 提供，本算法限定視覺邊界，不重做密碼與授權邏輯。

```typescript
// BUILD INPUT: the bundled assets/icon_geometry.json, checked against its
// release manifest. Never load this registry from a message or remote URL.
type NodeSpec = Readonly<{ tag: "path" | "circle" | "rect";
                           attrs: Readonly<Record<string, string>> }>;
type Geometry = Readonly<{ children: readonly NodeSpec[] }>;
type Registry = Readonly<Record<string, Geometry>>;
const NS = "http://www.w3.org/2000/svg";
const allowedAttrs = Object.freeze({
  path: new Set(["d"]),
  circle: new Set(["cx", "cy", "r"]),
  rect: new Set(["x", "y", "width", "height", "rx", "ry"])
});

function validateBuildRegistry(input): Registry {
  require(input.version === 1 && input.viewBox === "0 0 24 24");
  require(input.presentation.fill === "none");
  require(input.presentation.stroke === "currentColor");
  require(input.presentation["stroke-width"] === "1.75");
  require(exactIconIds(input.icons).equals(COMPILED_24_ICON_IDS));
  const out = Object.create(null);
  for (const id of COMPILED_24_ICON_IDS) {
    require(/^ec-icon-[a-z-]+$/.test(id));
    const children = input.icons[id].children;
    require(children.length >= 1 && children.length <= 8);
    for (const node of children) {
      require(Object.hasOwn(allowedAttrs, node.tag));
      require(Object.keys(node.attrs).every(k => allowedAttrs[node.tag].has(k)));
      for (const [key, value] of Object.entries(node.attrs)) {
        require(typeof value === "string" && value.length <= 2048);
        if (key === "d") {
          require(parseStaticSvgPath(value).isFiniteAndWithin(-1, 25));
          // This build-only parser accepts SVG path command/number grammar;
          // it does not execute markup, expressions, URLs or CSS.
        } else {
          require(/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value));
          require(Number.isFinite(Number(value)) && Math.abs(Number(value)) <= 48);
        }
      }
    }
    out[id] = deepFreeze(copyStaticNodes(children));
    // copyStaticNodes returns {children:[{tag,attrs}...]}; labels are a
    // separate reviewed translation catalogue, never executable attributes.
  }
  return deepFreeze(out);
}

// A local, hydration-stable context; neither account IDs nor remote strings
// become DOM IDs. Reuse the same serialized counter seed during hydration.
function createRenderContext(buildOwnedRootId, initialCounter = 0) {
  require(/^[a-z][a-z0-9-]{0,31}$/.test(buildOwnedRootId));
  require(Number.isSafeInteger(initialCounter) && initialCounter >= 0);
  let counter = initialCounter;
  return {
    nextId() {
      require(counter < Number.MAX_SAFE_INTEGER);
      return buildOwnedRootId + "-" + (++counter).toString(36);
    }
  };
}

function renderIcon(doc, registry: Registry, iconId, context, a11y) {
  require(Object.hasOwn(registry, iconId)); // unknown ID fails closed
  const svg = doc.createElementNS(NS, "svg");
  for (const [k,v] of Object.entries({viewBox:"0 0 24 24", width:"24",
      height:"24", fill:"none", stroke:"currentColor", "stroke-width":"1.75",
      "stroke-linecap":"round", "stroke-linejoin":"round", focusable:"false"})) {
    svg.setAttribute(k, v);
  }
  if (a11y.decorative) {
    svg.setAttribute("aria-hidden", "true");
  } else {
    const prefix = context.nextId();
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-labelledby", prefix+"-title "+prefix+"-desc");
    for (const [suffix,text] of [["title",a11y.label],["desc",a11y.description]]) {
      require(typeof text === "string" && text.length <= 512);
      const n = doc.createElementNS(NS, suffix);
      n.setAttribute("id", prefix+"-"+suffix);
      n.textContent = text; // never innerHTML, even for translated labels
      svg.appendChild(n);
    }
  }
  for (const spec of registry[iconId].children) {
    const node = doc.createElementNS(NS, spec.tag);
    for (const [k,v] of Object.entries(spec.attrs)) node.setAttribute(k,v);
    svg.appendChild(node);
  }
  return svg;
}

function renderStatus(doc, projection, context) {
  // deriveView/owner supplies a closed axis + state tuple; no isSecure flag.
  const definition = STATUS_CATALOGUE.lookupExact(projection.axis, projection.state);
  require(definition !== undefined);
  require(projection.allowedToDisplay === true);
  const row = doc.createElement("div");
  row.className = definition.compiledClass; // static token classes only
  row.appendChild(renderIcon(doc, ICON_REGISTRY, definition.iconId, context,
    {decorative:true}));
  const label = doc.createElement("span");
  label.textContent = TRANSLATIONS.lookup(definition.labelKey);
  row.appendChild(label);
  // No networking, read receipts, authorization changes, downloads or writes.
  return row;
}

function chooseShbfAsset(ownerProjection) {
  // This consumes the existing owner's current coherent result; rendering
  // never becomes an eligibility check or a protected-write authorization.
  if (ownerProjection.configurationEnabled !== true) return null;
  const p = ownerProjection.currentAuthoritativePayload;
  if (!p || p.display_state !== "ALLOWED" || p.eligible !== true ||
      p.trust_state !== "valid") return "shbf-eligibility-badge-blocked.svg";
  return "shbf-eligibility-badge-enabled.svg";
}

function inlineTrustedComplexAsset(compiledAsset, context) {
  // The build allowlist contains only the supplied paths, gradients, text,
  // shapes and local refs. This never parses runtime/user SVG markup.
  const prefix = context.nextId();
  const clone = cloneBuildOwnedTree(compiledAsset);
  const idMap = mapEveryLocalId(clone, old => prefix+"-"+old);
  rewriteOnlyLocalIdReferences(clone, idMap); // url(#...), aria-labelledby
  require(noExternalRefsEventsScriptsImagesOrForeignObjects(clone));
  return clone;
}
```

Each standalone asset contains a root `title` and `desc`, with `role="img"` and `aria-labelledby`. When the same information is already written beside the icon, its inline copy is decorative (`aria-hidden="true"`, `focusable="false"`); do not announce the same status twice. Icon-only buttons have an accessible name on the button, with a decorative child icon. Brand images have the accessible product name only when not repeated as adjacent text. `currentColor` inherits in inline SVG; an external `<img>` cannot be assumed to inherit its parent's color, so choose the correct compiled theme asset or inline trusted geometry. Reference screens contain `<text>` for readable source and portability; their fonts are local fallbacks, not embedded or fetched.

**中文（共規範）：** 獨立 SVG 具有 title、desc、role 與 aria-labelledby。相鄰文字已表達同一含義時，內嵌圖示設為裝飾，不重複朗讀；純圖示按鈕由按鈕本身提供可存取名稱。品牌名稱未被相鄰文字重複時才由圖像朗讀。currentColor 在內嵌 SVG 承襲，外部 img 不能假定承襲；應選正確編譯主題或受信幾何。參考畫面的 text 使用本地字體回退，不嵌入或遠端載入字體。

### 30.8 Accessibility, responsive behavior and input / 無障礙、響應式與輸入

#### 30.8.1 Accessibility target / 無障礙目標

The design targets WCAG 2.2 AA. That is an implementation and assessment target, not a claim that these SVG references or a future ECCP product are certified or conformant. The normative reference is [WCAG 2.2](https://www.w3.org/TR/WCAG22/); ordinary modal behavior follows the [WAI-ARIA APG dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Safe text insertion follows the [OWASP DOM based XSS prevention guidance](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html). These are documentation references, not asset dependencies.

**中文（共規範）：** 設計以 WCAG 2.2 AA 為實作及評估目標，不表示參考 SVG 或未來產品已通過認證／符合性檢測。以上為 W3C／WAI 和 OWASP 官方參考，不是資源網路依賴。

| Topic / 項目 | Required implementation target / 實作目標 |
|---|---|
| Text contrast / 文字對比 | At least 4.5:1 for ordinary text; 3:1 only for qualifying large text. Measure actual foreground/background pairs, not isolated swatches. / 一般至少 4.5:1；符合大字條件才可 3:1，須量實際前景背景。 |
| Non-text / 非文字 | Functional icons, necessary control boundaries and meaningful graphical states at least 3:1 against adjacent colors. Pure decoration is not used to convey required information. / 功能圖示、必要邊界與有意義圖形至少 3:1。 |
| Targets / 點擊範圍 | This design targets 44×44 CSS px. WCAG 2.2 AA's target-size criterion has a 24×24 minimum with exceptions; do not present 44 as that AA threshold. / 本設計目標 44，不把它混稱 AA 的 24 最低要求。 |
| Focus / 焦點 | Visible 2 px outline plus 2 px offset, using focus token; focused controls are not hidden behind sticky composer, banners or dialogs. / 2 px 外框加間距，焦點不被固定區遮住。 |
| Text resize / 放大 | Preserve content and operations at 200% text enlargement. Reflow at 320 CSS px effective width; no horizontal page scrolling for normal interface prose. / 200% 字體與 320 CSS px 重排不損失功能。 |
| Color and mode / 顏色與模式 | Every required state has text and shape. Respect forced colors and increased contrast; retain an actual outline, not only box-shadow or tint. / 文字形狀雙重表達，高對比模式保留真實邊線。 |
| Motion / 動態 | Honor `prefers-reduced-motion`; remove shimmer, pulsation and decorative transitions. Persistent progress includes static phase text. / 減少動態時移除閃動與裝飾動畫，保留階段文字。 |
| Language / 語言 | Set document language; mark localized fragments, preserve inherited exact consent strings, and use bidi isolation for account names/identifiers in prose. / 標明語言，精確同意文字不任意改，混排識別字隔離方向。 |
| Announcements / 播報 | Polite, coalesced operation/status announcements; assertive only for a new action-blocking condition. Never expose locked/private content through hidden live regions. / 適度合併播報，阻斷才強提示，不透過隱藏區漏出內容。 |
| Forms / 表單 | Real labels, accessible descriptions, error association and valid autocomplete semantics. Preserve user input on ordinary correction failures except where the security owner requires zeroization. / 標籤、說明、錯誤關聯完整；一般錯誤保留輸入，秘密零化例外遵循原條款。 |

An ordinary modal dialog focuses its title or first safe meaningful item, keeps keyboard focus inside the modal, makes background controls inert, closes with Escape when dismissal is allowed, and restores focus to its invoking control or a meaningful fallback when that control no longer exists. A long risk disclosure initially focuses the heading, not the acceptance button. Do not require hovering to reveal a necessary instruction. §7 Wasm integrity and other non-dismissible security blockers remain blocking: Escape cannot bypass them, and their safe exit/help/reload options are exactly those the owner permits. Full warning text may scroll naturally on a small screen; it must not be collapsed, clipped, or replaced by a link. Reading position or scroll-end detection alone is not proof of comprehension or valid consent.

**中文（共規範）：** 一般模態將焦點放在標題或安全且有意義的項目，限制焦點於框內、背景 inert、允許關閉時 Escape 可關閉，並還原到發起控制項或合理替代處。長風險先聚焦標題，不預設聚焦接受。必要指示不可只靠滑鼠停留。§7 Wasm 與其他不可關閉安全阻斷仍有效，Escape 不得繞過，只提供原條款允許的退出、協助或重載。小螢幕可自然捲動完整警告，不可折疊、裁切或只給連結；捲到底不等於理解或有效同意。

#### 30.8.2 Responsive layout / 響應式版面

| Effective viewport / 有效寬度 | Layout / 版面 | Required persistence / 必須保留 |
|---|---|---|
| 320–599 CSS px | One principal pane: list, conversation or detail. Explicit Back preserves route and scroll position. Full-width stacked disclosure/actions. / 單主面板，有返回與捲動還原。 | Current privacy/consent block, applicable account badges, send result and composer availability. / 隱私、同意、帳戶徽章、傳送結果與輸入狀態。 |
| 600–1023 | Two panes only when each meets its minimum usable width; otherwise one. Detail becomes a sheet or route. / 可用寬度足夠才雙欄，否則單欄。 | No consent text squeezed into an unreadable rail; modal/sheet still follows focus rules. / 風險不可擠成窄欄，焦點規則不變。 |
| 1024–1279 | Navigation + conversation list + main conversation; inspector moves behind labeled detail action. / 導覽、會話清單及主區，詳情另開。 | Main conversation maintains readable line width and current status. / 保留主內容行寬與狀態。 |
| ≥1280 | Optional persistent inspector. Reference 1440 layout uses 80 / 288 / 744 / 328 px columns. / 可顯示固定詳情欄。 | Inspector is supplementary; primary security information stays in main context. / 詳情不是唯一安全資訊位置。 |

Widths are CSS pixels after zoom, not device pixels. Containers use flexible tracks and minimums, not a bitmap scaled down to fit. A virtual keyboard changes the visual viewport: keep the labeled composer above it with safe-area padding, leave message content scrollable, and never cover the only error or confirmation control. Use logical CSS properties for RTL; mirror directional navigation arrows where appropriate, not the brand, time, cryptographic identifiers or content-private lock. Long filenames, server names and explanatory text wrap. Full fingerprints used for a sensitive comparison remain available in full with clear grouping and copy/view actions only where their owning policy permits; ellipsis is never the sole comparison value.

**中文（共規範）：** 寬度以縮放後 CSS 像素計，不按設備像素；使用彈性軌道與最小寬度，不把桌面截圖縮小。虛擬鍵盤出現時輸入區避開鍵盤與安全區，訊息仍可捲動，錯誤／確認不能被擋住。RTL 用邏輯 CSS，適當鏡像導覽箭頭，不鏡像品牌、時間、密碼識別字或鎖。長檔名、主機名、說明可換行；敏感指紋比較須能看完整值，依原政策提供複製／檢視，不能只用省略號判定。

#### 30.8.3 Keyboard, IME and input safety / 鍵盤、輸入法與輸入安全

The composer exposes a visible Send button at all widths. Enter-to-send may be a declared user preference, with Shift+Enter for a newline; the active rule is shown in help or desktop hint. While an IME composition is active, Enter confirms the composition and must never send. The handler checks both composition state and the platform's composing event indicator; legacy key code 229 is treated as composition where required. Composition-end ordering cannot cause the same Enter press to become a second send. Repeated key events, double-clicks and assistive activation route through the same existing operation/idempotency owner. No unregistered global shortcut may initiate a destructive operation, consent, backup abandonment or identity repair.

**中文（共規範）：** 所有寬度都有可見傳送按鈕。Enter 傳送可作為明示偏好，Shift+Enter 換行，說明目前規則。輸入法組字時 Enter 只確認文字，不能送出；同時檢查 composition 狀態及平臺旗標，必要時將 229 視為組字。compositionend 的事件順序不能讓同一 Enter 再觸發送出。重複按鍵、雙擊與輔具啟動均走同一既有冪等歸屬，不用未登入快捷鍵執行破壞、同意、備份放棄或身分修復。

Ordinary password fields support paste and password managers. That usability rule does not override §4.4.1's tightly scoped mnemonic display and clipboard prohibition, Worker custody, volatile-memory display, timeout/quiz sequence or zeroization. No preview or analytics event contains recovery words, passwords, PRF material, raw keys or attachment descriptors carrying keys. Dangerous user strings are rendered as text, isolated for bidirectional display and bounded according to their existing input owner; escaping for SVG/HTML is not a substitute for protocol validation, and display normalization must not change the bytes that are compared or signed.

**中文（共規範）：** 一般密碼欄支援貼上與密碼管理器，但不覆蓋 §4.4.1 助記詞顯示／剪貼簿禁用、Worker 持有、揮發顯示、逾時／測驗與零化。預覽或分析事件不得包含恢復詞、密碼、PRF、原始金鑰或帶鑰 descriptor。不可信字串以文字呈現、隔離雙向方向並遵循原輸入限制；SVG／HTML 跳脫不代替協定驗證，顯示正規化不改簽署／比較位元組。

### 30.9 Screen layout and reference specification / 畫面配置與參考規格

#### 30.9.1 Current review inventory / 現行審閱清單

The six current SVG boards are registered in `UI_UX/model/ui_catalog.json`: Windows workspace and Trust Inspector; Android navigation, consent and quote card; NSL and migration journeys; Ubuntu CLI; attachment/provenance and device management; and the control-state atlas. Each board lists its source owners, English labels, zh-Hant assistance and the persistent synthetic/planning boundary. `UI_UX/review/index.html` is the offline assembled review surface. Layout sketches do not create a protocol result, membership or permission.

#### 30.9.2 Screen invariants / 畫面不變條件

**App shell and conversation.** The desktop shell's inspector is optional; the main conversation still contains current privacy state and blocking notices. On compact screens, route changes replace the main pane and preserve explicit Back navigation. List previews are clearly stale when their source is stale. The compose area has a persistent label and truthful availability reason; a posture change immediately locks it and follows the original queued-plaintext zeroization contract. The UI does not promise preservation of drafts that the security owner requires to erase. A history policy change banner appears in the original owner-defined order before the next message under that policy; “joined after” and selected bounded history never become “complete archive”. Unknown or erased historical keys are unavailable, and a layout does not create a recovery path.

**中文（共規範）：** 桌面詳情欄可省，但主區仍保留隱私狀態與阻斷。小螢幕替換主面板並保留返回；舊快取預覽標為可能未更新。輸入區持續標籤及真實可用原因；姿態變更立即鎖定並依原條款零化排隊明文，不承諾保存原規則必須清掉的草稿。歷史政策橫幅依原順序在新政策訊息前出現；加入後／有限歷史不冒充完整檔案，不可用金鑰也不被版面變成新恢復途徑。

**Identity change.** The supplied change screen is specifically the existing MIHR server SPKI binding-repair situation. It does not invent a generic contact-verification ceremony. A real product populates the two full fingerprint values from the local stored and current validated observations; this artwork intentionally uses descriptive placeholders instead of fabricated hashes. Old binding remains preserved until the existing explicit repair flow succeeds. It offers no “trust anyway” shortcut, no auto-repair on timeout and no hidden downgrade. Other account/device identity-change screens reuse the layout only with their own existing owner, predicates and permitted actions.

**中文（共規範）：** 身分變更圖特指原 MIHR 伺服器 SPKI 綁定修復，不虛構通用聯絡人驗證。產品由本機保存與當前觀測填入完整指紋；本圖刻意用說明佔位，未捏造有效雜湊。原綁定保留至明示修復成功，不提供直接信任、逾時自修或暗中降級。其他帳戶／裝置變更只能在自身歸屬與允許操作下重用版面。

**Recovery and backup.** Account access, RK/data ownership, live device registration and historical message availability remain distinct. General and MIHR builds do not present each other's mutually excluded login mechanisms. TCR remains gated by its actual Beta/setup/enrollment state, not by a universal recovery tile. Recovery file selection, status and errors never imply that every message or a sibling device's live ratchet can be restored. SHBF's account badge reflects committed opt-in and retained objects, not the login server's ALLOWED pill. The migration screen reports external readback and purge separately and must not remove the temporary-storage badge or claim cleanup after only a successful upload.

**中文（共規範）：** 帳戶存取、RK／資料所有權、裝置註冊與歷史可用性分開。一般版和 MIHR 不混出互斥登入方式，TCR 依真實 Beta／設定／加入狀態，不由通用恢復方塊解鎖。檔案選擇與成功不表示可恢復每則訊息或另一裝置的活躍棘輪。SHBF 帳戶徽章反映已提交選用與保留物件，不是登入頁 ALLOWED。遷移將外部讀回與清除分開報告，不能只上傳成功就移除暫存徽章或宣稱清除。

**Attachments and permissions.** Metadata is shown only after its authenticated descriptor is accepted. A thumbnail is a separately verified object, not a promise that the body is authenticated. A policy pause names the relevant local preference; an explicit one-request override does not rewrite global settings. 401/403, missing permission and object unavailability use their existing owner outcomes; UI copy does not reveal hidden room membership or the precise reason for normalized absence. “Open local copy” is shown only when a complete authorized local copy actually exists and retains its downloaded state. The unavailable card in the reference sheet offers only an information action; it does not claim the same APR is both unavailable and locally downloaded. Progress must never label staged bytes “verified bytes”. Cancel affects the current fetch as defined; local removal does not imply deletion of a remote shared object or others' copies.

**中文（共規範）：** descriptor 驗證接受後才顯示中介資料；縮圖是獨立驗證物件，不保證主體通過。網路暫停說明本地偏好，單次繼續不改全域設定。認證／權限／不可用沿原結果，文案不洩漏隱藏成員關係或正規化不存在的具體原因。「開啟本地副本」須確有完整且獲准本地副本，並維持已下載狀態；參考圖的不可用卡只提供說明，不把同一 APR 同時畫成不可用與本地已下載。暫存進度不能稱已驗證位元組；取消下載與本機移除不宣稱刪除遠端共用物件或他人副本。

**Semi-public.** The 390 px screen includes the exact complete §28.7 Traditional Chinese disclosure, its current signed reason, and the only consent-grant control's exact wording. Layout line breaks do not alter the underlying text. The full English co-normative disclosure is supplied by §28.7 for English locale, not a shorter paraphrase. Read-only and leave choices are real alternatives; leave reports membership removal and local purge truthfully, including retryable failure. A signature-in-progress or server-ACK-pending state stays write-locked. Consent never transfers to another device, room, posture epoch or disclosure revision. The visible supplement “server can read” remains after consent.

**中文（共規範）：** 390 px 圖保留 §28.7 完整正體風險、當前簽定原因及唯一同意控制的精確文案；版面換行不改原文。英文語系使用 §28.7 完整共規範英文，不換成摘要。唯讀、退出都是真選項；退出如實報告成員移除與本地清理，包括重試失敗。簽章中或等待伺服器端 ACK 仍鎖寫；同意不轉移至其他設備、房間、世代或揭露版本。接受後仍持續顯示伺服器端可讀。

#### 30.9.3 Current SVG sources / 現行 SVG 原碼

Full editable SVG files and their rasterized review images live in `UI_UX/assets/screens/`; authored inputs are the catalog and `UI_UX/tools/build_review.py`. The complete former illustrations remain in the historical package and are not copied verbatim into this chapter. The current build reads only current UI inputs, never archived generators. No screenshot of a browser or native app is represented as a product implementation.

#### 30.9.4 Bounded design verification / 有界設計驗證

The supplied drawing and token files permit deterministic checks of XML parsing, prohibited elements/attributes/external references, duplicate IDs, icon viewBoxes, token equality, source completeness, and stated foreground/background contrast. Reference rendering should cover light/dark desktop, 390 and 320 CSS px, long text, forced colors, reduced motion, 200% text, RTL, keyboard focus, IME and the non-dismissible blocker behavior. Static SVG rendering does not execute those interactive behaviors, so it cannot count as their product acceptance. Actual screen-reader, keyboard, target-platform and product-state integration remain implementation verification tasks; they do not require inventing another visual revision when no defect has been observed.

**中文（共規範）：** 所交付資源可確定性檢查 XML、禁止元素／屬性／外部參照、ID、viewBox、變數一致性、源碼完整與色彩對比。參考渲染涵蓋明暗桌面、390／320、長文、高對比、減少動態、200% 字體、RTL、焦點、輸入法與不可關閉阻斷。靜態 SVG 不執行互動，不能算產品驗收；真實螢幕閱讀器、鍵盤、平臺及狀態整合仍屬實作驗證，不因沒有觀察到缺陷而無限新增視覺版本。

`assets/asset_manifest.json` records file hashes for the static resource set. `assets/generate_assets.py` uses only the Python standard library to reconstruct the assets deterministically. A hash binds the supplied file bytes; it does not certify the design, prove accessibility or authenticate any application state. No part of this section changes the original 136-Clause-ID registry or turns unexecuted conformance cases into PASS.

**中文（共規範）：** 資源清單記錄檔案雜湊，標準函式庫生成器可確定性重建；雜湊只綁檔案位元組，不認證設計、無障礙或應用狀態。本節不修改原 136 個 Clause-ID 登入，也不把未執行案例改成 PASS。

### 30.10 Trusted projections, independent axes and one-way data flow `[V8.0-R28-UI-PLANNING]`

本節是 **presentation-only 的可執行參考模型**，不是新的 ECCP 協議實現或授權來源。`modelVersion=1`、UI generation、operation ID、回調 sequence、`localRead`、各狀態標籤均僅存在於客戶端記憶體及可信 owner adapter；不得加入網路請求、JWT、簽名 preimage、manifest、資料庫協議對象或既有線格式。UI 按鈕的存在、勾選和啟用都不是權限。既有 owner 在執行入口和提交點繼續執行原有全部帳號、設備、房間、epoch、consent、keyRef、撤銷和資源檢查。

單向流為：**既有 owner 的已驗證事實 → 封閉展示投影 → 不可變 reducer → 純 `deriveView`／render plan → 安全文本與固定 SVG**；使用者動作只進入 `planIntent`，形成對既有 owner 的操作意圖。owner 的提交結果經可信 adapter 返回，才能更新 `confirmed`。任何 DOM 事件、使用者訊息、第三方 postMessage、日誌文本或伺服器端未驗證 JSON 都不能直接送入 `reduce` 的 `owner_*` 分支。函數名和字段名本身不驗證來源；將 trusted ingress 綁定到既有 owner 是集成必須完成的責任。

#### 30.10.1 Local closed presentation fields and state ownership

| 對象／字段 | 精確職責與拒絕條件 |
|---|---|
| `projection.modelVersion` | 精確整數 `1`，僅選擇本地參考模型；未知值、0、字元串或額外字段拒絕 |
| `projection.revision` | adapter 在展示域內分配的正安全整數；較舊合法投影被忽略；不是伺服器狀態版本或排序證據 |
| `auth` | `generation,status,accountRef,deviceRef`；status 閉集 `signed_out / locked / authenticated / unavailable / revoked`；僅說明 owner 對當前 UI 會話的投影，不創建會話或恢復憑證 |
| `context` | `generation,kind,id,membership,freshness`；kind=`none/direct/room/channel`，membership=`none/joined/revoked`，freshness=`fresh/stale`；不能用舊快取的 joined/fresh 開放寫入 |
| `localRead` | `generation,mode,unlocked,accountRef,deviceRef,contextId,evidenceRef`；mode=`blocked/existing_history`。允許態須由當前本地 owner 明確確認已解鎖，並精確綁定帳號、設備和當前上下文；blocked 必須無 grant 引用。它只允許 owner 已投影的既有本機歷史，不能授予新的遠端讀取、密鑰獲取或發送 |
| `connectivity` | 獨立的 `online/offline` 軸。offline 本身不等於 lock/revoke，也不撤銷合法本機讀取；online 本身不代表授權仍有效 |
| `caps` | 固定 capability ID 到 `hidden/disabled/enabled` 與原因的映射；缺失視為 hidden。enabled 還須有已綁定 owner port；沒有真實 adapter 的入口不能執行 |
| `ports`／`flowRefs` | 僅來自編譯綁定的既有 owner。port 不接收任意 route 名，flowRef 是不透明本地輸入引用，不能攜帶 key、密碼、助記詞、簽名值或新網路字段 |
| `display` | 已經由對應 owner 按本地披露規則篩選的 title 和有界 items；文本內容仍按不可信文本處理。它不是未經授權的全部歷史快取 |
| `scope` | `authGeneration,contextGeneration,localReadGeneration,contextId` 的精確局部捕獲值；用於廢棄遲到 UI 結果，不代替任何原協議 epoch／version／nonce |

三個狀態軸不可混用：

- view：`boot/loading/ready/empty/offline/stale/disabled/permission_denied/error`。
- operation：`idle/preparing/pending/confirmed/failed/uncertain`；尚無操作對應 idle，模型不因此創建 owner 對象。
- 發送事實：`queued_local/partially_accepted_by_service/accepted_by_service/delivered/read`。初次點擊、prepare、HTTP 200、SSE 到達均不自動生成任何回執。`queued_local` 也須有 owner 已持久入本機佇列的事實；部分必要佇列接受仍不能顯示完整發送確認。後兩者只在現有 owner 明確支持、提供精確目標的已驗證回執時顯示。

§9.1 普通設備撤銷後保留的既有本機歷史，以及 §24–§25 允許的離線／本機解鎖讀取，由 `localRead` 獨立表達。不能為了讓歷史可見而把 revoked/unavailable 改寫成 authenticated，或把 stale 改成 fresh。lock、帳號切換、SAFE_LEFT 清理等撤回本地披露的事實必須立即清除不再獲准顯示的內容；隨後只有 owner 可以重新投影仍合法的唯讀歷史。`localRead.generation` 同時進入非同步 callback scope 和 DOM interaction fence，避免同一帳號內本地權限變化遺漏遲到內容或輸入法回調。

無效的 trusted projection 不是“繼續使用舊權限”的理由：模型轉入本地安全遮蔽，清除當前展示、草稿和臨時操作投影；不把該遮蔽說成伺服器撤銷或業務回滾。未知 ordinary 使用者輸入只拒絕本次 intent。所有 schema 的整數、枚舉、UTF-8 長度、字段集、引用綁定和預算在生成 effect 前檢查，不寬鬆轉換 `0/false/null/NaN/"1"`，不調用使用者 accessor。

#### 30.10.2 Shared View-Model source boundary / 共用展示模型來源邊界

`UI_UX/model/ui_catalog.json` and §30.18 define the closed presentation facts and copy bindings. They are design-time local data, not a new wire Schema or service protocol. Native adapters must retain the existing account/context/operation disclosure fences, immutable owner facts, named independent axes, safe text rendering and bounded queues. A catalog state cannot authorize the action illustrated beside it. Former JavaScript projection code remains historical evidence only; no new JS simulation framework is introduced.

### 30.11 User intent, original-operation reconciliation and late results `[V8.0-R28-UI-PLANNING]`

#### 30.11.1 Sole intent entry and owner adapters

| 介面 | 輸入／輸出 | 調用者邊界 |
|---|---|---|
| `createState(initialProjection)` | 已驗證 adapter 投影 → 凍結的初始 state | 首次創建；不能把任意網路 JSON 當可信初態 |
| `planIntent(state,intent)` | 封閉使用者 intent → `{state,effects,reason}` | 唯一 DOM／鍵盤／使用者手勢入口 |
| `reduce(state,event)` | 可信 `owner_projection/owner_result`，局部 `presentation_timeout/redact` → 同一 transition 結構 | 僅內部 controller 和既有 owner adapter；不暴露到 window／postMessage |
| `deriveView(state)`／`buildRenderPlan(view)` | 純展示對象／固定 DOM plan | 不發送訊息、取得密鑰、生成 consent 或已讀 |
| `isEffectCurrent(state,effect)` | 臨調用前局部 scope／capability／取消狀態檢查 → boolean | 防止已規劃但尚未調用的動作跨越 UI fence；仍不是業務授權 |

使用者 intent 精確閉集為 `edit_draft/send/fetch_attachment/mark_read/request_consent/begin_flow/confirm/reconcile/cancel`。`begin_flow.flow` 只允許 `account_genesis/account_login/account_recovery/device_pair/device_revoke/device_wipe/mnemonic/backup/restore/account_migration/shbf_migration/mihr/history_policy/dasw`。這些是 §30.3–§30.5 既有 owner 流程的本地名字；帳戶恢復、三階段助記詞、配對、wipe、備份 staging/publish、遷移等內部步驟仍由各原 owner 完成。未綁定或未啟用的 flow 不得泛化為“任意 action 字元串可執行”。所有秘密輸入和例外輸出仍走原規範的 Worker／安全輸入／恢復展示邊界，不能塞進通用模型或 flowRef。

四個 port 均是進程內 adapter 方法，**不是四條新 API**：

```text
ExistingOwnerPort.prepare(localEffect)   → 已綁定的原操作 ownerHandle／必要確認披露
ExistingOwnerPort.execute(localEffect)   → 原 owner 的真實操作結果
ExistingOwnerPort.reconcile(localEffect) → 核對同一原操作／durable journal，絕不新建發送
ExistingOwnerPort.cancel(localEffect)    → 請求取消同一原操作，不承諾已停止或已回滾
```

ownerHandle 必須關聯原 owner 的既有操作、冪等記錄和精確輸入，不能用 `ui-*` 標籤充當伺服器冪等 key、nonce 或 grant。prepare 可以完成必要的已授權本地準備，但不得繞過既有 owner 要求的明確確認提前執行被確認的 mutation。execute 對當前權限、scope、實際 consent 內容／有效期和 Worker 能力重新檢查，生成簽名／密碼操作僅能在原 owner／Worker 內完成。adapter 必須先把真實完成狀態寫入原 owner 的既有 journal，再投影 `committed`；UI 丟棄遲到結果不會抹掉真實完成記錄。

`owner_result.outcome.kind` 閉集為 `prepared/queued/partial/committed/receipt/rejected/cancelled/uncertain`。`rejected/cancelled` 只能表示 owner 已明確證明未提交或取消完成的終局；網路異常和等待超時不能投影成它們。`committed` 必須來自原 owner 的真實提交。send 的 committed 還須有全部必要發送佇列接受的證據；所有非 send 操作的 committed message receipt 必須為 null；queued／partial／receipt outcomes 僅適用於 send，非 send 操作不能借進度結果附帶訊息回執，尤其附件不能夾帶任何發送／已讀回執。`receipt` 是獨立的已驗證事實，預設不存在，不能由入流、縮圖、下載或展示推斷。

callback sequence 在本地調用時分配，不能按到達順序重寫舊結果的新鮮程度，也不能取代原 owner 的提交順序。較舊結果不覆蓋較新 UI 投影；可能已經真實提交的舊結果由原 journal 保留，後續 reconcile 讀取該事實。

#### 30.11.2 Owner-preserving intent adaptation / 保留原 owner 的意圖轉接

The shared native controller must bind every request and asynchronous result to the current account, runtime, unlock/disclosure epoch, operation handle and immutable target. Reconciliation uses the original owner operation; cancellation is a request, not a claim that a committed mutation was undone. A late result remains in its original owner journal and cannot repaint another account or re-enable a locked view. ECIPC methods remain exactly §33.6.4; presentation stages and CLI spellings do not add methods, capabilities or arbitrary path access. No implementation is supplied by this planning record.

### 30.12 Safe rendering, input methods and fixed SVG `[V8.0-R28-UI-PLANNING]`

使用者訊息、暱稱、文件名、服務標籤、確認說明和錯誤文本只通過 `textContent`／表單 `value` 輸出。沒有 `innerHTML/outerHTML/insertAdjacentHTML`、使用者模板求值、任意 URL 或動態 CSS。使用者附件正文不作為 SVG/XML 執行，不允許 foreignObject、腳本、事件屬性、外鏈 image/use/href 或使用者自選 icon ID。SVG 使用固定 `24×24` viewBox、currentColor 及 §30.7 的編譯期幾何；含義另由文字表達，不以顏色或單個盾牌圖標冒充信任結論。

原生呈現器只接受既有 owner 的受限本機展示投影；本包沒有交付原生 DOM interpreter。其 SVG 幾何白名單是 path/circle/rect，屬性來自固定 registry；它不解析 SVG 字元串。所有 button 仍調用唯一 `planIntent` 路徑，disabled/hidden 不是繞過 owner 的授權機制。參考渲染保留同一 interaction fence 下的焦點與選擇區，輸入法組合期間保留最新一份待渲染投影；auth／context／localRead fence 變化則立即遮蔽，遲到的舊輸入法回調和舊 DOM button 都失效。導航、渲染和焦點不會生成 read。既有明確啟用的獨立 receipt owner 策略仍按原條款運行，附件路徑始終不能觸發它。

#### 30.12.1 Rendering boundary / 呈現邊界

Native views consume bounded redacted text and registered static glyphs. The offline HTML uses only authored local assets and inert text; it has no credential form, production link, import/decrypt/sign path, network fetch or business simulator. A native renderer may not interpret untrusted message/file/account/error content as markup, terminal escapes, URL commands or executable links. Lock/account/epoch changes invalidate content before accepting late results. Quote cards remain separate from the editable input buffer under §30.19.4; accessibility and clipboard disclosure are separately controlled.

### 30.13 Stability, compatibility, budgets and evidence scope `[V8.0-R28-UI-PLANNING]`

#### 30.13.1 Bounded presentation budgets

| 預算 | 當前參考值 | 含義 |
|---|---|---|
| 單條輸入草稿 | 32,768 UTF-8 bytes | UI 參考窗口上限，不改 R23 的訊息／PDU 線大小。超限本次輸入拒絕，不靜默截斷原訊息 |
| 展示窗口 | 最多 200 items、正文和 sender/title 累計最多 1 MiB | adapter 應窗口化讀取或明確標註展示節選；不得改寫已籤事件／協議位元組，也不得假稱全量已載入 |
| 通用短展示文本 | 8,192 bytes；title／detail 使用更小邊界 | 防止巨大說明／異常文本撐爆局部模型；不改變原 owner 的合法網路 schema |
| UI 臨時 operation | 最多 64 | 滿載未終結操作時停止新增；可移除最早終局展示行，**不刪除 owner journal** |
| 未完成 adapter 調用 | 最多 64 | timeout/cancel 不代表底層調用已經終止；未確認完成時不復用該位置 |
| 樂觀展示計時 | 30,000 ms | 到期只轉 uncertain／核對原操作，不能新發送、新加密或判定業務失敗 |
| IME 待渲染快照 | 同一 fence 僅保留最新一份 | 授權 fence 變化立即遮蔽，不等使用者結束輸入 |

這些是參考程序的有界實現選擇，不是新協議上限、實測移動端容量或生產吞吐承諾。正式產品可用窗口化／分頁／keyed DOM 實現同一可觀察契約，但必須保持既有 owner、原線格式、fail-closed 綁定和不誤報成功的語義。不同實現不得通過“擴容 UI”放寬原協議資源上限。

#### 30.13.2 Evidence classification / 證據分級

`UI_UX/results/ui_checks.json` records only checks actually executed on the current catalog, state matrix, English/zh-Hant labels, SVG/HTML references, local-only resource policy, contrast pairs and rendered bounds. Actual render evidence is separately tied to the current asset hashes. Historic model counts are not current claims. Native Windows/Android/Ubuntu integration, real input methods, accessibility services, TTY, file permissions, reader sandbox, owner timing and U01–U11 remain NOT_EXECUTED (native).

#### 30.13.3 Finite design consistency checks / 有限設計一致性檢查

`UI_UX/tools/check_ui.py` verifies current authored data, owner references, derived matrix/assets/HTML, finite contrast pairs and the required local-only review boundary. It does not implement authentication, ratchets, rollback, service recovery or a mock authority. Native acceptance still requires the original owners and §33.8.3; a successful static check cannot change those gates.

### 30.14 Acceptance matrix and evidence classification

An implementation must test the UI as a consumer of an adversarially timed
owner, not just as a collection of static screenshots. Record exact source
revision, product build, adapter version, fixture, input, expected outcome,
observed outcome and platform. Local example data and a model-level owner
stub cannot establish a security decision in a deployed product.

| Fixture | Procedure | Required observation | Applicable evidence |
|---|---|---|---|
| UIV-01 | Submit once; duplicate click; commit at owner; lose reply; advance presentation deadline; reconcile original operation | One logical operation; no fresh ciphertext; visibly uncertain until original owner confirms; stale rejected callback cannot undo a confirmed result | Pure model plus real owner/journal integration |
| UIV-02 | Load A; switch to B; deliver A's late result; lock/revoke during fetch; separately disconnect or perform ordinary non-wipe revocation while local history remains authorized | No A content in B; no late incompatible disclosure after invalidation; permitted local history survives mere disconnect and §9.1 ordinary revocation as read-only; no remote read/send or false network freshness | Pure model plus real lock/Worker/offline store |
| UIV-03 | Genesis quiz/reveal failures, login double-submit, overloaded KDF, recovery navigation away and reconnect | Existing phase-specific cleanup; no active RK replacement on reveal failure; no early KDF-budget release; no success without transaction owner | Actual account/secret/KDF adapters; reference model only tests intent boundary |
| UIV-04 | Open consent; change epoch/device/room/terms; accept old dialog; retry with new exact challenge | Old confirmation rejected; full current disclosure visible; no default check; unlock only after owner's required local durability and server ACK | Pure model and actual consent storage/service |
| UIV-05 | Restore verifies then fails staging/atomic commit; cancel arrives after possible commit; restart UI | No partial imported state declared usable; no invented rollback; restart reconciles original transaction | Real restore/backup adapters and crash tests |
| UIV-06 | Toggle advertised optional capabilities, stale CRL, SHBF eligibility versus account inventory, MIHR build mismatch | Unavailable actions do not dispatch; distinct indicators; mandatory isolated-build startup failure stays blocking; old required export remains possible | Static copy/asset check and actual build/config tests |
| UIV-07 | Open Group Master/Space; rotate keys; lose one required ACK; alter history policy or privacy posture | No invented timeline; draft preserved if permitted; send barrier explained; history/assurance state follows exact current accepted policy | Screens plus actual Group/SKDM/history adapters |
| UIV-08 | Fetch chunks; complete transport but fail authentication; revoke before new read/publication; separately lose remote access after a fully authenticated local publication; exercise attachment preview/download/assistive focus | No unauthenticated preview/object URL or partial publish; revoked new access stops; an existing published local copy follows its local retention/deletion owner; no attachment read-receipt side effect | Model negative cases plus real ADP/receipt code |
| UIV-09 | Missing/bad proof; mismatch plus watermark candidate; unknown/revoked signer; partial/budgeted history; stale asset; legacy record; advertised-enabled generation/assistance | Scope and five axes separated; absent neutral; no truth claim or implicit retrieval/upload; standard generation/assistance blocked before prepare | Current reference tests executed; real §32 verifier/owner integration and future C2PA/watermark qualification need their own evidence |
| UIV-10A | Render hostile names, message text, long filenames, bidi controls, unknown icon IDs and supplied SVG markup | Text stays inert and bounded; identity display isolated; icons from build-owned registry only; unknown schema produces controlled failure | Executable safe-DOM/asset checks and product security test |
| UIV-10B | Keyboard-only use, ordinary modal, non-dismissible integrity screen, Chinese IME, 320 px reflow, 200% text, high contrast and reduced motion | Focus remains visible/usable; IME Enter does not send; ordinary Escape semantics; blocking state never bypassed; no missing essential action or color-only meaning | Reference-layout inspection plus real browser/AT matrix |
| UIV-10C | Large timeline, background/resume, repeated route changes and pending-operation pressure | Bounded rendered window and cleanup; no input lockup under declared supported device budget; owner security work not skipped or reprioritized by animation | Local boundedness tests plus measured product benchmarks |

Evidence is classified explicitly:

| Label | What it can establish | What it cannot establish |
|---|---|---|
| SOURCE-CHECKED | Numbering, ownership, closed schema/text and source continuity for exact bytes | Correct real execution or security of an implementation |
| REFERENCE-MODEL-TESTED | The supplied pure controller's finite state/intent invariants under recorded fixtures | Network authentication, cryptographic correctness, owner adapter honesty or durable storage |
| ASSET-CHECKED | SVG syntax/static safety, token contrast pairs and inspected reference layouts | Complete WCAG conformance, trademark registration or all assistive technology support |
| PRODUCT-TESTED | Only the recorded product build, integration, scenario and environment | Untested profiles/platforms, arbitrary deployments or absence of all unknown defects |
| INDEPENDENTLY-REVIEWED | Only the named reviewer and authenticated scope actually reviewed | Automatic ratification, legal approval or unlimited assurance |

The current UI report records only current-byte checks actually executed. SVG
rasterization/inspection is ASSET-CHECKED; a DOM test double is not a browser.
Any real browser run of the offline design harness remains reference
execution, not PRODUCT-TESTED. Missing product and independent review results stay pending
under the existing gates; a test listing without execution evidence is not PASS.

**zh-Hant（共規範）：** 測試須把owner回覆順序、超時、撤銷與重啟視為可對抗
條件，而非只比較截圖。UIV-01至10涵蓋重複／未知結果、披露、秘密流程、精確
同意、原子恢復、可選能力、群層級、附件／已讀、來源證據及安全可用的呈現。
記錄確版、產品、adapter、fixture、期望與實際結果。來源檢查、參考模型、
資產、產品、獨立審查分開計算；離線樣例瀏覽器執行仍不是產品測試。缺失的
產品／人工證據保留待完成，列出測試不等於執行PASS。

### 30.15 Parked design, V7.4 handoff and stability boundary

V7.4 is the only active implementation line. This unified V8.0 UI plan is parked with the architecture; it does not instruct a parallel Rust product build or require unfinished V7.4 to adopt these views immediately. After V7.4 completion, the six local synchronization gates in §21.9 compare the actual code/database/protocol with the V8.0 red/yellow boundaries. Conflicts are resolved in favor of V8.0; a familiar old screen cannot justify weaker authorization, consent, trust separation or disclosure.

During later native integration, inventory the real owners, queues, journals, negotiated capabilities and data sources before connecting views. Presentation-only improvements are separate from persisted/wire migration. Bind the shared model to real protected results, exercise failure/lifecycle/late-result paths, and advertise only qualified capability/platform scopes. UI timers and progress percentages never enter signed bytes or security counters. A feature flag cannot grant authority. A UI cache is not the durable owner journal; do not persist full content state in a Web store or create a new ratchet operation to resolve an uncertain result.

Red/yellow/green and Class A/B/C rules are owned by §1 and §21.9. Visual tuning may change layout, density and measured display budgets without altering owner semantics. Runtime or schema discrepancies require a tracked synchronized correction, not a local renderer workaround. Protocol/feature expansion remains prohibited before the approved completion and native-core gates. Local deletion does not promise global physical erasure; leaving a room does not recall keys/plaintext already received by others.

**zh-Hant。** V7.4 是唯一活躍開發線；V8.0 體驗藍圖與架構一起停泊。完成實碼對帳後才接力，衝突以 V8.0 為準。畫面、計時與 feature flag 不授權，也不能為未知結果新建密碼操作。

### 30.16 Modular UI sources and future extraction

The current UI package is version-neutral and can be extracted without the historical archives:

| Directory / source | Responsibility | Extraction boundary |
|---|---|---|
| `UI_UX/spec/section30.source.md` | Authoritative chapter source, English controls and zh-Hant assistance | Rebuild main, then derive the chapter mirror; never independently edit both |
| `UI_UX/spec/flows.md`, `platforms.md` | Focused workflow/platform reading maps | Same owner bindings and catalog; no second protocol specification |
| `UI_UX/model/ui_catalog.json` | Current local presentation states, labels, semantic tokens, owners and screen inventory | No network codec, credential, authority boolean or native PASS |
| `UI_UX/model/component-state-matrix.md` | Generated component/state/owner matrix | Regenerate from the catalog |
| `UI_UX/assets/brand`, `icons`, `screens` | Static glyphs and current editable SVG/raster review boards | Only approved selected assets enter native resources |
| `UI_UX/review/` | Permanently synthetic offline design review | Design/test distribution only; excluded from production bundles |
| `UI_UX/tools/` | Deterministic presentation build and finite static checks | No JS business simulation framework |
| `UI_UX/results/` | Exact executed evidence and pending native scope | Never treat historical results or design review as native qualification |

The full previous UI package remains byte-exact in `history/version25.zip`. It is provenance, not an active import. No current directory or generator depends on version-specific historical UI paths. The global SSOT pipeline owns integration and checksum regeneration. Independent UI extraction preserves this directory boundary, owner references, exact source revision and machine-data digests; it must not carry history/baseline archives into the business Git repository.

Accessibility guidance remains the official W3C WCAG 2.2 and WAI-ARIA APG; safe text rendering follows the cited OWASP DOM guidance. They are standards references, not runtime asset dependencies or a certification claim. Real device/accessibility/IME/reader/security evidence remains pending.

### 30.17 Native client admission, test-only Web and bounded provenance UI `[V8.0-R28-UI-NORMATIVE]`

This subsection applies UI-R01–16 to the owners in §§31–32. It creates no
permission, network field, signing preimage, persistent security schema or
additional primary Clause-ID. The reference is a consumer of redacted trusted
owner results; it does not implement an installer, updater, native secret
store, C2PA verifier, watermark encoder or production authentication. Native
release/admission, account/device permission and source verification remain
independent. The supplied HTML is an offline design/test harness with synthetic
fixtures, never a production client or a substitute for a native client.

The Ubuntu CLI presentation is the separately qualified §33.6.4 ECIPC/1 consumer, not this HTML. It distinguishes local unlock, remote login, source dispatch admission and recipient delivery; renders the authenticated SSR deployment profile and recovery-required state without inferring them from security_posture; and never routes password/TOTP/recovery input through a generic UI/JSON bridge. U01–U11 native evidence is required before claiming the CLI works. / **zh-Hant：** CLI 是獨立 ECIPC adapter；本機解鎖、遠端登入、源端准入與收件端到達分開展示，SSR 檔位及恢復凍結由可信 owner 投影，不由 UI 推測。

**中文規則。** 正式交付以桌面和移動客戶端為準。界面不能因圖標、平臺名稱、UA、
本地偏好或 JavaScript 常量自稱通過原生准入；准入來自 §31 owner。Web 只供隔離
演示／測試；即使具備 PWA、安裝到桌面或離線快取外觀，也不產生正式客戶端資格。
本節展示層不得導入真實密鑰、登入正式帳戶、連接生產服務或提供“改用 Web 繼續”
入口。§31 明確允許的系統瀏覽器認證回跳遵守它自己的隔離與綁定規則，不轉化為
Web 收件箱、密鑰持有者或正式客戶端。

#### 30.17.1 Persistent test boundary and native admission states

Every page, modal and narrow-screen view of a Web build retains a visible,
non-dismissible “僅供演示／測試 · TEST ONLY” label. The qualifier is in normal
layout and remains visible during scrolling; a tooltip, footer-only notice or
one-time acceptance is insufficient. Synthetic account/device/message/file
labels are explicit. Exported screenshots/reference screens state that they
are synthetic design examples. No action accepts a real recovery seed, private
key or production credential. The supplied review HTML has no login or file
import control, no network owner port, no service-worker registration and no
production URL. Its CSP forbids network connections and external resources;
the current review contains no script. Its static DOM, local asset links and CSP are checked against the current source.
These reference restrictions are not a claim that arbitrary Web pages enforce
§31; actual release/network admission remains enforced at its proper owner.

The current install and the offered update are separate facts. A rejected
update is not installed and does not erase data, reset a session or pretend
that a previously intact installed release was itself tampered with. If the
installed version is below its required minimum, new online/secret operations
remain blocked according to §31. A separately allowed local read may remain
available only when the runtime is not revoked/tampered and the local owner
explicitly grants it. Unknown/ineligible admission never becomes permission
because the UI looks native. Show an integrity-blocked state persistently;
closing a dialog cannot bypass it. Update controls call only their fixed §31
owner and cannot run a URL, shell command or package supplied by source metadata.

| §31 owner state | English / zh-Hant visible meaning | Action boundary |
|---|---|---|
| `TEST_ONLY` | Test only / 僅供演示／測試 | Synthetic demonstration only; production admission is denied. The native-looking UI does not grant production eligibility. |
| `UNQUALIFIED` | Client release source not yet verified / 客戶端發佈來源尚未確認 | No production secret or network operation is admitted. A filename, store icon or platform label is not qualification. |
| `INSTALLATION_VERIFIED` | Client release verification passed / 客戶端發佈驗證已通過 | Only the verified release/install fact is shown. Account permission, current operation admission and device maturity remain separate. |
| `UPDATE_REQUIRED` | Security update required for this version / 當前版本需要安全更新 | Affected new online or secret operations remain blocked by the authenticated security floor. Retained local reading requires explicit owner permission. |
| `UPDATE_REJECTED` | Update rejected; not installed / 本次更新已拒絕；未安裝 | The offered update was not activated. Preserve protected data and only the still-permitted installed runtime; do not invent tampering or a weaker fallback. |
| `RUNTIME_INTEGRITY_BLOCKED` | Runtime integrity check failed / 運行環境完整性檢查未通過 | The protected owner blocks admission and secret release. There is no continue-anyway, production Web fallback or dismiss-to-enable path. |
| `POLICY_STALE_RESTRICTED` | Security metadata unavailable or stale; restricted mode / 安全中繼資料不可用或已過期；目前為受限模式 | Apply the affected operation restrictions for V24_UPDATE_POLICY_STALE, V24_UPDATE_FRESHNESS_UNAVAILABLE or V24_UPDATE_TIME_UNAVAILABLE. Re-fetch cannot reset freshness age or automatically relabel an intact installed runtime as tampered. |

The corresponding local catalog IDs are exactly `client.test-only`, `client.unqualified`, `client.installation-verified`, `client.update-required`, `client.update-rejected`, `client.runtime-integrity-blocked` and `client.policy-stale-restricted`; each applies to Ubuntu CLI, Windows and Android under §§31.8/30.17.1. These are presentation states, not new protocol enums. `POLICY_STALE_RESTRICTED` maps only to the existing `V24_UPDATE_POLICY_STALE`, `V24_UPDATE_FRESHNESS_UNAVAILABLE` and `V24_UPDATE_TIME_UNAVAILABLE` results. Preserve the no-chat-key update/recovery path and only explicitly owner-permitted local reading; neither re-fetch nor a UI retry resets metadata age. The current verified installation fact is independent of this restriction.

**正體中文輔助說明。** 七項狀態由既有 owner 判定，不授予新能力；安全中繼資料過期或不可達須呈現專屬受限狀態，不可混稱安裝遭竄改，也不能以重試延長有效期。

`projectNativeTrust` consumes a closed local mapping of the owner state rather
than that state's untrusted display string. Its exact fields are:

| Field | Closed values / constraint |
|---|---|
| `runtime` | `native_desktop`, `native_mobile`, `web_demo`, `web_test` |
| `environment` | `production`, `test` |
| `release` | `verified`, `unknown`, `invalid`, `revoked`; qualified installed/runtime fact |
| `update` | `up_to_date`, `checking`, `available_verified`, `rejected`, `installing`, `minimum_version_blocked`, `unknown` |
| `admission` | `allowed`, `blocked`, `unknown`; current selected-operation result after applicable protected-owner gates are composed under §33.8.2, never inferred from a standalone component or guessed by UI |
| `localReadAllowed` | Boolean from the existing local read owner; cannot be true for test-only builds or unverified release |

The adapter consumes the current protected-owner projection under §33.8.2
for the selected production network/secret operation and authenticated
installed/runtime facts. It MUST NOT map the §31.10 package/runtime
component's `admitClientAction.allowed` directly into operation admission
or `productionEligible`. An allowed `local_read`, `check_update` or test operation
MUST NOT be reused as admission for another operation. Verified installation
remains verified when an account/endpoint/current-operation check denies access;
the UI shows that denial in a separate current-operation row, rather than
calling it failed installation verification. Native test builds also retain
the test-only headline and cannot receive production eligibility. A rejected candidate update may coexist with
`release=verified`, `admission=allowed` for an unchanged permitted installed
release. A runtime integrity failure maps to invalid/revoked release and blocked
admission. A minimum-version restriction maps to `minimum_version_blocked`, never
allowed admission. Explicit local-read permission is not implied by any of
these values. `productionEligible` is a display fact for that selected operation only,
not a general account/production grant or an authorization port. The function is not a second installer or policy implementation.

#### 30.17.2 Five independent source axes and exact scope

A source-verifier result is accepted only through its trusted §32 adapter and
must be attached to the current asset reference and monotonically changing
local disclosure generation. A new generation is assigned on relevant asset,
account, device or disclosure-context change. A stale result produces only an
unavailable screen with no stale signer label, even when its old proof was
valid. The generation and `assetRef` are local references, not wire or signed
fields. The generic UI receives neither secret keys nor arbitrary verifier
objects/manifest DOM. An unsupported projection fails locally and cannot grant
an action; the owner retains its durable results and original source file.
A combined current-proof/history check is one §32 `verifyFileWithHistory` owner
job. The UI does not compose verification helpers or start a fresh budget
between phases; separate progress rows cannot reset the shared owner limits.

| Owner axis | Exact accepted values | Presentation rule |
|---|---|---|
| `binding` | `match`, `mismatch`, `not_checked` | A successful exact-file claim requires the correct binding scope and current bytes |
| `signature` | `valid`, `invalid`, `not_checked` | Signature validity alone does not accept a signer |
| `signer` | `accepted`, `unknown`, `revoked`, `status_unavailable` | Current trust policy, separate from file facts and display name |
| `history` | `not_declared`, `complete_for_declared_refs`, `partial`, `budget_exceeded` | “Complete” is limited to declared signed receipt records; not unseen parent-file bytes or global history |
| `auxiliary` | `not_checked`, `candidate_found`, `not_found`, `unsupported` | Watermark/fingerprint is a candidate association; no positive override |
| `verdict` | `verified`, `failed`, `untrusted`, `unavailable`, `absent` | Trusted owner conclusion; UI can reject inconsistency but cannot upgrade it |

The exact input also contains `assetRef`, `generation`, `signerLabel` and the
local `sourceKind` enum `exact_file | c2pa_protected_content | legacy_perceptual`.
The adapter assigns `sourceKind` from the actual qualified verifier path, never
from an untrusted manifest's claimed type or file extension. The current
reference's `exact_file` denotes §32 SourceReceiptV1; it is not advertised as
C2PA conformance. A future admitted C2PA verifier must supply its own validated
protected-content scope. Legacy DASW v2 remains perceptual association, even
if a historical signature validates. The legacy result cannot receive a
`verified` overall source headline from this projection.

| Condition | Headline and retained detail |
|---|---|
| Required owner checks succeed for exact file | “簽署及文件位元組綁定已驗證”; independent history/watermark rows remain visible |
| Required owner checks succeed for C2PA protected scope | “簽署及受保護內容綁定已驗證”; do not claim every final-file byte is hashed |
| Binding mismatch or invalid signature | “來源校驗失敗”; candidate watermark cannot make this green or verified |
| Valid binding/signature but revoked signer | Owner verdict remains `untrusted`; warning “簽署者已撤銷”; do not invent byte tampering or invalidate the signature math |
| Signer not accepted | “簽名來源尚未受信任”; expose actual signature and trust states |
| Verifier incomplete, unsupported, resource/time/malformed limit | “來源驗證未完成” or owner's failed class; never infer success from other positive rows |
| Current proof verified, history partial or exhausted | Current proof may remain verified; “部分歷史不可獲取或尚未核驗” / “達到檢查預算；剩餘歷史未核驗” must remain explicit |
| Only legacy perceptual or auxiliary candidate | “當前文件尚無精確位元組證明”; candidate retrieval is separate, no signature inference |
| Receipt absent | Exact `not_checked/not_checked/unknown/not_declared/not_checked/absent` axes; neutral “未提供來源證明”, with no invented candidate check |

The presentation explicitly says that a signature/binding result does not
prove depicted facts, exclusive original authorship or safe execution. No
percentage “truth score”, combination score, averaged assurance or green brand
mark can replace these rows. The signer label is untrusted display text and
never the root of trust. Multiple external claims are displayed only under
§32 bounded selection/history rules; the UI must not declare that a file can
have only one legitimate signer or erase independent history to force that
appearance. The active bounded carrier/receipt policy limits storage, not
human authorship. Rechecking or viewing does not append another embedded layer.

External history/reference URLs are inert text in this reference. Verification
and candidate discovery do not automatically fetch third-party resources,
open external pages, upload plaintext, grant permissions or emit read receipts.
If a real product supports a separate authorized retrieval action, §32 owns
its allowlist, privacy, parser and resource controls. UI convenience cannot
bypass them. No hiding of a disclosure behind a mobile tooltip is permitted.

#### 30.17.3 Bounded rendering and failure handling

Closed records reject unknown fields, accessors, symbols and incorrect enums.
Opaque asset references and signer labels are at most 256 UTF-8 bytes in this
reference. Generation is a positive safe integer. The renderer accepts at most
eight rows, labels at most 256 bytes, values/details at most 2,048 bytes, and
headlines at most 512 bytes. These are UI allocation limits, not replacements
for §32 file/proof/parser/history budgets. Reaching a source/history budget
shows the unfinished scope; it does not expand a budget or silently truncate
history and call it complete. The actual file and existing owner journal stay
unchanged. Presentation is generated atomically before replacing visible DOM.

The renderer uses `createElement`, `textContent`, a fixed allowlist of class
names and `dir=auto` on text values. There is no `innerHTML`, external-link
creation, user SVG, URL interpolation or arbitrary attribute dispatcher. A
malformed display record cannot overwrite an existing valid card. At the
product boundary, a current disclosure-fence change still hides old content
immediately under UI-R03; retaining a previous card after a cosmetic render
failure never authorizes retaining an incompatible plaintext view.

```text
on trusted_source_owner_result(owner_result, owner_context):
    require current local authorization before disclosure
    projection := fixed_adapter(owner_result, owner_context)
    if projection.assetRef/generation != current display fence:
        render unavailable without signer/source details
        return
    require exact closed schema and enums
    require verified => binding match AND signature valid AND signer accepted
    require binding mismatch OR invalid signature => owner verdict failed
    keep revoked signer untrusted when otherwise valid; warn without inventing tampering
    reject legacy perceptual "verified"
    keep history and auxiliary rows independent of owner verdict
    render bounded inert text; never authorize, fetch, upload, execute or mark read

on begin_flow(dasw) OR request_consent(asset_consent):
    return blocked(PV_GENERATION_UNQUALIFIED) before owner prepare
```

The native intent guard must enforce the final rejection even when a caller advertises an enabled optional capability. The archived JavaScript example is not a production implementation. It is a defense in the UI;
the production owner must also enforce §32. Existing ordinary messages, exact
original-operation reconciliation, recovery and required retained-history
access continue under their original owners. Current static design checks do not establish a native execution result; native tests must preserve these invariants.

#### 30.17.4 Current projection implementation boundary

The current `UI_UX/model/ui_catalog.json` and generated `component-state-matrix.md` enumerate the seven client admission states in §30.17.1, together with `source.partial-history` and `source.absent` as bounded provenance examples. They do **not** enumerate every combination of the five source axes or verifier verdicts. The authoritative projection rules for file binding, signature, signer trust, declared history, auxiliary association and their separate verdict remain the table and invariants in §30.17.2. The offline review consumes these finite examples without calling a verifier, installer, owner or production service. Later native adapters must retain the exact §32 scope/limits and reject inconsistent, stale or untrusted display projections; no archived JavaScript function is a qualified implementation.

**正體中文輔助說明。** Catalog 與矩陣確實涵蓋七項客戶端狀態及兩項具名來源狀態；五軸與裁決的投影規則由 §30.17.2 定義，不宣稱逐組合枚舉。

The existing §30.7 icon vocabulary remains fixed. `send.draft-saved` uses neutral `conversation`; it is not a sent/queued mark. `send.source-admitted` uses `sent` without claiming complete target delivery; `send.uncertain` and `migration.unknown-outbox` use `alert`. `service.standard` uses neutral `settings`, never the content-readable `server-readable` glyph.

| State ID | Existing dedicated asset binding | Owner / constraint |
|---|---|---|
| `trust.shbf-temporary` | `assets/brand/shbf-account-temporary.svg` through the local `shbf-account-temporary` asset ID | §30.7.4; the dedicated temporary account-hosting badge, never generic `backup` or a server eligibility badge |
| `trust.crl-expired` | `assets/brand/layer0-reference-shield.svg` through the local `layer0-reference-shield` asset ID | §30.7.2; packaged review reference shield only; preserve a product's existing qualified Layer-0 shield, with expiry restrictions and no E2EE meaning |

These two explicit local bindings reuse existing assets without adding catalog fields, semantic tokens or a wire Schema. The read-only `UI_UX/model/state-error-map.md` lists candidate existing diagnostics or an explicit local-state/no-code classification for all 47 states. The diagnostic never grants authority and must not be selected by appearance alone. The finite checker records each dedicated asset binding.

#### 30.17.5 Current review assets

The Windows inspector and attachment/device boards in `UI_UX/assets/screens/` replace the former version-specific illustrations. Their captions and source panels consume the same catalog as the component matrix and offline HTML. English controls; every Chinese label is zh-Hant. No new SourceReceiptV1 field, signing preimage, watermark capability or claim of unbounded history is introduced.

#### 30.17.6 Current evidence and remaining native acceptance

Current results bind the catalog, section source, generated matrix, SVG/PNG/HTML and finite check scripts by hash. No historic JS/DOM-double count is carried forward as a current pass. Raster review proves only the reviewed geometry/copy at its recorded scale. A real browser render, if recorded, proves only that offline review surface; it does not qualify an ECCP client or native security adapter.

Mandatory future cases remain: Web cannot enter production; a platform label cannot grant native admission; rejected updates preserve only owner-permitted local access; required updates/tamper cannot be dismissed into business; valid signatures and revoked signers remain distinct; exact file binding cannot be rescued by a watermark; partial history stays partial; absent receipts remain neutral; hostile text is inert; stale disclosure results are hidden; unavailable generation/assistance stays blocked before effect. U01–U11 and the original source owners remain NOT_EXECUTED (native) in this parked package.

### 30.18 Shared semantic View-Model and three native expressions

**One meaning, three presentations.** Ubuntu CLI, Windows desktop and Android consume the same owner facts and local presentation state meanings. They do not share arbitrary UI memory, credentials or a new network schema. `UI_UX/model/ui_catalog.json` is a finite design-time catalog: named local state, English/zh-Hant copy, owner references, icon/semantic color and applicable platforms. It contains no authorization boolean accepted by a server, no secret material, no new error registry and no new ECIPC method. A later native adapter may use idiomatic Rust/platform types while preserving the same meanings.

The shared projection carries only the current owner-approved display context: account reference, runtime/disclosure epoch, original operation handle, non-secret stage, result certainty, currently permitted action descriptions, and the separate assurance axes. It never derives permission from a screen route, platform name, age counter, progress percentage, a successful HTTP response or an icon. Exact protocol types and authoritative deadlines stay in their original owners. Display adapters must retain exact U64 meaning rather than round through a JavaScript number.

| Shared fact | Ubuntu CLI | Windows desktop | Android |
|---|---|---|---|
| Operation stage / uncertainty | Stable text row and explicit status/query output | In-context status line and expandable detail | Inline status and an accessible detail sheet |
| Release / TLS / Session / Rollback | Four independent named rows or top-line fields | Compact account/session status plus structured inspector | Compact badge plus sheet; no combined score |
| Content confidentiality | Explicit conversation label before any composer | Icon, semantic color and composer placeholder | Same text/icon near title and input, never color alone |
| Required consent | Complete bounded textual disclosure and explicit owner-controlled decision | Single readable disclosure card | Full-width card/sheet with natural scrolling; no hidden mandatory text |
| Local lock or context change | Stop future secret output; redact status | Hide incompatible content before accepting callbacks | Same, including app-switch/lock and stale IME callbacks |
| Native capability unavailable | Explain the exact missing capability and allowed next step | Disabled scoped action, not a general unsafe badge | Same; no detour to an external app or Web client |

A platform may progressively expose less layout detail, never less required consent or a more optimistic outcome. The CLI is the first planned native expression, followed by Windows and Android after their qualification; this order is a parked plan, not a statement that any implementation exists. V7.4 remains the sole active development line until the completion/synchronization gate.

**zh-Hant。** 三端共用事實與語義，依平臺漸進呈現，不共用秘密或新協議。顯示狀態不授權；同一個未知結果在桌面、手機與終端都必須保持未知。

### 30.19 Five core control journeys

#### 30.19.1 NSL login, four credential purposes and device pairing

The first screen asks the user to choose **an existing registered V8 device** or **a new device / authenticated recovery**. A V7.4 legacy device takes the explicit fresh-device migration path; it cannot disguise itself as a qualified V8 existing device. The choice binds the existing NSL intent and device context, not a new API. Instance/account text is untrusted until the enrolled source and original identity owner validate it. Begin does not disclose account existence or grant access.

For an existing device, the protected device owner obtains local unlock where needed and supplies its typed registered-key proof before the password operation. The UI explains “Prove this registered device” without exporting the key or offering to replace a missing key in place. The core binds the ephemeral runtime PoP before Layer 1 completion. A missing/revoked registered key leads to the separately selected new-device/recovery flow, never a silent downgrade.

| Credential | Purpose and prompt | Must not be used as |
|---|---|---|
| Login password / 登入密碼 | The §4.3 Layer 1 account password, submitted only through its protected native entry | Vault key, second-tier password, RK words or proof of device possession |
| TOTP / 動態驗證碼 | Six-digit factor for the current password attempt; explain the actual owner lockout without exposing account existence | Recovery words, reusable session token or an alternate password |
| Second-tier password / 二級密碼 | Only the explicitly authorized high-risk owner operation that requires it | An ordinary-login prompt or substitute for independent qualified UV |
| 24-word RK mnemonic / 24 詞 RK 助記詞 | Only the exact controlled RK import/recovery/review ceremony | Login password, ordinary form text, support/chat content or automatic clipboard data |

Use distinct headings, purpose text and separate steps; do not place all four fields on one form. Never infer the credential type from what the user typed. A password manager/paste path is permitted only through the appropriate qualified native secret-input owner; the CLI uses its restricted core-owned TTY, not generic GUI/JSON input. No secret enters a shared View-Model, notification, log or restored screen state. Errors preserve the original non-enumerating normalization and TOTP five-failure/15-minute lock semantics.

For a new device, display the four original bootstrap owner stages: provision/verify the candidate device; complete the authorized pairing relay or authenticated full-material import; finish initialization with the verified owner records, RK/account binding and pairing/provisioning state; activate the exact device. `initialization.finish` does not wait for bulk historical messages or attachments. The unchanged absolute bootstrap deadline remains at most 300 seconds; §15.2 bulk authenticated history import runs asynchronously only after the formal NSP session is established. A tentative registration is labeled **“Pairing only — not yet a business device / 僅供配對，尚未取得一般業務權限”**. It is not shown as online/mature and cannot receive ordinary chat/history/prekeys. Pairing displays the original SAS/OOB comparison on both devices and the real target identity; a QR code or matching username is not itself proof. The UI must not ask the new device to exercise a permission that the narrow bootstrap intentionally lacks.

Login progress has separate facts: local vault unlocked, Layer 1 authenticated, device registered/activated, native session available, and outbound owner ready. None implies the others. A replacement successor retains its explicit `replacement_pending` business restriction until the independently authorized cutover.

On a lost stage/result reply, show **“Confirming the original login result / 正在核對原登入結果”** and ask the protected owner to query/fetch within the same ceremony/runtime/jkt using a fresh PoP jti. Do not re-prompt and re-consume the same password/TOTP merely because the reply was lost. The countdown uses the owner's original absolute deadline, at most 300 seconds; repeated viewing/retry never restarts it. If the original memory-only result is gone, expired, cleared, revoked or the runtime changed, show **“This login expired or can no longer be resumed. Start a new login / 此次登入已逾期或無法接續，請重新登入”**. Do not claim all former device/history data were lost, or promise a dead process's remote records were instantly erased. An SSR recovery freeze is a distinct service condition and cannot be fixed by repeatedly entering credentials.

#### 30.19.2 Three-step migration and explicit device cutover

The wizard groups existing owners into three understandable steps; it does not impose a new transaction/state machine or reorder the underlying NSL/import/registration authority. Its exact plan must be bound before an owner performs irreversible work. Before the formal NSP session, step 1 is bounded source/plan inspection only; its bulk history staging/import resumes asynchronously after session establishment. It cannot hold `initialization.finish` or the 300-second bootstrap deadline open. The add/replace selection can be previewed early and confirmed on step 3; a change after registration cannot silently rewrite a bound replacement intent.

| Step | Required view and decisions | Honest completion criterion |
|---|---|---|
| 1 — Inspect and plan authenticated history | Before formal NSP: bounded source/format/plan inspection. After formal NSP: show asynchronous authenticated message/contact/attachment staging progress and unknown old Outbox outcomes | Bulk staging/commit occurs only after session establishment under §15.2; copied bytes are not successful publication and cannot extend bootstrap |
| 2 — Create a fresh V8 device | Show new device identity, fresh keys/prekeys and pairing/import readiness; explain new X3DH sessions and reset maturity qualification | Original registration/initialization owners confirm; old live ratchets/tokens are never imported |
| 3 — Confirm add or replace | Add: old device may remain within the actual compatibility window. Replace: identify the exact source and successor, state retirement is irreversible, show missing authorization factors, then request the original cutover owner | One final authorized cutover retires source entries/credentials/prekeys/routing authority and opens the successor; a checkbox or local success does not |

Unknown old Outbox work receives a neutral reconciliation list: original source device, original operation/message reference, last verified outcome and current owner-supported query availability. Label **“Previous send outcome unknown — do not send a duplicate / 舊傳送結果未知，請勿重複傳送”**. No “Retry all”, automatic copy into a new DPS, optimistic “failed” or convenience “send again” action is offered. A separately chosen new message remains an explicit user act after truthful disclosure, never automatic migration behavior. U08 is unavailable until real V7.4 source/data/parser evidence exists; the parked review cannot demonstrate import success.

Interruption preserves only owner-authorized staging/journals. Display what is committed, what remains tentative and whether the source still serves; a partial wizard cannot retire it early. Retired V7.4 devices remain clearly labeled historical entries and never gain a “reactivate old login” action. Account migration under §14 and V8 same-device storage-profile maintenance under §33.3.3 remain separate workflows.

#### 30.19.3 RWC backlog, uncertainty and SSR recovery

The following are distinct owner projections, not aliases for a generic network error. They may coexist with separate local-lock/session/transport facts.

| Fact | Primary English / zh-Hant copy | Permitted next step and limit |
|---|---|---|
| Draft durably saved, no message encryption | Encrypted local draft saved; not sent / 本機草稿已加密保存，尚未傳送 | Edit only under the unlocked draft owner; no ratchet position was consumed |
| RWC grant or matching commit still pending | Waiting for rollback-state confirmation / 正在等待防回滾狀態確認 | Show original operation status; no success tick or newly encrypted retry |
| Source dispatch admitted | Source accepted the batch; target delivery pending / 來源服務已接納批次，仍待目標投遞 | Do not label fully sent until the original per-target durable enqueue condition |
| New-send quota exhausted | New sends paused on this device / 此設備已暫停新傳送 | Keep encrypted drafts and lock available; separately show checkpoint budget and actual receive state |
| Checkpoint resources reserved | Receive checkpoint capacity is reserved / 接收檢查點保留獨立配額 | This is resource isolation, not a promise of immediate receipt; same-device pending, total physical capacity or a recovery freeze may still delay processing |
| Owner result uncertain | Outcome not yet confirmed / 結果尚未確認 | Query the original operation; never invent failure or create new ciphertext |
| SSR known recovery freeze | Service recovery in progress; new outbound work paused / 服務正在恢復，已暫停新外發 | Already-authorized, unlocked local history may remain readable; no new protected release or silent downgrade |
| Ordinary authority unreachable | Verification service unavailable / 目前無法連線至驗證服務 | Show connectivity/retry status separately; do not label a proven rollback attack |

The Standard/Hardened label is a verified deployment fact from the source owner, never inferred from `security_posture` or a connection icon. Standard's checkpoint-gap risk is explained at setup and in details; the normal configured mode is not a red alarm. A newly stale/missing checkpoint, contradictory continuity or profile change receives the precise applicable disclosure. Hardened waiting on its independent durable prefix is shown as a real pending dependency, not a guaranteed latency or a permission to downgrade. Live revocation/lock takes effect independently; a high-priority checkpoint cannot jump the single-pending order.

#### 30.19.4 Read-only quote cards on Windows and Android

Replying to a historical message creates a read-only object card **above and separate from** the ordinary editable composer. The card binds the exact currently authorized message/object reference and its disclosure epoch. It may show a bounded author/time excerpt; unavailable, deleted, revoked or inaccessible references are shown as such without cached plaintext. The editable input contains only the user's newly typed text. Removing the quote changes only that reply selection and does not delete the historical message.

Windows text services and Android `InputConnection` must expose only the editable new-text buffer. Do not insert the quote into an offscreen editable field, surrounding-text API, composing region, autocorrect context, autocomplete dataset or hidden draft string. Android `getTextBeforeCursor`, `getTextAfterCursor`, extracted text and surrounding text must exclude the quote. Caret movement, selection, undo and paste operate only on new text. The readonly card has a separate accessible role and explicit remove/jump actions, not an editable role.

Accessibility reads and an explicitly authorized copy action have their own disclosure policies; this design does not promise that accessibility services, a malicious IME/OS, screenshots or cameras cannot observe visible text. Lock/account switch invalidates the card before callbacks; returning to an unlocked view resolves its reference afresh. Desktop and Android selection behavior must be tested on real text services under U09/U10 rather than inferred from the offline HTML.

#### 30.19.5 Complete Ubuntu CLI expression

`session.status` presents four independent axes **Release / TLS / Session / Rollback**. Layer-0 server trust, content mode and device maturity remain separate named details. A text top line may abbreviate values, but `status` expands the verified source, freshness and allowed recovery of each. A healthy release does not neutralize a TLS failure; an unlocked vault does not imply a session; an expired session does not prove local data corruption. There is no aggregate “secure” flag.

Core-owned local TTY prompts disable echo and keep authentication/recovery secrets out of argv, environment, shell/readline history, generic IPC, logs, normal stdout, `--json` and pipes. No asterisk-per-character length disclosure is required. The prompt explicitly names the credential purpose and account/device context; Ctrl-C or EOF cancels the entry under its owner, not an already committed effect. Restore terminal mode on normal cancellation; document that fatal host/process loss may need terminal recovery and cannot guarantee a cleanup callback. A TTY descriptor or environment name alone is not trust evidence. Under §33.6.3–§33.6.4, qualification requires the core-opened `/dev/tty`, matching controlling session and foreground process group, active local seat facts and qualified local launcher ancestry. The protected core exclusively owns secret-prompt reads, raw mode, echo and foreground control while the frontend is quiescent. Loss of the required local/session/foreground facts cancels the prompt and discards late input under the owner. SSH sessions remain ineligible for high-sensitivity secret input even when they allocate a PTY; ambiguous or redirected contexts also refuse entry. The guidance is: **“Secret input is unavailable over SSH. Use the qualified local, core-owned terminal / SSH 不提供高敏秘密輸入，請使用合格的本機核心控管終端”**. These OS facts do not prove resistance to an administrator or terminal recorder; U09/U10 remain unexecuted.

`migrate --inspect` is a planned **read-only CLI presentation** of the existing local import/operation owner. It reports authenticated source/format support, staging eligibility, prospective new device, add/replace consequence, unresolved old Outbox count and exact blockers. It never starts KDF/crypto migration, retires a device or sends messages merely by inspection. No new ECIPC method or arbitrary-path parameter is introduced: only already-admitted local handles and existing `session.status`/`operation.query` or owner-established recovery context may be shown. If those existing projections cannot supply a fact, report **unavailable**; a future adapter change requires the yellow-line synchronization process, not an invented RPC.

All remote names, messages, file labels and error text pass through the terminal text sanitizer; OSC 52, OSC 8, cursor/title controls and unsafe bidi/control sequences are escaped or removed before output. A concise separate notice may say **“Unsafe terminal controls were removed; showing plain text / 已移除不安全的終端控制碼，僅顯示純文字”**. It must never echo the raw attack sequence. Sanitizing terminal interpretation is not content authenticity verification.

`--json`/pipe output is limited to the admitted redacted metadata mode. A plaintext/secret-producing request in that mode is rejected before release with an existing applicable owner/local diagnostic and clear guidance: **“Plaintext output is unavailable in this mode. Use the qualified interactive view or explicit export / 此模式不提供明文輸出；請使用合格互動檢視或明確匯出流程”**. Do not silently change the mode, emit partial text, pipe a credential or launch a host viewer. Export remains independently confirmed/reauthenticated and core-controlled. The terminal cannot provide application-level screenshot/scrollback prevention; disclose this neutrally at entry/details and when relevant.

### 30.20 Spatial architecture and recognizable encryption boundaries

Windows uses a stable Group rail, a Space/Channel and Sovereign 1:1 list, and the principal conversation pane. The security/detail inspector is a collapsible supplementary drawer, not a fourth mandatory navigation hierarchy. A Group is a governance container with no message composer; a Space groups links; each Channel retains its independent membership, history, sender-key and consent owner. A visible parent is not authorization to a child. Unread counts, empty states and search results must not reveal unjoined/unauthorized channels. The Sovereign 1:1 list remains distinct from group channels; visually moving it into a workspace does not change its confidentiality model.

Android provides a small bottom navigation set for Chats / Spaces / Security, an accessible side drawer for workspace/channel selection, and a bottom sheet for supplementary details. Do not require an edge gesture as the sole path: every drawer/sheet has a labeled button, Back behavior and focus restoration. Current conversation mode, blocking consent and the composer state remain visible outside collapsed drawers. At narrow or enlarged-text widths use one main pane and a full-height disclosure route rather than clipping consent into a half sheet.

| Content type | Fixed semantic icon / color family | Required title/composer disclosure |
|---|---|---|
| Sovereign 1:1 E2EE | Paired-person/private glyph; green-teal | “Private 1:1 · E2EE / 一對一私聊・端對端加密”; only the intended pair/device scope is claimed |
| `group-e2ee` | Distinct encrypted-channel/group glyph; blue | “Encrypted channel · E2EE / 加密頻道・端對端加密”; channel membership/history epoch still governs |
| `group-semi-public` | Server-visible/open-channel glyph; amber | “Server-readable channel / 伺服器可讀頻道”; composer states “Your messages can be read by the disclosed servers / 下列已揭露伺服器可讀取訊息” |

The Sovereign content label does not suppress an active escrow disclosure. If the original §10.4 owner establishes an escrow/archive readability exception, show its exact scope and mandatory degraded-posture wording; never imply that the entire account or archived copy remains unreadable to that disclosed holder.

Colors are redundant cues, not alternate cryptography or a global rank. Theme/forced-color modes retain text and distinct shape. A padlock or a TLS badge cannot cause semi-public content to appear E2EE.

The semi-public first-entry card is one human-readable disclosure surface containing: the actual channel and current epoch; that server operators listed by the owner can read its content; the actual disclosed holders/recipient scope; the consequence of accepting and of declining; and the exact owner consent scope/version. Use an unchecked explicit action and a visible decline/back action; no dark pattern, preselection, delayed warning or acceptance-by-scroll. Do not drop original §28.7 mandatory wording to fit the screen. After valid consent, show a quiet persistent server-readable label near the title/composer and a route back to the details. An epoch/posture/holder change invalidates old consent under its owner; the UI cannot auto-accept it.

### 30.21 Calm, structured Trust Inspector

The ordinary conversation is uncluttered. Its badge opens four **independent** sections, each naming the authoritative source, current result, checked/freshness status and a permitted next step. Session/local unlock are still independently visible in the account area; they are not silently folded into a “trust score”.

| Inspector section | Required facts | Forbidden inference |
|---|---|---|
| 1 — Client release | Installed release, TUF verification/admission, update requirement and signed source evidence | Layer-0 certificate or TLS validity does not authorize a binary |
| 2 — Transport TLS | Exact enrolled origin, verified chain/pin policy, enterprise proxy disclosure where applicable, error/retry state | No “continue anyway”, TLS opt-out or trust-root substitution |
| 3 — Layer-0 server trust | Original badge and certificate scope, CRL validity/freshness, operator disclosure | A green server shield does not prove message E2EE, TLS or app signature |
| 4 — Device and rollback | Current registered device, independently established maturity/permissions, live RWC verification, service profile/recovery status and local disclosure eligibility | Device age, old receipt or a UI-local highwater cannot establish current authority |

Show an in-context strip only for the actual relevant condition: an expired/invalid CRL and its owner restriction; an explicitly enabled enterprise proxy; SHBF temporary hosting with the exact scope; a current recovery freeze; or a platform capture limitation relevant to the action. Standard SSR and a terminal's lack of capture prevention are disclosed configuration/platform limits, not fabricated incidents. Do not stack four alarming banners for one cause. Preserve distinct facts even when an explanatory summary groups related presentation. Acknowledging information never dismisses an active security gate.

Every “why?” detail uses plain language first, then the registered diagnostic/reference for technical review. No percentage, star rating, averaged security score, generic green shield or “everything safe” headline is allowed. Trust Inspector remains read-only unless it routes to an independently authorized existing operation.

### 30.22 Attachments, bounded provenance and explicit export

Before exporting a historical DASW asset, the protected export confirmation MUST disclose: **“The embedded signature contains account and device identifiers that the recipient can extract; they will not be silently removed.”** Export requires the existing explicit disclosure/confirmation owner. Preserve the historical signed bytes; this notice does not authorize stripping, rewriting or generating a signature. Do not promise anonymization by omitting a sidecar.

**正體中文輔助說明。** 匯出歷史 DASW 資產前必須明確揭露：「內嵌簽章含有帳號與設備識別資訊，接收者可以提取，且不會被靜默刪除。」沿用既有確認與揭露 owner，不得據此改寫或刪除已簽署位元組，也不以省略旁車檔冒稱匿名。

APR v2 displays verified metadata before automatic content acquisition. A placeholder states the file name/type/declared size only after the descriptor owner accepts it; a network-policy label distinguishes manual, paused by policy, downloading, verified local body, unavailable and failed validation. Show verified progress separately from temporary bytes. Manual download, pause/cancel and same-owner resume obey the existing immutable attachment object/journal. Thumbnail fetching, opening the placeholder, progress, navigation and screen-reader focus do **not** send a read receipt. A thumbnail's validity does not certify the entire body.

Open only through the qualified isolated reader. Ubuntu first release stays metadata plus bounded inert-text preview. Windows/Android image preview is a later per-format/per-platform qualification, not enabled by this plan; PDF/DOCX rich parsing remains deferred. A format without the required sandbox/parser qualifications remains encrypted with an explanation and a separately authorized explicit export path; no host external-viewer fallback exists. Reader setup clears unrelated FDs and establishes its sandbox before accepting untrusted bytes. It receives no vault key or arbitrary filesystem capability.

The reader's source panel is expandable and maintains §30.17's independent **file binding, signature, signer trust, declared history and auxiliary association**. `SourceReceiptV1` remains its unchanged ≤8192-byte contract. Show “Current receipt verified” only for the exact owner result and scope; partial history remains “Only declared references checked / 僅核驗已宣告的參照”, with missing/budget-exhausted portions visible. A valid signature does not establish factual truth, unique authorship or execution safety. Missing proof is neutral absence, not evidence of tampering. Candidate watermark/C2PA paths are unavailable unless separately qualified; they do not override a failed exact-byte check.

Explicit plaintext export is a separate flow: select the exact object through its protected handle; state the destination and that bytes leave ECCP's protected storage; require the existing confirmation and applicable fresh reauthentication; explain whether the original file and SourceReceiptV1 sidecar are included; then release through the authorized owner and show its exact result. An export cannot promise the destination keeps the sidecar or remains encrypted. Cancel/lock/revocation blocks future release but cannot recall bytes already authorized and written. No new receipt is appended merely by reading or forwarding unchanged content.

### 30.23 Device maturity, high-risk capabilities and UI acceptance

Device management distinguishes **current device**, **owner-confirmed mature trusted device**, **observation-period device**, **tentative pairing device**, **replacement pending**, and **retired source device**. “Current” does not mean “mature”. The 30-day display is an owner-derived elapsed/remaining estimate with its observation time, not a local countdown that grants authority at zero. Clock changes, offline state or missing current owner facts show unknown/stale maturity. New V8 successors start their own qualification and do not inherit V7.4 age. Retired records remain historical and cannot be reactivated by a UI action.

The security center lists each high-risk operation with its **actual missing prerequisites**: required maturity, fresh second-tier password, independent qualified UV and relevant owner permission. No broad “trusted device can do everything” promise exists. A CLI lacking qualified UV shows the original supported recovery route and explains that local Phase 3 is unavailable; it does not offer ordinary PIN, polkit, OAuth or a touch-only fallback. Ordinary currently authorized messaging is not globally disabled merely to simplify that explanation.

The UI acceptance inventory remains finite: five new control journeys, the three confidentiality types, four inspector sections, attachment/provenance/export states and device capability states. `UI_UX/tools/check_ui.py` checks the shared labels/owners/assets and static review consistency. Real platform input services, accessibility, terminal handling, sandbox and security effects remain U01–U11 **NOT_EXECUTED (native)**. Human readability review and browser layout evidence are labeled by their actual scope; no design rendering can promote the parked architecture to FROZEN or a product to qualified.

**zh-Hant。** 成熟度、目前設備與每項高危操作權限分開展示。三端規劃與圖稿供停泊審閱；原生登入、資料遷移、隔離、輸入法及安全效果都必須另以真實程式與裝置驗收。
