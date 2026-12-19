# Organization, authorization and safety invariants

Use this checklist after reading the current normative files. Treat these as review prompts for the version27 / r29 baseline, not a copy of the complete specification. If a newer formally approved baseline differs, document the exact change before updating this skill.

## Domain boundaries

| Object | User-facing purpose | Boundary to preserve |
|---|---|---|
| Account / current principal | Explain whose actions and visible data are active | Never combine one principal's cached metadata with another principal's screen |
| Device | Explain which local device is acting and relevant qualification | A synthetic posture is not a verified native device |
| Group | Independent organization, governance, membership and overview | Group membership/admin does not grant Channel membership, keys or management |
| Space | Organize Channel references according to the specified local record semantics | Visual parentage is not permission inheritance |
| Channel | Conversation, independently governed membership and capabilities | Evaluate explicit Channel authority and consent, not Group role names |
| 1:1 Sovereign conversation | Private relationship outside Group membership | Do not infer contact availability, identity verification or delivery |
| Trust detail | Four separately sourced facts | Do not compute a general safety score |

## Read and write authorization

Build each operation's review row with:

- Current principal, device, session and authorization epoch.
- Exact target scope and object ID.
- Source of visible metadata and each effective capability.
- Actual service/Owner method and any Core intent.
- Success authority; pending, uncertain, denied and failed results.
- Supported platforms and qualification.
- Tests for current access, absent access, stale access and revocation.

Allow disclosure only when its own metadata/read capability permits it. Do not assume a person may see a Channel's existence, name, members, unread count or message preview merely because they belong to its Group. Conversely, do not invent blanket concealment if the actual Owner explicitly grants discovery metadata. Present only the granted projection.

Recheck authority at execution for all entry paths. Treat UI disabled state as guidance, not an enforcement boundary. Do not accept locally editable role labels or a client-side “preview role” flag as authorization.

## Revocation and navigation

Fence async results by generation/epoch and principal. On account change, lock, session change or authorization revocation:

1. Stop emitting stale views.
2. Cancel or invalidate pending object reads.
3. Remove inaccessible members, previews, messages, search results and cached counts from presentation.
4. Close details tied to lost access and return focus to a valid context.
5. Retain only draft/preferences allowed by the active Owner policy; never expose another principal's draft.
6. Preserve honest pending-operation state and use its original reconciliation path.

Avoid automatically navigating to a privileged target after a newly granted role unless the actual operation asks for it. Prevent list reorder from unexpectedly moving the selected target beneath a pointer.

## Precise permission copy

Use a reason and legitimate next action when the object itself is authorized for disclosure. Examples of copy structure, subject to the frozen localization catalog:

- “You can read this channel. Posting is not allowed for this account.”
- “Your access changed. This conversation is no longer available.”
- “Channel administration is separate from Group administration.”
- “Confirm the server-readable notice to continue.”

Do not show the names of hidden administrators or hidden channels in a denial explanation. Do not invent request-access or retry buttons if no authorized implementation exists.

## Message, secret and attachment constraints

Preserve frozen ECIPC/1: verify the 16 methods and 9 frame kinds from the actual schema; preserve framed JCS and strict byte validation. Do not let frontend convenience change wire format or error semantics.

Keep original-operation reconciliation distinct from resend. Source admission, recipient delivery and read state remain distinct. Timeout does not authorize fresh encryption or automatic retry-all.

Keep raw private keys, RK, ratchet state and database access out of frontend business/UI code. Route controlled OS/file operations through the authorized Owner. Keep temporary mnemonic display out of persistence, logs and clipboard; clear its DOM/memory at lifecycle boundaries.

Keep APR placeholders, isolated preview, source-receipt facts, explicit export confirmation and unqualified-format refusal. Do not equate attachment download with message read. Keep historical disclosure requirements where the normative flow requires them.

## Disclosure placement

| Fact | Placement |
|---|---|
| Current conversation mode and relevant posting eligibility | Conversation context and composer |
| Current account/device | Persistent reachable account context; detail when relevant |
| Server-readable content / mandated escrow disclosure | Contextually persistent notice and prescribed consent |
| Actual blocking risk / identity change / revocation | Visible near affected task; preserve required interruption |
| Release, TLS, Layer-0, device/rollback | Four independent facts in contextual Trust Inspector |
| Protocol frames, test principals, fault injection | Isolated diagnostics / external test control |

Do not move mandatory facts into diagnostics merely to make a cleaner screen. Do not place routine diagnostic values at the same visual weight as communication.
