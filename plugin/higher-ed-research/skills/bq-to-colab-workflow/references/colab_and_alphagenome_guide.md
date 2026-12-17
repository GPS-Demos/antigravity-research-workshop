# Google Colab MCP & AlphaGenome Reference Guide

## 1. Publication-Ready Notebook Defaults

- **Reproducibility cell (Cell 1):**
  ```python
  import numpy as np
  import pandas as pd
  import matplotlib.pyplot as plt

  np.random.seed(42)
  plt.rcParams.update({
      "figure.dpi": 150,
      "axes.spines.top": False,
      "axes.spines.right": False,
      "font.size": 11,
  })
  ```
- **Colorblind-safe Okabe-Ito palette:**
  `["#0072B2", "#E69F00", "#009E73", "#CC79A7", "#D55E00", "#56B4E9", "#F0E442"]`
- **Data quality checks before modeling:** Always print `df.shape`, `df.isna().sum()`, and `df.describe().T`.
- **Chart checklist:** Descriptive title stating the finding, axis labels with explicit units, readable tick labels, and a bottom source caption naming the exact BigQuery table and pull date.

---

## 2. AlphaGenome SDK in Colab (Genomics Track)

- **Install in Cell 1:**
  ```python
  !pip install -q alphagenome
  ```
- **Safe API Key Loading (Never Hardcode Keys):**
  ```python
  import os
  api_key = os.environ.get("ALPHAGENOME_API_KEY")
  if not api_key:
      try:
          from google.colab import userdata
          api_key = userdata.get("ALPHAGENOME_API_KEY")
      except Exception:
          api_key = None
  ```
- **How attendees get a free academic key:**
  1. Visit `https://deepmind.google.com/science/alphagenome/` (free for non-commercial research).
  2. In Google Colab, click the **Key (Secrets)** icon in the left sidebar.
  3. Add a secret named `ALPHAGENOME_API_KEY` and enable **Notebook access**.
- **Graceful Workshop Fallback (No Key Configured):**
  - If `api_key` is `None`, print clear 3-step instructions for setting `ALPHAGENOME_API_KEY` in Colab Secrets.
  - Demonstrate the downstream ranking & visualization code using a clearly labeled **`SYNTHETIC WORKSHOP SAMPLE`** DataFrame so the researcher still sees the full plotting pipeline without ever mistaking sample numbers for real AlphaGenome predictions.
- **Pair with DeepMind `science` plugin:** When the `google-deepmind/science-skills` plugin is installed, defer to its `alphagenome-single-variant-analysis` and `alphagenome-variant-impact-score` skills for exact current SDK method signatures and `clinvar-database` for clinical cross-checks.
