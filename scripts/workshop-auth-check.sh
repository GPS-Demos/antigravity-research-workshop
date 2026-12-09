#!/usr/bin/env bash
# Copyright 2026 Google LLC
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

# workshop-auth-check.sh
# Idempotent attendee authentication, Application Default Credentials (ADC)
# backup/isolation, required API enablement, and 4-point green-check
# verification for macOS and Linux.
#
# Usage:
#   ./scripts/workshop-auth-check.sh --email you@university.edu --project my-research-sandbox
#   ./scripts/workshop-auth-check.sh --email you@university.edu --project my-research-sandbox --isolated

set -euo pipefail

EMAIL=""
PROJECT_ID=""
ISOLATED="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --email=*) EMAIL="${1#*=}"; shift ;;
    --email)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then
        echo "Error: --email requires a value." >&2
        exit 1
      fi
      EMAIL="$2"
      shift 2
      ;;
    --project=*) PROJECT_ID="${1#*=}"; shift ;;
    --project)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then
        echo "Error: --project requires a value." >&2
        exit 1
      fi
      PROJECT_ID="$2"
      shift 2
      ;;
    --isolated) ISOLATED="true"; shift ;;
    -h|--help)
      echo "Usage: $0 [--email=you@university.edu] [--project=PROJECT_ID] [--isolated]"
      exit 0
      ;;
    *)
      echo "Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

if ! command -v gcloud >/dev/null 2>&1; then
  echo "Error: Google Cloud CLI (gcloud) is not installed or not on PATH." >&2
  echo "Install it from https://cloud.google.com/sdk/docs/install and re-run this script." >&2
  exit 1
fi

if [[ -z "$EMAIL" ]]; then
  read -r -p "Workshop Google account email (e.g. you@university.edu): " EMAIL
fi
if [[ -z "$PROJECT_ID" ]]; then
  read -r -p "Workshop GCP project ID (e.g. my-research-sandbox): " PROJECT_ID
fi
if [[ -z "$EMAIL" || -z "$PROJECT_ID" ]]; then
  echo "Error: Both email and project ID are required." >&2
  exit 1
fi

if [[ -n "${GOOGLE_APPLICATION_CREDENTIALS:-}" && "$ISOLATED" == "false" ]]; then
  echo "Warning: GOOGLE_APPLICATION_CREDENTIALS is already set in your shell:" >&2
  echo "         $GOOGLE_APPLICATION_CREDENTIALS" >&2
  echo "         Google Cloud clients/MCP will prefer that file over default ADC." >&2
  echo "         Unset it (unset GOOGLE_APPLICATION_CREDENTIALS) or re-run with --isolated." >&2
  echo "" >&2
fi

if [[ -n "${CLOUDSDK_CONFIG:-}" ]]; then
  echo "Warning: CLOUDSDK_CONFIG is set ($CLOUDSDK_CONFIG)." >&2
  echo "         Desktop apps launched outside this shell may read the standard" >&2
  echo "         \$HOME/.config/gcloud ADC file unless GOOGLE_APPLICATION_CREDENTIALS is set." >&2
  echo "" >&2
fi

GCLOUD_DIR="${CLOUDSDK_CONFIG:-$HOME/.config/gcloud}"
DEFAULT_ADC="$GCLOUD_DIR/application_default_credentials.json"
BACKUP_ADC="$GCLOUD_DIR/application_default_credentials.pre-workshop.json"
ISOLATED_ADC="$GCLOUD_DIR/workshop_adc_${PROJECT_ID}.json"
HAD_DEFAULT_ADC="false"
BACKUP_EXISTS="false"
ISOLATED_FINALIZED="false"
SCOPES="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid"
REQUIRED_APIS=(
  "bigquery.googleapis.com"
  "colaboratory.googleapis.com"
  "aiplatform.googleapis.com"
)

PREV_ACCOUNT="$(gcloud config get-value account 2>/dev/null || true)"
PREV_PROJECT="$(gcloud config get-value project 2>/dev/null || true)"

restore_isolated_on_failure() {
  if [[ "$ISOLATED" == "true" && "$ISOLATED_FINALIZED" == "false" ]]; then
    if [[ "$HAD_DEFAULT_ADC" == "true" && -f "$BACKUP_ADC" ]]; then
      cp "$BACKUP_ADC" "$DEFAULT_ADC"
      chmod 600 "$DEFAULT_ADC"
      echo "Restored original default ADC after error ($DEFAULT_ADC)." >&2
    elif [[ "$HAD_DEFAULT_ADC" == "false" && -f "$DEFAULT_ADC" ]]; then
      rm -f "$DEFAULT_ADC"
    fi
  fi
}
trap restore_isolated_on_failure EXIT

