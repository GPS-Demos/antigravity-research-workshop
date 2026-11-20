---
name: bq-to-colab-workflow
description: >-
  End-to-end academic research workflow connecting BigQuery MCP (schema discovery,
  dry-run cost checks, read-only SQL cohort extraction) to Google Colab MCP
  (reproducible Python notebooks, statistical tests, publication-ready charts, and
  specialty science SDKs like AlphaGenome). Trigger on /bq-to-colab-workflow,
  "query BigQuery and analyze in Colab", or "extract a cohort and plot it".
license: Apache-2.0
---

# BigQuery to Colab Research Workflow (`/bq-to-colab-workflow`)

Guide researchers—both non-coders and computational scientists—from a research question to a cost-checked BigQuery SQL query and an executed, reproducible Google Colab notebook.

> **HUMAN-IN-THE-LOOP RESEARCH GATE:** Before running any full BigQuery query or statistical model, pause to show the researcher (1) the plain-English data definition and filters, and (2) the dry-run bytes-scanned estimate. Never fabricate column names, query results, or p-values.

Consult `./references/public_datasets_and_cost_rules.md` for dataset-specific gotchas (such as NOAA `9999.9` sentinels and BigQuery Sandbox limits) and `./references/colab_and_alphagenome_guide.md` for Colab notebook structure and safe API-key handling.

---

## Phase 1: Schema Discovery & Cost-Safe Cohort Extraction (BigQuery MCP)

1. **Discover schemas live (never guess column names):**
   - Call BigQuery MCP metadata tools (`list_dataset_ids`, `list_table_ids`, `get_table_info`) to inspect the exact table name, column types, partitioning/clustering, and row count.
2. **Draft & explain SQL in plain English:**
   - Write Standard SQL (`SELECT` only—never `DROP`, `DELETE`, `UPDATE`, `TRUNCATE`).
   - Select only the columns needed (never `SELECT *` on wide public tables).
   - Apply explicit year/region/gene filters early.
   - Before executing, give a 2–3 sentence plain-English explanation of what the query measures so non-coders can verify the methodological choice.
3. **Mandatory Dry-Run Cost Check:**
   - Run a dry-run / bytes-scanned check first (see `./references/public_datasets_and_cost_rules.md`).
   - Report the estimated bytes scanned (`MB` or `GB`). If the estimate exceeds **2 GB** for a workshop query, tighten filters or ask the user for explicit approval before executing.
4. **Execute Read-Only & Persist SQL:**
   - Execute using the read-only query tool (`execute_sql_readonly` or equivalent).
   - Save the exact SQL to `queries/<track>_cohort.sql` with a header comment: dataset, table, UTC date, dry-run size, and plain-English description.
   - Report exact row counts and check for nulls or sentinel missing values.

---

## Phase 2: Reproducible Analysis & Visualization (Colab MCP)

Follow `./references/colab_and_alphagenome_guide.md` to build and run `notebooks/<track>_analysis.ipynb`:

1. **Structure every notebook into 5 clear Markdown-headed sections:**
   - **Title & Provenance** (research question, exact BigQuery table, pull date, `N`)
   - **1. Setup & Reproducibility** (explicit imports, `np.random.seed(42)`, Colab Secrets for API keys—never hardcoded)
   - **2. Data Quality & Descriptive Checks** (shape, missingness table, min/median/mean/max)
   - **3. Statistical Analysis or Specialty Model** (interpretable test/model with effect size + uncertainty, or `alphagenome` variant scoring for genomics)
   - **4. Publication-Ready Figure** (high-DPI `>= 150`, colorblind-safe Okabe-Ito or viridis palette, labeled axes with units, clean source caption)
2. **Execute on Colab MCP & Verify:**
   - Provision or reuse a Colab runtime (`list_runtimes` / `create_runtime`), open a session (`create_session`), and run the analysis code via `execute_code` on the Colab MCP server.
   - Save the verified code and outputs into a clean `.ipynb` file at `notebooks/<track>_analysis.ipynb` so the notebook is reproducible in the workspace.
   - Report **only** verified numbers printed by `execute_code`.
   - If the user is on the Genomics track without an `ALPHA_GENOME_API_KEY`, follow the graceful fallback in `./references/colab_and_alphagenome_guide.md` and label any sample data explicitly as synthetic/sample.
3. **Suggest Next Steps:**
   - Offer 2 concrete follow-up questions (one conceptual for non-coders, one technical stretch for coders) and remind them they can run `/methods-writeup` next.
