# Five shared control journeys

Revision: `ECCP-v8.0-owner-charter-integrated-r29-20261201` · `2026-12-01 PST (UTC−08:00)`.
English controls; all Chinese is auxiliary `zh-Hant`. This index specializes presentation, not protocol, authorization or IPC.

## Flow ownership and visible state

| Journey | UI owner | Underlying authority | Catalog states / review board |
|---|---|---|---|
| First login and pairing | §30.19.1 | §4.3, §16.1, §33.5.5 | `login.*` / `login-migration` |
| V7.4 data import and device transition | §30.19.2 | §9.1, §15.2, §16.1, §33.3.4 | `migration.*` / `login-migration` |
| Resource pressure and recovery | §30.19.3 | §33.4, §33.4.10 | `send.*`, `service.*` / `control-state-atlas` |
| Read-only reply reference | §30.19.4 | §30.3, §30.5 and original message/display owners | `quote.readonly` / `desktop-workspace`, `android-journey` |
| Protected CLI intents and inspection | §30.19.5 | §33.6, existing ECIPC/1 owner and protected state/operation owners | `cli.*` / `cli-control` |

A state label carries only the owner's established fact. Loading, unavailability, expired authority and unknown outcomes remain distinct. A navigation action cannot mint authority; a disabled button cannot replace a protected-core check.

## Login: distinct credentials, distinct reasons

| Credential | Purpose shown before input | Excluded inference |
|---|---|---|
| Account login password | Layer-1 account authentication through the existing owner | Does not unlock the local vault or prove device-key possession |
| TOTP | Separate account authentication factor and replay-safe acceptance | Does not grant business device registration or RK authority |
| Second-tier password | The existing local/cryptographic owner operation that requires it | Not an alternate login password or an RK substitute |
| 24-word RK phrase | Explicit RK import/recovery under the existing owner | Never sent as a password, TOTP or an ordinary chat message |

Existing-device login first follows the original device identity owner for possession proof; where local unlock is required, use that owner's prompt. New-device login yields a restricted bootstrap path through the exact pre-provisioning, tentative-registration, verification and pairing allowlist in §16.1/§33.5.5. Temporary registration is not an online business device. RK import and formal registration complete only through those owners. `initialization.finish` covers verified owner records, device provisioning/pairing and RK binding only; bulk history import cannot hold the unchanged 300-second bootstrap window open.

A lost result is “retrieve original result”, not “sign in again”: a fresh-jti pre-auth PoP, the same ceremony/runtime/jkt and the original absolute deadline apply. The UI never extends the maximum 300 seconds or recreates a spent TOTP result. Expiry or loss of the in-memory runtime key displays a fresh-start path; it does not resume a former process. No credential appears in telemetry, URLs, copyable diagnostics or the offline review.

中文輔助：登入密碼、TOTP、二級密碼與 24 字 RK 助記詞分別提示目的；回包遺失只取回原結果，不重新消耗認證，也不延長期限。

## Migration: three understandable stages

1. **Inspect and plan authenticated history.** Before the formal NSP session, inspect only bounded source/format/plan facts. Bulk authenticated history staging/import runs asynchronously after formal session establishment; the three wizard steps are logical groups, not a requirement to finish bulk import before login. Show verified messages/contacts/attachments and rejected or still-unverified records separately. `migrate --inspect` is read-only planning and never implies an adapter exists for an unavailable real V7.4 database.
2. **Register a fresh V8 device.** The source device and add/replace intent are reviewed and bound before any owner operation that depends on them. New device keys, SPK/OPK and X3DH/DPS are fresh; old runtime authority and 30-day maturity are not inherited.
3. **Complete the reviewed add or replacement plan.** Addition may leave the old device active only within the original compatibility window. Replacement uses explicit owner-authorized cutover and irreversible source retirement. The final stage confirms the already-bound plan; switching it starts the appropriate new owner flow instead of silently reusing a differently bound ceremony.

Old Outbox items with unknown outcomes have a reconciliation view with identifiers, evidence availability and a neutral explanation. No “retry all”, assumed failure, copied pending cipher state or automatic send on a new DPS is offered. V7.4 adapter/U08 claims remain pending until final real source and data are audited. V8 storage-profile upgrades are a separate §33.3.3 owner operation.

## Pressure and recovery: preserve the distinctions

A saved draft is not encrypted message transmission and has not consumed the message ratchet. Source watermark confirmation is separate from recipient delivery. After source admission, destination progress still has its own evidence. Send backlog means new outgoing admission is paused; protected receiving/checkpoint capacity remains reserved, while actual receiving can still wait for single-pending order, global limits or service recovery. Lock remains a local available control and immediately blocks later protected release.

SSR Standard uses local durable commit and asynchronous independent checkpoints; its disclosed host rollback window is a real residual risk. SSR Hardened can wait for the independently durable prefix. Recovery freeze, unavailable service, uncertain previous result and local lock have separate labels and permitted actions. “Historical data remains readable” is conditional on existing local unlock, verification, cache and display authority, never an unconditional promise during lock or recovery.

## Reply references and CLI presentation

The quoted object is a separate non-editable card. Its plaintext is absent from the editable buffer, composition/surrounding/extracted text exposed through InputConnection, and analogous desktop text-input APIs. Newly typed text is still exposed to the user's selected input method; this plan makes no hostile-OS/IME guarantee. Opening, accessible reading, copying and export preserve their independent protected display/disclosure rules.

CLI uses a protected-core controlled restricted interactive TTY for secrets. The core exclusively owns prompt reads, raw mode, echo and foreground control after the frontend is quiescent; the original §33.6 owner verifies the controlling session, active local seat and qualified launcher facts. SSH is not a qualified high-sensitivity input path even with a PTY. Release, TLS, Session and Rollback stay four independent facts. Plaintext cannot silently spill through `--json`, a pipe or redirected output; show a clear protected-interactive alternative or supported metadata-only mode using existing errors. Ordinary remote text is sanitized for terminal control effects including OSC 52 and OSC 8. Report that content was sanitized, not its raw escape bytes. Terminal screenshots, scrollback and administrator recording cannot be prevented by this plan.