echo "============================================================"
echo "Before browser sign-in opens:"
echo "  1. If you are using a temporary workshop account, open a"
echo "     Chrome Incognito window signed in as: $EMAIL"
echo "  2. Complete any OAuth prompts in that browser window so"
echo "     Chrome does not pick a different Google profile."
echo "============================================================"
echo ""

# 1. Idempotently back up existing pre-workshop default ADC (never overwrite
#    an existing pre-workshop backup on repeat runs).
if [[ -f "$BACKUP_ADC" ]]; then
  HAD_DEFAULT_ADC="true"
  BACKUP_EXISTS="true"
  echo "[1/5] Keeping existing pre-workshop ADC backup at:"
  echo "      $BACKUP_ADC"
elif [[ -f "$DEFAULT_ADC" ]]; then
  HAD_DEFAULT_ADC="true"
  BACKUP_EXISTS="true"
  cp "$DEFAULT_ADC" "$BACKUP_ADC"
  chmod 600 "$BACKUP_ADC"
  echo "[1/5] Backed up existing laptop ADC to:"
  echo "      $BACKUP_ADC"
  echo "      Restore after the workshop with:"
  echo "      mv \"$BACKUP_ADC\" \"$DEFAULT_ADC\""
else
  echo "[1/5] No existing default ADC found (fresh setup)."
fi

# 2. Authenticate gcloud CLI and select workshop project.
echo "[2/5] Signing into gcloud CLI and setting project ($PROJECT_ID)..."
gcloud auth login "$EMAIL"
gcloud config set project "$PROJECT_ID"

# 3. Authenticate ADC with explicit Colab MCP scope and set quota project.
echo "[3/5] Signing into Application Default Credentials (with Colab scope)..."
gcloud auth application-default login --scopes="$SCOPES"
gcloud auth application-default set-quota-project "$PROJECT_ID"

# Optional --isolated mode: copy workshop ADC to a dedicated file and restore
# the original default ADC immediately.
ACTIVE_ADC="$DEFAULT_ADC"
if [[ "$ISOLATED" == "true" ]]; then
  cp "$DEFAULT_ADC" "$ISOLATED_ADC"
  chmod 600 "$ISOLATED_ADC"
  if [[ "$HAD_DEFAULT_ADC" == "true" && -f "$BACKUP_ADC" ]]; then
    cp "$BACKUP_ADC" "$DEFAULT_ADC"
    chmod 600 "$DEFAULT_ADC"
    echo "      Restored original default ADC immediately (--isolated mode)."
  else
    rm -f "$DEFAULT_ADC"
  fi
  ISOLATED_FINALIZED="true"
  export GOOGLE_APPLICATION_CREDENTIALS="$ISOLATED_ADC"
  ACTIVE_ADC="$ISOLATED_ADC"
  echo "      Isolated workshop ADC saved at: $ISOLATED_ADC"
  echo "      Note: Fully quit Antigravity Desktop first, then launch it from this"
  echo "      terminal after running:"
  echo "      export GOOGLE_APPLICATION_CREDENTIALS=\"$ISOLATED_ADC\""
  echo "      (Note: gcloud CLI active account/project still changed; see restore hint below.)"
fi

# 4. Idempotent API enablement (BigQuery, Colab, and Vertex AI for Desktop PAYG).
echo "[4/5] Ensuring required APIs are enabled..."
gcloud services enable "${REQUIRED_APIS[@]}" --project="$PROJECT_ID" --quiet

# 5. 4-point Green-Check verification.
echo "[5/5] Running 4-point Green-Check verification..."
CHECKS_OK="true"

# Check 1: Active gcloud account & project
ACTIVE_ACCOUNT="$(gcloud config get-value account 2>/dev/null || true)"
ACTIVE_PROJECT="$(gcloud config get-value project 2>/dev/null || true)"
if [[ "$ACTIVE_ACCOUNT" == "$EMAIL" && "$ACTIVE_PROJECT" == "$PROJECT_ID" ]]; then
  echo "  [1/4 GREEN] Active gcloud account ($ACTIVE_ACCOUNT) & project ($ACTIVE_PROJECT)"
else
  echo "  [1/4 RED]   Active gcloud mismatch (account='${ACTIVE_ACCOUNT:-none}', project='${ACTIVE_PROJECT:-none}'; expected '$EMAIL' / '$PROJECT_ID')"
  CHECKS_OK="false"
fi

