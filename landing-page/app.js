/*
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const TRACKS = {
  genomics: {
    title: "Genomics & AlphaGenome",
    question:
      "Pull real human genetic variants from BigQuery public genomics data, then score their regulatory and RNA splicing impact in Google Colab with AlphaGenome.",
    showAlphaGenomeCallout: true,
    labs: [
      {
        num: "01",
        short: "Plan",
        title: "Plan your workflow",
        prompt:
          "Read tracks/genomics-alphagenome.md. Propose a plain-English 4-step plan to pull 10 real single-nucleotide variants (SNVs) from BigQuery and score their regulatory impact in Colab using AlphaGenome. Don't run anything yet.",
        stretch:
          "Ask Antigravity which official DeepMind Science skills (AlphaGenome, ClinVar, Ensembl) are active in your workspace."
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract variants with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect the tables in bigquery-public-data.human_genome_variants (or bigquery-public-data.gnomAD). Run a dry-run cost check first, then extract 10 real SNVs (chromosome, position, ref, alt) in the APOE or BRCA1 region. Explain the SQL in plain English and save it to queries/genomics_variants.sql.",
        stretch:
          "Filter to MAF < 0.05 and add a summary count of transitions vs. transversions."
      },
      {
        num: "03",
        short: "Colab + AlphaGenome",
        title: "Score variants in Colab MCP + AlphaGenome",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run Python on a remote Google Colab runtime: install alphagenome, load ALPHA_GENOME_API_KEY safely from Colab Secrets or env (never hardcoded), score our extracted variants for gene expression and splicing impact, and plot a colorblind-safe comparison chart. Tell me the Colab runtime ID, save the executed notebook to notebooks/genomics_alphagenome.ipynb, and if no API key is configured, show the exact setup steps with a clearly labeled sample output table.",
        stretch:
          "Cross-check the top-scoring variants against ClinVar using the installed DeepMind Science skill."
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to create reports/methods_summary.md from our saved SQL and notebook. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces Nature-style figure captions, HGVS variant notation, and never hardcoding API keys.",
        stretch:
          "Test your new skill by reformatting one figure caption from your Colab notebook."
      }
    ]
  },
  "social-science": {
    title: "Social Science",
    question:
      "Analyze how broadband access, median household income, and bachelor's degree attainment correlate across US counties—and spot the sharpest outliers.",
    showAlphaGenomeCallout: false,
    labs: [
      {
        num: "01",
        short: "Plan",
        title: "Plan your workflow",
        prompt:
          "Read tracks/social-science.md. Propose a plain-English 4-step plan to analyze US county broadband access, income, and education using BigQuery MCP and Colab MCP. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list 3 measurement or ecological-fallacy caveats for county-level Census ACS data."
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract county data with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, list the county-level tables in bigquery-public-data.census_bureau_acs and inspect the latest table's schema. Check query cost with a dry run first, then extract county geo_id, total population, median household income, bachelor's degree percentage, and broadband subscription percentage. Explain the SQL in plain English and save it to queries/social_science_acs.sql.",
        stretch:
          "Stratify counties into population tiers (rural < 50k, midsize, urban > 250k) inside a SQL CTE."
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Model & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run our analysis on a remote Google Colab runtime: load our county cohort, check missing values, fit an interpretable regression predicting broadband adoption from income and education, identify the top 10 positive and negative outlier counties, and produce a colorblind-safe scatter plot. Tell me the Colab runtime ID and save the executed notebook to notebooks/social_science_analysis.ipynb.",
        stretch:
          "Add an urban/rural interaction with HC3 robust standard errors in statsmodels, and pull 3 broadband-equity citations via the OpenAlex literature skill."
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to create reports/methods_summary.md including observational (non-causal) caveats. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that formats regression tables in APA 7th edition style and checks IRB approval before using non-public survey data.",
        stretch:
          "Convert your regression summary into an APA 7th edition markdown table using your new skill."
      }
    ]
  },
  climate: {
    title: "Climate",
    question:
      "Measure how summer maximum temperatures and extreme heat days have shifted across US weather stations over the past 30 years.",
    showAlphaGenomeCallout: false,
    labs: [
      {
        num: "01",
        short: "Plan",
        title: "Plan your workflow",
        prompt:
          "Read tracks/climate-science.md. Propose a plain-English 4-step plan to analyze 30-year US summer heat trends using BigQuery MCP and Colab MCP. Don't run anything yet.",
        stretch:
          "Ask Antigravity what data-cleaning traps (like station changes or sentinel missing values) to guard against in NOAA GSOD."
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Aggregate station data with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect bigquery-public-data.noaa_gsod tables and stations metadata. Run a dry-run cost check first, filter to US stations over the last 30 years, exclude NOAA sentinel missing values (9999.9), and aggregate summer (June–August) mean and max temperatures by state and year. Save the SQL to queries/climate_noaa_summer.sql.",
        stretch:
          "Require each station to have at least 25 years of complete summer coverage to avoid station-composition bias."
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Model trends & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run our trend analysis on a remote Google Colab runtime: compute 30-year warming slopes per region relative to a 1995–2004 baseline, run statistical significance checks, and create a colorblind-safe regional temperature anomaly chart with units and source caption. Tell me the Colab runtime ID and save the executed notebook to notebooks/climate_trends.ipynb.",
        stretch:
          "Compute the 95th-percentile extreme heat day count per decade and test whether extremes are rising faster than the mean."
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to generate reports/methods_summary.md. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that always converts temperatures to Celsius, checks for sentinel missing values, and uses colorblind-safe diverging colormaps.",
        stretch:
          "Audit your notebook against your new lab skill."
      }
    ]
  },
  "public-health": {
    title: "Public Health",
    question:
      "Examine how state-level Medicare inpatient utilization, covered charges, and actual payments vary across common diagnostic procedures.",
    showAlphaGenomeCallout: false,
    labs: [
      {
        num: "01",
        short: "Plan",
        title: "Plan your workflow",
        prompt:
          "Read tracks/public-health.md. Propose a plain-English 4-step plan to analyze state-level healthcare charge and payment variation using BigQuery MCP and Colab MCP. Don't run anything yet.",
        stretch:
          "Ask Antigravity what extra governance checks would be needed if switching from public CMS data to institutional EHR data."
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract CMS cohort with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect the tables in bigquery-public-data.cms_medicare. Check query cost with a dry run first, then extract state-level total discharges, average covered charges, and average total Medicare payments for the top 5 most common DRG procedures. Explain the SQL in plain English and save it to queries/public_health_cms.sql.",
        stretch:
          "Join state-level results with bigquery-public-data.census_bureau_acs median household income."
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Compare regions & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run our analysis on a remote Google Colab runtime: compute the charge-to-payment ratio by state, compare US Census regions statistically, and produce a colorblind-safe dot plot or boxplot with clear dollar units and source notes. Tell me the Colab runtime ID and save the executed notebook to notebooks/public_health_analysis.ipynb.",
        stretch:
          "Use the PubMed or OpenAlex skill to pull 3 peer-reviewed references on US geographic healthcare cost variation."
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to generate reports/methods_summary.md. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces STROBE observational reporting checklists and pauses to verify HIPAA/IRB compliance whenever clinical datasets are mentioned.",
        stretch:
          "Review reports/methods_summary.md against a STROBE checklist using your new skill."
      }
    ]
  }
};

let currentTrack = "genomics";
let currentLabIndex = 0;

const accountInputEl = document.getElementById("account-input");
const projectInputEl = document.getElementById("project-input");
const authCommandEl = document.getElementById("auth-command");
const startCommandEl = document.getElementById("start-command");
const prevBtn = document.getElementById("prev-lab-btn");
const nextBtn = document.getElementById("next-lab-btn");
const progressEl = document.getElementById("lab-progress");

function copyText(text, btn) {
  if (!text || !navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => {
      btn.textContent = orig;
    }, 1500);
  }).catch(() => {});
}

function renderAuthCommand() {
  const account = accountInputEl.value.trim() || "YOUR_EMAIL";
  const project = projectInputEl.value.trim() || "YOUR_PROJECT_ID";
  authCommandEl.textContent =
    `gcloud auth login ${account} && ` +
    `gcloud config set project ${project} && ` +
    `gcloud auth application-default login && ` +
    `gcloud auth application-default set-quota-project ${project}`;
}

function renderStartCommand() {
  startCommandEl.textContent = `/start-workshop track=${currentTrack}`;
}

function renderLabs() {
  const track = TRACKS[currentTrack];
  document.getElementById("active-track-question").textContent = track.question;

  const callout = document.getElementById("alphagenome-callout");
  callout.classList.toggle("hidden", !track.showAlphaGenomeCallout);

  const tabsEl = document.getElementById("lab-tabs");
  tabsEl.replaceChildren();
  track.labs.forEach((lab, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.setAttribute("aria-selected", String(idx === currentLabIndex));
    tab.className = "lab-tab" + (idx === currentLabIndex ? " active" : "");

    const numSpan = document.createElement("span");
    numSpan.className = "lab-tab-num";
    numSpan.textContent = lab.num;

    const shortSpan = document.createElement("span");
    shortSpan.className = "lab-tab-short";
    shortSpan.textContent = lab.short;

    tab.append(numSpan, shortSpan);
    tab.addEventListener("click", () => {
      currentLabIndex = idx;
      renderLabs();
    });
    tabsEl.appendChild(tab);
  });

  const lab = track.labs[currentLabIndex];
  const viewEl = document.getElementById("active-lab-view");

  const article = document.createElement("article");
  article.className = "lab-card";

  const labHeader = document.createElement("div");
  labHeader.className = "lab-header";
  const heading = document.createElement("h3");
  heading.textContent = `${lab.num}. ${lab.title}`;
  labHeader.appendChild(heading);

  const promptBox = document.createElement("div");
  promptBox.className = "prompt-box";

  const promptTop = document.createElement("div");
  promptTop.className = "prompt-top";
  const promptLabel = document.createElement("span");
  promptLabel.textContent = "Prompt";
  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "prompt-copy";
  copyBtn.textContent = "Copy";
  copyBtn.addEventListener("click", () => copyText(lab.prompt, copyBtn));
  promptTop.append(promptLabel, copyBtn);

  const promptText = document.createElement("p");
  promptText.className = "prompt-text";
  promptText.textContent = lab.prompt;
  promptBox.append(promptTop, promptText);

  const stretchEl = document.createElement("p");
  stretchEl.className = "stretch";
  const stretchLabel = document.createElement("strong");
  stretchLabel.textContent = "Optional stretch:";
  stretchEl.append(stretchLabel, " ", lab.stretch);

  article.append(labHeader, promptBox, stretchEl);
  viewEl.replaceChildren(article);

  prevBtn.disabled = currentLabIndex === 0;
  nextBtn.disabled = currentLabIndex === track.labs.length - 1;
  progressEl.textContent = `${currentLabIndex + 1} / ${track.labs.length}`;
}

document.querySelectorAll("#track-picker .track-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#track-picker .track-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTrack = btn.dataset.track;
    renderStartCommand();
    renderLabs();
  });
});

prevBtn.addEventListener("click", () => {
  if (currentLabIndex > 0) {
    currentLabIndex -= 1;
    renderLabs();
  }
});

nextBtn.addEventListener("click", () => {
  const max = TRACKS[currentTrack].labs.length - 1;
  if (currentLabIndex < max) {
    currentLabIndex += 1;
    renderLabs();
  }
});

accountInputEl.addEventListener("input", renderAuthCommand);
projectInputEl.addEventListener("input", renderAuthCommand);

document.getElementById("copy-auth-btn").addEventListener("click", (e) => {
  copyText(authCommandEl.textContent, e.currentTarget);
});

document.getElementById("copy-setup-btn").addEventListener("click", (e) => {
  copyText(document.getElementById("setup-command").textContent, e.currentTarget);
});

document.getElementById("copy-start-btn").addEventListener("click", (e) => {
  copyText(startCommandEl.textContent, e.currentTarget);
});

const workspaceGridEl = document.getElementById("workspace-grid");
const hideSetupBtn = document.getElementById("hide-setup-btn");
const showSetupBtn = document.getElementById("show-setup-btn");

function setSetupCollapsed(collapsed) {
  workspaceGridEl.classList.toggle("setup-collapsed", collapsed);
  showSetupBtn.classList.toggle("hidden", !collapsed);
  hideSetupBtn.setAttribute("aria-expanded", String(!collapsed));
  showSetupBtn.setAttribute("aria-expanded", String(!collapsed));
}

hideSetupBtn.addEventListener("click", () => setSetupCollapsed(true));
showSetupBtn.addEventListener("click", () => setSetupCollapsed(false));

renderAuthCommand();
renderStartCommand();
renderLabs();
