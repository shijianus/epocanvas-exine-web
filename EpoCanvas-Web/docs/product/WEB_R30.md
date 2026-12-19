# EpoCanvas Web 2.2.0 — actual product implementation and review

Normative baseline: version27/r29. Engineering iteration r30. Preserved checkout: `6fb5452aa039948c43af2304ecb6dcc36b3998ca`. The current branch is `dot/v8-product-r30`; no private V7.4 repository was edited. Exact final identity is in `SOURCE_REVISION.json` and `verification/product/web/same-source.json`.

## Source audit and decisions

The existing project already had a real Web entry, typed Workbench/UiOwnerPort, framed JCS client, protected-intent boundaries, synthetic authority, separate test service and extensive negative tests. These were retained. The Site's external scenario runner imports the same product App; it is not the ordinary settings page. The current runtime is an application test bridge, not a new ECIPC or production API.

The practical weaknesses were hierarchy and task continuity: repeated conversation previews, redundant metadata in every row, message spacing dominated by action controls, a large fixed input region, Group overview organized mainly as a directory, and security/management destinations that often replaced the current task. The public Muse report was useful as a defect list, but its printed/reflowed screenshots were not treated as a live-window baseline.

The solution preserves the original Quiet Exchange palette and introduces no competing brand: a stable organization rail, contextual navigation, two-line lists, bounded conversation reading width, quiet surfaces, compact native input behavior and drawers for supplementary details. Group governance is separate from communication. Group overview has no composer. A Space can reference an already-authorized Channel twice without duplicating its history or changing membership.

## Implemented product behavior

| Area | Actual change and boundary |
|---|---|
| List | Avatar/identity, real time, latest authorized preview, unread, draft, pin and mute. Private list filtering and contact opening remain actual application intents. |
| History | Unix-millisecond projections are used for date separators and same-author grouping; unknown times are never invented. Existing history position, latest-message and message search behavior are retained. |
| Composer | One-line default, natural multiline growth, attachment/draft/send on one row, immutable quote outside the editable buffer, preserved IME/repeat-key protections. Compact screens use a short placeholder. |
| Send results | Existing draft/send/reconcile paths; source-admitted means source admission only. No delivered/read check mark is fabricated. |
| Organization | Group governance summary, visible Space cards, collapsible sidebar, current Group/Space/Channel breadcrumb and repeated authorized Channel references. Undiscoverable references are removed by the authority adapter. |
| Management | Scope-specific forms for members, existing Space display/order/references, Channel details/privacy proposals and leave. Optional typed Owner review/confirm/reconcile/cancel port. Default unconnected path reports unavailable without changing membership/policy. |
| Unknown management outcome | Original immutable review/operation handle is retained. Task reset/replacement is blocked during dispatch or uncertainty. A lost confirm/reconcile reply cannot be converted into failed or a new operation. In-memory sessions survive drawer close/reopen; account/disclosure retirement clears them. |
| Safety | Contextual four-axis Inspector, exact independent confidentiality icons, explicit device-target confirmation, immediate lock/retirement, exact current consent tuple and both complete §28.7 paragraphs. |
| Account/settings | Ordinary profile/device, sign-in/create/recovery entry, logout confirmation, same-origin isolated connection choices, theme, language, text scale, density, reduced motion and keyboard help. No real credential input is admitted. |
| Responsive access | Adjustable sidebar; single-pane narrow navigation; visible settings/security return control; label reflow at 320px/200% text; dialog-local bilingual environment marker. |

The initial displayed conversation now goes through the Owner's actual selection/read path instead of showing an unread badge forever. This does not turn reading into a protocol delivery or human read receipt. Natural earlier-day fixture messages are owned by `test-environment/fixtures/community*.ts`; views do not own duplicate fixture transcripts. Latest previews remain varied ordinary communication rather than descriptions of the test system.

Async navigation has an intent ticket and principal fence in addition to the underlying Owner fences, preventing an older completed selection from replacing a newer route. Management and consent state are resource-bound. All 16 ECIPC methods, nine frame kinds, 47 catalog states, 128 central errors and original asset hashes remain governed by the frozen source checks.

## Actual research

Access date: 2026-12-13. No competitor code or licensed assets were incorporated.

