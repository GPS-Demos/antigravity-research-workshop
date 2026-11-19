# Facilitator Guide — 90-Minute Higher-Ed Research Antigravity Workshop

## Pre-Event Checklist

1. **Choose the Google Cloud Sandbox Path for Attendees:**
   - **Option A — Lab / Skills Boost Temporary Projects (Smoothest live experience):** Provision temporary student accounts and Google Cloud projects with the BigQuery API (`bigquery.googleapis.com`) and Colaboratory API (`colaboratory.googleapis.com`) enabled.
   - **Option B — Host University Research IT Sandbox Project:** Ask the university's Research IT team to create a temporary workshop project with:
     - `bigquery.googleapis.com` and `colaboratory.googleapis.com` enabled
     - Read-only BigQuery access (`roles/bigquery.jobUser`, `roles/bigquery.dataViewer`) and `MCP Tool User`
     - A per-query maximum-bytes-billed cap (e.g., 10 GB)
   - **Option C — Attendee Free BigQuery Sandbox:** Send attendees 3-minute pre-work instructions to create a free BigQuery Sandbox project (1 TB/month of public-dataset queries, no credit card required).
2. **Publish the Landing Page:**
   - Enable **GitHub Pages** on `GPS-Demos/antigravity-research-workshop` serving `landing-page/`.
3. **Optional Pre-Work for Genomics Track Attendees:**
   - Share [alphagenomedocs.com](https://www.alphagenomedocs.com/) so attendees choosing the Genomics track can grab a free non-commercial `ALPHA_GENOME_API_KEY` ahead of time. Reassure everyone that Lab 03 includes an automatic sample fallback if they skip this step.

---

## 90-Minute Run of Show

| Time | Duration | Block | Facilitator Cues |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:15** | 15 min | **Welcome & One-Line Setup** | Share the landing page link. Attendees paste the one-line `agy plugin install` command (installs `higher-ed-research` + `google-deepmind/science-skills`), enable **Higher-Ed Research Kit** with their Google Cloud project ID, and run `/start-workshop`. Steer IT-locked laptops to Google Cloud Shell. |
| **0:15 – 0:30** | 15 min | **Lab 01: Plan Your Workflow** | Show how Antigravity reads the chosen track brief, applies standing rules (`rules/AGENTS.md`), and proposes a plain-English plan before running anything. |
| **0:30 – 0:50** | 20 min | **Lab 02: BigQuery MCP** | Highlight the three BigQuery habits built into `/bq-to-colab-workflow`: live schema inspection, mandatory dry-run cost check, and saving reproducible SQL in `queries/`. Point anyone blocked on auth to `checkpoints/README.md`. |
| **0:50 – 1:10** | 20 min | **Lab 03: Colab MCP & Specialty Models** | Celebrate charts rendering with zero local Python/Conda/GPU setup. Highlight the Genomics track's `alphagenome` SDK + Colab Secrets pattern as the blueprint for connecting any specialty scientific model. |
| **1:10 – 1:25** | 15 min | **Lab 04: Methods Write-Up & Custom Lab Skill** | Run `/methods-writeup` (`reports/methods_summary.md`), then have each researcher author a 10-line `.agents/skills/my-lab-standards/SKILL.md` for their own lab. Invite 2–3 volunteers from different disciplines to share their custom rule. |
| **1:25 – 1:30** | 5 min | **Wrap-Up & Next Steps** | Remind attendees how to point `GCP_PROJECT_ID` to their own university or BigQuery Sandbox project after the session. |
