# Frontend application test bridge 1

This is an explicit isolated **test harness** transport for existing application projections. It is not ECIPC/1, not a production Core/Owner ABI, and never authorizes real secrets or production service access. Product UI is the same source with injected application ports. Native production stays blocked without a qualified Core AND Owner; no fallback to this test bridge.

Default server: `http://127.0.0.1:47831`. Android emulator uses its documented host loopback mapping `http://10.0.2.2:47831` only in the testing build. Native UIs may configure an authorized local test service; no credentials, no arbitrary command execution.

## API

- `GET /v1/health`: `{version,buildId,commit,os,profile:"synthetic",qualification:"SYNTHETIC-BACKEND-ONLY"}`.
- `POST /v1/sessions`, JSON `{profile:"synthetic",fixture:"standard"|"empty"}`: envelope below plus random `sessionId`, `sessionToken`, `expiresAt`. No production profile is accepted.
- `GET /v1/sessions/{sessionId}`, header `Authorization: Bearer {sessionToken}`: current envelope.
- `POST /v1/sessions/{sessionId}/intents`, same header, JSON intent below: execute real existing application service then return envelope.
- `GET /v1/sessions/{sessionId}/events`, same header: SSE `event: snapshot`, JSON envelope; bounded per-session subscriptions.
- `DELETE /v1/sessions/{sessionId}`, same header: close and clear owned test session, HTTP204.

Envelope: `{snapshot:WorkbenchSnapshot,owner:OwnerSnapshot,revision:number,build:{version,buildId,commit,os},qualification:"SYNTHETIC-BACKEND-ONLY"}`. Types come from `shared/core-ports/workbench-port.ts` and `shared/core-ports/ui-owner.ts`, not a copied production wire schema. Startup is async; initial snapshot is ready before success. Error HTTP400/401/403/409/413/429/503: `{error:{code,message},qualification:"SYNTHETIC-BACKEND-ONLY"}`; never predeclare success.

Intent union:

```ts
{type:"select-conversation",id:string}
{type:"compose",conversation:string,text:string,quote?:{id:string,author:string,text:string}}
{type:"save-draft",text:string}
{type:"send-message",text:string,quote?:{id:string,author:string,text:string}}
{type:"reconcile",id:string}
{type:"owner",action:OwnerAction}
{type:"clear-notice"}
{type:"hold-send",value:boolean}
{type:"advance-send-clock"}
```

`owner` accepts only the closed action union already in `shared/core-ports/ui-owner.ts`; it is never a free-form method name, code, process path, shell string or production credential. Source receipt, consent, credentials, pair/migration/backup/recovery and device state retain current qualified/synthetic truth. Quote text is separate from draft text; draft.save remains limited to8192UTF-8 bytes. The session backend actually executes framed EcipcClient + MockCoreAdapter operations. This server is a process and contains the shared application/service logic; native widgets hold no fixtures or preset successful results.

Ephemeral memory-only test data survive UI reconnection while the authorized session is alive; expire at15minutes idle. They are not protected production persistence. Test-only incoming-message injection is a separate harness capability, never a production network receive claim.

## Asynchronous admission and projection preconditions

The server reserves one intent slot **before** reading its body. Concurrent intent
requests receive HTTP409 `TEST_BUSY`; malformed, rejected and completed intents
all release the slot. Closing or expiring a session while a body or operation is
pending prevents a late result from disclosing that retired session's projection.
The caller must not automatically replay an uncertain operation.

The remote Web application adapter captures the original disclosure generation
before queueing work. For writes that rely on the selected conversation, it also
captures that conversation. It supplies these optional TEST HTTP headers:

- `X-EpoCanvas-Test-Generation`: positive safe integer from the displayed snapshot.
- `X-EpoCanvas-Test-Conversation`: original selected conversation; requires the generation header.

The server validates these after bounded parsing and before dispatch. A mismatch
returns HTTP409 `TEST_CONTEXT_RETIRED` without executing the intent. The adapter
also checks the captured context locally when its queue reaches the operation.
These are concurrency guards on this test bridge, not new ECIPC fields, methods,
frames or Core/Owner authority. Existing serialized native test clients remain
compatible when they omit the optional headers.

HTTP401 permanently retires the remote Web adapter's token. It clears cached
messages, drafts, composer text, preview text and trace values, stops polling and
requires an explicit new connection. Disposal aborts pending reads and ignores
late successful responses. Local scroll positions survive ordinary snapshots
within the same authorized generation and are erased when that generation retires.

Site cannot call a local loopback service on the visitor's machine. Hosted native/CLI demos require an explicitly configured authenticated external runtime. Missing runtime must display BLOCKED; no HTML redraw fallback.
