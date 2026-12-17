---
name: start-workshop
description: >-
  Initializes a clean, self-contained workspace for the Higher-Ed Research Antigravity
  Workshop and lets the researcher pick a discipline track (Genomics & AlphaGenome,
  Social Science, Climate, or Public Health). Trigger on /start-workshop, "start the
  workshop", "set up my research track", or "initialize workshop folders".
license: Apache-2.0
---

# Start Higher-Ed Research Workshop (`/start-workshop`)

Set up a clean, welcoming research workspace in the user's current folder (or a new `antigravity-research-workshop/` subfolder if the current directory is non-empty) so attendees never need to clone a repo or unzip files manually.

## Step 1: Ask Which Discipline Track to Use

If the user did not already name a track, ask them to choose one of the four tracks in `./references/tracks.md`:

1. **Genomics & AlphaGenome** — BigQuery `human_genome_variants` / `gnomAD` → Google DeepMind AlphaGenome regulatory & splicing scoring in Colab.
2. **Social Science** - BigQuery `census_bureau_acs` (US Census ACS) -> remote-work adoption, income, education, poverty & income inequality regression and county outliers in Colab.
3. **Climate** — BigQuery `noaa_gsod` → 30-year US summer extreme heat anomaly trends in Colab.
4. **Public Health** — BigQuery `cms_medicare` → state-level healthcare charge vs. payment variation in Colab.

## Step 2: Scaffold the Clean Workspace

Create these folders (do not overwrite existing user files without asking):

- `tracks/` — Write the chosen track brief (from `./references/tracks.md`) as `tracks/<track>.md`.
- `queries/` — Empty folder for verified BigQuery SQL queries.
- `notebooks/` — Empty folder for reproducible Google Colab notebooks (`.ipynb`).
- `reports/` — Empty folder for the final Methods & Data Provenance summary.
- `checkpoints/` — Write `checkpoints/README.md` with the synthetic-sample fallback instructions in case MCP authentication is unavailable during a live session.

## Step 3: Verify MCP Readiness (Non-Blocking)

1. Check whether the plugin's BigQuery (`bq`) and Colab (`colab`) MCP tools are visible in the current session.
2. If either MCP server is missing or reports an auth or scope error:
   - Remind the user to run the Google Cloud Setup command from the workshop page (enables `bigquery.googleapis.com`, `colaboratory.googleapis.com`, and `aiplatform.googleapis.com`, authenticates ADC with `--scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/colaboratory,https://www.googleapis.com/auth/userinfo.email,openid"`, and sets the quota project), then start a new conversation or restart Antigravity if tools still do not appear.
   - Mention that `checkpoints/README.md` provides a synthetic-sample fallback if they want to continue immediately.
3. Check whether official Google DeepMind `science` skills (e.g., `alphagenome-single-variant-analysis`, `clinvar-database`, `literature-search-openalex`) are available and note briefly that users who want a leaner setup outside Genomics can toggle `science` off anytime in **Customizations → Plugins**.

## Step 4: Hand Off to Lab 01

Summarize what was created in 3–4 short lines and offer the exact next prompt:

> *"Read `tracks/<track>.md` and propose a plain-English 4-step plan using BigQuery MCP and Colab MCP. Don't run anything yet."*
