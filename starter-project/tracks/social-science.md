# Track 2: Social Science & Public Policy (US Census ACS + Colab)

## Research Question
*Across US counties, how strongly do remote-work adoption, median household income, and bachelor's degree attainment correlate, and which counties are the sharpest positive or negative outliers?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.census_bureau_acs` (American Community Survey 5-Year County Estimates, e.g., `county_2020_5yr` or latest available year; verified columns include `worked_at_home`, `workers_16_and_over`, `median_income`, `bachelors_degree`, `poverty`, and `gini_index`)
- **Optional Science Plugin:** Google DeepMind **Scientific Literature** skill (OpenAlex) to find 2-3 recent peer-reviewed papers on remote work and regional economic mobility
- **Compute Runtime:** Google Colab MCP (descriptive stats, OLS regression, residual outlier analysis, and publication-ready scatter/residual plots)

## Guided Prompts (Zero Coding Required)

1. **Plan & Explore (Antigravity Core):**
   > *"Read `tracks/social-science.md`. Propose a plain-English 4-step plan to answer this research question using BigQuery MCP and Colab MCP."*
2. **Extract County Cohort (BigQuery MCP):**
   > *"Using BigQuery MCP, list the available county-level tables in `bigquery-public-data.census_bureau_acs` and inspect the latest table's schema. Pull county FIPS (`geo_id`), total population, `median_income`, `bachelors_degree` counts (with its denominator), remote-work adoption (`worked_at_home / workers_16_and_over`), `poverty`, and `gini_index`. Compute clean percentages with `SAFE_DIVIDE`, explain the SQL in plain English, and save it to `queries/social_science_acs.sql`."*
3. **Analyze & Visualize (Colab MCP):**
   > *"Create and run a Colab notebook in `notebooks/social_science_analysis.ipynb` that loads this county dataset, checks missing values, fits an interpretable regression predicting remote-work adoption from income, education, poverty, and income inequality (`gini_index`), identifies the top 10 positive and negative outlier counties, and produces a colorblind-safe, publication-ready chart."*
4. **Methods Summary:**
   > *"Use `methods-writeup` to generate `reports/methods_summary.md` including ACS dataset provenance, regression assumptions, and observational (non-causal) caveats."*

## Stretch Challenge (Quantitative Social Scientists)
- Compare urban vs. rural (population-density or population-size strata) slopes with an interaction term and heteroskedasticity-robust standard errors (`HC3` in `statsmodels`).
- Use the **Scientific Literature** (OpenAlex) skill to pull 3 recent citations on remote work and regional economic mobility and append a formatted References section to `reports/methods_summary.md`.
