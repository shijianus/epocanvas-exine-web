#!/usr/bin/env python3
"""Build and verify final CLI artifacts without relaxing the release packager.

Run only after the authored source is committed and its runtime is built.
Canonical release evidence is written only after every target and PTY task
passes. Cross-compilation never qualifies target-platform execution.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def format_matches(data: bytes, platform: str, arch: str) -> bool:
    if platform == "linux":
        return len(data) >= 64 and data[:6] == b"\x7fELF\x02\x01" and int.from_bytes(data[18:20], "little") == {"amd64": 62, "arm64": 183}[arch]
    if platform == "windows":
        if len(data) < 64 or data[:2] != b"MZ":
            return False
        offset = int.from_bytes(data[60:64], "little")
        return offset + 6 <= len(data) and data[offset:offset+4] == b"PE\0\0" and int.from_bytes(data[offset+4:offset+6], "little") == {"amd64": 0x8664, "arm64": 0xAA64}[arch]
    return len(data) >= 32 and data[:4] == b"\xcf\xfa\xed\xfe" and int.from_bytes(data[4:8], "little") == {"amd64": 0x01000007, "arm64": 0x0100000C}[arch]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[3])
    parser.add_argument("--go", default="go")
    parser.add_argument("--port", type=int, default=47849)
    args = parser.parse_args()
    root = args.root.resolve()
    module = root / "products/cli"
    out = root / "verification/product/cli/r30"
    out.mkdir(parents=True, exist_ok=True)
    source = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", "import {sourceIdentity} from './scripts/source-identity.mjs'; console.log(JSON.stringify(sourceIdentity()));"], cwd=root, text=True))
    assert source["sourceDirty"] is False, "Commit authored source before final CLI release verification."
    runtime = root / "build/runtime/test-server.mjs"
    runtime_bytes = runtime.read_bytes()
    assert all(source[key].encode() in runtime_bytes for key in ["commit", "sourceFingerprint", "buildId"]), "Rebuild the test runtime from the current final source first."

    def run(command: list[str], filename: str, cwd: Path = module, env: dict[str, str] | None = None):
        with (out / filename).open("w", encoding="utf-8") as log:
            result = subprocess.run(command, cwd=cwd, env=env, stdout=log, stderr=subprocess.STDOUT, text=True)
        if result.returncode:
            raise RuntimeError(f"{filename}: command failed with {result.returncode}; inspect the actual log")

    env = dict(os.environ, CLI_GO=args.go, CLI_VERSION=source["version"], CLI_COMMIT=source["commit"])
    run(["sh", "build.sh"], "cross-build.txt", env=env)
    run([args.go, "test", "-count=1", "-json", "./..."], "go-test.jsonl")
    run([args.go, "vet", "./..."], "go-vet.txt")
    run([sys.executable, "products/cli/tests/integration.py", "--port", str(args.port), "--output", str(out)], "integration-runner.txt", cwd=root)
    report = json.loads((out / "integration-results.json").read_text())
    assert report["results"] and all(result["status"] == "PASS" for result in report["results"])
    version = json.loads(next(item["stdout"] for item in report["results"] if item["task"] == "actual native build identity"))["data"]
    runtime_identity = next(item["build"] for item in report["results"] if item["task"] == "actual Node service starts with synthetic qualification")
    for key in ["version", "commit", "buildId"]:
        assert version[key] == source[key], f"CLI final source identity mismatch: {key}"
        assert runtime_identity[key] == source[key], f"Runtime final source identity mismatch: {key}"
    assert runtime_identity["sourceFingerprint"] == source["sourceFingerprint"]
    assert report["runtimeSha256"] == digest(runtime)
    fingerprint = subprocess.check_output([args.go, "run", "./internal/buildidentity"], cwd=module, text=True).strip()
    assert version["sourceFingerprint"] == fingerprint
    artifacts = []
    for platform in ["linux", "windows", "darwin"]:
        for arch in ["amd64", "arm64"]:
            filename = f"epocanvas-{platform}-{arch}" + (".exe" if platform == "windows" else "")
            binary = module / "dist" / filename
            data = binary.read_bytes()
            assert format_matches(data, platform, arch), f"Incorrect executable target: {filename}"
            assert all(value.encode() in data for value in [source["commit"], source["buildId"], fingerprint]), f"Missing embedded source provenance: {filename}"
            executed = platform == "linux" and arch == "amd64"
            if executed:
                assert report["binarySha256"] == digest(binary)
            artifacts.append({
                "filename": filename, "relativePath": binary.relative_to(root).as_posix(),
                "version": source["version"], "commit": source["commit"], "buildId": source["buildId"],
                "go": version["go"], "os": platform, "arch": arch,
                "bytes": len(data), "sha256": digest(binary),
                "cliSourceFingerprint": fingerprint, "cliFingerprintScope": "cli-source-and-build-test-scripts-v1",
                "BUILD-VERIFIED": True, "NATIVE-VERIFIED": executed, "RUNTIME-VERIFIED": executed,
                "UI-FUNCTION-VERIFIED": executed, "SOURCE-COMPLETE": False,
                "integration": "SYNTHETIC-BACKEND-ONLY", "productionIntegration": "BLOCKED",
                "SITE-LIVE-VERIFIED": False, "RELEASE-VERIFIED": False,
                "qualificationNote": "Linux amd64 has real process/PTY task evidence. Other targets are cross-built only. Covered commands are verified; full product-source scope, protected Core/TTY U01-U11, production backend, signing and production release remain unqualified.",
            })
    manifest = {"product": "EpoCanvas CLI", "version": source["version"], "source": source, "cliSourceFingerprint": fingerprint, "artifacts": artifacts}
    manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    (out / "artifacts.json").write_text(manifest_text)
    (out / "build-manifest.json").write_text(manifest_text)
    (module / "dist/SHA256SUMS").write_text("".join(f"{artifact['sha256']}  {artifact['filename']}\n" for artifact in artifacts))
    # Preserve scoped evidence and publish exactly the schema consumed by the
    # existing release gate. No identity/hash or native-qualification assertion
    # in scripts/package-product.py is bypassed or relaxed.
    shutil.copyfile(out / "artifacts.json", out.parent / "artifacts.json")
    shutil.copyfile(out / "integration-results.json", out.parent / "integration-results.json")
    print(f"Verified 6 CLI targets; {len(report['results'])} Linux PTY tasks. Production remains BLOCKED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
