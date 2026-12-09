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

set -euo pipefail

# Optional shell fallback for environments without `agy plugin install` on PATH.
# Preferred install command:
#   agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research \
#     && agy plugin install https://github.com/google-deepmind/science-skills

TRACK="social-science"
GCP_PROJECT_ID="${GCP_PROJECT_ID:-}"
TARGET_DIR="${HOME}/antigravity-research-workshop"
REPO_URL="${WORKSHOP_REPO_URL:-https://github.com/GPS-Demos/antigravity-research-workshop.git}"
SKIP_SCIENCE_SKILLS="false"

for arg in "$@"; do
  case "$arg" in
    --track=*) TRACK="${arg#*=}" ;;
    --project=*) GCP_PROJECT_ID="${arg#*=}" ;;
    --dir=*) TARGET_DIR="${arg#*=}" ;;
    --repo=*) REPO_URL="${arg#*=}" ;;
    --skip-science-skills) SKIP_SCIENCE_SKILLS="true" ;;
    -h|--help)
      echo "Usage: setup.sh [--track=genomics|social-science|climate|public-health] [--project=GCP_PROJECT_ID] [--dir=PATH] [--repo=GIT_URL]"
      exit 0
      ;;
  esac
done

case "$TRACK" in
  genomics) TRACK_FILE="genomics-alphagenome.md" ;;
  social-science) TRACK_FILE="social-science.md" ;;
  climate) TRACK_FILE="climate-science.md" ;;
  public-health) TRACK_FILE="public-health.md" ;;
  *)
    echo "Unknown track '$TRACK'. Valid options: genomics, social-science, climate, public-health"
    exit 1
    ;;
esac

SCRIPT_DIR=""
if [[ -n "${BASH_SOURCE[0]:-}" && -f "${BASH_SOURCE[0]}" ]]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
fi

TMP_CLONE=""
cleanup() {
  if [[ -n "$TMP_CLONE" && -d "$TMP_CLONE" ]]; then
    rm -rf "$TMP_CLONE"
  fi
}
trap cleanup EXIT

if [[ "$REPO_URL" != https://* ]]; then
  echo "Error: Repository URL must start with https://"
  exit 1
fi

if [[ -n "$SCRIPT_DIR" && -d "$SCRIPT_DIR/starter-project" && -d "$SCRIPT_DIR/plugin/higher-ed-research" ]]; then
  SRC_ROOT="$SCRIPT_DIR"
else
  if ! command -v git >/dev/null 2>&1; then
    echo "Error: git is required to download the workshop starter files."
    exit 1
  fi
  TMP_CLONE="$(mktemp -d)"
  git clone --depth 1 -- "$REPO_URL" "$TMP_CLONE"
  SRC_ROOT="$TMP_CLONE"
fi

echo "[1/3] Setting up starter workspace at $TARGET_DIR ..."
mkdir -p "$TARGET_DIR"
cp -R "$SRC_ROOT/starter-project/." "$TARGET_DIR/"

PLUGIN_DEST="${HOME}/.gemini/config/plugins/higher-ed-research"
echo "[2/3] Installing higher-ed-research plugin to $PLUGIN_DEST ..."
mkdir -p "$(dirname "$PLUGIN_DEST")"
rm -rf "$PLUGIN_DEST"
cp -R "$SRC_ROOT/plugin/higher-ed-research" "$PLUGIN_DEST"

if [[ -n "$GCP_PROJECT_ID" ]]; then
  echo "      Note: BigQuery, Colab & Vertex AI use Google Cloud ADC. Run:"
  echo "      gcloud config set project \"$GCP_PROJECT_ID\" && gcloud services enable bigquery.googleapis.com colaboratory.googleapis.com aiplatform.googleapis.com && gcloud auth application-default set-quota-project \"$GCP_PROJECT_ID\""
fi

if [[ "$SKIP_SCIENCE_SKILLS" == "false" ]]; then
  echo "[3/3] Installing official Google DeepMind science plugin ..."
  if command -v agy >/dev/null 2>&1; then
    agy plugin install https://github.com/google-deepmind/science-skills || true
  elif command -v npx >/dev/null 2>&1; then
    (cd "$TARGET_DIR" && npx --yes skills add google-deepmind/science-skills/) || true
  else
    echo "      Open Customizations -> Build with Google -> Science -> Add inside Antigravity."
  fi
fi

echo "Done. Open $TARGET_DIR in Antigravity and run /start-workshop (selected brief: tracks/$TRACK_FILE)."
