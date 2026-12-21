param([string]$Go = "go", [string]$Version = "2.2.0", [string]$Commit = "", [switch]$PrintRevision)
$ErrorActionPreference = "Stop"
$cliOriginalGoos = $env:GOOS
$cliOriginalGoarch = $env:GOARCH
$cliOriginalCgo = $env:CGO_ENABLED
Push-Location $PSScriptRoot
try {
  if ([string]::IsNullOrEmpty($Commit)) {
    $cliRoot = (Resolve-Path (Join-Path $PSScriptRoot "../..")).Path
    try {
      $cliGitRoot = & git rev-parse --show-toplevel 2>$null
      $cliTracked = & git ls-files --error-unmatch go.mod 2>$null
      if ($LASTEXITCODE -eq 0 -and [System.IO.Path]::GetFullPath($cliGitRoot) -eq $cliRoot -and $cliTracked) { $Commit = & git rev-parse HEAD }
    } catch { $Commit = "" }
    if ([string]::IsNullOrEmpty($Commit)) {
      foreach ($cliRevisionFile in @("SOURCE_REVISION.json", "../../SOURCE_REVISION.json")) {
        if (Test-Path $cliRevisionFile) {
          $cliRevision = Get-Content -Raw $cliRevisionFile | ConvertFrom-Json
          if ($cliRevision.commit -match "^[0-9a-f]{40}$") { $Commit = $cliRevision.commit; break }
        }
      }
    }
    if ([string]::IsNullOrEmpty($Commit)) { $Commit = "source-export" }
  }
  $cliShortCommit = $Commit.Substring(0, [Math]::Min(12, $Commit.Length))
  $cliBuildId = "eccp-v8-product-$Version+$cliShortCommit"
  if ($PrintRevision) { Write-Output $Commit; Write-Output $cliBuildId; return }
  & $Go test ./...
  if ($LASTEXITCODE -ne 0) { throw "CLI tests failed" }
  $cliSourceFingerprint = & $Go run ./internal/buildidentity
  if ($LASTEXITCODE -ne 0 -or $cliSourceFingerprint -notmatch '^[0-9a-f]{64}$') { throw "CLI source fingerprint failed" }
  New-Item -ItemType Directory -Path dist -Force | Out-Null
  $flags = "-s -w -X epocanvas/products/cli/internal/product.Version=$Version -X epocanvas/products/cli/internal/product.Commit=$Commit -X epocanvas/products/cli/internal/product.BuildID=$cliBuildId -X epocanvas/products/cli/internal/product.SourceFingerprint=$cliSourceFingerprint"
  foreach ($cliOS in @("windows", "linux", "darwin")) {
    foreach ($cliArch in @("amd64", "arm64")) {
      $env:CGO_ENABLED = "0"
      $env:GOOS = $cliOS
      $env:GOARCH = $cliArch
      $suffix = if ($cliOS -eq "windows") { ".exe" } else { "" }
      & $Go build -trimpath -buildvcs=false -ldflags $flags -o "dist/epocanvas-$cliOS-$cliArch$suffix" ./cmd/epocanvas
      if ($LASTEXITCODE -ne 0) { throw "CLI build failed: $cliOS/$cliArch" }
    }
  }
} finally {
  if ($null -eq $cliOriginalGoos) { Remove-Item Env:GOOS -ErrorAction SilentlyContinue } else { $env:GOOS = $cliOriginalGoos }
  if ($null -eq $cliOriginalGoarch) { Remove-Item Env:GOARCH -ErrorAction SilentlyContinue } else { $env:GOARCH = $cliOriginalGoarch }
  if ($null -eq $cliOriginalCgo) { Remove-Item Env:CGO_ENABLED -ErrorAction SilentlyContinue } else { $env:CGO_ENABLED = $cliOriginalCgo }
  Pop-Location
}
