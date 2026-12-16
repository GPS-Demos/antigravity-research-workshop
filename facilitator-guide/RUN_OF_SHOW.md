# Facilitator Guide — 90-Minute Higher-Ed Research Antigravity Workshop

## Pre-Event Checklist

1. **Choose the Google Cloud Sandbox Path for Attendees:**
   - **Option A — Lab / Temporary Workshop Projects (Smoothest live experience):** Provision temporary student accounts and Google Cloud projects with the BigQuery API (`bigquery.googleapis.com`), Colaboratory API (`colaboratory.googleapis.com`), and Vertex AI API (`aiplatform.googleapis.com`, required for Antigravity Desktop Pay As You Go) enabled.
   - **Option B — Host University Research IT Sandbox Project:** Ask the university's Research IT team to create a temporary workshop project with:
     - `bigquery.googleapis.com`, `colaboratory.googleapis.com`, and `aiplatform.googleapis.com` enabled
     - Read-only BigQuery access (`roles/bigquery.jobUser`, `roles/bigquery.dataViewer`) and `MCP Tool User`
     - A per-query maximum-bytes-billed cap (e.g., 10 GB)
   - **Option C — Attendee Free BigQuery Sandbox:** Send attendees 3-minute pre-work instructions to create a free BigQuery Sandbox project (1 TB/month of public-dataset queries, no credit card required).
2. **Publish the Landing Page:**
   - Enable **GitHub Pages** on `GPS-Demos/antigravity-research-workshop` serving **Branch: `main` / `/docs`** (serves `docs/` directly at `https://gps-demos.github.io/antigravity-research-workshop/`).
3. **Optional Pre-Work for Genomics Track Attendees:**
   - Share [deepmind.google.com/science/alphagenome](https://deepmind.google.com/science/alphagenome/) so attendees choosing the Genomics track can grab a free non-commercial `ALPHAGENOME_API_KEY` ahead of time. Reassure everyone that Lab 03 includes an automatic sample fallback if they skip this step.

---

## 90-Minute Run of Show

| Time | Duration | Block | Facilitator Cues |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:15** | 15 min | **Welcome & One-Line Setup** | Share the landing page link. Attendees open a clean empty folder in Antigravity, run Step 2 (enables `bigquery.googleapis.com`, `colaboratory.googleapis.com` & `aiplatform.googleapis.com` and requests the Colaboratory OAuth scope; attendees with existing laptop GCP setups can run `scripts/workshop-auth-check.sh` or `scripts/workshop-auth-check.ps1` for automatic ADC backup/restore and a 4-point green check), paste Step 3 (`agy plugin install` for `higher-ed-research` + `google-deepmind/science-skills`), pick a track on the right, and paste `/start-workshop track=...` in a new conversation. Mention that anyone who wants fewer skills outside Genomics can toggle `science` off anytime in **Customizations → Plugins**. Steer IT-locked laptops to Google Cloud Shell. *(If coders ask whether to open a separate code editor/IDE alongside Antigravity, reassure them it's optional—Antigravity Desktop previews generated `.sql`, `.ipynb`, and `.md` files directly.)* |
| **0:15 – 0:30** | 15 min | **Lab 01: Plan Your Workflow** | Show how Antigravity reads the chosen track brief, applies standing rules (`rules/AGENTS.md`), and proposes a plain-English plan before running anything. Invite curious attendees to try the stretch prompt to inspect what `higher-ed-research` enforces vs. out-of-the-box Gemini. |
| **0:30 – 0:50** | 20 min | **Lab 02: BigQuery MCP** | Highlight the BigQuery habits built into `/bq-to-colab-workflow`: live schema discovery (never guessing column names), dataset gotcha guards (like NOAA `9999.9` sentinels), and saving reproducible read-only SQL in `queries/`. Point attendees to the **"While it runs — under the hood"** card while queries execute, and point anyone blocked on auth to `checkpoints/README.md`. |
| **0:50 – 1:10** | 20 min | **Lab 03: Colab MCP & Specialty Models** | Celebrate charts rendering from remote Google Colab runtimes with zero local Python/Conda/GPU setup. Highlight the Genomics track's `alphagenome` SDK + Colab Secrets pattern as the blueprint for connecting any specialty scientific model. |
| **1:10 – 1:25** | 15 min | **Lab 04: Methods Write-Up & Custom Lab Skill** | Run `/methods-writeup` (`reports/methods_summary.md`), then have each researcher author a 10-line `.agents/skills/my-lab-standards/SKILL.md` for their own lab. Invite 2–3 volunteers from different disciplines to share their custom rule. |
| **1:25 – 1:30** | 5 min | **Wrap-Up & Next Steps** | Remind attendees how to point their Google Cloud project (`gcloud config set project` + `set-quota-project`) to their own university or BigQuery Sandbox project after the session. |
