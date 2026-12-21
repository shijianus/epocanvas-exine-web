#!/usr/bin/env python3
"""Run a real Go CLI process against the actual shared TEST application service.

PTY is automated terminal testing, not a qualified local seat, Windows/macOS
runtime test, physical-device test or real ECCP backend integration.
"""
from __future__ import annotations
import argparse
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import subprocess
import threading
import time
import urllib.request

import pexpect


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[3])
    parser.add_argument("--port", type=int, default=47831)
    parser.add_argument("--output", type=Path, default=Path("verification/product/cli/r30"))
    args = parser.parse_args()
    root = args.root.resolve()
    out = args.output if args.output.is_absolute() else root / args.output
    out.mkdir(parents=True, exist_ok=True)
    binary = root / "products/cli/dist/epocanvas-linux-amd64"
    runtime = root / "build/runtime/test-server.mjs"
    endpoint = f"http://127.0.0.1:{args.port}"
    results: list[dict[str, object]] = []
    readable = ["EpoCanvas CLI — actual Linux amd64 PTY task transcript", "Synthetic service only. This is recorded native process output, not an interactive terminal or production qualification.", ""]
    log = (out / "runtime.log").open("w")
    server = subprocess.Popen(["node", str(runtime), "--port", str(args.port)], cwd=root, stdout=log, stderr=subprocess.STDOUT)
    cli = None
    proxy = None
    try:
        health = None
        for _ in range(100):
            if server.poll() is not None:
                raise RuntimeError(f"test runtime exited: {server.returncode}")
            try:
                health = json.load(urllib.request.urlopen(endpoint + "/v1/health", timeout=1))
                break
            except OSError:
                time.sleep(0.1)
        assert health and health["qualification"] == "SYNTHETIC-BACKEND-ONLY"
        results.append({"task": "actual Node service starts with synthetic qualification", "status": "PASS", "build": health})

        def once(name: str, command: list[str], expected: int, env: dict[str, str] | None = None):
            p = subprocess.run([str(binary), "--endpoint", endpoint, "--fixture", "standard"] + command, text=True, capture_output=True, timeout=20, env=env)
            assert p.returncode == expected, (name, p.returncode, p.stdout, p.stderr)
            results.append({"task": name, "status": "PASS", "exit": p.returncode, "stdout": p.stdout, "stderr": p.stderr})
            return p

        once("actual native build identity", ["--json", "version"], 0)
        p = once("four independent security axes as metadata", ["--json", "security", "status"], 0)
        data = json.loads(p.stdout)["data"]
        assert all(k in data for k in ["release", "tls", "session", "rollback"])
        once("production profile fails closed", ["--profile", "production", "status"], 3)
        once("JSON message send refuses plaintext", ["--json", "message", "send", "--text", "TEST_BODY_MUST_NOT_ESCAPE"], 3)
        p = once("pipe read refuses plaintext", ["chat", "read"], 3)
        assert "A quieter place" not in p.stdout
        once("argv password refused", ["account", "login", "--password=DEMO_REJECTED"], 3)
        ssh_env = dict(os.environ, SSH_CONNECTION="127.0.0.1 1 127.0.0.1 2")
        once("SSH secret-like workflow refused", ["account", "unlock"], 3, ssh_env)
        once("OSC52 sanitizer executes in actual binary", ["demo", "osc52"], 0)
        once("OSC8 sanitizer executes in actual binary", ["demo", "osc8"], 0)
        once("actual event stream metadata", ["--json", "events", "--count", "1"], 0)
        p = once("unknown command exits with usage error", ["arbitrary-host-shell"], 2)
        assert "no shell command was executed" in p.stderr

        transcript = (out / "pty-transcript.txt").open("w", encoding="utf-8")
        cli = pexpect.spawn(str(binary), ["--endpoint", endpoint, "--fixture", "standard"], cwd=str(root), encoding="utf-8", timeout=20, dimensions=(40, 120))
        cli.logfile = transcript
        cli.expect_exact("epocanvas › ")

        def command(name: str, text: str, expected: str, timeout: int = 20):
            cli.sendline(text)
            cli.expect_exact(expected, timeout=timeout)
            observed = cli.before + expected
            cli.expect_exact("\x1b[2Kepocanvas › ")
            observed += cli.before
            results.append({"task": name, "status": "PASS", "command": text, "observed": expected})
            # The raw PTY record remains available for terminal regressions.
            # The release site uses this readable rendering of captured output;
            # no predefined answer is inserted into it.
            body = observed.split("\x1b[?2004l")[-1]
            body = re.sub(r"\x1b\][^\x07]*(?:\x07|\x1b\\)", "", body)
            body = re.sub(r"\x1b\[[0-?]*[ -/]*[@-~]", "", body).replace("\r\n", "\n").replace("\r", "\n")
            body = "".join(ch for ch in body if ch in "\n\t" or ord(ch) >= 32 and not 127 <= ord(ch) <= 159)
            readable.extend(["TASK: " + name, "$ " + text, body.strip(), ""])
            return observed

        command("connect native process to actual application service", "connect", "Connected to the isolated synthetic application service.")
        command("find existing conversation", "chat search Maya", "Maya Chen")
        command("select existing conversation", "chat select sovereign", "Selected: sovereign")
        command("save Chinese multiline draft", 'draft save --text "第一行\\n第二行"', "Draft saved · neutral · not sent.")
        command("switch to E2EE channel", "chat select encrypted", "Selected: encrypted")
        command("saved draft survives conversation switch", "draft list", "conversation=sovereign")
        command("return to private conversation", "chat select sovereign", "Selected: sovereign")
        command("send actual TEST message", 'message send --text "CLI 交互測試\\n第二行"', "Message operation:")
        command("read actual newly sent message", "chat read", "CLI 交互測試\r\n第二行")
        command("operation reconciliation listing", "operation status", "send.source-admitted")
        command("select server-readable channel", "chat select public", "SERVER-READABLE:")
        command("send blocked before consent", 'message send --text "must remain gated"', "TEST_INTENT_REJECTED:")
        command("single disclosure is shown", "chat consent", "The server manages encryption and routing and can read new message content.")
        command("exact synthetic owner consent ACK", "chat consent accept --confirm", "Synthetic Owner ACK received")
        command("send after consent ACK", 'message send --text "consented TEST content"', "Message operation:")
        command("lock current account", "account lock", "Synthetic account owner returned: locked")
        command("locked chat content cleared", "chat read", "No released messages in this context.")
        command("synthetic unlock without credential input", "account unlock", "Synthetic account owner returned: unlocked")
        command("bounded migration inspection", "migrate --inspect", "old Outbox=unknown")
        command("backup verification actually starts", "backup verify", "verifying")
        time.sleep(3.6)
        command("backup asynchronous completion", "backup status", "Backup: verified")
        command("attachment download actually starts", "attachment fetch", "Synthetic attachment stage: downloading")
        command("pause actual attachment owner", "attachment pause", "Synthetic attachment stage: paused")
        command("resume original transfer", "attachment resume", "Synthetic attachment stage: downloading")
        time.sleep(8.5)
        command("attachment verified without read receipt", "attachment status", "read receipts=0")
        command("five source axes", "attachment source", "Auxiliary:")
        command("unsupported host opener refused", "attachment reject-unsupported", "OWNER_ACTION_REFUSED: Unqualified PDF viewer refused.")
        command("unsupported format remains visibly blocked", "attachment status", "Attachment: unsupported")
        cli.send("secur\tstatus\r")
        cli.expect_exact("Release   ")
        cli.expect_exact("\x1b[2Kepocanvas › ")
        results.append({"task": "actual terminal Tab command completion", "status": "PASS"})
        cli.send("discard ordinary line")
        cli.sendcontrol("c")
        cli.expect_exact("^C")
        cli.expect_exact("\x1b[2Kepocanvas › ")
        results.append({"task": "actual terminal Ctrl+C cancels line", "status": "PASS"})
        cli.send("\x1b[A\r")
        cli.expect_exact("Release   ")
        cli.expect_exact("\x1b[2Kepocanvas › ")
        results.append({"task": "actual terminal arrow history recalls metadata command", "status": "PASS"})
        command("disconnect explicitly retires session", "disconnect", "Test session closed;")
        command("retired session does not silently reconnect", "chat list", "SESSION_RECONNECT_REQUIRED:")
        command("explicit connect creates new isolated session", "connect", "Connected to the isolated synthetic application service.")
        cli.sendline("exit")
        cli.expect(pexpect.EOF)
        cli.close()
        assert cli.exitstatus == 0
        results.append({"task": "native CLI closes session and exits", "status": "PASS", "exit": cli.exitstatus})

        # This test harness alone provisions authority controls. The CLI never
        # asks for, receives, persists or exposes the control token. Byte relay
        # is used only to obtain that session's test-control handle independently
        # of normal product intents; it adds no product command or ECIPC method.
        authority: dict[str, str] = {}

        class ControlHarness(BaseHTTPRequestHandler):
            def log_message(self, *unused):
                pass

            def do_GET(self):
                self.relay()

            def do_POST(self):
                self.relay()

            def do_DELETE(self):
                self.relay()

            def relay(self):
                length = int(self.headers.get("Content-Length", "0"))
                assert 0 <= length <= 65536
                payload = self.rfile.read(length) if length else None
                if self.command == "POST" and self.path == "/v1/sessions":
                    config = json.loads(payload)
                    assert config["profile"] == "synthetic" and config["fixture"] == "community"
                    payload = json.dumps({**config, "testControls": True}).encode()
                headers = {key: value for key, value in self.headers.items() if key.lower() not in ["host", "content-length", "connection"]}
                request = urllib.request.Request(endpoint + self.path, data=payload, method=self.command, headers=headers)
                try:
                    response = urllib.request.urlopen(request, timeout=15)
                except urllib.error.HTTPError as error:
                    response = error
                with response:
                    body = response.read(4 * 1024 * 1024 + 1)
                    assert len(body) <= 4 * 1024 * 1024
                    if self.command == "POST" and self.path == "/v1/sessions" and response.status == 201:
                        session = json.loads(body)
                        authority["sessionId"] = session["sessionId"]
                        authority["controlToken"] = session.pop("controlToken")
                        body = json.dumps(session).encode()
                    self.send_response(response.status)
                    self.send_header("Content-Type", "application/json")
                    self.send_header("Content-Length", str(len(body)))
                    self.end_headers()
                    self.wfile.write(body)

        proxy = ThreadingHTTPServer(("127.0.0.1", 0), ControlHarness)
        threading.Thread(target=proxy.serve_forever, daemon=True).start()
        proxy_endpoint = f"http://127.0.0.1:{proxy.server_port}"

        def control(action: dict[str, str]):
            request = urllib.request.Request(endpoint + "/v1/sessions/" + authority["sessionId"] + "/controls", data=json.dumps(action).encode(), headers={"Content-Type": "application/json", "Authorization": "Bearer " + authority["controlToken"]}, method="POST")
            with urllib.request.urlopen(request, timeout=15) as response:
                assert response.status == 200
                return json.load(response)

        cli = pexpect.spawn(str(binary), ["--endpoint", proxy_endpoint, "--fixture", "community"], cwd=str(root), encoding="utf-8", timeout=20, dimensions=(40, 120))
        cli.logfile = transcript
        cli.expect_exact("epocanvas › ")
        command("community native session connects through real service", "connect", "Connected to the isolated synthetic application service.")
        command("current identity supplied by Owner", "account identity", "Account: Alex Lin · alex")
        observed = command("Group directory contains only authorized organizations", "group list", "Harbor Collective")
        assert "Unlisted Research Circle" not in observed and "confidential-group" not in observed
        command("Group context opens real governance projection", "group select harbor", "Group governance has no message timeline.")
        command("explicit Group administrative permissions", "group permissions", "Manage members: allowed")
        command("authorized member details", "group members", "Alex Lin")
        command("Space hierarchy is not channel filter alias", "space list", "harbor-operations")
        command("Space selection executes typed organization Owner", "space select harbor-operations", "Space: Operations")
        observed = command("same Channel referenced from second Space", "channel list", "harbor-studio")
        assert "harbor-board" not in observed and "PRIVATE-BOARD-METADATA" not in observed
        command("Channel has independent read-only permission", "channel select harbor-budget", "Read-only member")
        command("Group administrator does not get Channel sending", 'message send --text "permission must remain denied"', "V24_ADMISSION_DENIED")
        command("read-only member list denied", "channel members", "MEMBERS_UNAVAILABLE:")
        command("directory membership does not authorize reading", "channel select harbor-open-call", "CHANNEL_READ_DENIED:")
        observed = command("undiscoverable Channel remains unavailable", "channel show harbor-board", "CHANNEL_UNAVAILABLE:")
        assert "PRIVATE-BOARD-METADATA" not in observed
        command("unbound Group mutation returns unavailable", "group manage harbor", "OWNER_BINDING_UNAVAILABLE:")
        command("scoped Group invitation form remains unbound", "group invite harbor --account isolated-new-member", "OWNER_BINDING_UNAVAILABLE:")
        command("scoped member-removal review is not a mutation", 'group remove harbor --member maya --reason "Membership review"', "OWNER_BINDING_UNAVAILABLE:")
        command("Group leave proposal is independently scoped", "group leave weekend", "OWNER_BINDING_UNAVAILABLE:")
        command("Space layout proposal validates authorized references", 'space edit harbor-operations --name "Studio operations" --order 2 --channels harbor-studio,harbor-schedule', "OWNER_BINDING_UNAVAILABLE:")
        command("Group admin cannot propose Channel privacy", 'channel privacy harbor-lounge --target semi-public --reason "Draft policy"', "MANAGEMENT_DENIED:")
        command("unbound proposal cannot be confirmed", "management confirm --confirm", "OWNER_BINDING_UNAVAILABLE:")
        command("existing private relationship opened through account Owner", "contact open maya", "Conversation opened: Maya Chen")
        command("independent conversation preference persists", "chat pin on", "pinned=true")
        command("multiline Chinese draft is locally reviewable", 'draft save --text "明天九點\\n工作室見"', "Draft saved · neutral · not sent.")
        command("draft plaintext displayed only in native interactive mode", "draft show", "明天九點\r\n工作室見")
        command("new text and quote travel as separate fields", 'message reply dm-event-alex-0-1 --text "我會準時到"', "Message operation:")
        command("quoted original appears in timeline", "chat read", "我會準時到")
        command("persistent server-readable context", "channel select harbor-workshop", "Server-readable channel")
        command("consent requires current full review", "chat consent accept --confirm", "CONSENT_REVIEW_REQUIRED:")
        observed = command("complete bilingual scope disclosure", "chat consent", "我已知情並接受，繼續參與")
        assert "member_cap_exceeded or admin_policy" in observed and "Account: alex · device: demo-win" in observed and "group-semipublic-risk-v2" in observed
        command("scope-bound acceptance uses actual Owner acknowledgment", "chat consent accept --confirm", "Synthetic Owner ACK received")
        command("permitted channel send uses actual operation", 'message send --text "Saturday workshop at ten?"', "Message operation:")
        changed = control({"type": "switch-principal", "principalId": "maya"})
        assert changed["snapshot"]["organization"]["principal"]["accountId"] == "maya"
        command("account switch reads new Owner identity", "account identity", "Account: Maya Chen · maya")
        command("previous account consent review is invalid", "chat consent accept --confirm", "CONSENT_REVIEW_REQUIRED:")
        command("new principal permitted Channel management fact", "channel permissions harbor-studio", "Manage members: allowed")
        command("independent Channel invitation proposal", "channel invite harbor-board --account isolated-new-member", "OWNER_BINDING_UNAVAILABLE:")
        command("Channel details proposal does not change metadata", 'channel edit harbor-board --name "Steering group" --topic "Quarterly plan"', "OWNER_BINDING_UNAVAILABLE:")
        command("privacy proposal does not manufacture signed transition", 'channel privacy harbor-board --target semi-public --reason "Published draft policy"', "OWNER_BINDING_UNAVAILABLE:")
        command("Channel leave proposal does not inherit Group operation", "channel leave harbor-board", "OWNER_BINDING_UNAVAILABLE:")
        observed = command("unbound Channel edits leave current projection unchanged", "channel show harbor-board", "PRIVATE-BOARD-METADATA")
        assert "Steering group" not in observed
        command("no fabricated prepared management state", "management status", "No current Owner-prepared organization change.")
        observed = command("Channel moderator does not get Group governance", "group permissions harbor", "Manage members: not allowed")
        command("new account selects its authorized Channel", "channel select harbor-studio", "summer-exhibition")
        changed = control({"type": "revoke-channel", "channelId": "harbor-studio"})
        assert not any(c["id"] == "harbor-studio" for c in changed["snapshot"]["organization"]["channels"])
        command("revocation removes stale Channel metadata", "channel show harbor-studio", "CHANNEL_UNAVAILABLE:")
        command("revocation removes old message disclosure", "chat read", "No released messages in this context.")
        observed = command("four trust facts remain independently named", "security trust", "Device/rollback")
        assert all(label in observed for label in ["Client release", "Transport TLS", "Layer-0"])
        cli.sendline("exit")
        cli.expect(pexpect.EOF)
        cli.close()
        assert cli.exitstatus == 0
        results.append({"task": "organization session closes and process exits", "status": "PASS", "exit": cli.exitstatus})
        transcript.close()
    except Exception as exc:
        results.append({"task": "integration runner", "status": "FAIL", "error": repr(exc)})
    finally:
        if cli is not None and cli.isalive():
            cli.close(force=True)
        if proxy is not None:
            proxy.shutdown()
            proxy.server_close()
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()
            server.wait()
        log.close()
        report = {"qualification": "SYNTHETIC-BACKEND-ONLY", "platform": "Linux amd64", "runtime": "real Go binary, actual Linux PTY, actual shared Node EcipcClient + MockCoreAdapter + SyntheticOwnerAdapter", "nativeSeatQualified": False, "realCoreIntegration": False, "binarySha256": hashlib.sha256(binary.read_bytes()).hexdigest(), "runtimeSha256": hashlib.sha256(runtime.read_bytes()).hexdigest(), "results": results}
        (out / "integration-results.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        (out / "pty-readable.txt").write_text("\n".join(readable), encoding="utf-8")
        failed = sum(x["status"] == "FAIL" for x in results)
        print(f"CLI integration: {len(results) - failed} PASS / {failed} FAIL")
    return int(failed > 0)


if __name__ == "__main__":
    raise SystemExit(main())
