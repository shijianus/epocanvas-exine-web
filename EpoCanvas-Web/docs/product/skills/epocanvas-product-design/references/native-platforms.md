# Native products and platform qualification

## Contents

- Source delivery and rollout
- Shared architectural boundary
- Desktop
- Android
- iOS
- CLI
- Qualification vocabulary

## Source delivery and rollout

Develop complete requested product source independently of production eligibility. For the version27/r29 request, deliver Desktop for Windows/Linux/macOS, Android, iOS, CLI for Windows/Linux/macOS, and isolated Web. Respect the normative rollout: Ubuntu/Linux CLI first, Windows Desktop next, Android later; iOS production remains deferred pending its separate decision. A source project, successful cross-build or demo never changes this rollout or qualifies a platform.

Record each exact OS/version/architecture and distribution channel. Do not activate a parked V8 production mainline or mix changes into V7.4. Use the authorized repository and an independent `dot/*` branch where its collaboration rules apply. Preserve the existing Site identity and audience.

## Shared architectural boundary

Share appropriate Core interfaces, protocol binding, Features, application services, semantic View-Model, Owner ports, product states, localization and design tokens. Render native interfaces using each product's actual platform framework. A Web page with device frames is not another platform implementation.

Keep the immutable build environment outside mutable UI settings. Physically exclude test roots and diagnostic bypasses from a production artifact as required. A runtime flag does not establish isolation. A native test build remains synthetic and unqualified for production secrets.

Retain the frozen 16 ECIPC methods and nine frame kinds from the real schema, framed JCS, direction, size, sequence and context checks. UI Owner operations do not become additional ECIPC methods. Undefined operations remain unavailable; formally defined but unbound capabilities still get complete product forms, states and typed adapter interfaces.

## Desktop

Inspect and retain usable Qt implementation before selecting another framework. Choose Widgets versus Quick/QML from actual component quality, platform behavior, accessibility, integration cost and maintainability. Do not replace a framework solely for novelty.

For this product requirement, Electron, Tauri/WebView, Chromium and browser wrappers cannot be the main Desktop UI, even where ECCP might allow a separately qualified packaged renderer. Deliver a real native application entry point, build project and window lifecycle for Windows, Linux and macOS.

Implement resizable native windows and panes; high DPI; system text input; keyboard shortcuts and focus; right-click/context menus; native controlled file operations; search; natural message groups and dates; a compact growing composer; removable read-only reply card; details and members drawers; account/security/settings flows; light, dark and high-contrast expression.

Keep a stable Group rail and a contextual Space/Channel list with a visible return to private conversations. Group overview has governance purpose and no composer. A supplementary security/detail drawer must not become a mandatory fourth navigation layer. Show current account/device, Group, Space, Channel and effective capabilities without redundant diagnostic paragraphs.

Test actual native focus, window resize, menu dismissal, keyboard and text services. Offscreen Qt launch verifies only offscreen launch. A screenshot from Linux cannot qualify Windows/macOS, and a browser viewport cannot qualify any native platform.

## Android

Continue existing Kotlin/Jetpack Compose code when suitable. Deliver application entry point, Gradle project, manifest, real composables, state/application services and strong Owner boundary. Provide Chats/Spaces/Security bottom navigation, labeled workspace/channel drawer, bottom sheets for supplementary details, and a full-height route for long consent on narrow/large-text displays.

Implement system Back, navigation and focus restoration, safe insets, keyboard/IME resize, touch targets in dp, native menus and file access, account/recovery/security/settings, foreground/background lifecycle and permission changes. Do not shrink a Desktop multipane view into the phone.

Keep historical quote text outside editable fields and all InputConnection surrounding-text APIs. Verify native IME composition separately from synthetic key events. Lifecycle loss must immediately fence sensitive views and late results. Lack of Android SDK/emulator blocks build/runtime evidence, not Android source work.

## iOS

Continue existing SwiftUI implementation when suitable. Deliver an actual Xcode project/target (or a reproducible project-generation definition plus its generator), app entry, navigation, services, resources and dependencies. Implement native lists, conversation, Group/Channel navigation, interactive Back, Safe Area, keyboard, menus, sheets, controlled attachments, account/recovery/settings/security and scene lifecycle.

Respect Dynamic Type and VoiceOver. Do not claim an iOS web model, Swift syntax parsing, cross-compilation or macOS-hosted Swift code is an iOS runtime. Missing Xcode/macOS is an explicit build/runtime blocker while source development proceeds. iOS source availability does not change deferred production eligibility.

## CLI

Deliver an independent user product for Windows/Linux/macOS with a real entry point, argument parsing, hierarchical help/version/configuration, noninteractive commands and optional REPL/TUI. Keep Unicode and Chinese usable. Supply command reference, platform build scripts, exit status contract and structured redacted JSON mode.

Map every command to an actual admitted Owner/Core execution path. Cover only normative operations: account/session/device, authorized conversations/messages, Group/Channel context and permissions, attachments, recovery, migration inspection, operation reconciliation and supported live events. A command shell that prints canned success is not an implementation. An unbound capability returns unavailable with a nonzero status and a useful reason.

Use existing `session.status` and operation projections for `migrate --inspect`; do not create a migration RPC or arbitrary-path field. Inspection does not start KDF, cutover, device retirement or message work.

Present Release/TLS/Session/Rollback as four independent CLI axes, plus separate Layer-0, content mode and device facts. Do not calculate a secure flag. Keep secret reads in the qualified core-owned local TTY, never argv/environment/readline history/generic IPC/stdout/JSON/pipes. Frontend interaction yields while the core owns the prompt. SSH, ambiguous local-seat/foreground state and redirected contexts deny sensitive entry, including a PTY over SSH. Never substitute getpass or stdin in the generic frontend and call it qualified.

Sanitize all remote text against ESC, OSC 52/8, cursor/title controls, unsafe bidi and control sequences. Sanitation is not authenticity. JSON and pipes expose only admitted redacted metadata; reject plaintext-producing requests before any partial release. Plaintext export remains separately scoped, confirmed, reauthenticated where required and core-controlled. ANSI clearing is not erasure or screenshot protection.

## Qualification vocabulary

Maintain independent per-platform fields with evidence links:

| Field | Claim permitted only when |
|---|---|
| SOURCE-COMPLETE | Every applicable product workflow has complete UI/CLI source and stable binding, including recovery/error states; directories or stubs are insufficient |
| BUILD-VERIFIED | The recorded exact artifact built with the specified toolchain |
| NATIVE-VERIFIED | Target-native behavior was actually exercised in the named OS/runtime |
| RUNTIME-VERIFIED | The identified product process actually ran; state exactly which tasks |
| UI-FUNCTION-VERIFIED | Relevant user tasks and negative paths ran on that product |
| CONTRACT-VERIFIED | Exact schemas/bindings and meaningful contract negatives passed |
| INTEGRATION-READY | The typed adapter boundary and configuration are ready for the defined integration; identify unbound operations |
| INTEGRATION-VERIFIED | Actual qualified Core/Owner integration executed, not a synthetic substitute |
| SITE-LIVE-VERIFIED | The deployed route/artifact and live interaction were actually checked |
| RELEASE-VERIFIED | The defined release gates passed for the exact tuple/channel/artifact |
| Production eligibility | Separately authorized stage and all normative gates satisfied |
| PARTIAL / BLOCKED | Remaining implementation or concrete missing environment/dependency is explicit |

Record tests, skips, failures and not-executed gates independently. Do not promote an entire platform because one screenshot or command passed.
