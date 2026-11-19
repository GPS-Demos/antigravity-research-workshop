# Track 3: Climate & Environmental Science (NOAA Weather + Colab)

## Research Question
*How have summer maximum temperatures and extreme heat days shifted across US weather stations over the past 30 years, and which regions show the steepest warming trends?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.noaa_gsod` (Global Surface Summary of the Day)
- **Compute Runtime:** Google Colab MCP (time-series trend estimation, Mann-Kendall / linear slope tests, and multi-panel regional anomaly charts)

## Guided Prompts (Zero Coding Required)

1. **Plan & Explore (Antigravity Core):**
   > *"Read `tracks/climate-science.md`. Propose a plain-English 4-step plan to analyze 30-year summer heat trends using BigQuery MCP and Colab MCP."*
2. **Extract Station Time Series (BigQuery MCP):**
   > *"Using BigQuery MCP, inspect `bigquery-public-data.noaa_gsod` tables and `stations` metadata. Check query cost with a dry run first (be sure to filter years and US stations carefully, and watch for NOAA sentinel missing values like `9999.9`). Aggregate summer (June–August) average and max temperatures by state and year for the last 30 years, and save the SQL to `queries/climate_noaa_summer.sql`."*
3. **Model Trends & Plot (Colab MCP):**
   > *"Create and run a Colab notebook in `notebooks/climate_trends.ipynb` that computes 30-year warming slopes per state/region relative to a 1995–2004 baseline, runs statistical significance checks, and creates a publication-ready regional temperature anomaly chart."*
4. **Methods Summary:**
   > *"Use `methods-writeup` to generate `reports/methods_summary.md` documenting station filtering, missing-value (`9999.9`) handling, baseline window, and limitations."*

## Stretch Challenge (Computational Climate Researchers)
- Compute the 95th-percentile extreme heat day count per decade and test whether variance (extremes) is rising faster than the mean.
