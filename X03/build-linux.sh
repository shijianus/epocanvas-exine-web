#!/bin/sh
set -eu
cd "$(dirname "$0")/products/cli"
export CLI_COMMIT="X03-isolated" CLI_VERSION="2.2.0-R2.1221c"
go version
go mod verify
# Same ldflags and fingerprint as build.sh, restricted to the Linux test target.
sed -e 's/for CLI_OS in linux windows darwin/for CLI_OS in linux/' -e 's/for CLI_ARCH in amd64 arm64/for CLI_ARCH in amd64/' -e 's/cd "$(dirname "$0")"/:/' build.sh | sh
sha256sum dist/epocanvas-linux-amd64
dist/epocanvas-linux-amd64 --json version
