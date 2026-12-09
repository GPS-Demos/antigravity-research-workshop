# Higher-Ed Research Kit (`higher-ed-research`)

An Antigravity plugin for higher-education researchers across disciplines. It pairs with Google DeepMind's official `science` plugin (`google-deepmind/science-skills`, 40 skills—required for the Genomics & AlphaGenome track) via a single two-plugin install command:

```bash
agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research && agy plugin install https://github.com/google-deepmind/science-skills
```

> **Want a leaner setup?** If you aren't using the Genomics track and prefer fewer installed skills, open **Customizations → Plugins → `science`** in Antigravity to toggle it off (or uninstall it) anytime—changes take effect live without restarting.

## Authentication Prerequisites

1. **Sign in to Antigravity** (Desktop app or `agy` CLI) and open a clean empty folder.
2. **Enable BigQuery, Colab & Vertex AI APIs and authenticate Google Cloud ADC** (including the `colaboratory` OAuth scope so Colab MCP and Antigravity Desktop Pay As You Go work on the first try):
   ```bash
   gcloud auth login YOUR_EMAIL \
     && gcloud config set project YOUR_PROJECT_ID \
     && gcloud services enable bigquery.googleapis.com colaboratory.googleapis.com aiplatform.googleapis.com \
     && gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid" \
     && gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   ```

## What's Included

- **MCP Servers** (`mcp_config.json`, installs enabled using Google Application Default Credentials):
  - `bq` (`https://bigquery.googleapis.com/mcp`, read-only discovery & query tools)
  - `colab` (`https://colaboratory.googleapis.com/mcp`, runtime/session/code execution tools)
- **Skills**:
  - `/start-workshop` — Scaffolds a clean local workspace (`queries/`, `notebooks/`, `reports/`, `checkpoints/`) and writes your chosen discipline track brief (Genomics & AlphaGenome, Social Science, Climate, or Public Health).
  - `/bq-to-colab-workflow` — Live schema discovery → clean read-only SQL → reproducible Google Colab notebook, statistical checks, and publication-ready visualization (with AlphaGenome + Colab Secrets guidance).
  - `/methods-writeup` — Generates a transparent, reproducible Methods & Data Provenance summary in `reports/methods_summary.md`.
- **Standing Rules (`rules/AGENTS.md`)**: Research integrity, no fabricated stats or citations, schema-first read-only BigQuery hygiene, secret hygiene, and IRB/PHI reminders.

## License

Apache License 2.0 — Copyright 2026 Google LLC.
