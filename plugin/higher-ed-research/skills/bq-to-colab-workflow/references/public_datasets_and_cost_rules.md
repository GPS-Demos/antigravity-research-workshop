# BigQuery Public Datasets & SQL Hygiene Reference

## 1. BigQuery Sandbox & SQL Hygiene

- **Free Sandbox Allowance:** BigQuery Sandbox includes **1 TB/month** of query processing on `bigquery-public-data` without a billing account.
- **Workshop SQL Rules:**
  - Execute read-only queries directly once schemas are verified—do not pause to ask for scan-size approval on standard workshop cohorts.
  - Never use `SELECT *` on wide tables (`noaa_gsod`, `census_bureau_acs`, `human_genome_variants`, `gnomAD`). Always project only needed columns.
  - Always apply `WHERE` filters on partition/year/chromosome/state columns before joining or aggregating.

---

## 2. Verified Dataset Gotchas by Track

### Genomics (`bigquery-public-data.human_genome_variants` / `bigquery-public-data.gnomAD`)
- **Massive tables:** Full genome variant tables can span terabytes. Always filter by `reference_name` (chromosome, e.g., `'19'` or `'chr19'` for `APOE`, `'17'` or `'chr17'` for `BRCA1`) AND `start_position BETWEEN ... AND ...` before scanning.
- **Check reference build:** Inspect table description/schema to confirm `GRCh37` vs `GRCh38` coordinates before passing coordinates to AlphaGenome or ClinVar.
- **Limit cohort size:** For workshop interactivity, `LIMIT 10` (after filtering to biallelic SNVs where `LENGTH(reference_bases) = 1` and alternate allele length is `1`).

### Social Science (`bigquery-public-data.census_bureau_acs`)
- **Multiple vintage tables:** List tables first to pick the latest `county_*_5yr` table rather than hardcoding an old year. Note that BigQuery's `county_2020_5yr` mirror omits Census broadband columns; use verified columns such as `worked_at_home`, `workers_16_and_over`, `median_income`, `bachelors_degree`, `poverty`, and `gini_index`.
- **Denominator awareness:** Remote-work (`worked_at_home`) and bachelor's degree (`bachelors_degree`) columns are raw counts; verify the exact denominator column (e.g., `workers_16_and_over` for remote-work share, `pop_25_years_over` for bachelor's degree share) from `get_table_info` and guard against division by zero with `SAFE_DIVIDE`.
- **Ecological fallacy caveat:** County-level associations do not imply individual-level causal effects.

### Climate (`bigquery-public-data.noaa_gsod`)
- **Wildcard table scans:** `gsod*` spans decades. Always bound `_TABLE_SUFFIX BETWEEN '1995' AND '2024'` (or latest available 30-year window).
- **Sentinel missing values:** NOAA GSOD encodes missing temperature/max values as **`9999.9`** (and precipitation as `99.99`). Always filter `temp < 9000 AND max < 9000` before averaging—otherwise averages blow up silently!
- **Units:** Temperatures in NOAA GSOD are in **degrees Fahrenheit**; document clearly or convert to Celsius `(F - 32) * 5 / 9`.

### Public Health (`bigquery-public-data.cms_medicare`)
- **Table naming:** List tables first (e.g., `inpatient_charges_2015` or latest available year) to confirm exact schema and year.
- **Charges vs. Payments:** `average_covered_charges` (hospital chargemaster list price) differs dramatically from `average_total_payments` and `average_medicare_payments`. Always label which metric is plotted.
- **Privacy note:** CMS DRG aggregates are public and de-identified; remind researchers that institutional EHR or patient-level data requires IRB/HIPAA governance before cloud upload.
