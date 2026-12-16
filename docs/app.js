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
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace (including AlphaGenome, ClinVar, and Ensembl from the DeepMind Science plugin) and explain what higher-ed-research enforces.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/genomics-alphagenome.md and synthesizes a plain-English analysis plan without executing queries or code yet."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini drafts the plan; our higher-ed-research standing rules (rules/AGENTS.md) enforce plain-English explanations, no guessed column names, and no hardcoded API keys."
          },
          {
            label: "Watch for",
            text: "A 4-step plan naming the exact BigQuery genomics table, target gene window (APOE or BRCA1), and Colab Secrets handling for AlphaGenome."
          }
        ]
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract variants with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect the tables in bigquery-public-data.human_genome_variants (or bigquery-public-data.gnomAD). Extract 10 real SNVs (chromosome, position, ref, alt) in the APOE or BRCA1 region. Explain the SQL in plain English and save it to queries/genomics_variants.sql.",
        stretch:
          "Filter to MAF < 0.05 and add a summary count of transitions vs. transversions.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Antigravity calls BigQuery MCP live (list_table_ids -> get_table_info -> execute_sql_readonly) to verify real column names and reference genome build before querying."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini writes Standard SQL; /bq-to-colab-workflow forbids SELECT *, enforces read-only queries, and adds genomics guardrails (chromosome/position filtering and GRCh37 vs. GRCh38 checks)."
          },
          {
            label: "Watch for",
            text: "Exact variant rows printed from BigQuery and a reproducible SQL file saved at queries/genomics_variants.sql with a provenance header."
          }
        ]
      },
      {
        num: "03",
        short: "Colab + AlphaGenome",
        title: "Score variants in Colab MCP + AlphaGenome",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code - do not run locally) to run Python on a remote Google Colab runtime: install alphagenome, load ALPHAGENOME_API_KEY safely from Colab Secrets or env (never hardcoded), score our extracted variants for gene expression and splicing impact, and plot a colorblind-safe comparison chart. Tell me the Colab runtime ID, save the executed notebook to notebooks/genomics_alphagenome.ipynb, and if no API key is configured, show the exact setup steps with a clearly labeled sample output table.",
        stretch:
          "Cross-check the top-scoring variants against ClinVar using the installed DeepMind Science skill.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Colab MCP provisions a remote cloud VM (create_runtime), starts a Jupyter kernel (create_session), installs alphagenome, executes Python cells remotely, and saves the executed notebook."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Our plugin forces remote cloud execution instead of local Python, enforces Okabe-Ito colorblind-safe plotting defaults, and pairs with DeepMind's AlphaGenome science skill for current SDK usage."
          },
          {
            label: "Watch for",
            text: "A reported Colab runtime ID, executed variant scores (or clearly labeled sample fallback if no key is set), and notebooks/genomics_alphagenome.ipynb."
          }
        ]
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to create reports/methods_summary.md from our saved SQL and notebook. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces Nature-style figure captions, HGVS variant notation, and never hardcoding API keys.",
        stretch:
          "Test your new skill by reformatting one figure caption from your Colab notebook.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads your saved SQL and executed notebook to compile a transparent Methods section, then writes a reusable SKILL.md tailored to your lab."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "/methods-writeup supplies the 6-part academic provenance structure (dataset, filters, environment, limitations, checklist); authoring .agents/skills/ shows how any lab can encode its own standards."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md grounded strictly in verified outputs, plus your new skill at .agents/skills/my-lab-standards/SKILL.md."
          }
        ]
      }
    ]
  },
  "social-science": {
    title: "Social Science",
    question:
      "Analyze how remote-work adoption, median household income, and bachelor's degree attainment correlate across US counties, and spot the sharpest outliers.",
    showAlphaGenomeCallout: false,
    labs: [
      {
        num: "01",
        short: "Plan",
        title: "Plan your workflow",
        prompt:
          "Read tracks/social-science.md. Propose a plain-English 4-step plan to analyze US county remote-work adoption, income, education, poverty, and income inequality using BigQuery MCP and Colab MCP. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace, and list 3 ecological-fallacy caveats for county-level Census ACS data.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/social-science.md and outlines a 4-step analysis plan before running any database queries or Python."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini frames the quantitative design; our higher-ed-research rules enforce plain-English explanations, verified Census denominators, and non-causal ecological-fallacy caveats."
          },
          {
            label: "Watch for",
            text: "A clear plan detailing how county remote-work (worked_at_home / workers_16_and_over) and education shares will be computed from Census ACS counts."
          }
        ]
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract county data with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, list the county-level tables in bigquery-public-data.census_bureau_acs and inspect the latest table's schema. Extract county geo_id, total population, median_income, bachelor's degree percentage (from bachelors_degree), remote-work percentage (worked_at_home / workers_16_and_over), poverty, and gini_index. Explain the SQL in plain English and save it to queries/social_science_acs.sql.",
        stretch:
          "Stratify counties into population tiers (rural < 50k, midsize, urban > 250k) inside a SQL CTE.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP lists available ACS vintage tables (list_table_ids), checks exact column names (get_table_info), and executes read-only SQL (execute_sql_readonly)."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini generates the SQL; /bq-to-colab-workflow prevents guessing old table names, enforces SAFE_DIVIDE with verified denominator columns, and saves reproducible SQL."
          },
          {
            label: "Watch for",
            text: "Verified county row counts, plain-English column definitions, and queries/social_science_acs.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Model & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code - do not run locally) to run our analysis on a remote Google Colab runtime: load our county cohort, check missing values, fit an interpretable regression predicting remote-work adoption from income, education, poverty, and gini_index, identify the top 10 positive and negative outlier counties, and produce a colorblind-safe scatter plot. Tell me the Colab runtime ID and save the executed notebook to notebooks/social_science_analysis.ipynb.",
        stretch:
          "Add an urban/rural interaction with HC3 robust standard errors in statsmodels, and pull 3 remote-work and regional economic mobility citations via the OpenAlex literature skill.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Colab MCP spins up a managed cloud runtime (create_runtime), opens a kernel (create_session), runs missingness checks, OLS regression, outlier ranking, and chart rendering remotely."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Our plugin mandates remote Colab execution, pinned random seeds, data-quality checks before modeling, Okabe-Ito colorblind-safe palettes, and reporting only executed numbers."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, verified regression R² and coefficients, top outlier counties, and notebooks/social_science_analysis.ipynb."
          }
        ]
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to create reports/methods_summary.md including observational (non-causal) caveats. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that formats regression tables in APA 7th edition style and checks IRB approval before using non-public survey data.",
        stretch:
          "Convert your regression summary into an APA 7th edition markdown table using your new skill.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity audits your saved SQL and executed Colab outputs to draft a methods summary, then creates a workspace-level skill encoding your lab's standards."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "/methods-writeup structures provenance, assumptions, and non-causal caveats; writing .agents/skills/my-lab-standards/SKILL.md shows how to add APA and IRB guardrails of your own."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md and your new reusable skill in .agents/skills/my-lab-standards/SKILL.md."
          }
        ]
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
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace—and explain which data-cleaning traps (like station changes or sentinel 9999.9 values) higher-ed-research guards against.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/climate-science.md and proposes a 4-step climate analysis plan without running queries yet."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini plans the time-series workflow; our higher-ed-research plugin injects domain-specific NOAA GSOD knowledge (like 9999.9 sentinel filtering and Fahrenheit unit checks)."
          },
          {
            label: "Watch for",
            text: "Explicit mention of US station joins, June–August summer filtering, sentinel 9999.9 exclusion, and the 1995–2004 baseline."
          }
        ]
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Aggregate station data with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect bigquery-public-data.noaa_gsod tables and stations metadata. Filter to US stations over the last 30 years, exclude NOAA sentinel missing values (9999.9), and aggregate summer (June–August) mean and max temperatures by state and year. Explain the SQL in plain English and save it to queries/climate_noaa_summer.sql.",
        stretch:
          "Require each station to have at least 25 years of complete summer coverage to avoid station-composition bias.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP inspects live noaa_gsod tables and station metadata (list_table_ids -> get_table_info), then scans 30 years of daily weather observations via execute_sql_readonly."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini builds the wildcard SQL join; /bq-to-colab-workflow prevents SELECT *, enforces _TABLE_SUFFIX bounds and sentinel temp < 9000 checks so averages don't silently blow up."
          },
          {
            label: "Watch for",
            text: "State-by-year summer temperature aggregates (with 9999.9 sentinels excluded) and queries/climate_noaa_summer.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Model trends & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run our trend analysis on a remote Google Colab runtime: compute 30-year warming slopes per region relative to a 1995–2004 baseline, run statistical significance checks, and create a colorblind-safe regional temperature anomaly chart with units and source caption. Tell me the Colab runtime ID and save the executed notebook to notebooks/climate_trends.ipynb.",
        stretch:
          "Compute the 95th-percentile extreme heat day count per decade and test whether extremes are rising faster than the mean.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Colab MCP provisions a remote cloud runtime (create_runtime), opens a kernel (create_session), computes regional warming slopes with confidence intervals, and renders a high-DPI figure."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Our plugin enforces remote cloud execution, Okabe-Ito colorblind-safe styling, explicit temperature units, source captions, and reporting only numbers printed by the Colab kernel."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, decadal warming slopes with p-values/error bars, and notebooks/climate_trends.ipynb."
          }
        ]
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to generate reports/methods_summary.md. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that always converts temperatures to Celsius, checks for sentinel missing values, and uses colorblind-safe diverging colormaps.",
        stretch:
          "Audit your notebook against your new lab skill.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity synthesizes your saved SQL and executed Colab notebook into a reproducible Methods summary and creates a custom skill file for your lab."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "/methods-writeup structures provenance, baseline windows, and station-coverage limitations; creating .agents/skills/my-lab-standards/SKILL.md lets you encode your own lab conventions."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md and your reusable skill at .agents/skills/my-lab-standards/SKILL.md."
          }
        ]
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
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace—and explain what extra governance checks apply when switching from public CMS data to institutional EHR data.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/public-health.md and proposes a 4-step health-services analysis plan before touching BigQuery or Colab."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini designs the comparison; our higher-ed-research plugin enforces distinguishing chargemaster charges from actual Medicare payments and adds IRB/HIPAA reminders for clinical data."
          },
          {
            label: "Watch for",
            text: "A clear 4-step plan naming the CMS Medicare DRG metrics and regional comparison approach."
          }
        ]
      },
      {
        num: "02",
        short: "BigQuery MCP",
        title: "Extract CMS cohort with BigQuery MCP",
        prompt:
          "Using /bq-to-colab-workflow and BigQuery MCP, inspect the tables in bigquery-public-data.cms_medicare. Extract state-level total discharges, average covered charges, and average total Medicare payments for the top 5 most common DRG procedures. Explain the SQL in plain English and save it to queries/public_health_cms.sql.",
        stretch:
          "Join state-level results with bigquery-public-data.census_bureau_acs median household income.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP discovers live CMS tables (list_table_ids -> get_table_info) and runs a read-only aggregation (execute_sql_readonly) for the top 5 inpatient DRGs."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Base Gemini writes the aggregation SQL; /bq-to-colab-workflow verifies exact column names, avoids SELECT *, keeps queries read-only, and persists documented SQL."
          },
          {
            label: "Watch for",
            text: "Exact top-5 DRG state rows printed from BigQuery and saved at queries/public_health_cms.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Colab MCP",
        title: "Compare regions & plot in Colab MCP",
        prompt:
          "Use the Colab MCP server (create_runtime -> create_session -> execute_code — do not run locally) to run our analysis on a remote Google Colab runtime: compute the charge-to-payment ratio by state, compare US Census regions statistically, and produce a colorblind-safe dot plot or boxplot with clear dollar units and source notes. Tell me the Colab runtime ID and save the executed notebook to notebooks/public_health_analysis.ipynb.",
        stretch:
          "Use the PubMed or OpenAlex skill to pull 3 peer-reviewed references on US geographic healthcare cost variation.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Colab MCP provisions a managed cloud runtime (create_runtime), opens a Jupyter session (create_session), runs regional statistical tests, and renders a publication-ready plot."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "Our plugin mandates remote Colab execution, data-quality checks, Okabe-Ito colorblind-safe styling with dollar units, and strict no-fabricated-statistics verification."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, verified regional comparison statistics, and notebooks/public_health_analysis.ipynb."
          }
        ]
      },
      {
        num: "04",
        short: "Methods & Skill",
        title: "Generate Methods & add a custom lab skill",
        prompt:
          "Run /methods-writeup to generate reports/methods_summary.md. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces STROBE observational reporting checklists and pauses to verify HIPAA/IRB compliance whenever clinical datasets are mentioned.",
        stretch:
          "Review reports/methods_summary.md against a STROBE checklist using your new skill.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads your saved SQL and executed notebook to generate a reproducible Methods section, then writes a reusable lab standards skill."
          },
          {
            label: "Plugin vs. base Antigravity",
            text: "/methods-writeup enforces provenance and limitations formatting; creating .agents/skills/my-lab-standards/SKILL.md demonstrates how to embed STROBE and IRB/HIPAA checks permanently."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md and your new skill at .agents/skills/my-lab-standards/SKILL.md."
          }
        ]
      }
    ]
  }
};

