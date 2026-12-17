# Track 2: Social Science & Public Policy (US Census ACS + Colab)

## Research Question
*Across US counties, how strongly do remote-work adoption, median household income, and bachelor's degree attainment correlate, and which counties are the sharpest positive or negative outliers?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.census_bureau_acs` (American Community Survey 5-Year County Estimates, e.g., `county_2020_5yr` or latest available year; verified columns include `worked_at_home`, `workers_16_and_over`, `median_income`, `bachelors_degree`, `poverty`, and `gini_index`)
- **Optional Science Plugin:** Google DeepMind **Scientific Literature** skill (OpenAlex) to find 2-3 recent peer-reviewed papers on remote work and regional economic mobility
- **Compute Runtime:** Google Colab MCP (descriptive stats, OLS regression, residual outlier analysis, and publication-ready scatter/residual plots)

## Guided Prompts (Zero Coding Required)

1. **Plan (Lab 01):**
   > *"Read `tracks/social-science.md` and walk me through a plain-English 4-step plan to analyze US county remote-work rates, income, education, and poverty using BigQuery and Colab. Don't run anything yet."*
2. **Query (Lab 02):**
   > *"Use `/bq-to-colab-workflow` to check the latest county table in `bigquery-public-data.census_bureau_acs` and pull county `geo_id`, total population, median household income, bachelor's degree rate, remote-work rate, and poverty rate. Explain the SQL in plain English and save it to `queries/social_science_acs.sql`."*
3. **Analyze & Plot in Colab (Lab 03):**
   > *"Now let's analyze our county data from `queries/social_science_acs.sql` in a Colab notebook and save it to `notebooks/social_science_analysis.ipynb`. Check for missing values, run a simple regression predicting remote-work rates from income and education, flag the top 10 positive and negative outlier counties, and plot a scatter chart saved to `reports/social_science_figure.png`."*
4. **Document & Teach (Lab 04):**
   > *"Use `/methods-writeup` to draft `reports/methods_summary.md` from our SQL and notebook, including non-causal and ecological-fallacy caveats. Then create a custom skill at `.agents/skills/my-lab-standards/SKILL.md` that formats regression tables in APA 7th edition style and checks for IRB approval before using non-public survey data."*

## Stretch Challenge (Quantitative Social Scientists)
- Compare urban vs. rural (population-density or population-size strata) slopes with an interaction term and heteroskedasticity-robust standard errors (`HC3` in `statsmodels`).
- Use the **Scientific Literature** (OpenAlex) skill to pull 3 recent citations on remote work and regional economic mobility and append a formatted References section to `reports/methods_summary.md`.
