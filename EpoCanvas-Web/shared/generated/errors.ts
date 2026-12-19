// GENERATED from immutable central error registry.
export const errorRegistry = [
  {
    "code": "V24_ADMISSION_BINDING",
    "surface": "local",
    "meaning": "Owner, account, epoch, operation, object, destination or native binding differs.",
    "retry_or_recovery": "Re-enter the actual protected owner; UI cannot grant authorization.",
    "ownersection": "§33.8.2",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_ADMISSION_COMPONENT_INCOMPLETE",
    "surface": "local",
    "meaning": "A required owner result is missing.",
    "retry_or_recovery": "Re-enter the actual protected owner; UI cannot grant authorization.",
    "ownersection": "§33.8.2",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_ADMISSION_DENIED",
    "surface": "local",
    "meaning": "A current owner refuses the operation.",
    "retry_or_recovery": "Re-enter the actual protected owner; UI cannot grant authorization.",
    "ownersection": "§33.8.2",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_ADMISSION_STALE",
    "surface": "local",
    "meaning": "Owner evidence is expired, future-dated or invalid.",
    "retry_or_recovery": "Re-enter the actual protected owner; UI cannot grant authorization.",
    "ownersection": "§33.8.2",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_AUTH_CEREMONY_SCOPE",
    "surface": "local",
    "meaning": "Initialization ceremony is absent, retired or does not authorize this exact action.",
    "retry_or_recovery": "Use the applicable installed ceremony owner or normal mature-device operation path.",
    "ownersection": "§33.6.2",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_ENROLLMENT_SCOPE",
    "surface": "local",
    "meaning": "UV credential enrollment/replacement lacks its exact protected owner authorization or registration proof.",
    "retry_or_recovery": "Complete the specific initialization, old-factor replacement or independent existing recovery owner; ordinary login is insufficient.",
    "ownersection": "§33.6.1",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_FACTOR_INVALID",
    "surface": "local",
    "meaning": "Fresh independent factor evidence or its concrete intent binding failed.",
    "retry_or_recovery": "Retry the same intended operation with newly verified required factors; disclose no secret.",
    "ownersection": "§33.5.4 / 33.6.1",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_FACTOR_REUSED",
    "surface": "local",
    "meaning": "A factor proof was already consumed.",
    "retry_or_recovery": "Start fresh factor verification for the concrete operation.",
    "ownersection": "§33.6.1",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_FACTOR_UNSUPPORTED",
    "surface": "local",
    "meaning": "No qualified independent UV provider can satisfy this operation.",
    "retry_or_recovery": "Explain local Phase 3 unavailability and show only actual qualified client/recovery paths.",
    "ownersection": "§33.6.1",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_OPERATION_BINDING",
    "surface": "local",
    "meaning": "Operation capability context, account epoch, destination, object, integrity or clock binding failed.",
    "retry_or_recovery": "Retire the operation and re-enter its owner with correct current context.",
    "ownersection": "§33.5.4",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_OPERATION_EXPIRED",
    "surface": "local",
    "meaning": "An unconsumed operation capability passed its start deadline.",
    "retry_or_recovery": "Re-authorize the operation; old grants cannot be renewed by UI action.",
    "ownersection": "§33.5.4",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_OPERATION_USED",
    "surface": "local",
    "meaning": "Operation capability is consumed, finished or retired.",
    "retry_or_recovery": "Query the existing owner result; a distinct action requires a new capability.",
    "ownersection": "§33.5.4",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_AUTH_PROFILE_UNSUPPORTED",
    "surface": "local",
    "meaning": "The requested standard Phase 3 procedure does not apply to the active identity profile.",
    "retry_or_recovery": "Use the actual profile-specific recovery/rotation owner; do not invent missing credentials.",
    "ownersection": "§33.6.2",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_BUILD_CLEARTEXT_FORBIDDEN",
    "surface": "build_gate_local",
    "meaning": "Release input contains an unapproved plaintext HTTP endpoint/capability.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_DIGEST_MISMATCH",
    "surface": "build_gate_local",
    "meaning": "A compiled/staged file differs from the CI-bound digest.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_ENVIRONMENT_COLLISION",
    "surface": "build_gate_local",
    "meaning": "Production/test App ID, data namespace or audience collides.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_FEATURE_FORBIDDEN",
    "surface": "build_gate_local",
    "meaning": "Required hardening feature is absent or a forbidden feature is compiled.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_FORBIDDEN_CODE",
    "surface": "build_gate_local",
    "meaning": "A known TLS bypass, ambient CA hook, test root or private-key material is present.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_FORBIDDEN_INPUT",
    "surface": "build_gate_local",
    "meaning": "A duplicate or test/debug compilation input is linked.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_MANIFEST_INVALID",
    "surface": "build_gate_local",
    "meaning": "Release-input manifest is malformed, non-closed or has invalid types.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_PATH_INVALID",
    "surface": "build_gate_local",
    "meaning": "Inventory path is unsafe, missing, outside its root or noncanonical.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_RESOURCE_LIMIT",
    "surface": "build_gate_local",
    "meaning": "Manifest/file/path/URL scanning budget is exceeded.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_SYMLINK_FORBIDDEN",
    "surface": "build_gate_local",
    "meaning": "A release source/runtime path contains an unapproved symlink.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_TRUST_BUNDLE_INVALID",
    "surface": "build_gate_local",
    "meaning": "Bundled TLS roots are not bound to a runtime digest and TLS-only purpose.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_BUILD_UNDECLARED_ARTIFACT",
    "surface": "build_gate_local",
    "meaning": "Runtime staging tree differs from its complete declared inventory.",
    "retry_or_recovery": "Stop production signing; correct exact build inputs and rerun the gate. No runtime bypass.",
    "ownersection": "33.2.5",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_PRIVACY_CAPTURE_UNSUPPORTED",
    "surface": "local",
    "meaning": "The platform cannot restrict or observe the requested capture event.",
    "retry_or_recovery": "Show truthful platform capability; do not fabricate an event.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_CONSENT_REQUIRED",
    "surface": "local",
    "meaning": "Applicable authenticated device-pair consent is absent, stale, revoked or conversation scope is unsupported.",
    "retry_or_recovery": "Do not generate/display a notice; obtain actual qualified bilateral consent only in an eligible 1:1 scope.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_INPUT_INVALID",
    "surface": "local",
    "meaning": "Input/codec is malformed, noncanonical, unknown-field or beyond bounds.",
    "retry_or_recovery": "Reject without side effects; valid supported input is required.",
    "ownersection": "§33.6.3 / 33.7",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_LOG_FIELD",
    "surface": "local",
    "meaning": "A diagnostic field or value is outside the strict allowlist.",
    "retry_or_recovery": "Drop the secret-bearing diagnostic; do not stringify its payload into another log.",
    "ownersection": "§33.7.4",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_OUTPUT_REQUIRES_EXPORT",
    "surface": "local",
    "meaning": "Requested output crosses the authorized plaintext display/clipboard boundary.",
    "retry_or_recovery": "Use the separate concrete export owner; prohibited secret output remains prohibited.",
    "ownersection": "§33.6.3 / 33.7.4",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_PROTOCOL_UNAVAILABLE",
    "surface": "local",
    "meaning": "No qualified authenticated CPE transport/negotiation context exists.",
    "retry_or_recovery": "Keep remote capture notification unavailable; no plaintext or legacy-field fallback.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_RATE_LIMIT",
    "surface": "local",
    "meaning": "The capture-notice generation budget is exhausted.",
    "retry_or_recovery": "Coalesce events until the existing budget window permits another notice.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_REPLAY",
    "surface": "local",
    "meaning": "A protected capture payload/event sequence was already accepted or is older than the persisted floor.",
    "retry_or_recovery": "Discard without generating a receipt or resetting the floor.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_PRIVACY_SECRET_SURFACE",
    "surface": "local",
    "meaning": "Application capture would include a prohibited secret surface.",
    "retry_or_recovery": "Refuse capture; no screenshot/export fallback for that surface.",
    "ownersection": "§33.7.3",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_READER_BUDGET",
    "surface": "local",
    "meaning": "Reader input/decode/memory/CPU/wall-time or aggregate budget is exceeded.",
    "retry_or_recovery": "Terminate/refuse preview while preserving encrypted object state.",
    "ownersection": "§33.7.2",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_READER_CAPABILITY_REVOKED",
    "surface": "local",
    "meaning": "An in-progress scoped task lost runtime/account/epoch/integrity authority.",
    "retry_or_recovery": "Stop future release, terminate reader as applicable and require new owner authorization.",
    "ownersection": "§33.5.4 / 33.7.2",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_READER_UNQUALIFIED",
    "surface": "local",
    "meaning": "The requested document format/parser build lacks qualification.",
    "retry_or_recovery": "Keep encrypted storage; allow only a separately authorized export if its own owner permits.",
    "ownersection": "§33.7.2",
    "business_audit_event": false,
    "http_status": null
  },
  {
    "code": "V24_ROLLBACK_AUTH_REQUIRED",
    "surface": "control",
    "http_status": 401,
    "meaning": "Current account/device/PoP authorization or exact service audience fails.",
    "retry_or_recovery": "Re-authenticate only through the existing qualified owner; do not treat old receipt as authority.",
    "ownersection": "§33.4.2",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_BATCH_LIMIT",
    "surface": "control",
    "http_status": 413,
    "meaning": "RWC/2 wire/decoded batch bound, reserved max_delivery_bytes, target count or existing smaller owner bound exceeded.",
    "retry_or_recovery": "Reject before allocation/AEAD when determinable; if already durable resolve the same operation, without automatic target splitting or re-encryption.",
    "ownersection": "§33.4.3",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_BUSY",
    "surface": "control",
    "http_status": 409,
    "meaning": "Another operation owns the sole pending predecessor or affected local gate.",
    "retry_or_recovery": "Finish/query that owner; timeout never frees the predecessor.",
    "ownersection": "§33.4.4",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_CAPACITY",
    "surface": "control",
    "http_status": 429,
    "meaning": "New RWC/2 reservation cannot atomically hold finite hierarchy capacity and its protected class terminal slot. Existing reserved exact-resolution work does not re-compete for send capacity.",
    "retry_or_recovery": "Backpressure new work in the affected class; preserve pending, held quotas and highwater. Never reclaim by timeout or prune unsafe evidence.",
    "ownersection": "§33.4.7",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_CONFLICT",
    "surface": "control",
    "http_status": 409,
    "meaning": "Expected head/sequence or irreversible operation transition conflicts.",
    "retry_or_recovery": "Freeze uncertain outgoing state; query/reconcile exact operation or authenticated recovery.",
    "ownersection": "§33.4.5",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_DURABILITY_UNAVAILABLE",
    "surface": "control",
    "http_status": 503,
    "meaning": "Qualified atomic remote ledger/result/dispatch commit unavailable.",
    "retry_or_recovery": "Keep owned local immutable Outbox; query/retry exact operation when store recovers.",
    "ownersection": "§33.4.4",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_IDEMPOTENCY_CONFLICT",
    "surface": "control",
    "http_status": 409,
    "meaning": "Reused operation/reservation changes immutable intent, final bytes or poison head.",
    "retry_or_recovery": "Reject; retain original operation and bytes, never re-encrypt under old position.",
    "ownersection": "§33.4.4",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_LOCAL_GATE_UNCERTAIN",
    "surface": "local",
    "http_status": null,
    "meaning": "No provably complete local batch, or ownership/gate state is uncertain after interruption.",
    "retry_or_recovery": "Poison only affected old positions; preserve original error precedence and use authenticated X3DH/reset/re-registration.",
    "ownersection": "§33.4.5",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_PREFLIGHT_REQUIRED",
    "surface": "control",
    "http_status": 409,
    "meaning": "Current runtime fence or verified reserve grant missing/stale; also local pre-encryption gate check.",
    "retry_or_recovery": "Perform fresh zero-ciphertext preflight and reconcile pending operation before sending.",
    "ownersection": "§33.4.2",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_RECEIPT_INVALID",
    "surface": "control",
    "http_status": 409,
    "meaning": "Reservation token or signed response audience/challenge/hash/fence/result binding invalid; client verification also uses this code locally.",
    "retry_or_recovery": "Accept no authorization/result; stop output and obtain a fresh authenticated query.",
    "ownersection": "§33.4.3",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_REPLY_LOST",
    "surface": "local",
    "http_status": null,
    "meaning": "Local transport/fault-model outcome is uncertain after remote processing; never a server success/error response.",
    "retry_or_recovery": "Query the exact logical operation; do not re-encrypt or infer not-started.",
    "ownersection": "§33.4.5",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_RESULT_UNAVAILABLE",
    "surface": "control",
    "http_status": 410,
    "meaning": "Requested result absent or safely compacted; this is not evidence that the operation never happened.",
    "retry_or_recovery": "Reconcile against monotonic current head; if outcome cannot be proven, freeze and recover.",
    "ownersection": "§33.4.7",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_ROUTING_REJECTED",
    "surface": "control",
    "http_status": 409,
    "meaning": "Current route, target/device revocation or consent does not admit dispatch.",
    "retry_or_recovery": "Reconcile original routing owner; never revive target using a stale source receipt.",
    "ownersection": "§33.4.4",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_SCHEMA_INVALID",
    "surface": "control",
    "http_status": 400,
    "meaning": "RWC/2 closed fields, canonical encodings, U64, opaque IDs, audience or action-specific types invalid.",
    "retry_or_recovery": "Correct exact request; no alternate-version/parser fallback.",
    "ownersection": "§33.4.3",
    "business_audit_event": false
  },
  {
    "code": "V24_ROLLBACK_SEQUENCE_EXHAUSTED",
    "surface": "control",
    "http_status": 409,
    "meaning": "U64 sequence or runtime fence cannot advance without overflow.",
    "retry_or_recovery": "No mutation/wrap; authenticated new registration/recovery required.",
    "ownersection": "§33.4.2",
    "business_audit_event": false
  },
  {
    "code": "V24_SESSION_AUTHORITY_UNAVAILABLE",
    "surface": "control",
    "meaning": "Authoritative account/device/session state cannot be read.",
    "retry_or_recovery": "Stop protected release and retry after authority becomes available; no cache fallback.",
    "ownersection": "§33.5.1",
    "business_audit_event": false,
    "http_status": 503
  },
  {
    "code": "V24_SESSION_CHALLENGE_INVALID",
    "surface": "control",
    "meaning": "Stream renewal challenge is absent, consumed, wrong or expired.",
    "retry_or_recovery": "Obtain a fresh challenge under current authorization; never extend the retired challenge.",
    "ownersection": "§33.5.2",
    "business_audit_event": false,
    "http_status": 409
  },
  {
    "code": "V24_SESSION_CREDENTIAL_INVALID",
    "surface": "control",
    "meaning": "Credential missing, invalid, mismatched or rejected by current authority.",
    "retry_or_recovery": "Re-enter the existing authorized login/unlock owner; never bypass live token_version/account_state.",
    "ownersection": "§33.5.1",
    "business_audit_event": false,
    "http_status": 401
  },
  {
    "code": "V24_SESSION_EXPIRED",
    "surface": "control",
    "meaning": "Credential, owner evidence, challenge-related deadline or bounded release deadline has expired.",
    "retry_or_recovery": "Obtain fresh authorized credentials; an expired stream resumes only from the durable applied cursor.",
    "ownersection": "§33.5.1–33.5.3",
    "business_audit_event": false,
    "http_status": 401
  },
  {
    "code": "V24_SESSION_LIMIT",
    "surface": "local/control",
    "meaning": "A bounded session, proof replay, operation or stream resource budget is exhausted.",
    "retry_or_recovery": "Refuse new work until safe expiry/completion; never evict live anti-replay or authorization state.",
    "ownersection": "§33.5",
    "business_audit_event": false,
    "http_status": 429
  },
  {
    "code": "V24_SESSION_POP_INVALID",
    "surface": "control",
    "meaning": "DPoP signature, canonical proof or key/token/request/nonce/time binding failed.",
    "retry_or_recovery": "Discard proof; correct trusted request binding and acquire a fresh proof if current authorization remains valid.",
    "ownersection": "§33.5.1",
    "business_audit_event": false,
    "http_status": 401
  },
  {
    "code": "V24_SESSION_POP_REPLAY",
    "surface": "control",
    "meaning": "The same key+jti proof was already consumed.",
    "retry_or_recovery": "Do not replay proof; retry the same logical control operation with a fresh proof and unchanged binding.",
    "ownersection": "§33.5.1",
    "business_audit_event": false,
    "http_status": 401
  },
  {
    "code": "V24_SESSION_RUNTIME_CLOSED",
    "surface": "control",
    "meaning": "The bound native runtime is closed or unavailable.",
    "retry_or_recovery": "Create a new runtime through the existing authorized login/unlock path.",
    "ownersection": "§33.5.1",
    "business_audit_event": false,
    "http_status": 409
  },
  {
    "code": "V24_SESSION_STREAM_BINDING",
    "surface": "control",
    "meaning": "SSE stream, current runtime/session or release operation binding does not match.",
    "retry_or_recovery": "Stop release; reauthorize only the original eligible stream or create a newly authorized stream.",
    "ownersection": "§33.5.3",
    "business_audit_event": false,
    "http_status": 409
  },
  {
    "code": "V24_STORAGE_ENGINE_UNQUALIFIED",
    "surface": "local",
    "http_status": null,
    "meaning": "Unapproved SQLCipher build, page/key-mode contract or authenticated-read evidence.",
    "retry_or_recovery": "Do not open a writable native store; supply a qualified adapter.",
    "ownersection": "§33.3.1",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_MIGRATION_REQUIRED",
    "surface": "local",
    "http_status": null,
    "meaning": "Authenticated migration phase, fresh epoch, preserved identities, activation pointer or local anchor proof is missing.",
    "retry_or_recovery": "Resume authenticated migration/recovery; never choose an old writable database heuristically.",
    "ownersection": "§33.3.3",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_OBJECT_AUTH_FAILED",
    "surface": "local",
    "http_status": null,
    "meaning": "ELO1 expected identity/context mismatch or AEAD tag verification fails.",
    "retry_or_recovery": "Release no plaintext; preserve evidence and require authenticated recovery.",
    "ownersection": "§33.3.2",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_OBJECT_FORMAT_INVALID",
    "surface": "local",
    "http_status": null,
    "meaning": "ELO1 or encrypted manifest has unknown/ill-typed/noncanonical fields, invalid revision, length or purpose.",
    "retry_or_recovery": "Reject input; do not guess another AEAD/container format.",
    "ownersection": "§33.3.2",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_OBJECT_LIMIT",
    "surface": "local",
    "http_status": null,
    "meaning": "Plaintext object, chunk, file manifest or aggregate bound exceeded.",
    "retry_or_recovery": "Reject before allocating/encrypting beyond cap; use the qualified bounded chunk owner.",
    "ownersection": "§33.3.2",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_OWNERSHIP_UNAVAILABLE",
    "surface": "local",
    "http_status": null,
    "meaning": "Single writer, local filesystem, lifetime lock, serialized checkpoint, one atomic DB or no-plaintext-temp guarantee unavailable.",
    "retry_or_recovery": "Keep sensitive state closed until the protected adapter satisfies ownership.",
    "ownersection": "§33.3.1",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_PRAGMA_MISMATCH",
    "surface": "local",
    "http_status": null,
    "meaning": "Mandatory journal/sync/temp/foreign-key/Darwin fullfsync readback differs.",
    "retry_or_recovery": "Stop writable admission and correct the qualified engine settings.",
    "ownersection": "§33.3.1",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_RNG_UNAVAILABLE",
    "surface": "local",
    "http_status": null,
    "meaning": "OS CSPRNG unavailable or returns invalid salt/nonce length.",
    "retry_or_recovery": "Stop creation; never substitute counters, timestamps or old randomness.",
    "ownersection": "§33.3.2",
    "business_audit_event": false
  },
  {
    "code": "V24_STORAGE_WAL_FIX_REQUIRED",
    "surface": "local",
    "http_status": null,
    "meaning": "Embedded SQLite is below 3.51.3 or lacks source-bound evidence of the required WAL-reset fix.",
    "retry_or_recovery": "Upgrade/requalify the embedded source; no unsafe fallback.",
    "ownersection": "§33.3.1",
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_CA_UNTRUSTED",
    "surface": "native_client_local",
    "meaning": "No accepted public path or explicit endpoint exception authenticates the peer.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_CERTIFICATE_REJECTED",
    "surface": "native_client_local",
    "meaning": "Handshake possession, SAN/name, validity, usage or algorithm check failed.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_CLEARTEXT_FORBIDDEN",
    "surface": "native_client_local",
    "meaning": "Business/control transport requested plaintext HTTP.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_CREDENTIAL_SCOPE",
    "surface": "native_client_local",
    "meaning": "Account credentials were attached to public CRL/update traffic.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_ENDPOINT_INVALID",
    "surface": "native_client_local",
    "meaning": "Endpoint URL/authority is malformed, aliased or outside its syntax budget.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_INVALID_INPUT",
    "surface": "native_client_local",
    "meaning": "Transport configuration, request or evidence violates the closed schema.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_LOOPBACK_SCOPE",
    "surface": "native_client_local",
    "meaning": "Plaintext callback is not the dedicated literal-loopback OAuth return.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_OFFICIAL_PIN_MISMATCH",
    "surface": "native_client_local",
    "meaning": "Active official additional pinset does not match either accepted key.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_REDIRECT_FORBIDDEN",
    "surface": "native_client_local",
    "meaning": "Automatic redirect attempted, including same-origin redirect.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_ROOT_BUNDLE_MISMATCH",
    "surface": "native_client_local",
    "meaning": "TLS evidence used a different bundled-root revision.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_SPKI_MISMATCH",
    "surface": "native_client_local",
    "meaning": "Explicit private-server leaf SPKI does not match its exact host/port enrollment.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action. MIHR retains its existing EC_MIHR_REMOTE_BINDING_PIN_MISMATCH primary error and sticky repair state.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_TIME_UNAVAILABLE",
    "surface": "native_client_local",
    "meaning": "Trusted time is unavailable for certificate/pin expiry decisions.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_UPDATE_TRUST_SCOPE",
    "surface": "native_client_local",
    "meaning": "Enterprise/private/user trust was applied to an update or strict-public fallback endpoint.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_TLS_USER_CA_FORBIDDEN",
    "surface": "native_client_local",
    "meaning": "Ambient OS/user CA was used without the dedicated allowed trust mode.",
    "retry_or_recovery": "Block this request without sending credentials. Repair explicit configuration/trust or obtain a valid endpoint; no ignore-TLS action.",
    "ownersection": "33.2.2–33.2.4",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_CHANNEL_INVALID",
    "surface": "native_client_local",
    "meaning": "Channel/mechanism record is malformed or incompatible.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_DISTRIBUTION_UNVERIFIED",
    "surface": "native_client_local",
    "meaning": "Distribution has no verified signature/source admission.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_FRESHNESS_BINDING",
    "surface": "native_client_local",
    "meaning": "Exact TUF target hashes, tuple, policy version or freshness-policy digest disagree.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_FRESHNESS_UNAVAILABLE",
    "surface": "native_client_local",
    "meaning": "Required authenticated freshness metadata is not operational.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_GOVERNANCE_INVALID",
    "surface": "native_client_local",
    "meaning": "Release operations configuration is malformed or has duplicate/unknown roles.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_GOVERNANCE_UNQUALIFIED",
    "surface": "native_client_local",
    "meaning": "Root threshold, independent custody, signer isolation or role separation fails.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_PLAY_CHANNEL_REQUIRED",
    "surface": "native_client_local",
    "meaning": "A Play build attempted another self-update mechanism.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_INVALID",
    "surface": "native_client_local",
    "meaning": "Safety/freshness target or resolved policy violates schema/canonicality/resource/time bounds.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_ROLLBACK",
    "surface": "native_client_local",
    "meaning": "Policy/freshness high-water, accepted floor or retained revocation would regress.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_SCOPE",
    "surface": "native_client_local",
    "meaning": "Policy application/platform/channel binding differs from the installed tuple.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_STALE",
    "surface": "native_client_local",
    "meaning": "Security metadata expired; business admission has no current freshness evidence.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_UNAUTHENTICATED",
    "surface": "native_client_local",
    "meaning": "Required role-specific TUF verification or same-snapshot binding is absent.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_POLICY_VERSION_CONFLICT",
    "surface": "native_client_local",
    "meaning": "A retained policy/freshness version has conflicting content or time bounds.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_REQUIRED_ROLE_MISSING",
    "surface": "native_client_local",
    "meaning": "A mandatory TUF root/targets/snapshot/timestamp role is absent.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_RUNTIME_UNQUALIFIED",
    "surface": "native_client_local",
    "meaning": "Runtime integrity is unknown/tampered; local-read exception is unavailable.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_SCOPE_BLOCKED",
    "surface": "native_client_local",
    "meaning": "Current installed release/artifact is denied for this operation scope.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_STORE_CHANNEL_REQUIRED",
    "surface": "native_client_local",
    "meaning": "An App Store build attempted another self-update mechanism.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V24_UPDATE_TIME_UNAVAILABLE",
    "surface": "native_client_local",
    "meaning": "Trusted time is unavailable, regressed or precedes authenticated issuance.",
    "retry_or_recovery": "Keep protected data and accepted high-water state. Retry only the same authenticated operation or use the independent qualified update/recovery route.",
    "ownersection": "33.2.6–33.2.7",
    "http_status": null,
    "business_audit_event": false
  },
  {
    "code": "V25_STATE_CODEC_UNSUPPORTED",
    "surface": "local/control",
    "http_status": 409,
    "meaning": "RSC codec differs from the immutable registration codec or is unsupported.",
    "retry_or_recovery": "Stop affected safety mutations; retain authenticated local history and diagnostics. No trial decoder, downgrade or RSC/2 online migration.",
    "ownersection": "§33.4.9",
    "business_audit_event": false
  },
  {
    "code": "V25_SERVICE_RECOVERY_REQUIRED",
    "surface": "control",
    "http_status": 503,
    "meaning": "Known service continuity mismatch, missing required Hardened prefix, unproven recovery or fenced recovery domain.",
    "retry_or_recovery": "Freeze affected new sensitive releases; use the authenticated SSR recovery owner. Client maxima detect, never overwrite authority.",
    "ownersection": "§33.4.10",
    "business_audit_event": false
  },
  {
    "code": "V25_IPC_SCHEMA_INVALID",
    "surface": "local",
    "http_status": null,
    "meaning": "ECIPC framing, closed fields, version, epoch, handle binding or message direction invalid.",
    "retry_or_recovery": "Reject/close the affected IPC capability; no generic command, path, SQL, decrypt or signing fallback.",
    "ownersection": "§33.6.4",
    "business_audit_event": false
  },
  {
    "code": "V25_IPC_LIMIT",
    "surface": "local",
    "http_status": null,
    "meaning": "ECIPC frame/stream/credit/outstanding bound or per-owner execution budget exceeded.",
    "retry_or_recovery": "Apply finite backpressure or retire the stream; preserve already-committed operation state for operation.query.",
    "ownersection": "§33.6.4",
    "business_audit_event": false
  },
  {
    "code": "EC_INVALID_REQUEST",
    "surface": "400",
    "meaning": "Malformed or non-closed request under its existing route owner.",
    "retry_or_recovery": "Correct the bounded request; no authority is granted.",
    "ownersection": "§4.3 / §33.5.5",
    "http_status": 400,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_LOGIN_CAPACITY_UNAVAILABLE",
    "surface": "503",
    "meaning": "Password admission capacity/queue/wait limit or admission authority is unavailable.",
    "retry_or_recovery": "Preserve account/TOTP state and resource ownership; no fallback or early release.",
    "ownersection": "§4.3",
    "http_status": 503,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_LOGIN_RATE_LIMITED",
    "surface": "429",
    "meaning": "Existing account/source password admission attempt limit was exceeded.",
    "retry_or_recovery": "No KDF, new login-attempt handle or session; obey the existing admission owner.",
    "ownersection": "§4.3",
    "http_status": 429,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_LOGIN_RESTART_REQUIRED",
    "surface": "401",
    "meaning": "Password ceremony or original-result binding is expired, invalid or irrecoverable.",
    "retry_or_recovery": "Start a fresh admitted ceremony; do not re-mint the consumed original result.",
    "ownersection": "§4.3 / §33.5.5",
    "http_status": 401,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_MIHR_REMOTE_BINDING_PIN_MISMATCH",
    "surface": "local",
    "meaning": "Observed TLS leaf SPKI differs from the retained pin for the exact server identity.",
    "retry_or_recovery": "Preserve the pin and block startup; only the existing explicit repair owner may replace it.",
    "ownersection": "§4.8.2",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_MNEMONIC_VERIFICATION_FAILED",
    "surface": "local",
    "meaning": "The applicable setup, routine or existing-key-review mnemonic check failed.",
    "retry_or_recovery": "Apply the phase-specific owner outcome; existing-key review cannot reset the active RK or reveal correct answers.",
    "ownersection": "§4.4.1 / §7.5",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "EC_RATCHET_STATE_PERSISTENCE_FAILED",
    "surface": "local",
    "meaning": "Atomic advanced send-state and complete retransmission-byte persistence failed.",
    "retry_or_recovery": "Expose no ciphertext; apply the exact persistence/poison owner and the current native profile restriction.",
    "ownersection": "§16.3.4",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_FORMAT_INVALID",
    "surface": "local",
    "meaning": "Receipt encoding, closed shape or canonical form is invalid.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_BUDGET_EXCEEDED",
    "surface": "local",
    "meaning": "The existing source/history operation budget was exceeded.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_ASSET_MISMATCH",
    "surface": "local",
    "meaning": "The exact asset binding does not match the selected receipt.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_KEY_TYPE_INVALID",
    "surface": "local",
    "meaning": "The selected source signature key type is not allowed.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_TRUST_UNAVAILABLE",
    "surface": "local",
    "meaning": "Required signer trust status cannot be obtained under the owner.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_TIME_UNAVAILABLE",
    "surface": "local",
    "meaning": "Trustworthy time required by source verification is unavailable.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_TIME_INVALID",
    "surface": "local",
    "meaning": "The verified source operation has an invalid time condition.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_INTERNAL_RESOURCE_FAILURE",
    "surface": "local",
    "meaning": "The local source operation cannot obtain its required bounded resource.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_CANCELLED",
    "surface": "local",
    "meaning": "The current source operation was cancelled.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_AUTHORITY_CHANGED",
    "surface": "local",
    "meaning": "The bound object/account/trust authority changed before publication.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_SELECTION_AMBIGUOUS",
    "surface": "local",
    "meaning": "The current receipt selection is ambiguous.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_HISTORY_HASH_MISMATCH",
    "surface": "local",
    "meaning": "A referenced historical signed-record hash does not match.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_HISTORY_CYCLE",
    "surface": "local",
    "meaning": "The bounded declared-history traversal found a cycle.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_HISTORY_RECORD_UNTRUSTED",
    "surface": "local",
    "meaning": "A historical record is not trusted under the existing source owner.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  },
  {
    "code": "PV_GENERATION_UNQUALIFIED",
    "surface": "local",
    "meaning": "The requested source/watermark generation provider is unqualified or disabled.",
    "retry_or_recovery": "Retain the exact existing source verdict and base-system isolation; no new permission, remote fetch or automatic retry is granted.",
    "ownersection": "§32.6",
    "http_status": null,
    "business_audit_event": false,
    "registration_provenance": "Pre-existing r28 owner diagnostic; r29 completes the central index only. Original owner event and phase semantics are unchanged."
  }
] as const;
