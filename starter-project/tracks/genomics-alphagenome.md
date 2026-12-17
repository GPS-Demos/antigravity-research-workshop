# Track 1: Genomics & Hard Science (BigQuery + AlphaGenome + Colab)

## Research Question
*For a well-studied human gene region (e.g., `APOE` or `BRCA1`), which observed human genetic variants from public population data are predicted by Google DeepMind's **AlphaGenome** model to have the strongest impact on gene regulation or RNA splicing?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.human_genome_variants` (1000 Genomes / Platinum Genomes) or `bigquery-public-data.gnomAD`
- **Official Science Plugin:** Google DeepMind **Science** skills (`google-deepmind/science-skills` - AlphaGenome, ClinVar, Ensembl)
- **Compute Runtime:** Google Colab via MCP (runs `pip install alphagenome` and plots variant-effect tracks - no local GPU needed)

## Guided Prompts (Zero Coding Required)

1. **Plan (Lab 01):**
   > *"Read `tracks/genomics-alphagenome.md` and walk me through a plain-English 4-step plan to pull 10 real SNVs from BigQuery and score their regulatory impact in Colab with AlphaGenome. Don't run anything yet."*
2. **Query (Lab 02):**
   > *"Use `/bq-to-colab-workflow` to check the tables in `bigquery-public-data.human_genome_variants` (or `gnomAD`) and pull 10 real SNVs in the APOE or BRCA1 region with chromosome, position, ref, and alt. Explain the SQL in plain English and save it to `queries/genomics_variants.sql`."*
3. **Analyze & Plot in Colab (Lab 03):**
   > *"Now let's analyze the variants from `queries/genomics_variants.sql` in a Colab notebook and save it to `notebooks/genomics_alphagenome.ipynb`. Check the data quality, score the variants for gene expression and splicing impact with AlphaGenome, and plot a clear comparison chart (save the figure to `reports/genomics_figure.png`). If I don't have an AlphaGenome API key set yet, show me how to add it and run the chart on a labeled sample table so I can still see the full flow."*
4. **Document & Teach (Lab 04):**
   > *"Use `/methods-writeup` to draft `reports/methods_summary.md` from our SQL and notebook. Then create a custom skill at `.agents/skills/my-lab-standards/SKILL.md` that enforces Nature-style figure captions, HGVS variant notation with genome build, and never hardcoding API keys."*

## Stretch Challenge (Computational Researchers)
- Cross-check the top-scoring variants against **ClinVar** using the installed DeepMind Genomics skill to compare AlphaGenome regulatory predictions against known clinical pathogenicity labels.
- Add a tissue/cell-type filter to compare predicted expression impact across two distinct tissues.
