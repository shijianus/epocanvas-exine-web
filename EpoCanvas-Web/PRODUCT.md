# EpoCanvas product contract

Product 2.2.0 is a maintainable frontend engineering release on **ECCP V8.0 / version27 / r29**. The directory and document suffix `r30` identifies this implementation iteration only. It never revises a protocol, admits a platform, activates a production V8 mainline or changes V7.4.

## Product and delivery boundaries

EpoCanvas is an everyday communication product with independently governed Groups, organizational Spaces, independently authorized Channels and separate Sovereign 1:1 relationships. Daily conversation, management and security details have distinct contexts. The product must remain usable without navigating a scenario gallery or engineering report.

The maintained presentations are Qt Widgets Desktop, Kotlin/Compose Android, SwiftUI/UIKit iOS, native Go CLI and isolated React Web. A browser wrapper is not the Desktop implementation. A responsive Web screenshot cannot serve as Android or iOS proof. The release Site serves the actual Web build and describes or transports actual native processes; it does not implement substitute clients.

The authoritative local contracts and frozen asset hashes are in `contracts/`, `shared/generated/` and `public/assets/original/`. Application ports in `shared/core-ports/` are semantic interfaces, not additional ECIPC methods. The frozen method/frame registry remains 16/9. A missing Owner binding is explicit unavailable; it is never optimistic authorization, completed delivery, verified identity or secure deletion.

## Required task families

| Family | Product expectation | Authority and next step |
|---|---|---|
| Start and identity | Start, connect, sign in, create/recover account, lock/unlock, pair, sign out; preserve return/cancel paths | Owner controls identity, session and protected display; ordinary UI never collects a real secret in the isolated environment |
| Conversation | Authorized list/search, private-contact entry, selection, dates, history location, quotes, multiline/IME composition, drafts, send and original-operation recovery | Returned messages and state; source acceptance, target enqueue and human reading remain different facts |
| Organization | Group switch and governance overview; collapsible Spaces; independent Channel navigation and contextual members/access | No inferred inheritance; no Group composer; only already-disclosed metadata is rendered |
| Management | Scope-specific invite/remove/leave, existing Space layout/reference edit, Channel details and privacy proposal; review/confirm/cancel/reconcile | Optional application management port, opaque Owner review/operation handles; unavailable binding leaves authority unchanged |
| Safety | Contextual confidentiality, complete consent and exact tuple, four independent trust facts, device review, backup/restore/migration, SHBF/MIHR and attachment/source/export states | Mandatory warnings remain visible; lock and revocation retire content immediately; real protected ceremonies require the native Owner |
| Settings | Appearance, language, text scaling, reduced motion, account, connection and client information | Only presentation choices may use ordinary preference storage; no trust/identity/secret persistence there |
| CLI | Metadata commands, contextual help, Unicode, actual interactive PTY, noninteractive JSON/exit status and nonaffirmative dangerous actions | Protected content/secret policy is independent of terminal existence; no host-shell passthrough |

## Authority rules

1. Group grants govern that exact Group. Channel grants govern that exact Channel. A role name is presentation, not proof.
2. Space references and their order confer no authority. One Channel referenced by two Spaces has one identity, one history and one permission decision.
3. An absent discovery grant removes the object, name, member count, unread count, preview and references from the projection. CSS concealment is insufficient.
4. Every operation is rechecked by its Owner. Responses are fenced by account, context, disclosure and resource; old responses cannot revive retired content.
5. A privacy proposal does not change encryption mode. Explicit review, certified transition, current tuple-bound consent and actual acknowledgment are separate states.

## Environment and release truth

Web has a persistent, non-dismissible bilingual TEST ONLY marker, including dialogs and narrow screens. Synthetic identity/message/file facts remain clear. Ordinary product navigation contains no fault-injection panel. `/demo/` is the external test composition using the actual product; `/verification/` records engineering evidence.

Source availability, source completeness, successful build, target-native execution, UI task verification, frozen-contract verification, real backend integration, native security and production release are independent gates. Do not promote one because another passed. Ubuntu/Linux CLI, Windows Desktop and Android retain the normative admission order; other native source can be developed without production eligibility. Production Web is refused under NC-003.

The current full ZIP contains all authored implementation, common dependencies, build/remote-runtime code, tests, assets, documents and evidence. It does not claim all future protected Owner capabilities are complete. See `docs/product/COVERAGE.md`, `GATES.json`, each platform's r30 report and `R30_DELIVERY.md` for the actual remaining work.

## Publication and maintenance

The existing Site and its repository remain the publication target. Work occurs on a `dot/*` branch; no V7.4 repository is changed. Preserve the original commit and prior release archives. Freeze authored source, then build and verify exact runtime/binary identities before packaging. Each download has a size, SHA-256, source commit and source fingerprint. A delivery-only commit is identified separately from the source commit embedded in its artifacts.

The complete reusable operating rules live in the saved `epocanvas-product-design` skill and its versioned documentation export under `docs/product/skills/`. No third-party design guideline overrides ECCP.