| Primary source actually read | Observed version and decision |
|---|---|
| [Telegram apps](https://telegram.org/apps), [folders](https://telegram.org/blog/folders) and supplied Unigram runtime screenshots | Product-source distribution and efficient category/outer-inner conversation context. Topics are not ECCP independent Channel authorization. |
| [Discord permission FAQ](https://support.discord.com/hc/en-us/articles/206029707-Setting-Up-Permissions-FAQ) | Contextual organization/member management is useful; Administrator privileges, parent inheritance and category syncing are explicitly rejected for ECCP. |
| [Signal autosizing textarea](https://github.com/signalapp/Signal-Desktop/blob/main/ts/components/AutoSizeTextArea.dom.tsx) | Actual source blob `ffb318957d34c02181f41947d2d1d17ec320c7d0`: native text/input measurement and controlled ref/layout behavior. Original EpoCanvas input code retained. |
| [Signal identity-change dialog](https://github.com/signalapp/Signal-Desktop/blob/main/ts/components/SafetyNumberChangeDialog.dom.tsx) | Actual source blob `316a885b7741a7bcbbcfbc158ddc5571c5ec8174`, first 160 lines: contextual review/back flow rather than global safety score. Signal identity protocol was not imported. |
| [Element room-list view-model](https://github.com/element-hq/element-web/blob/develop/apps/web/src/viewmodels/room-list/RoomListItemViewModel.ts) | Actual source blob `f1a3158584e90974a0d2bd105dba7be55fa0705f`, first 200 lines: independently subscribed preview/notification fields and disposable presentation state. ECCP Owner remains sole authority. |
| [TDLib](https://github.com/tdlib/td), [getting started](https://core.telegram.org/tdlib/getting-started) | Separation of client library/runtime from platform UI; no Telegram protocol or library adoption. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Keyboard/focus, reflow, text scaling and non-color state motivated actual narrow-window checks. This is not a WCAG conformance declaration. |

Native product/source research and platform guidelines are documented separately in `DESKTOP_R30.md`, `MOBILE_RESEARCH.md` and `MOBILE_R30.md`. Third-party Skill instructions/licenses were reviewed and applicable guidance used as recorded in `R30_RESEARCH_SKILLS.md`; their installers were not falsely claimed to have run.

## Actual verification and limitations

The automated suite exercises protocol parsing/replay/streaming, Owner flows, UI/catalog mappings, shared runtime, independent permissions, revocation/account-switch races, modal boundaries, repeated Space references, current timestamps and source identity. Read the final `evidence/vitest-results.json` for its actual run/count. `evidence/security-check.json` records frozen sources/assets/configuration; `evidence/v2/design-token-contrast.json` records analytical colors, not screen-reader or platform qualification.

The Cloud Browser ran the built `/web/` product through its actual controls. Observed tasks include initial chat, Chinese multiline draft save/switch/restore, quote/send with source-admitted status, Group governance, read-only access, management unavailable review, four-axis contextual trust, consent/read-only/ACK, narrow list/detail navigation, settings return, translated settings, dark/high-contrast and 200% text. The explicit viewport audit loads the unchanged Web build in an iframe; it is labeled Web-only evidence, never Android/iOS proof.

Two observed defects were fixed before delivery: the required environment label clipped at 320 CSS pixels/200% text, and narrow settings lacked a visible return path. The recheck showed the full wrapped label and working Back to chats. Source inspection also found and corrected management transport-loss/reset risks, with corresponding native/CLI tests and retained original-operation handling.

Before/after Web captures use the same 1363×936 browser viewport and account. The baseline uses its original fixture while 2.2 adds varied timestamps/history; that data difference is recorded instead of claiming identical input. The Qt report includes a stricter same-runtime/same-fixture native comparison. All screenshots are actual runtime captures; none are generated mockups or print layouts.

No representative human usability study, real OS IME composition exercise, assistive-technology session, production cryptography, durable real consent, qualified secret surface or real multi-client interoperability is claimed. Browser unit-event composition checks do not prove a physical Chinese IME. The bounded supplied timeline does not certify unbounded server pagination/virtualization. Protected secret/file ceremonies remain Owner integration boundaries, with explicit unavailable states in this isolated Web product.

## Packaging-correction build observation

The3da92960 source changes only the two release/build scripts.272 tests,106 guards,51+9 token checks and the independent Web/Site build were rerun. Four fresh browser observations cover the dialog marker, Group governance without a composer, private selection/multiline draft restoration and source-admitted/target-pending sending. The report and actual1363×936 screenshot are in `verification/product/web/r30/publication-correction/`. Prior2397 browser captures retain their original cohort meaning.

The later fe9cd98 correction again changes only the same two packaging scripts. Its 272 tests, 106 guards, 51+9 token checks, independent build and production refusal are recorded under `verification/product/release/r30/expanded-limit-correction/`. Browser observations above remain explicitly bound to their actual cohort; final live observations belong to the detached publication receipt.
