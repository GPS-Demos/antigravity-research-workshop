# Antigravity Research Workshop (Higher Education)

Hands-on, 90-minute **Google Antigravity** workshop for higher-education researchers across disciplines. Antigravity is Google's agentic science workbench, bringing together an agentic coding harness, the latest Gemini and third-party models, and bespoke science-specific tooling to reduce researchers' time to insights. Through **Model Context Protocol (MCP)** tools - an open standard connecting AI assistants to data, tools, and software - you will connect **BigQuery** and **Google Colab** alongside official **Google DeepMind Science Skills** (`google-deepmind/science-skills`, including **AlphaGenome**) and build a repeatable 4-step workflow (**Plan**, **Query**, **Analyze & Plot**, **Document & Teach**) you can bring back to your lab.

## Quick Start

1. Download [Google Antigravity](https://antigravity.google/download), sign in with your Google account, and open a clean empty folder *(or open [Google Cloud Shell](https://shell.cloud.google.com) on a locked-down laptop and run `agy`)*.
2. Enable the BigQuery, Colab, and Vertex AI APIs and authenticate Google Cloud Application Default Credentials (including the `colaboratory` OAuth scope so Colab MCP and Antigravity Desktop Pay As You Go work on the first try):
   ```bash
   gcloud auth login YOUR_EMAIL \
     && gcloud config set project YOUR_PROJECT_ID \
     && gcloud services enable bigquery.googleapis.com colaboratory.googleapis.com aiplatform.googleapis.com \
     && gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid" \
     && gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   ```
   > **Already have an existing Google Cloud setup on your laptop (or on Windows PowerShell 5.1)?** Run [`scripts/workshop-auth-check.sh`](scripts/workshop-auth-check.sh) (macOS/Linux) or [`scripts/workshop-auth-check.ps1`](scripts/workshop-auth-check.ps1) (Windows PowerShell 5.1+) to automatically back up your existing ADC file (or use `--isolated` / `-Isolated` mode with `GOOGLE_APPLICATION_CREDENTIALS`), enable all three APIs, and run a 4-point readiness check. On Windows PowerShell, first allow scripts in the current window with `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` before running `.\scripts\workshop-auth-check.ps1`.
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
| [`scripts/`](scripts/) | **Auth Check & Fallback** | Attendee auth/ADC-safety/4-point readiness scripts (`workshop-auth-check.sh` / `workshop-auth-check.ps1`) and shell fallback scripts (`setup.sh` / `setup.ps1`) if `agy plugin install` isn't available on PATH. |

## Preview the Workshop Page Locally (Instructors)

```bash
python3 -m http.server 8080 --directory docs
```

Then open `http://localhost:8080`.

## Disclaimer, Terms & License

- **Demonstration Purposes Only:** This repository contains example and workshop code provided for demonstration purposes only and is not an officially supported Google product. It is provided "as-is" without warranty or support commitment.
- **Google Cloud Terms:** Use of Google Cloud services (including BigQuery and Google Colab) and Google Antigravity is subject to the [Google Cloud Terms of Service](https://cloud.google.com/terms) and applicable product terms.
- **Vulnerability Reporting:** This repository is not eligible for the Google Open Source Vulnerability Rewards Program (VRP); please report any issues via GitHub Issues.
- **License:** Licensed under the [Apache License 2.0](LICENSE) (Copyright 2026 Google LLC). Self-hosted webfonts in `docs/third_party/` (`Google Sans Flex` and `Google Sans Code`) are licensed under the SIL Open Font License 1.1 (see [`NOTICE`](NOTICE), [`docs/third_party/google-sans-flex/LICENSE`](docs/third_party/google-sans-flex/LICENSE), and [`docs/third_party/google-sans-code/LICENSE`](docs/third_party/google-sans-code/LICENSE)).
