# Existing Site, same-source demonstrations and delivery

## Contents

- Continue the authorized Site
- Product/Site source relationship
- Release navigation
- Runtime demonstration boundary
- Complete packages
- Hosting limits and reproducible package scope
- Validation and rollback

## Continue the authorized Site

When the user identifies an existing Site, retain that Site and its project identity, audience, current version and rollback path. Use the actual Sites skill and tools for source retrieval and publication. Read its repository instructions, branch, commit, dirty files, hosting manifest, build/deploy entry and current source artifacts before changing it. Do not create a replacement Site or broaden sharing without the user's request.

Keep website requirements as a maintained project skill/reference set. Maintain product/design/agent documentation, design tokens, platform interaction rules, permission/safety/copy rules and actual-runtime acceptance. Keep the normative ECCP files authoritative; generic web design advice cannot modify them.

## Product/Site source relationship

Follow product source → actual build artifact → target process/runtime → Site view/input transport. The Site itself provides product information, source downloads, release notes, build/install/backend guidance, demos and qualification evidence. It is not the frontend product substitute.

Serve the actual Web product build on `/web/`, with the same components and business boundaries as its source package. Do not draw Desktop, Android, iOS or CLI lookalikes in HTML. A native demo must render the actual native program and transmit its input/output; a CLI demo must control an actual constrained CLI process, not canned command strings.

For every demonstrated product expose traceability from source path/commit to build ID/hash, actual OS/architecture/process, adapter, immutable environment and demo deployment. A source code link is not proof that the live page uses it; verify the published artifact identity.

## Release navigation

Use clear independent routes adapted to the actual project:

| Route | Purpose |
|---|---|
| `/` | Product introduction, current version, concise platform choice, primary source download and actual available experience |
| `/web/` | Actual isolated Web product |
| `/desktop/` and `/desktop/windows/`, `/desktop/linux/`, `/desktop/macos/` | Desktop source/build/runtime information and actual available demo |
| `/android/`, `/ios/` | Native source, build instructions, actual runtime evidence and exact blockers |
| `/cli/`, `/cli/windows/`, `/cli/linux/`, `/cli/macos/`, `/cli/reference/` | Real CLI/source/builds/commands and actual allowed interaction |
| `/downloads/` | Full project, independent source packs and actual build artifacts |
| `/integration/` | Defined Core/Owner binding, config, actual connected versus unbound capabilities |
| `/documentation/` | Product/build/operation documentation |
| `/releases/` | Versions, changes and non-destructive rollback |
| `/verification/` | Exact platform/contract/runtime qualification and evidence, including failures/not-executed |

Place scenario control and diagnostics outside ordinary product screens. Keep labels and CTA truthful from first render; loading is not an error. Reserve asset dimensions to avoid layout collapse. Avoid duplicate ambiguous Download/View links; accessible names identify the product/artifact.

Do not hide requested source merely because a platform is deferred. Separate source availability, build and runtime evidence, integration and production eligibility. Label unavailable live demos directly and keep accessible source/build guidance useful.

## Runtime demonstration boundary

Inspect actual hosting capabilities. A static host or Cloudflare Worker cannot itself run Qt, an Android emulator, iOS Simulator or arbitrary CLI PTY. Use only an already authorized isolated runtime if available; do not expose the development host or invent an external server allocation.

For native remote display/terminal integration provide actual connection code and an explicit unavailable state when no runtime is provisioned. Require access/session isolation, bounded lifetime/resources, origin/session binding, no ambient host shell/filesystem, test-only identities and storage, and teardown. A browser may transport display/input, never redraw the product as evidence.

If live native demonstration is blocked, continue source, available builds/tests, real screenshots or recording and complete integration code. State exactly which runtime is absent. A recording is recorded evidence; a screenshot is a static capture; neither is live interaction.

## Complete packages

Package the complete self-authored project, including every product, shared modules, protocol bindings, real/unbound and synthetic adapters, Site source, demo-runtime code, isolated environment, tests/assets, design system, localization, scripts, documentation, release records and acceptance evidence. Do not omit private temporary code or required generators.

Also build independent Desktop/Android/iOS/CLI/Web/Site/runtime source packs with needed shared dependencies or precise reproducible dependency acquisition. Follow existing framework/project organization when useful; avoid a gratuitous directory rewrite.

