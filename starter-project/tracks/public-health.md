# Track 4: Public Health & Medicine (CDC / CMS Public Data + Colab)

## Research Question
*How do state-level healthcare utilization and average Medicare inpatient charges/payments vary across common diagnostic procedures - and how much of that gap persists after comparing regions?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.cms_medicare` (Inpatient Charges by DRG) or `bigquery-public-data.sdoh_cdc_wonder_natality`
- **Optional Science Plugin:** Google DeepMind **Scientific Literature** skill (PubMed / OpenAlex) to contextualize geographic healthcare variation
- **Compute Runtime:** Google Colab via MCP (distribution checks, regional variance decomposition, and publication-ready comparison charts)

## Guided Prompts (Zero Coding Required)

1. **Plan (Lab 01):**
   > *"Read `tracks/public-health.md` and walk me through a plain-English 4-step plan to compare state-level Medicare hospital charges and actual payments using BigQuery and Colab. Don't run anything yet."*
2. **Query (Lab 02):**
   > *"Use `/bq-to-colab-workflow` to check `bigquery-public-data.cms_medicare` and pull state-level discharges, average hospital charges, and average Medicare payments for the 5 most common DRG procedures. Explain the SQL in plain English and save it to `queries/public_health_cms.sql`."*
3. **Analyze & Plot in Colab (Lab 03):**
   > *"Now let's analyze our Medicare data from `queries/public_health_cms.sql` in a Colab notebook and save it to `notebooks/public_health_analysis.ipynb`. Calculate the charge-to-payment ratio by state, compare US Census regions, and plot the spread in charges vs. actual payments (save the chart to `reports/public_health_figure.png`)."*
4. **Document & Teach (Lab 04):**
   > *"Use `/methods-writeup` to draft `reports/methods_summary.md` from our SQL and notebook. Then create a custom skill at `.agents/skills/my-lab-standards/SKILL.md` that enforces STROBE reporting checklists and pauses to check HIPAA and IRB compliance whenever clinical data comes up."*

## Stretch Challenge (Health Services Researchers)
- Join state-level results with `bigquery-public-data.census_bureau_acs` median income or uninsured rates to explore socioeconomic correlates of regional Medicare payment variation.
