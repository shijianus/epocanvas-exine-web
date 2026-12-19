# Inherited private-FD ECIPC transport — Linux native host component

This directory supplies a concrete byte transport for the existing `EcipcClient`. It accepts one deliberately inherited, already connected, unnamed AF_UNIX SOCK_STREAM descriptor. It creates no TCP connection, UNIX listener, filesystem endpoint, HTTP bridge, subprocess or new business RPC. It is a native-host component, never imported by the Web renderer.

**Qualification is always `native-unqualified`.** No constructor option can promote it to qualified. A real protected Core, qualified trusted launcher, native Owner and r29 U01–U11 evidence are absent. This component is not a production CLI/GUI integration claim and is not used to bypass the CLI's blocked production profile.

## Actual implementation

`native/descriptor_guard.c` is a small Linux Node-API addon. `fstat().isSocket()` alone cannot prove UNIX-domain IPC; the addon performs actual kernel checks:

1. Non-stdio integer descriptor and `fstat` socket type.
2. `getsockopt(SOL_SOCKET, SO_DOMAIN)` equals `AF_UNIX`.
3. `SO_TYPE` equals `SOCK_STREAM`; `SO_ACCEPTCONN` is false.
4. `getsockname` and `getpeername` both report unnamed connected AF_UNIX endpoints. Filesystem and abstract-named sockets are rejected.
5. Restore `FD_CLOEXEC` immediately after deliberate inheritance and verify it with `fcntl`.

`inherited-fd-transport.ts` then takes ownership of that descriptor. It supplies a fresh 32-byte OS random handshake nonce, single-consumer subscription, outbound frame/prefix bounds, incremental inbound prefix bounds, a 2 MiB pending-write bound, owned outgoing byte copies and terminal close fencing. EOF inside a frame is rejected. No automatic reconnect or operation replay exists. `EcipcClient` retains exact JCS, schema/direction, current channel/runtime/account epoch, monotonic IDs, central errors and stream-credit validation.

The only native module path is the fixed packaged `./descriptor_guard.node`; environment-selected or user-selected modules are not supported. The caller supplies an inherited descriptor, never a filesystem path or a network URL.

## Build

Use the Node 24 runtime required by the full project and matching official Node release headers. Verify the header archive against the official release's `SHASUMS256.txt`; the actual build provenance is in `verification/product/transport/toolchain.json`.

```sh
node adapters/production/node/build-guard.mjs --node-include /absolute/verified/node/include/node
npx vite build --config adapters/production/node/vite.transport.config.ts
```

Outputs:

- `build/native-transport/inherited-fd-transport.mjs`
- `build/native-transport/descriptor_guard.node`

The build uses the local C compiler with warnings-as-errors, PIC, RELRO/NOW, and Node-API version 8. This is a real Linux shared object, not a fake guard returning a static qualification. Windows/macOS mappings are intentionally absent until separately specified and qualified; no fallback transport is created.

## Real socketpair verification

```sh
npx vite build --config verification/product/transport/vite.test.config.ts
python3 verification/product/transport/run.py
```

The Python test launcher creates a real private socketpair and deliberately passes one endpoint to a Node process running the existing `EcipcClient`, the other to a **separate** Node process running the existing `MockCoreAdapter`. Test data remain synthetic. The peer deliberately splits frame prefixes; the tests exercise real framing, fresh nonce, draft limits, send/query, multiple stream blocks, credit, runtime/account epoch change and close. Negative cases test outbound limits, write queue bounds, truncated/oversized/malformed input, actual TCP/file/terminal/pipe/datagram rejection.

Test-only bundles are under `build/native-transport-test/`, separate from the native transport distribution. Test fixtures and the MockCore are not dependencies of the production transport source.

## What this does not prove

The descriptor checks do not prove launcher identity, binary signature, platform attestation, active local seat, core-owned TTY authority, secure storage, U01–U11 or Core/Owner authorization. `SO_PEERCRED` is not treated as executable identity. No caller-provided boolean is treated as authority.

There is no ancillary-descriptor ingress API and no SCM_RIGHTS/credentials are used as authority. Node's stream I/O does not expose ancillary records to this implementation; explicit hostile ancillary-record detection/transport audit remains unqualified. This limitation is recorded rather than claiming the full native boundary is complete.

The current sandbox allows actual `socketpair()` but rejected creation of standalone/named AF_UNIX negative-test fixtures with `EPERM`. Those cases are **BLOCKED**, not PASS, and no alternate sandbox path was used. Their source checks exist, but target-environment execution remains required. See the actual results JSON for all pass/fail/blocked facts.

Primary references consulted: [Node 24 net API](https://nodejs.org/docs/latest-v24.x/api/net.html), [Node 24 Node-API](https://nodejs.org/docs/latest-v24.x/api/n-api.html), [Linux socket(7)](https://man7.org/linux/man-pages/man7/socket.7.html), and the supplied r29 §33.6.4. No third-party implementation code was copied.