Keep production private source, secrets, tokens, signing keys, user data and unlicensed third-party assets out of public bundles. User authorization to deliver their frontend does not authorize unrelated private backend publication. Exclude caches, dependency trees and obsolete generated artifacts unless required for reproducibility. Preserve licenses and provenance for included dependencies.

Create one machine-readable release manifest consumed by the Site and docs. Each downloadable artifact has product, version, source commit, build identifier, real byte size, SHA-256, working path, artifact kind and exact qualification. Do not publish fictional binaries, stale hashes or a placeholder URL. Distinguish source ZIPs from installable signed packages; a checksum alone is not release trust.

## Hosting limits and reproducible package scope

Discover and record limits at each actual publication layer before producing the final archive. Treat Git transfer, file-upload, compressed Sites archive-input, expanded tar and one-static-asset limits independently. Do not infer that a successful file upload means the hosting service accepted the archive. For the 2026-12-13 EpoCanvas Site session, observed limits were 64 MiB per Git receive-pack, 512 MiB at the tool upload layer, 256 MiB (268,435,456 bytes) independently for both the Sites compressed archive input and the expanded archive, and 25 MiB (26,214,400 bytes) for one static asset. Recheck later sessions; these observations are not ECCP rules or permanent provider guarantees.

Keep the complete authored project and canonical acceptance evidence in the full-source package, and provide the complete evidence separately. Scope each independent source package to its actual platform plus all required shared source, fixtures, tests, contracts, original assets, documentation and build scripts. Avoid duplicating generated historical/full-platform observations and compiled runtime bytes in every standalone source package when those are separately delivered and reproducible. Retain actual Site-linked images and records. Explain each package's scope in its own manifest and readable scope file. Never remove a valid security assertion, test input or required generator just to reduce size.

Implement deployment selection in tracked build/package scripts. Copy exactly the current manifest's verified artifacts, its checksum/manifest/index, and every historical archive still linked by the current release page. Prune only the generated deployment copy; preserve original prior artifacts and Git history. Retain complete canonical screenshots, all task logs and required before/after/final observations in the full-source and verification ZIPs. In the static deployment and Site-build ZIP, duplicate only the actual Site-referenced evidence files plus the final publication receipt. Discover references from actual Site source, validate safe paths and regular files before replacing the generated evidence directory, and check copied bytes. Check every literal Site evidence/download reference remains resolvable. Do not deploy an entire audit tree when its complete download is already provided.

Measure actual gzip bytes, the complete expanded tar stream including headers/PAX records/padding, and per-asset sizes. Do not use compressed size or a payload sum as proof of expanded-archive admission. Exercise a highly compressible oversized-tar negative case; it must be rejected even when gzip is small. Leave explicit room for the final receipt and helper header differences (the current packager reserves 2 MiB), then recheck the final helper output after all late additions. Include the tracked `.openai/hosting.json` as a regular member alongside the declared static directory. A locally generated deterministic deployment archive is an admission proof only. Use the official Sites helper to produce the submitted archive, independently measure both compressed and expanded bytes of its exact returned output, and submit that verified output without modifying it. Keep upload acceptance, archive acceptance and live page/download verification as separate evidence.

Treat a change to packaging or build scripts as authored source. Freeze a new source revision, rebuild all artifacts bound to that revision/runtime, rerun the applicable admission checks, regenerate hashes and preserve prior evidence as historical. Never bypass source identity, silently exclude authored scripts from fingerprints, relabel old tests, or shrink a verified helper archive through untracked postprocessing. Distinguish a final evidence-only delivery commit from the authored source commit. For no-Git exports, retain the recorded source commit only as provenance, calculate the actual exported fingerprint from its bytes, and report source-export without claiming verified Git ancestry.

## Validation and rollback

Actually extract packaged ZIPs to a clean temporary location. Check traversal/symlink safety, required paths, manifest sizes/digests and dependency/build entry points. Build or run applicable integrity checks from the extracted sources, rather than only from the development tree. Verify served downloads and their hashes when available.

Retain previous accepted source/version and record a non-destructive rollback. Do not rewrite shared history, delete existing valid tests or weaken security assertions. Publish the completed authorized update through the actual host workflow and preserve returned version/deployment/source identity.

Report concrete changes, actual runtime tasks and limits. Keep automated contract tests, model visual review, native interaction and human usability testing distinct. Count completed tasks and negatives rather than screenshot totals. Do not use a successful browser deployment to claim production client qualification.
