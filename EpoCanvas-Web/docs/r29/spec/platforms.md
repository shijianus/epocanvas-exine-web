# Shared semantics and progressive platform expression

Revision: `ECCP-v8.0-owner-charter-integrated-r29-20261201` · `2026-12-01 PST (UTC−08:00)`.
English is the sole normative authority; Chinese is auxiliary `zh-Hant`. Engineering is parked pending V7.4 completion and local reconciliation. Every native qualification remains `NOT_EXECUTED (native)`.

## One semantic model, three expressions

| Concern | Shared invariant | Ubuntu CLI first stage | Windows later stage | Android later stage |
|---|---|---|---|---|
| State authority | Original protected owner decides; UI state never authorizes | Typed intent results and metadata-only status | Observable local view-model projection | Same projection with lifecycle-aware presentation |
| Session and trust | No aggregate score; independent trust facts and session | Release / TLS / Session / Rollback status rows | Session near account; four-section Trust Inspector drawer | Session near account; accessible full-height inspector or sheet |
| Organization | Group governance ≠ Channel membership | Named, scoped lists; no hidden membership inference | Group rail → Space/Channel + distinct 1:1 list → conversation; optional inspector | Bottom Chats/Spaces/Security, accessible drawer and supplementary sheet |
| Secret entry | Credential purpose precedes protected input | Core-controlled restricted TTY, no echo/history/argv/env/JSON | Future qualified protected platform prompt | Future qualified protected platform prompt |
| Reply quote | Reference object is outside editable text | Not specified in this baseline; no CLI quote state | Read-only object card above composer | Read-only card absent from InputConnection surrounding/extracted text |
| Attachments | Metadata/progress ≠ read receipt; format must qualify | Encrypted storage + metadata + bounded inert-text preview | Same baseline; images only after qualification | Same baseline; images only after qualification |
| Export | Separate explicit plaintext disclosure | Existing protected interactive export intent | Dedicated confirmation and destination/factor review | Dedicated confirmation and destination/factor review |
| Offline/lock | Cached or visible does not establish permission | Lock immediately blocks subsequent release | Owner-authorized local history only | Same, including lifecycle and background handling |

UI view models are local projections, not a new wire schema, control protocol, network method or negotiation profile. Adding an unavailable native action is not permitted by drawing a button. The frozen ECIPC/1 allowlist remains the first CLI boundary; inspection composes only existing metadata/operation results and marks unsupported facts unavailable.

## Accessibility and calm disclosure

Each content class uses a distinct icon shape, plain-language title and persistent input-area disclosure; color is redundant. Preserve labels in high-contrast/forced-color themes, screen readers, large text and reduced motion. Focus order follows reading order, drawers and sheets have explicit close/back controls, and focus returns to the initiating control. A required consent surface may expand to full height at large text sizes; do not truncate owner-required disclosure to preserve a single-screen mockup.

The disclosure floor is immutable. Harmless theme, spacing and motion tuning remains green-line work; a theme cannot remove server readability, TLS failure, expired CRL restrictions, active SHBF/escrow scope, or irreversible retirement/export warnings. A countdown estimates observation time; only the owner can establish maturity and current high-risk permissions. Missing qualified UV routes to an already permitted mature device/factor flow or denies the action; it never falls back to a weaker proof.

中文輔助：三端可改變版面與操作習慣，不得改變事實、授權與必要揭露。顏色不是安全等級；狀態可見不代表權限成立。

## Directory contract for a later independent UI package

| Current boundary | Later extraction target | Dependency that must travel with it |
|---|---|---|
| `spec/section30.source.md` | `design/ui-ux/spec/` or separately versioned design source | Full architecture revision and exact owner references; no independent weakening of main clauses |
| `spec/flows.md`, `spec/platforms.md` | `design/ui-ux/spec/` | Flow/platform navigation and native pending state |
| `model/ui_catalog.json` | `design/ui-ux/model/` | Closed local state IDs, English/zh-Hant pairs, semantic tokens, owner/platform mapping |
| `assets/brand/`, `assets/icons/` | Selected native resource packages after review | Original identity/security glyph semantics and attribution/provenance |
| `assets/screens/`, `review/` | `design/ui-ux/review/` | Synthetic planning labels, no app execution or real user data |
| `tools/`, `results/` | Design tooling and evidence, excluded from runtime binary | Exact source hashes, limited check scope and native non-execution status |

A future extraction must preserve relative review references or regenerate them deterministically. The static catalog, source chapter and complete architecture remain synchronized through Class A/B errata. Do not ship the HTML as a production Web client: production remains native desktop/mobile and the offline review is isolated design-only material. No historical ZIP, `history/`, `baseline/`, old JavaScript model or archived test result belongs in the clean business repository.
