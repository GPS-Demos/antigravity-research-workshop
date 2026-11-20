# Higher-Ed Research Kit (`higher-ed-research`)

An Antigravity plugin for higher-education researchers across disciplines. It pairs with Google DeepMind's official `science` plugin (`google-deepmind/science-skills`) via a single two-plugin install command:

```bash
agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research && agy plugin install https://github.com/google-deepmind/science-skills
```

## Authentication Prerequisites

1. **Sign in to Antigravity** (Desktop app or `agy` CLI).
2. **Authenticate Google Cloud ADC** so BigQuery MCP and Colab MCP can route queries to your workshop or BigQuery Sandbox project:
   ```bash
   gcloud auth login YOUR_EMAIL && gcloud config set project YOUR_PROJECT_ID && gcloud auth application-default login && gcloud auth application-default set-quota-project YOUR_PROJECT_ID
   ```

## What's Included

- **MCP Servers** (`mcp_config.json`, installs enabled using Google Application Default Credentials):
  - `bq` (`https://bigquery.googleapis.com/mcp`, read-only discovery & query tools)
  - `colab` (`https://colaboratory.googleapis.com/mcp`, runtime/session/code execution tools)
- **Skills**:
  - `/start-workshop` — Scaffolds a clean local workspace (`queries/`, `notebooks/`, `reports/`, `checkpoints/`) and writes your chosen discipline track brief (Genomics & AlphaGenome, Social Science, Climate, or Public Health).
  - `/bq-to-colab-workflow` — Schema discovery → BigQuery dry-run cost check → plain-English SQL → reproducible Google Colab notebook, statistical checks, and publication-ready visualization (with AlphaGenome + Colab Secrets guidance).
  - `/methods-writeup` — Generates a transparent, reproducible Methods & Data Provenance summary in `reports/methods_summary.md`.
- **Standing Rules (`rules/AGENTS.md`)**: Research integrity, no fabricated stats or citations, BigQuery dry-run guardrails, secret hygiene, and IRB/PHI reminders.

## License

Apache License 2.0 — Copyright 2026 Google LLC.
