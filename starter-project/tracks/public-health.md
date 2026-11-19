# Track 4: Public Health & Medicine (CDC / CMS Public Data + Colab)

## Research Question
*How do state-level healthcare utilization and average Medicare inpatient charges/payments vary across common diagnostic procedures—and how much of that gap persists after comparing regions?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.cms_medicare` (Inpatient Charges by DRG) or `bigquery-public-data.sdoh_cdc_wonder_natality`
- **Optional Science Plugin:** Google DeepMind **Scientific Literature** skill (PubMed / OpenAlex) to contextualize geographic healthcare variation
- **Compute Runtime:** Google Colab MCP (distribution checks, regional variance decomposition, and publication-ready comparison charts)

## Guided Prompts (Zero Coding Required)

1. **Plan & Explore (Antigravity Core):**
   > *"Read `tracks/public-health.md`. Propose a plain-English 4-step plan to examine state-level healthcare cost and utilization variation using BigQuery MCP and Colab MCP."*
2. **Extract Public Health Cohort (BigQuery MCP):**
   > *"Using BigQuery MCP, inspect the tables in `bigquery-public-data.cms_medicare`. Check query cost with a dry run, then pull state-level total discharges, average covered charges, and average total Medicare payments for the top 5 most common DRG procedures. Explain the SQL in plain English and save it to `queries/public_health_cms.sql`."*
3. **Analyze & Visualize (Colab MCP):**
   > *"Create and run a Colab notebook in `notebooks/public_health_analysis.ipynb` that computes the ratio of covered charges to actual Medicare payments by state, runs a regional comparison test, and produces a clean, publication-ready dot plot or boxplot with clear units and annotations."*
4. **Methods Summary:**
   > *"Use `methods-writeup` to generate `reports/methods_summary.md` documenting CMS table provenance, aggregation logic, and public-data limitations."*

## Stretch Challenge (Health Services Researchers)
- Join state-level results with `bigquery-public-data.census_bureau_acs` median income or uninsured rates to explore socioeconomic correlates of regional Medicare payment variation.
