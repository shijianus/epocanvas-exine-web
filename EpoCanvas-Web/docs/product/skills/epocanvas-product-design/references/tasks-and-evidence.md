# Task, negative-test and delivery evidence

## Establish a reproducible baseline

Record source commit, dirty-state boundary, build command and ID, backend/adapter configuration, fixture seed, principal/device, platform/runtime, viewport or native window, theme, language and zoom. Do not preserve sensitive credentials or private messages in public artifacts.

Capture the actual application, not a design drawing. Compare the same task, data and window after implementation. If fixture scale changes, retain a same-seed comparison and separately test the richer seed.

Classify observations: normative requirement; design defect; implementation defect; synthetic-environment artifact; missing native capability; subjective preference. Give reproduction, impact and source/runtime evidence. Use P0–P3 independently, not inherited ratings.

## Tasks worth measuring

| Task | Evidence |
|---|---|
| Find a private conversation | Steps, search scope, visible selection, correct principal |
| Switch Groups and open an authorized Channel | Stable Group rail, overview purpose, Space grouping, correct target |
| Determine effective permission | User can explain current read/post/manage capability from current context |
| Send and quote a message | Real business call, read-only quote, correct status, no extra encryption |
| Enter multiline CJK content | Composition and Shift+Enter checks; native IME qualification separately |
| Switch away and return | Draft, selection, filter and scroll preservation within authorization |
| Read history while new events arrive | No forced scroll jump; visible new-message affordance only if real |
| Encounter a denied/revoked action | Correct reason, no fabricated recovery, stale results removed |
| Inspect content mode/trust | Required mode disclosure and four independent facts are available |
| Use narrow/mobile layout | No accidental horizontal overflow, valid back path, accessible input |
| Use only keyboard | Reachable targets, visible/unobscured focus, dialog return focus |
| Recover from empty/error/loading state | Valid next action and no falsely successful operation |

Measure actual visible rows, reading width, composer height, navigation steps, overflow and contrast when helpful. Do not claim these mechanically establish long-term comfort. Do not invent satisfaction scores, task success rates or participant counts.

## Authorization negative-test matrix

Use multiple real synthetic principals in an isolated environment, not CSS visibility toggles.

- Group administrator without a particular Channel membership.
- Channel administrator without Group administration.
- Read-only Channel participant.
- Nonmember with no discovery grant.
- Principal with explicit discovery grant but no content grant, if the normative interface supports it.
- Permission revoked while composer/details/search is open.
- Account switched while an old request resolves.
- Stale event from an earlier epoch after a valid new projection.
- Same Channel referenced in multiple local Spaces without duplicated authority.
- Long lists containing unauthorized objects in the adapter's underlying fixture but absent from the authorized snapshot.

Assert absence across DOM/accessibility tree, search, tooltips, titles, badge aggregates, member lists, previews and frontend snapshots—not merely visually hidden elements. Do not print secret fixture metadata into public test logs.

## Security regression

Keep original tests and assertions. Cover required consent, content-mode distinction, independent trust facts, identity/revocation blocking, synthetic qualification labels, IME guards, UTF-8 draft rejection without truncation/channel death, source-admitted vs delivered/read, uncertain-operation reconciliation, read-only quote, secret-display lifecycle and controlled attachment export as applicable.

Report contract tests, UI tests and real-backend integration separately. A synthetic Owner event is useful authorization-flow coverage; it is not proof of real Core enforcement.

## Accessibility and platform scope

Check WCAG 2.2 criteria appropriate to Web: text/non-text contrast, color-independent meaning, labels, keyboard, focus order/visibility/not obscured, reflow, text spacing and target size. Distinguish the 24 CSS-pixel AA pointer criterion and exceptions from larger touch ergonomics. Use platform dp/pt where appropriate.

Test at representative desktop/narrow/mobile sizes, both supported languages, light/dark/high-contrast variants and relevant zoom. Prefer fewer meaningful complete task runs over many screenshots of untouched pages. Record native toolchain/runtime gates independently.

Do not count automated event dispatch as a real input-method test; a simulator as a physical device; a browser screenshot as native UI; a video as live interaction; a model walkthrough as a human participant.

## Release truth

For every product and Site demo retain:

- Source path and commit.
- Build command, artifact, build identifier and hash.
- Actual OS/architecture and process/runtime.
- Backend and qualification state.
- Same-source relationship between product and demo.
- Commands/tests actually run, failures, skips and blockers.
- Real download link, size, hash and extraction check.
- Previous version and non-destructive rollback path.

Use SOURCE-COMPLETE, BUILD-VERIFIED, NATIVE-VERIFIED, RUNTIME-VERIFIED, UI-FUNCTION-VERIFIED, INTEGRATION-READY, INTEGRATION-VERIFIED, SITE-LIVE-VERIFIED, RELEASE-VERIFIED, PARTIAL and BLOCKED only with evidence for the specific platform and meaning. Do not label partial scaffolding as SOURCE-COMPLETE.

Keep temporary evidence outside versioned output when irrelevant; retain the evidence required to reproduce claims. Keep private source publication within the user's explicit release authorization.
