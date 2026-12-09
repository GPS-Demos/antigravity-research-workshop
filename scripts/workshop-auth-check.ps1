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
  Idempotent attendee authentication, Application Default Credentials (ADC)
  backup/isolation, required API enablement, and 4-point green-check
  verification for Windows PowerShell 5.1+.

.EXAMPLE
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  .\scripts\workshop-auth-check.ps1 -Email you@university.edu -Project my-research-sandbox
  .\scripts\workshop-auth-check.ps1 -Email you@university.edu -Project my-research-sandbox -Isolated
#>
param(
  [string]$Email = "",
  [string]$Project = "",
  [switch]$Isolated
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command gcloud -ErrorAction SilentlyContinue)) {
  Write-Host "Error: Google Cloud CLI (gcloud) is not installed or not on PATH." -ForegroundColor Red
  Write-Host "Install it from https://cloud.google.com/sdk/docs/install and re-run this script."
  exit 1
}

if (-not $Email) {
  $Email = Read-Host "Workshop Google account email (e.g. you@university.edu)"
}
if (-not $Project) {
  $Project = Read-Host "Workshop GCP project ID (e.g. my-research-sandbox)"
}
if (-not $Email -or -not $Project) {
  Write-Host "Error: Both -Email and -Project are required." -ForegroundColor Red
  exit 1
}

if ($env:GOOGLE_APPLICATION_CREDENTIALS -and (-not $Isolated)) {
  Write-Host "Warning: GOOGLE_APPLICATION_CREDENTIALS is already set in your shell:" -ForegroundColor Yellow
  Write-Host "         $env:GOOGLE_APPLICATION_CREDENTIALS" -ForegroundColor Yellow
  Write-Host "         Google Cloud clients/MCP will prefer that file over default ADC." -ForegroundColor Yellow
  Write-Host "         Clear it (Remove-Item Env:GOOGLE_APPLICATION_CREDENTIALS) or re-run with -Isolated." -ForegroundColor Yellow
  Write-Host ""
}

if ($env:CLOUDSDK_CONFIG) {
  Write-Host "Warning: CLOUDSDK_CONFIG is set ($env:CLOUDSDK_CONFIG)." -ForegroundColor Yellow
  Write-Host "         Desktop apps launched outside this shell may read the standard" -ForegroundColor Yellow
  Write-Host "         %APPDATA%\gcloud ADC file unless GOOGLE_APPLICATION_CREDENTIALS is set." -ForegroundColor Yellow
  Write-Host ""
}

$GcloudDir = if ($env:CLOUDSDK_CONFIG) { $env:CLOUDSDK_CONFIG } else { Join-Path $env:APPDATA "gcloud" }
$DefaultAdc = Join-Path $GcloudDir "application_default_credentials.json"
$BackupAdc = Join-Path $GcloudDir "application_default_credentials.pre-workshop.json"
$IsolatedAdc = Join-Path $GcloudDir ("workshop_adc_{0}.json" -f $Project)
$HadDefaultAdc = $false
$BackupExists = $false
$IsolatedFinalized = $false
$ScopesArg = '--scopes=https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid'
$RequiredApis = @(
  "bigquery.googleapis.com",
  "colaboratory.googleapis.com",
  "aiplatform.googleapis.com"
)

# Capture previous gcloud account/project safely (suppress routine stderr notices in PS 5.1).
$PrevAccount = (& { $ErrorActionPreference = "Continue"; (& gcloud config get-value account 2>$null | Out-String).Trim() })
$PrevProject = (& { $ErrorActionPreference = "Continue"; (& gcloud config get-value project 2>$null | Out-String).Trim() })

Write-Host "============================================================"
Write-Host "Before browser sign-in opens:"
Write-Host "  1. If you are using a temporary workshop account, open a"
Write-Host "     Chrome Incognito window signed in as: $Email"
Write-Host "  2. Complete any OAuth prompts in that browser window so"
Write-Host "     Chrome does not pick a different Google profile."
Write-Host "============================================================"
Write-Host ""