# Check 2: Required APIs enabled (BigQuery, Colab, Vertex AI)
ENABLED_APIS="$(
  gcloud services list --enabled --project="$PROJECT_ID" \
    --filter="config.name:(bigquery.googleapis.com OR colaboratory.googleapis.com OR aiplatform.googleapis.com)" \
    --format="value(config.name)" 2>/dev/null || true
)"
MISSING_APIS=()
for api in "${REQUIRED_APIS[@]}"; do
  if ! printf '%s\n' "$ENABLED_APIS" | grep -qx "$api"; then
    MISSING_APIS+=("$api")
  fi
done
if [[ ${#MISSING_APIS[@]} -eq 0 ]]; then
  echo "  [2/4 GREEN] Required APIs enabled: bigquery, colaboratory, aiplatform"
else
  echo "  [2/4 RED]   Missing required API(s): ${MISSING_APIS[*]}"
  CHECKS_OK="false"
fi

# Check 3: ADC file, quota_project_id, and Colaboratory OAuth scope
ADC_QUOTA_OK="false"
if [[ -f "$ACTIVE_ADC" ]] && grep -Eq "\"quota_project_id\"[[:space:]]*:[[:space:]]*\"${PROJECT_ID}\"" "$ACTIVE_ADC"; then
  ADC_QUOTA_OK="true"
fi
ADC_SCOPE_STATUS="failed"
ADC_TOKEN="$(gcloud auth application-default print-access-token 2>/dev/null || true)"
if [[ -n "$ADC_TOKEN" ]]; then
  if command -v curl >/dev/null 2>&1; then
    TOKEN_INFO="$(printf 'access_token=%s' "$ADC_TOKEN" | curl -fsS --max-time 5 -X POST --data-binary @- "https://oauth2.googleapis.com/tokeninfo" 2>/dev/null || true)"
    if printf '%s' "$TOKEN_INFO" | grep -q "https://www.googleapis.com/auth/colaboratory"; then
      ADC_SCOPE_STATUS="ok"
    fi
  else
    ADC_SCOPE_STATUS="unverified_no_curl"
  fi
fi
if [[ "$ADC_QUOTA_OK" == "true" && "$ADC_SCOPE_STATUS" == "ok" ]]; then
  echo "  [3/4 GREEN] ADC verified with quota_project_id=$PROJECT_ID and colaboratory OAuth scope ($ACTIVE_ADC)"
elif [[ "$ADC_QUOTA_OK" == "true" && "$ADC_SCOPE_STATUS" == "unverified_no_curl" ]]; then
  echo "  [3/4 WARN]  ADC quota_project_id=$PROJECT_ID OK, but curl is not installed to verify colaboratory OAuth scope ($ACTIVE_ADC)"
else
  echo "  [3/4 RED]   ADC check failed (quota_ok=$ADC_QUOTA_OK, scope_status=$ADC_SCOPE_STATUS; file=$ACTIVE_ADC)"
  CHECKS_OK="false"
fi

# Check 4: Antigravity Desktop / CLI readiness
PLUGIN_DIR="${HOME}/.gemini/config/plugins/higher-ed-research"
if command -v agy >/dev/null 2>&1; then
  if [[ -d "$PLUGIN_DIR" ]]; then
    echo "  [4/4 GREEN] Antigravity CLI (agy) found and higher-ed-research plugin is installed"
  else
    echo "  [4/4 GREEN] Antigravity CLI (agy) found - run Step 3 (agy plugin install) next"
  fi
else
  echo "  [4/4 INFO]  agy CLI not on PATH - open Antigravity Desktop (or run scripts/setup.sh to install plugins)"
fi

echo ""
if [[ "$CHECKS_OK" == "true" ]]; then
  echo "ALL GREEN: Ready to open Antigravity Desktop and run /start-workshop."
  if [[ "$ISOLATED" == "false" && "$BACKUP_EXISTS" == "true" ]]; then
    echo "Reminder - restore your original laptop ADC after the workshop:"
    echo "  mv \"$BACKUP_ADC\" \"$DEFAULT_ADC\""
  fi
  if [[ -n "$PREV_ACCOUNT" && "$PREV_ACCOUNT" != "$EMAIL" ]]; then
    echo "Reminder - restore your previous gcloud account after the workshop:"
    echo "  gcloud config set account \"$PREV_ACCOUNT\""
  fi
  if [[ -n "$PREV_PROJECT" && "$PREV_PROJECT" != "$PROJECT_ID" ]]; then
    echo "Reminder - restore your previous gcloud project after the workshop:"
    echo "  gcloud config set project \"$PREV_PROJECT\""
  fi
else
  echo "SETUP INCOMPLETE: Review the [RED] check(s) above before starting Lab 02." >&2
  exit 1
fi
