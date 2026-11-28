<#
.SYNOPSIS
  Bootstraps GitHub project repositories with architecture.json, animated SVG generator,
  GitHub Actions workflow, generated docs/architecture.svg + .mmd, and README embed snippet.
.EXAMPLE
  pwsh tools/bootstrap_architecture_repos.ps1
#>
param(
  [string]$Owner = "NANIPRABHAS1302",
  [string]$WorkDir = (Join-Path $env:TEMP "arch-bootstrap")
)

$ErrorActionPreference = "Stop"

$Repos = @(
  @{ Repo = "TraceRecover"; Json = "data/architectures/tracerecover.json" },
  @{ Repo = "superr-selector-s2"; Json = "data/architectures/superr-selector-s2.json" },
  @{ Repo = "medical-equipment-failure"; Json = "data/architectures/medical-equipment-failure.json" }
)

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Error "GitHub CLI (gh) is required. Install from https://cli.github.com/ and run 'gh auth login'."
}

$Root = Resolve-Path (Join-Path $PSScriptRoot "..")
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null

$EmbedSnippet = @'
## System Architecture

<p align="center"><img src="docs/architecture.svg" width="100%" alt="Animated architecture"/></p>
'@

foreach ($item in $Repos) {
  $repoName = $item.Repo
  $jsonSource = Join-Path $Root $item.Json
  $clonePath = Join-Path $WorkDir $repoName

  if (Test-Path $clonePath) { Remove-Item -Recurse -Force $clonePath }
  Write-Host "Cloning $Owner/$repoName..."
  gh repo clone "$Owner/$repoName" $clonePath

  New-Item -ItemType Directory -Force -Path (Join-Path $clonePath ".github/workflows"), (Join-Path $clonePath "tools"), (Join-Path $clonePath "docs") | Out-Null

  Copy-Item -Force $jsonSource (Join-Path $clonePath "architecture.json")
  Copy-Item -Force (Join-Path $Root "tools/make_architecture_svg.mjs") (Join-Path $clonePath "tools/make_architecture_svg.mjs")
  Copy-Item -Force (Join-Path $Root "tools/architecture-workflow.yml") (Join-Path $clonePath ".github/workflows/architecture.yml")

  Push-Location $clonePath
  node tools/make_architecture_svg.mjs architecture.json docs

  $readmePath = Join-Path $clonePath "README.md"
  if (Test-Path $readmePath) {
    $readme = Get-Content -Raw $readmePath
    if ($readme -notmatch "docs/architecture\.svg") {
      Add-Content -Path $readmePath -Value "`n$EmbedSnippet`n"
    }
  } else {
    Set-Content -Path $readmePath -Value "# $repoName`n`n$EmbedSnippet`n"
  }

  git add architecture.json tools/make_architecture_svg.mjs .github/workflows/architecture.yml docs/architecture.svg docs/architecture.mmd README.md
  git commit -m "chore: add animated architecture SVG workflow and diagram"
  git push origin main
  Pop-Location
  Write-Host "Bootstrapped $Owner/$repoName successfully."
}
