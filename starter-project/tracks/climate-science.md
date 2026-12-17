# Track 3: Climate & Environmental Science (NOAA Weather + Colab)

## Research Question
*How have summer maximum temperatures and extreme heat days shifted across US weather stations over the past 30 years, and which regions show the steepest warming trends?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.noaa_gsod` (Global Surface Summary of the Day)
- **Compute Runtime:** Google Colab MCP (time-series trend estimation, Mann-Kendall / linear slope tests, and multi-panel regional anomaly charts)

## Guided Prompts (Zero Coding Required)

1. **Plan (Lab 01):**
   > *"Read `tracks/climate-science.md` and walk me through a plain-English 4-step plan to analyze 30-year US summer heat trends using BigQuery and Colab. Don't run anything yet."*
2. **Query (Lab 02):**
   > *"Use `/bq-to-colab-workflow` to check `bigquery-public-data.noaa_gsod` and its stations table. Pull US stations over the last 30 years, filter out the `9999.9` missing-value codes, and calculate summer (June-August) average and max temperatures by state and year. Explain the SQL in plain English and save it to `queries/climate_noaa_summer.sql`."*
3. **Analyze & Plot in Colab (Lab 03):**
   > *"Now let's analyze our summer data from `queries/climate_noaa_summer.sql` in a Colab notebook and save it to `notebooks/climate_trends.ipynb`. Compute 30-year warming slopes by region against a 1995-2004 baseline, check statistical significance, and plot the regional temperature trends (save the chart to `reports/climate_figure.png`)."*
4. **Document & Teach (Lab 04):**
   > *"Use `/methods-writeup` to draft `reports/methods_summary.md` from our SQL and notebook. Then create a custom skill at `.agents/skills/my-lab-standards/SKILL.md` that always reports temperatures in Celsius, checks for missing-value codes, and uses colorblind-safe colormaps."*

## Stretch Challenge (Computational Climate Researchers)
- Compute the 95th-percentile extreme heat day count per decade and test whether variance (extremes) is rising faster than the mean.
