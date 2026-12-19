# Read-only UI state to existing diagnostic candidates

Revision: `ECCP-v8.0-owner-charter-integrated-r29-20261201`. English controls; Chinese is auxiliary zh-Hant.

This table is a local documentation crosswalk, not a new error enum, protocol response, authorization rule or total mapping from errors to UI. A candidate is displayed only when the original owner actually returned it for the same operation/context. A normal positive, pending or disclosed state need not have an error. `LOCAL_STATE_NO_CODE` means only local presentation with no assigned error; it is never emitted as an errcode. Preserve more-specific original owner diagnostics and their precedence.

An uncertain legacy Outbox outcome does not become a V8 RWC response. The five source axes and verdict remain governed by §30.17.2, not by an exhaustive catalog Cartesian product. The separate disabled-generation guard uses the existing §32.6 `PV_GENERATION_UNQUALIFIED`; it does not add a 48th catalog state.

中文輔助說明：此表只列既有診斷候選或「僅本機狀態、無錯誤碼」。只有原 owner 已對同一操作回傳該結果時才可呈現，不憑畫面猜測錯誤、不授權，也不把正向或等待狀態強行變成錯誤。

| State ID | Existing diagnostic candidates or local-only classification | Boundary |
|---|---|---|
| `login.existing-proof` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `login.bootstrap` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `login.result-retrieval` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `login.expired` | `EC_LOGIN_RESTART_REQUIRED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `migration.history-staging` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `migration.new-device` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `migration.cutover-pending` | `V24_ADMISSION_DENIED`, `V24_AUTH_FACTOR_UNSUPPORTED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `migration.unknown-outbox` | `LOCAL_STATE_NO_CODE` | Historical unknown outcome; do not invent a V8 RWC result for a V7.4 operation. |
| `send.draft-saved` | `LOCAL_STATE_NO_CODE` | Only local draft persistence; no message-ratchet or enqueue success. |
| `send.witness-pending` | `V24_ROLLBACK_BUSY` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `send.source-admitted` | `LOCAL_STATE_NO_CODE` | Source acceptance is a positive owner result, not target completion. |
| `send.backlog` | `V24_ROLLBACK_CAPACITY` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `send.uncertain` | `V24_ROLLBACK_REPLY_LOST`, `V24_ROLLBACK_RESULT_UNAVAILABLE`, `V24_ROLLBACK_LOCAL_GATE_UNCERTAIN` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `service.standard` | `LOCAL_STATE_NO_CODE` | Configured durability disclosure, not an incident or readable-content state. |
| `service.hardened-wait` | `V24_ROLLBACK_DURABILITY_UNAVAILABLE` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `service.recovery` | `V25_SERVICE_RECOVERY_REQUIRED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `service.unreachable` | `V24_SESSION_AUTHORITY_UNAVAILABLE`, `V24_ROLLBACK_DURABILITY_UNAVAILABLE` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `content.sovereign` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `content.group-e2ee` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `content.semi-public` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `consent.required` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `quote.readonly` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `attachment.placeholder` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `attachment.paused` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `attachment.text-ready` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `attachment.unsupported` | `V24_READER_UNQUALIFIED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `source.partial-history` | `LOCAL_STATE_NO_CODE` | Partial declared history can coexist with a valid current receipt. |
| `source.absent` | `LOCAL_STATE_NO_CODE` | Neutral receipt absence; never reinterpret it as a failure. |
| `export.confirm` | `V24_PRIVACY_OUTPUT_REQUIRES_EXPORT` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `device.current` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `device.observation` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `device.mature` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `device.retired` | `LOCAL_STATE_NO_CODE` | Local owner-derived presentation; no error is assigned. |
| `device.uv-unavailable` | `V24_AUTH_FACTOR_UNSUPPORTED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `trust.tls-error` | `V24_TLS_CA_UNTRUSTED`, `V24_TLS_CERTIFICATE_REJECTED`, `V24_TLS_OFFICIAL_PIN_MISMATCH`, `V24_TLS_SPKI_MISMATCH`, `V24_TLS_TIME_UNAVAILABLE`, `V24_TLS_ROOT_BUNDLE_MISMATCH` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `trust.crl-expired` | `LOCAL_STATE_NO_CODE` | Layer-0 CRL status projection; retain its owner restrictions without inventing an error. |
| `trust.shbf-temporary` | `LOCAL_STATE_NO_CODE` | Account hosting disclosure, not a release/TLS or server-eligibility result. |
| `cli.sanitized` | `LOCAL_STATE_NO_CODE` | Inert output notice, not a content-authentication verdict. |
| `cli.metadata-only` | `V24_PRIVACY_OUTPUT_REQUIRES_EXPORT` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `cli.capture-limit` | `V24_PRIVACY_CAPTURE_UNSUPPORTED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `client.test-only` | `LOCAL_STATE_NO_CODE` | Visible test boundary; denial is enforced by existing production admission owners. |
| `client.unqualified` | `V24_UPDATE_DISTRIBUTION_UNVERIFIED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `client.installation-verified` | `LOCAL_STATE_NO_CODE` | A positive installation fact does not imply account or operation authority. |
| `client.update-required` | `V24_UPDATE_SCOPE_BLOCKED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `client.update-rejected` | `V24_UPDATE_POLICY_INVALID`, `V24_UPDATE_POLICY_UNAUTHENTICATED`, `V24_UPDATE_POLICY_ROLLBACK`, `V24_UPDATE_POLICY_VERSION_CONFLICT`, `V24_UPDATE_FRESHNESS_BINDING` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `client.runtime-integrity-blocked` | `V24_UPDATE_RUNTIME_UNQUALIFIED` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
| `client.policy-stale-restricted` | `V24_UPDATE_POLICY_STALE`, `V24_UPDATE_FRESHNESS_UNAVAILABLE`, `V24_UPDATE_TIME_UNAVAILABLE` | Conditional owner-returned candidates only; this visible state is not itself an authorization decision. |
