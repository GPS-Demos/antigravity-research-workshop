# Antigravity Research Workshop (Higher Education)

Hands-on, 90-minute Google Antigravity training for higher-education researchers across disciplines—combining **BigQuery MCP**, **Google Colab MCP**, and official **Google DeepMind Science Skills** (`google-deepmind/science-skills`, including **AlphaGenome**).

## Quick Start

1. Download [Google Antigravity](https://antigravity.google/download), sign in with your Google account, and open a clean empty folder *(or open [Google Cloud Shell](https://shell.cloud.google.com) on a locked-down laptop and run `agy`)*.
2. Enable the BigQuery & Colab APIs and authenticate Google Cloud Application Default Credentials (including the `colaboratory` OAuth scope so Colab MCP works on the first try):
   ```bash
   gcloud auth login YOUR_EMAIL \
     && gcloud config set project YOUR_PROJECT_ID \
     && gcloud services enable bigquery.googleapis.com colaboratory.googleapis.com \
     && gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid" \
     && gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   ```
3. Install both the workshop plugin and Google DeepMind's official `science` plugin (40 skills, required for Genomics) in one line:
   ```bash
   agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research && agy plugin install https://github.com/google-deepmind/science-skills
   ```
   > **Prefer fewer skills outside Genomics?** Open **Customizations → Plugins → `science`** in Antigravity to toggle it off (or uninstall it) anytime—changes take effect live without restarting.
4. Start a new Antigravity conversation (or restart Antigravity if the BigQuery/Colab MCP tools don't appear yet) and run `/start-workshop track=<genomics|social-science|climate|public-health>`.

## Where to Look in This Repo

| Folder | Who It's For | What's Inside |
| :--- | :--- | :--- |
| [`plugin/higher-ed-research/`](plugin/higher-ed-research/) | **Participants & Developers** | The Antigravity plugin (`plugin.json`, BigQuery + Colab `mcp_config.json`, standing rules, and `/start-workshop`, `/bq-to-colab-workflow`, `/methods-writeup` skills). |
| [`starter-project/`](starter-project/) | **Participants** | Plain-English briefs for all 4 discipline tracks (Genomics & AlphaGenome, Social Science, Climate, Public Health) and checkpoint fallback instructions. |
| [`docs/`](docs/) | **Workshop Hosting Only** | Static HTML/CSS/JS source for the workshop launchpad web page (GitHub Pages–ready from `main` / `/docs`; participants don't need to edit or run this). |
| [`facilitator-guide/`](facilitator-guide/) | **Instructors** | 90-minute run-of-show, timing cues, and sandbox setup options. |
| [`scripts/`](scripts/) | **Optional Fallback** | Shell setup scripts (`setup.sh` / `setup.ps1`) if `agy plugin install` isn't available on PATH. |

## Preview the Workshop Page Locally (Instructors)

```bash
python3 -m http.server 8080 --directory docs
```

Then open `http://localhost:8080`.

## Disclaimer, Terms & License

- **Demonstration Purposes Only:** This repository contains example and workshop code provided for demonstration purposes only and is not an officially supported Google product. It is provided "as-is" without warranty or support commitment.
- **Google Cloud Terms:** Use of Google Cloud services (including BigQuery and Google Colab) and Google Antigravity is subject to the [Google Cloud Terms of Service](https://cloud.google.com/terms) and applicable product terms.
- **Vulnerability Reporting:** This repository is not eligible for the Google Open Source Vulnerability Rewards Program (VRP); please report any issues via GitHub Issues.
- **License:** Licensed under the [Apache License 2.0](LICENSE) (Copyright 2026 Google LLC).
