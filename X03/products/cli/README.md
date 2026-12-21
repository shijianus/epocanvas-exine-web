# EpoCanvas CLI 2.2.0

This directory is an independently buildable, native Go terminal application. It is not a browser terminal emulator and does not execute command strings in the website. The CLI parses commands, validates intent, applies terminal output policy, and sends typed intents to the same isolated application service used by the product test configuration.

**Current integration: SYNTHETIC-BACKEND-ONLY. Production Core/Owner integration: BLOCKED.** This release does not claim a qualified local secret prompt, protected native storage, production account login or real ECCP backend interoperability. The CLI test bridge is an application-service harness; it is not an ECIPC transport.

## Build independently

Install Go 1.27.5. `go.mod` and `go.sum` pin the compiler baseline and small terminal dependencies. The source module has no reference to a private temporary source directory.

```sh
go mod download
go test ./...
go build -trimpath -o epocanvas ./cmd/epocanvas
./epocanvas version
./epocanvas help
```

PowerShell 5.1:

```powershell
go mod download
if ($LASTEXITCODE -ne 0) { throw "Dependency download failed" }
go test ./...
if ($LASTEXITCODE -ne 0) { throw "Tests failed" }
go build -trimpath -o epocanvas.exe ./cmd/epocanvas
if ($LASTEXITCODE -ne 0) { throw "Build failed" }
.\epocanvas.exe version
```

`sh build.sh` or `powershell -NoProfile -File build.ps1` builds Windows, Linux and macOS for amd64/arm64 with CGO disabled. These are real PE/ELF/Mach-O executable artifacts. Cross-compilation does **not** verify target OS execution, signing or protected-Core qualification.

Build identity comes from explicit `CLI_COMMIT` / PowerShell `-Commit`, otherwise the tracked project checkout. In an extracted ZIP without Git, the scripts read the root `SOURCE_REVISION.json` (or a copy adjacent to the standalone CLI module). Only when neither source exists do they use `source-export`. The build scripts also embed a deterministic SHA-256 of the exact CLI source and build/test scripts, reported by `version`. This fingerprint distinguishes edited worktrees and exported sources from their base Git revision. `go run ./internal/buildidentity` recomputes it; direct `go build` without build-script flags explicitly reports an unrecorded fingerprint. `CLI_PRINT_REVISION=1 sh build.sh` / `build.ps1 -PrintRevision` checks this mapping without compiling.

## Run the actual isolated backend

Use the complete source bundle to build the shared test runtime. From its repository root, run the runtime build command documented in the root README, then:

```sh
node build/runtime/test-server.mjs --port 47831
```

In another terminal:

```sh
./epocanvas --endpoint http://127.0.0.1:47831
```

Only literal loopback addresses are accepted. Redirects and ambient HTTP proxies are disabled. A successful connection must report `profile=synthetic`, `qualification=SYNTHETIC-BACKEND-ONLY` and `owner.mode=synthetic-owner`; no production fallback occurs.

The binary runs without the Site. The test backend is required for business operations; help, version, completion and sanitizer checks work without it. A browser terminal can transport bytes to this executable through a separate authenticated, isolated PTY service. No browser-side command-response table is part of this CLI.

## Everyday TEST session

```text
connect
chat list
chat search Maya
group list
group select harbor
space list
space select harbor-projects
channel list
channel select harbor-studio
channel permissions
contact open maya
draft save --text "第一行\n第二行"
draft list
message send --text "A real operation through the test service"
operation status
chat read
security status
account lock
account unlock
exit
```

All displayed operation results come from returned service/Owner projections. Source admission is not recipient delivery or read. `operation status MESSAGE_ID` queries the original operation; it does not create a new send. An oversize draft is refused without truncation or session destruction.

`community` is the default isolated environment: ordinary private conversations, multiple independent Groups, Space references, readable and read-only Channels, and authorized contact relationships. `--fixture standard` preserves the smaller original regression environment; `--fixture empty` exercises empty-state behavior. Group governance, Channel membership and each permission remain separate facts. No role name grants authority.

The REPL supports Tab completion, Up/Down history, Home/End, left/right arrows, Ctrl+A/E/U/K/L, Ctrl+C cancellation, Ctrl+D, bracketed paste and Unicode input. `\n` inside double-quoted ordinary text creates a multiline draft. There is no host shell, process execution, command substitution or arbitrary frontend file opener.

Only a small allowlist of metadata commands enters the in-memory history. Message bodies, drafts, search text, credentials, endpoints and device identifiers are excluded. No session token or history is persisted. Every new one-shot process creates a new isolated test session; use the REPL for multi-step tasks. Exiting deletes the server session where reachable; the service also expires abandoned sessions. An expired, unauthorized or explicitly disconnected session clears local disclosure and requires an explicit `connect`; no original operation is replayed into a new session.

## Output boundaries and automation

`--json`, redirected input/output and detected SSH sessions are metadata-only. Chat plaintext, draft writes, sends, login-like workflows and previews are refused in these modes. There is no plaintext override. The CLI never reads passwords, TOTP, recovery keys, tokens or private keys; it rejects credential flags.

```sh
./epocanvas --json security status
./epocanvas --json chat list
./epocanvas --json events --count 1
./epocanvas --batch --json < metadata-commands.txt
./epocanvas --profile production status  # exits 3; never falls back
```

Exit codes: `0` completed command, `2` command/argument error, `3` security or integration boundary, `4` runtime/transport failure, `5` Owner refusal, `130` cancellation. A successful command can legitimately start a pending operation; its returned stage is authoritative and must be checked before claiming completion.

Legacy test-only `demo osc52`, `demo osc8`, `demo secret-policy` and `attachment reject-unsupported` remain callable by the regression harness. They are excluded from ordinary help and completion. They cannot inject authority, change principals or configure production; the external test harness owns authority-control credentials.

## Tests and evidence

```sh
go test -json ./...
go vet ./...
# From the complete bundle root, after building CLI and test runtime:
python3 products/cli/tests/integration.py
```

The integration runner launches the actual Node application service and actual Go Linux binary, drives a real Linux PTY, and records current results in `verification/product/cli/r30/` (`--output` selects another evidence directory). It includes an external authority-control relay for permission-switch/revocation testing; those controls are not product commands. Python `pexpect==4.9.0` is the test driver only. No target Windows/macOS runtime result or real backend integration can be inferred from this test.

See the current `docs/product/CLI_R30.md`, plus the preserved earlier `CLI_REFERENCE.md` and `CLI_NATIVE_CONSTRAINTS.md` and the actual verification manifest in the complete source bundle for scope, command mappings, frozen protocol boundaries and remaining limitations.

## Final release identity

After the authored source is committed and the exact shared runtime is rebuilt, run the complete release verifier from the full project root:

```sh
npm run build:runtime
python3 products/cli/tests/verify_release.py --go /path/to/go1.27.5/bin/go --port 47849
```

It rebuilds all six targets, checks real executable architecture, runs the native task suite, and writes the exact manifest schema consumed by the existing project packager. `write-manifest.py` is a compatibility entry for this strict workflow; it no longer promotes cross-builds to target-native execution or reuses an unrelated prior PTY pass.

For management forms, use `help group`, `help space`, `help channel` and `help management`. These construct strongly typed local proposals with exact scope and consequences. Their optional Owner is unbound in this build, so proposals return unavailable without an HTTP mutation. Unit-tested future review/confirm/cancel/reconcile handling never treats a lost response as permission to submit the change again.
