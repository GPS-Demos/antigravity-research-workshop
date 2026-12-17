# Track 1: Genomics & Hard Science (BigQuery + AlphaGenome + Colab)

## Research Question
*For a well-studied human gene region (e.g., `APOE` or `BRCA1`), which observed human genetic variants from public population data are predicted by Google DeepMind's **AlphaGenome** model to have the strongest impact on gene regulation or RNA splicing?*

## Data & Tools
- **BigQuery Public Dataset:** `bigquery-public-data.human_genome_variants` (1000 Genomes / Platinum Genomes) or `bigquery-public-data.gnomAD`
- **Official Science Plugin:** Google DeepMind **Genomics** skill (`google-deepmind/science-skills` — AlphaGenome, ClinVar, Ensembl)
- **Compute Runtime:** Google Colab MCP (runs `pip install alphagenome` and plots variant-effect tracks—no local GPU needed)

## Guided Prompts (Zero Coding Required)

1. **Plan & Explore (Antigravity Core):**
   > *"Read `tracks/genomics-alphagenome.md`. Propose a plain-English 4-step plan to pull 5–10 real single-nucleotide variants (SNVs) from BigQuery and score their regulatory impact in Colab using AlphaGenome."*
2. **Extract Candidate Variants (BigQuery MCP):**
   > *"Using BigQuery MCP, inspect the tables in `bigquery-public-data.human_genome_variants` (or `bigquery-public-data.gnomAD`). Extract 10 real SNVs (chromosome, position, reference allele, alternate allele) in the `APOE` or `BRCA1` region, explain the SQL in plain English, and save it to `queries/genomics_variants.sql`."*
3. **Score Variants with AlphaGenome (Colab MCP + DeepMind Genomics Skill):**
   > *"Create and run a Colab notebook in `notebooks/genomics_alphagenome.ipynb` that installs `alphagenome`, loads `ALPHAGENOME_API_KEY` safely from Colab Secrets (never hardcoded), scores our extracted variants for gene expression and splicing impact, and plots a publication-ready comparison chart. If no API key is configured, show the exact setup steps (key at `https://deepmind.google.com/science/alphagenome/`) and demonstrate the visualization using a clearly labeled sample output table."*
4. **Methods Summary:**
   > *"Use `methods-writeup` to generate `reports/methods_summary.md` documenting our BigQuery variant selection, AlphaGenome SDK scoring workflow, and reproducibility checklist."*

## Stretch Challenge (Computational Researchers)
- Cross-check the top-scoring variants against **ClinVar** using the installed DeepMind Genomics skill to compare AlphaGenome regulatory predictions against known clinical pathogenicity labels.
- Add a tissue/cell-type filter to compare predicted expression impact across two distinct tissues.
