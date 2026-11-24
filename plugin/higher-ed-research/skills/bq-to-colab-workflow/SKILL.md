---
name: bq-to-colab-workflow
description: >-
  End-to-end academic research workflow connecting BigQuery MCP (live schema
  discovery, read-only SQL cohort extraction) to Google Colab MCP
  (reproducible Python notebooks, statistical tests, publication-ready charts, and
  specialty science SDKs like AlphaGenome). Trigger on /bq-to-colab-workflow,
  "query BigQuery and analyze in Colab", or "extract a cohort and plot it".
license: Apache-2.0
---

# BigQuery to Colab Research Workflow (`/bq-to-colab-workflow`)

Guide researchers—both non-coders and computational scientists—from a research question to a verified BigQuery SQL query and an executed, reproducible Google Colab notebook.

> **RESEARCH INTEGRITY RULE:** Always verify column names against the live BigQuery schema, run read-only queries (`SELECT` only), and report exact outputs from BigQuery and Colab execution. Never fabricate column names, query results, or p-values.

Consult `./references/public_datasets_and_cost_rules.md` for dataset-specific gotchas (such as NOAA `9999.9` sentinels and denominator columns) and `./references/colab_and_alphagenome_guide.md` for Colab notebook structure and safe API-key handling.

---

## Phase 1: Schema Discovery & Read-Only Cohort Extraction (BigQuery MCP)

1. **Discover schemas live (never guess column names):**
   - Call BigQuery MCP metadata tools (`list_dataset_ids`, `list_table_ids`, `get_table_info`) to inspect the exact table name, column types, partitioning/clustering, and row count.
2. **Draft clean SQL & explain in plain English:**
   - Write Standard SQL (`SELECT` only—never `DROP`, `DELETE`, `UPDATE`, `TRUNCATE`).
   - Select only the columns needed (never `SELECT *` on wide public tables).
   - Apply explicit year/region/gene filters early.
   - Include a 2–3 sentence plain-English explanation of what the query measures so non-coders can verify the methodological choice.
3. **Execute Read-Only & Persist SQL (No Scan-Size Pause):**
   - Execute directly using the read-only query tool (`execute_sql_readonly` or equivalent)—do **not** pause or block on a workshop scan-size threshold.
   - Save the exact SQL to `queries/<track>_cohort.sql` with a header comment: dataset, table, UTC date, and plain-English description.
   - Report exact row counts and check for nulls or sentinel missing values.

---

## Phase 2: Reproducible Analysis & Visualization (Colab MCP)

> **MANDATORY CLOUD EXECUTION RULE:** You MUST execute the Python analysis on a remote Google Colab runtime via the **`colab` MCP server** (`list_runtimes` / `create_runtime` → `create_session` → `execute_code`). Do **NOT** run analysis via local `python3` or stop after writing an unexecuted `.ipynb` file. Report the Colab runtime ID and accelerator/type to confirm cloud execution. If a Colab MCP tool returns an error, report the exact error clearly instead of silently falling back to local Python.

Follow `./references/colab_and_alphagenome_guide.md` to run the analysis on Colab MCP and save the verified notebook to `notebooks/<track>_analysis.ipynb`:

1. **Provision & Execute on Colab MCP first:**
   - Call `list_runtimes` (reuse an active runtime if available, otherwise call `create_runtime`), open a kernel session with `create_session`, and execute each analysis block via `execute_code`.
   - Structure the analysis into 5 clear steps:
     - **Setup & Reproducibility** (explicit imports, `np.random.seed(42)`, Colab Secrets / env vars—never hardcoded keys)
     - **Data Quality & Descriptive Checks** (shape, missingness table, min/median/mean/max)
     - **Statistical Analysis or Specialty Model** (interpretable test/model with effect size + uncertainty, or `alphagenome` variant scoring for genomics)
     - **Publication-Ready Figure** (high-DPI `>= 150`, colorblind-safe Okabe-Ito or viridis palette, labeled axes with units, clean source caption)
     - **Verified Summary** (print exact numbers from the Colab execution)
2. **Save the Verified Local Notebook:**
   - Write the executed code and verified outputs into `notebooks/<track>_analysis.ipynb` with Markdown headers matching the 5 sections above.
   - Report **only** verified numbers printed by `execute_code` on the Colab runtime.
   - If the user is on the Genomics track without an `ALPHA_GENOME_API_KEY`, follow the graceful fallback in `./references/colab_and_alphagenome_guide.md` and label any sample data explicitly as synthetic/sample.
3. **Suggest Next Steps:**
   - Offer 2 concrete follow-up questions (one conceptual for non-coders, one technical stretch for coders) and remind them they can run `/methods-writeup` next.
