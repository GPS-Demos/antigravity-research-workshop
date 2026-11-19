---
name: methods-writeup
description: >-
  Translates saved BigQuery SQL queries, executed Google Colab notebooks, and any
  Google DeepMind Science plugin lookups (AlphaGenome, ClinVar, OpenAlex, PubMed)
  into a verified, publication-style Methods and Data Provenance summary in
  reports/methods_summary.md. Trigger on /methods-writeup, "write the methods
  section", or "document my reproducibility checklist".
license: Apache-2.0
---

# Reproducible Methods & Data Provenance Write-Up (`/methods-writeup`)

Turn the actual artifacts produced in this session into a transparent, audit-ready Methods summary suitable for a lab notebook, grant appendix, or manuscript draft.

> **HUMAN-IN-THE-LOOP VERIFICATION GATE:** Every number, dataset table name, sample size (`N`), and statistical result written into `reports/methods_summary.md` must come directly from saved files in `queries/`, executed cell outputs in `notebooks/`, or tool outputs from this session. If an output was generated using the synthetic checkpoint/sample fallback, label it prominently as **Synthetic Workshop Sample (Not Real Results)**.

## Steps

1. **Inventory Session Artifacts (Read First):**
   - Read all `.sql` files in `queries/`.
   - Read all `.ipynb` files in `notebooks/` (inspecting both code and executed outputs).
   - Note any `google-deepmind/science-skills` tools invoked (e.g., AlphaGenome, ClinVar, Ensembl, OpenAlex, PubMed).
2. **Draft `reports/methods_summary.md` with these sections:**
   - **1. Research Question & Study Design**
   - **2. Data Sources & Provenance** — exact BigQuery `project.dataset.table`, reference build or vintage year, UTC access date, inclusion/exclusion filters, sentinel missing-value handling, and verified final sample size (`N`).
   - **3. Computational & Analytical Pipeline** — SQL aggregation summary, Colab runtime Python libraries, random seed, statistical tests/models (with exact parameters), and specialty model SDKs (e.g., `alphagenome`).
   - **4. Verified Results Summary** — exact observed numbers from executed notebook outputs only.
   - **5. Limitations, Bias & Governance Notes** — missingness, observational vs. causal caveats, and institutional IRB/HIPAA/data-governance considerations if extending to non-public data.
   - **6. Reproducibility Checklist** — relative paths to `queries/` and `notebooks/`, plus names (never values) of any required secrets (e.g., `ALPHA_GENOME_API_KEY`, `GCP_PROJECT_ID`).
3. **Discipline-Aware Polish:**
   - Genomics: note reference genome build (`GRCh37`/`GRCh38`) and variant notation.
   - Social Science: note geographic unit (county) and ecological-fallacy / observational caveats.
   - Climate: note baseline window, temperature units, and station-coverage filtering.
   - Public Health: note STROBE observational reporting considerations and charge-vs-payment definitions.
