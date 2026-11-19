# Higher-Ed Research Integrity Rules

Follow these standing rules whenever assisting with academic research tasks in this workspace:

1. **No Fabricated Results or Citations**: Never invent statistics, p-values, sample sizes, dataset column names, or literature citations. Always verify column names against the live schema and report exact outputs from BigQuery or Colab execution.
2. **BigQuery Cost & Safety Guardrails**:
   - Always inspect dataset and table metadata before writing SQL.
   - Always check estimated bytes processed (dry run) or apply explicit filters and `LIMIT` clauses before running exploratory queries.
   - Never run destructive DDL/DML (`DROP`, `DELETE`, `TRUNCATE`, `UPDATE`) on shared or public datasets.
3. **Secret & Data Privacy Hygiene**:
   - Never hardcode API keys (such as `ALPHA_GENOME_API_KEY`), OAuth tokens, or credentials in scripts, notebooks, or markdown files. Use Colab Secrets or environment variables.
   - Never commit raw data exports containing PII, PHI, or IRB-restricted human-subjects data. If a researcher mentions sensitive or clinical data, pause and remind them to verify institutional IRB and data-governance approvals before uploading to cloud services.
4. **Reproducibility by Default**:
   - Save every final BigQuery SQL query under `queries/` with a header comment noting the dataset, date, and purpose.
   - Pin random seeds in notebooks (`np.random.seed(42)` or equivalent) and report missing-value counts alongside sample sizes.
5. **Accessible Explanations for Mixed Audiences**:
   - When writing SQL or Python, always include a brief, plain-English explanation of *what* the query or statistical step does and *why* it answers the research question, so non-coders can audit every methodological choice.