let currentTrack = "genomics";
let currentLabIndex = 0;
let currentOs =
  typeof navigator !== "undefined" &&
  typeof navigator.userAgent === "string" &&
  navigator.userAgent.includes("Windows")
    ? "windows"
    : "unix";

const accountInputEl = document.getElementById("account-input");
const projectInputEl = document.getElementById("project-input");
const authCommandEl = document.getElementById("auth-command");
const authTerminalLabelEl = document.getElementById("auth-terminal-label");
const setupCommandEl = document.getElementById("setup-command");
const setupTerminalLabelEl = document.getElementById("setup-terminal-label");
const startCommandEl = document.getElementById("start-command");
const selectedTrackNameEl = document.getElementById("selected-track-name");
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
  const scopes =
    "https://www.googleapis.com/auth/cloud-platform," +
    "https://www.googleapis.com/auth/colaboratory," +
    "https://www.googleapis.com/auth/userinfo.email," +
    "openid";
  const apis =
    "bigquery.googleapis.com colaboratory.googleapis.com aiplatform.googleapis.com";

  if (currentOs === "windows") {
    if (authTerminalLabelEl) {
      authTerminalLabelEl.textContent = "Run in Windows PowerShell 5.1+";
    }
    authCommandEl.textContent = [
      `gcloud auth login ${account}`,
      `gcloud config set project ${project}`,
      `gcloud services enable ${apis}`,
      `gcloud auth application-default login '--scopes=${scopes}'`,
      `gcloud auth application-default set-quota-project ${project}`
    ].join("\n");
  } else {
    if (authTerminalLabelEl) {
      authTerminalLabelEl.textContent = "Run in terminal or Cloud Shell";
    }
    authCommandEl.textContent =
      `gcloud auth login ${account} && ` +
      `gcloud config set project ${project} && ` +
      `gcloud services enable ${apis} && ` +
      `gcloud auth application-default login --scopes="${scopes}" && ` +
      `gcloud auth application-default set-quota-project ${project}`;
  }
}