# 1. Idempotently back up existing pre-workshop default ADC (never overwrite
#    an existing pre-workshop backup on repeat runs).
if (Test-Path $BackupAdc) {
  $HadDefaultAdc = $true
  $BackupExists = $true
  Write-Host "[1/5] Keeping existing pre-workshop ADC backup at:"
  Write-Host "      $BackupAdc"
} elseif (Test-Path $DefaultAdc) {
  $HadDefaultAdc = $true
  $BackupExists = $true
  Copy-Item -Path $DefaultAdc -Destination $BackupAdc -Force
  Write-Host "[1/5] Backed up existing laptop ADC to:"
  Write-Host "      $BackupAdc"
  Write-Host "      Restore after the workshop with:"
  Write-Host "      Move-Item -Force `"$BackupAdc`" `"$DefaultAdc`""
} else {
  Write-Host "[1/5] No existing default ADC found (fresh setup)."
}

try {
  # 2. Authenticate gcloud CLI and select workshop project.
  Write-Host "[2/5] Signing into gcloud CLI and setting project ($Project)..."
  & { $ErrorActionPreference = "Continue"; & gcloud auth login $Email }
  if ($LASTEXITCODE -ne 0) { throw "gcloud auth login failed." }
  & { $ErrorActionPreference = "Continue"; & gcloud config set project $Project }
  if ($LASTEXITCODE -ne 0) { throw "gcloud config set project failed." }

  # 3. Authenticate ADC with explicit Colab MCP scope and set quota project.
  Write-Host "[3/5] Signing into Application Default Credentials (with Colab scope)..."
  & { $ErrorActionPreference = "Continue"; & gcloud auth application-default login $ScopesArg }
  if ($LASTEXITCODE -ne 0) { throw "gcloud auth application-default login failed." }
  & { $ErrorActionPreference = "Continue"; & gcloud auth application-default set-quota-project $Project }
  if ($LASTEXITCODE -ne 0) { throw "gcloud auth application-default set-quota-project failed." }

  # Optional -Isolated mode: save workshop ADC separately and restore original
  # default ADC immediately.
  $ActiveAdc = $DefaultAdc
  if ($Isolated) {
    Copy-Item -Path $DefaultAdc -Destination $IsolatedAdc -Force
    if ($HadDefaultAdc -and (Test-Path $BackupAdc)) {
      Copy-Item -Path $BackupAdc -Destination $DefaultAdc -Force
      Write-Host "      Restored original default ADC immediately (-Isolated mode)."
    } elseif (Test-Path $DefaultAdc) {
      Remove-Item -Path $DefaultAdc -Force
    }
    $IsolatedFinalized = $true
    $env:GOOGLE_APPLICATION_CREDENTIALS = $IsolatedAdc
    $ActiveAdc = $IsolatedAdc
    Write-Host "      Isolated workshop ADC saved at: $IsolatedAdc"
    Write-Host "      Note: Fully quit Antigravity Desktop first, then launch it from this"
    Write-Host "      PowerShell window after setting:"
    Write-Host "      `$env:GOOGLE_APPLICATION_CREDENTIALS = `"$IsolatedAdc`""
    Write-Host "      (Note: gcloud CLI active account/project still changed; see restore hint below.)"
  }
} finally {
  if ($Isolated -and (-not $IsolatedFinalized)) {
    if ($HadDefaultAdc -and (Test-Path $BackupAdc)) {
      Copy-Item -Path $BackupAdc -Destination $DefaultAdc -Force
      Write-Host "Restored original default ADC after error ($DefaultAdc)." -ForegroundColor Yellow
    } elseif ((-not $HadDefaultAdc) -and (Test-Path $DefaultAdc)) {
      Remove-Item -Path $DefaultAdc -Force
    }
  }
}

# 4. Idempotent API enablement (BigQuery, Colab, and Vertex AI for Desktop PAYG).
Write-Host "[4/5] Ensuring required APIs are enabled..."
& { $ErrorActionPreference = "Continue"; & gcloud services enable $RequiredApis --project=$Project --quiet }
if ($LASTEXITCODE -ne 0) {
  Write-Host "Error: gcloud services enable failed." -ForegroundColor Red
  exit 1
}

# 5. 4-point Green-Check verification.
Write-Host "[5/5] Running 4-point Green-Check verification..."
$ChecksOk = $true

# Check 1: Active gcloud account & project
$ActiveAccount = (& { $ErrorActionPreference = "Continue"; (& gcloud config get-value account 2>$null | Out-String).Trim() })
$ActiveProject = (& { $ErrorActionPreference = "Continue"; (& gcloud config get-value project 2>$null | Out-String).Trim() })
if (($ActiveAccount -eq $Email) -and ($ActiveProject -eq $Project)) {
  Write-Host "  [1/4 GREEN] Active gcloud account ($ActiveAccount) & project ($ActiveProject)"
} else {
  Write-Host "  [1/4 RED]   Active gcloud mismatch (account='$ActiveAccount', project='$ActiveProject'; expected '$Email' / '$Project')"
  $ChecksOk = $false
}

# Check 2: Required APIs enabled (BigQuery, Colab, Vertex AI)
$EnabledRaw = (& { $ErrorActionPreference = "Continue"; (& gcloud services list --enabled --project=$Project --filter="config.name:(bigquery.googleapis.com OR colaboratory.googleapis.com OR aiplatform.googleapis.com)" --format="value(config.name)" 2>$null | Out-String) })
$EnabledLines = $EnabledRaw -split "`r?`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" }
$MissingApis = @()
foreach ($Api in $RequiredApis) {
  if ($EnabledLines -notcontains $Api) {
    $MissingApis += $Api
  }
}
if ($MissingApis.Count -eq 0) {
  Write-Host "  [2/4 GREEN] Required APIs enabled: bigquery, colaboratory, aiplatform"
} else {
  Write-Host ("  [2/4 RED]   Missing required API(s): {0}" -f ($MissingApis -join ", "))
  $ChecksOk = $false
}

# Check 3: ADC file, quota_project_id, and Colaboratory OAuth scope
$QuotaOk = $false
if (Test-Path $ActiveAdc) {
  $AdcJson = Get-Content -Path $ActiveAdc -Raw | ConvertFrom-Json
  if ($AdcJson.PSObject.Properties["quota_project_id"] -and ($AdcJson.quota_project_id -eq $Project)) {
    $QuotaOk = $true
  }
}
$ScopeOk = $false
$AdcToken = (& { $ErrorActionPreference = "Continue"; (& gcloud auth application-default print-access-token 2>$null | Out-String).Trim() })
if ($AdcToken) {
  try {
    $TokenInfo = Invoke-RestMethod -Method Post -Uri "https://oauth2.googleapis.com/tokeninfo" -Body @{ access_token = $AdcToken } -TimeoutSec 5
    if ($TokenInfo.scope -and ($TokenInfo.scope -match "https://www.googleapis.com/auth/colaboratory")) {
      $ScopeOk = $true
    }
  } catch {
    $ScopeOk = $false
  }
}
if ($QuotaOk -and $ScopeOk) {
  Write-Host "  [3/4 GREEN] ADC verified with quota_project_id=$Project and colaboratory OAuth scope ($ActiveAdc)"
} else {
  Write-Host "  [3/4 RED]   ADC check failed (quota_ok=$QuotaOk, colab_scope_ok=$ScopeOk; file=$ActiveAdc)"
  $ChecksOk = $false
}

# Check 4: Antigravity Desktop / CLI readiness
$PluginDir = Join-Path $HOME ".gemini\config\plugins\higher-ed-research"
if (Get-Command agy -ErrorAction SilentlyContinue) {
  if (Test-Path $PluginDir) {
    Write-Host "  [4/4 GREEN] Antigravity CLI (agy) found and higher-ed-research plugin is installed"
  } else {
    Write-Host "  [4/4 GREEN] Antigravity CLI (agy) found - run Step 3 (agy plugin install) next"
  }
} else {
  Write-Host "  [4/4 INFO]  agy CLI not on PATH - open Antigravity Desktop (or run scripts\setup.ps1 to install plugins)"
}

Write-Host ""
if ($ChecksOk) {
  Write-Host "ALL GREEN: Ready to open Antigravity Desktop and run /start-workshop."
  if ((-not $Isolated) -and $BackupExists) {
    Write-Host "Reminder - restore your original laptop ADC after the workshop:"
    Write-Host "  Move-Item -Force `"$BackupAdc`" `"$DefaultAdc`""
  }
  if ($PrevAccount -and ($PrevAccount -ne $Email)) {
    Write-Host "Reminder - restore your previous gcloud account after the workshop:"
    Write-Host "  gcloud config set account `"$PrevAccount`""
  }
  if ($PrevProject -and ($PrevProject -ne $Project)) {
    Write-Host "Reminder - restore your previous gcloud project after the workshop:"
    Write-Host "  gcloud config set project `"$PrevProject`""
  }
} else {
  Write-Host "SETUP INCOMPLETE: Review the [RED] check(s) above before starting Lab 02." -ForegroundColor Red
  exit 1
}
