# Workshop Discipline Track Briefs

Use the matching brief below when creating `tracks/<track>.md` during `/start-workshop`.

---

## Track 1: `genomics-alphagenome.md`

- **Title:** Genomics & AlphaGenome (BigQuery + AlphaGenome + Colab)
- **Research Question:** *For a well-studied human gene region (`APOE` or `BRCA1`), which observed human genetic variants from public population data are predicted by Google DeepMind's AlphaGenome model to have the strongest impact on gene regulation or RNA splicing?*
- **BigQuery Dataset:** `bigquery-public-data.human_genome_variants` or `bigquery-public-data.gnomAD`
- **Official Science Skills:** `alphagenome-single-variant-analysis`, `alphagenome-variant-impact-score`, `clinvar-database`, `ensembl-database` (from `google-deepmind/science-skills`)
- **Colab Deliverable:** `notebooks/genomics_alphagenome.ipynb` - installs `alphagenome`, loads `ALPHAGENOME_API_KEY` from Colab Secrets (never hardcoded; falls back to clearly labeled sample output if absent), scores variants, and plots a colorblind-safe comparison chart.
- **Stretch:** Cross-check top-scoring variants against ClinVar pathogenicity labels.

---

## Track 2: `social-science.md`

- **Title:** Social Science & Public Policy (US Census ACS + Colab)
- **Research Question:** *Across US counties, how strongly do remote-work adoption, median household income, and bachelor's degree attainment correlate, and which counties are the sharpest positive or negative outliers?*
- **BigQuery Dataset:** `bigquery-public-data.census_bureau_acs` (latest `county_*_5yr` table; verified columns: `worked_at_home`, `workers_16_and_over`, `median_income`, `bachelors_degree`, `poverty`, `gini_index`)
- **Official Science Skills (Optional):** `literature-search-openalex` (from `google-deepmind/science-skills`) for 2-3 peer-reviewed remote-work and economic-mobility citations.
- **Colab Deliverable:** `notebooks/social_science_analysis.ipynb` — missing-data checks, interpretable OLS regression, top 10 positive/negative residual outlier counties, and a colorblind-safe publication-ready scatter plot.
- **Stretch:** Add an urban/rural population-tier interaction with `HC3` robust standard errors in `statsmodels` and cite 3 recent OpenAlex papers.

---

## Track 3: `climate-science.md`

- **Title:** Climate & Environmental Science (NOAA Weather + Colab)
- **Research Question:** *How have summer maximum temperatures and extreme heat days shifted across US weather stations over the past 30 years, and which regions show the steepest warming trends?*
- **BigQuery Dataset:** `bigquery-public-data.noaa_gsod` (station observations + `stations` metadata; exclude sentinel `9999.9` missing values)
- **Colab Deliverable:** `notebooks/climate_trends.ipynb` — 30-year regional warming slopes relative to a 1995–2004 baseline, significance tests, and a colorblind-safe regional temperature anomaly chart.
- **Stretch:** Compute 95th-percentile extreme heat day counts per decade and compare extreme-tail warming against mean warming.

---

## Track 4: `public-health.md`

- **Title:** Public Health & Medicine (CMS Medicare Public Data + Colab)
- **Research Question:** *How do state-level healthcare utilization and average Medicare inpatient charges vs. actual payments vary across common diagnostic procedures?*
- **BigQuery Dataset:** `bigquery-public-data.cms_medicare` (inpatient charges by DRG) or `bigquery-public-data.sdoh_cdc_wonder_natality`
- **Official Science Skills (Optional):** `pubmed-database` or `literature-search-openalex` (from `google-deepmind/science-skills`) for geographic healthcare cost variation citations.
- **Colab Deliverable:** `notebooks/public_health_analysis.ipynb` — charge-to-payment ratios by state, regional statistical comparison, and a colorblind-safe dot plot or boxplot with dollar units.
- **Stretch:** Join state-level metrics with `bigquery-public-data.census_bureau_acs` median household income.
