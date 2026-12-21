#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
CLI_GO=${CLI_GO:-go}
if [ -z "${CLI_COMMIT:-}" ]; then
  CLI_ROOT=$(CDPATH= cd ../.. && pwd)
  CLI_GIT_ROOT=$(git rev-parse --show-toplevel 2>/dev/null || true)
  if [ "$CLI_GIT_ROOT" = "$CLI_ROOT" ] && git ls-files --error-unmatch go.mod >/dev/null 2>&1; then
    CLI_COMMIT=$(git rev-parse HEAD)
  else
    CLI_COMMIT=""
    for CLI_REVISION_FILE in SOURCE_REVISION.json ../../SOURCE_REVISION.json; do
      if [ -f "$CLI_REVISION_FILE" ]; then
        CLI_COMMIT=$(sed -n 's/.*"commit"[[:space:]]*:[[:space:]]*"\([0-9a-f]\{40\}\)".*/\1/p' "$CLI_REVISION_FILE" | head -n 1)
        if [ -n "$CLI_COMMIT" ]; then break; fi
      fi
    done
    CLI_COMMIT=${CLI_COMMIT:-source-export}
  fi
fi
CLI_VERSION=${CLI_VERSION:-2.2.0}
CLI_SHORT_COMMIT=$(printf '%.12s' "$CLI_COMMIT")
CLI_BUILD_ID="eccp-v8-product-${CLI_VERSION}+${CLI_SHORT_COMMIT}"
if [ "${CLI_PRINT_REVISION:-0}" = 1 ]; then printf '%s\n%s\n' "$CLI_COMMIT" "$CLI_BUILD_ID"; exit 0; fi
CLI_SOURCE_FINGERPRINT=$("$CLI_GO" run ./internal/buildidentity)
CLI_FLAGS="-s -w -X epocanvas/products/cli/internal/product.Version=${CLI_VERSION} -X epocanvas/products/cli/internal/product.Commit=${CLI_COMMIT} -X epocanvas/products/cli/internal/product.BuildID=${CLI_BUILD_ID} -X epocanvas/products/cli/internal/product.SourceFingerprint=${CLI_SOURCE_FINGERPRINT}"
mkdir -p dist
"$CLI_GO" test ./...
for CLI_OS in linux windows darwin; do
  for CLI_ARCH in amd64 arm64; do
    CLI_EXT=""
    if [ "$CLI_OS" = windows ]; then CLI_EXT=.exe; fi
    CGO_ENABLED=0 GOOS="$CLI_OS" GOARCH="$CLI_ARCH" "$CLI_GO" build -trimpath -buildvcs=false -ldflags "$CLI_FLAGS" -o "dist/epocanvas-${CLI_OS}-${CLI_ARCH}${CLI_EXT}" ./cmd/epocanvas
  done
done
echo "Built native CLI binaries. Cross-build is not target-platform runtime verification."
