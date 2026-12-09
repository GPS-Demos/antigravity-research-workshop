<#
Copyright 2026 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

.SYNOPSIS
  Optional Windows PowerShell fallback for environments without `agy plugin install`.
#>
param(
  [ValidateSet("genomics", "social-science", "climate", "public-health")]
  [string]$Track = "social-science",
  [string]$Project = $env:GCP_PROJECT_ID,
  [string]$Dir = "$HOME\antigravity-research-workshop",
  [string]$Repo = "https://github.com/GPS-Demos/antigravity-research-workshop.git",
  [switch]$SkipScienceSkills
)

$ErrorActionPreference = "Stop"

$TrackMap = @{
  "genomics"       = "genomics-alphagenome.md"
  "social-science" = "social-science.md"
  "climate"        = "climate-science.md"
  "public-health"  = "public-health.md"
}
$TrackFile = $TrackMap[$Track]

$SrcRoot = $null
$TmpClone = $null

if ($PSScriptRoot) {
  $Candidate = Split-Path -Parent $PSScriptRoot
  if ((Test-Path "$Candidate\starter-project") -and (Test-Path "$Candidate\plugin\higher-ed-research")) {
    $SrcRoot = $Candidate
  }
}

if ($Repo -notmatch '^https://') {
  throw "Repository URL must start with https://"
}

try {
  if (-not $SrcRoot) {
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
      throw "git is required to download the workshop starter files."
    }
    $TmpClone = Join-Path ([System.IO.Path]::GetTempPath()) ("agy-workshop-" + [System.Guid]::NewGuid().ToString("N"))
    git clone --depth 1 -- $Repo $TmpClone
    $SrcRoot = $TmpClone
  }

  Write-Host "[1/3] Setting up starter workspace at $Dir ..."
  New-Item -ItemType Directory -Force -Path $Dir | Out-Null
  Copy-Item -Recurse -Force "$SrcRoot\starter-project\*" $Dir

  $PluginDest = "$HOME\.gemini\config\plugins\higher-ed-research"
  Write-Host "[2/3] Installing higher-ed-research plugin to $PluginDest ..."
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $PluginDest) | Out-Null
  if (Test-Path $PluginDest) { Remove-Item -Recurse -Force $PluginDest }
  Copy-Item -Recurse -Force "$SrcRoot\plugin\higher-ed-research" $PluginDest

  if ($Project) {
    Write-Host "      Note: BigQuery, Colab & Vertex AI use Google Cloud ADC. Run:"
    Write-Host "      gcloud config set project `"$Project`""
    Write-Host "      gcloud services enable bigquery.googleapis.com colaboratory.googleapis.com aiplatform.googleapis.com"
    Write-Host "      gcloud auth application-default set-quota-project `"$Project`""
  }

  if (-not $SkipScienceSkills) {
    Write-Host "[3/3] Installing official Google DeepMind science plugin ..."
    if (Get-Command agy -ErrorAction SilentlyContinue) {
      agy plugin install https://github.com/google-deepmind/science-skills
    } elseif (Get-Command npx -ErrorAction SilentlyContinue) {
      Push-Location $Dir
      try { npx --yes skills add google-deepmind/science-skills/ } finally { Pop-Location }
    } else {
      Write-Host "      Open Customizations -> Build with Google -> Science -> Add inside Antigravity."
    }
  }

  Write-Host "Done. Open $Dir in Antigravity and run /start-workshop (selected brief: tracks/$TrackFile)."
} finally {
  if ($TmpClone -and (Test-Path $TmpClone)) {
    Remove-Item -Recurse -Force $TmpClone
  }
}