function renderSetupCommand() {
  const workshopPlugin =
    "agy plugin install https://github.com/GPS-Demos/antigravity-research-workshop/tree/main/plugin/higher-ed-research";
  const sciencePlugin =
    "agy plugin install https://github.com/google-deepmind/science-skills";

  if (currentOs === "windows") {
    if (setupTerminalLabelEl) {
      setupTerminalLabelEl.textContent = "Paste in Windows PowerShell 5.1+";
    }
    setupCommandEl.textContent = `${workshopPlugin}\n${sciencePlugin}`;
  } else {
    if (setupTerminalLabelEl) {
      setupTerminalLabelEl.textContent = "Paste in Antigravity or terminal";
    }
    setupCommandEl.textContent = `${workshopPlugin} && ${sciencePlugin}`;
  }
}

function renderStartCommand() {
  startCommandEl.textContent = `/start-workshop track=${currentTrack}`;
  if (selectedTrackNameEl) {
    selectedTrackNameEl.textContent = TRACKS[currentTrack].title;
  }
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

  article.append(labHeader, promptBox);

  if (Array.isArray(lab.underHood) && lab.underHood.length > 0) {
    const details = document.createElement("details");
    details.className = "under-hood";
    if (lab.openUnderHood) {
      details.open = true;
    }

    const summary = document.createElement("summary");
    summary.textContent = "While it runs — what's happening under the hood";
    details.appendChild(summary);

    const list = document.createElement("ul");
    list.className = "under-hood-list";
    lab.underHood.forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${item.label}:`;
      li.append(strong, " ", item.text);
      list.appendChild(li);
    });
    details.appendChild(list);
    article.appendChild(details);
  }

  article.appendChild(stretchEl);
  viewEl.replaceChildren(article);

  prevBtn.disabled = currentLabIndex === 0;
  nextBtn.disabled = currentLabIndex === track.labs.length - 1;
  progressEl.textContent = `${currentLabIndex + 1} / ${track.labs.length}`;
}

function syncOsPills() {
  document.querySelectorAll("#os-picker .os-pill").forEach((b) => {
    const isActive = b.dataset.os === currentOs;
    b.classList.toggle("active", isActive);
    b.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelectorAll("#os-picker .os-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentOs = btn.dataset.os;
    syncOsPills();
    renderAuthCommand();
    renderSetupCommand();
  });
});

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

syncOsPills();
renderAuthCommand();
renderSetupCommand();
renderStartCommand();
renderLabs();
