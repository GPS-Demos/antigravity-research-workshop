# Antigravity Research Workshop (Higher Education)

Hands-on, 90-minute Google Antigravity training for higher-education researchers across disciplines—combining **BigQuery MCP**, **Google Colab MCP**, and official **Google DeepMind Science Skills** (`google-deepmind/science-skills`, including **AlphaGenome**).

## Quick Start

1. Download [Google Antigravity](https://antigravity.google/download) and sign in with your Google account *(or open [Google Cloud Shell](https://shell.cloud.google.com) on a locked-down laptop and run `agy`)*.
2. Authenticate Google Cloud Application Default Credentials (for BigQuery MCP and Colab MCP):
   ```bash
   gcloud auth login YOUR_EMAIL \
     && gcloud config set project YOUR_PROJECT_ID \
     && gcloud auth application-default login \
     && gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   ```
3. Install both the workshop plugin and Google DeepMind's official `science` plugin in one line:
   ```bash
   agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research && agy plugin install https://github.com/google-deepmind/science-skills
   ```
4. Start a new Antigravity conversation and type `/start-workshop`.

## Where to Look in This Repo

| Folder | Who It's For | What's Inside |
| :--- | :--- | :--- |
| [`plugin/higher-ed-research/`](plugin/higher-ed-research/) | **Participants & Developers** | The Antigravity plugin (`plugin.json`, BigQuery + Colab `mcp_config.json`, standing rules, and `/start-workshop`, `/bq-to-colab-workflow`, `/methods-writeup` skills). |
| [`starter-project/`](starter-project/) | **Participants** | Plain-English briefs for all 4 discipline tracks (Genomics & AlphaGenome, Social Science, Climate, Public Health) and checkpoint fallback instructions. |
| [`landing-page/`](landing-page/) | **Workshop Hosting Only** | Static HTML/CSS/JS source for the workshop launchpad web page (participants don't need to edit or run this). |
| [`facilitator-guide/`](facilitator-guide/) | **Instructors** | 90-minute run-of-show, timing cues, and sandbox setup options. |
| [`scripts/`](scripts/) | **Optional Fallback** | Shell setup scripts (`setup.sh` / `setup.ps1`) if `agy plugin install` isn't available on PATH. |

## Preview the Workshop Page Locally (Instructors)

```bash
python3 -m http.server 8080 --directory landing-page
```

Then open `http://localhost:8080`.

## Disclaimer & License

This repository contains non-production workshop and example materials provided as-is under the [Apache License 2.0](LICENSE) (Copyright 2026 Google LLC).
