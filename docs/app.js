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
        title: "Plan your research workflow",
        prompt:
          "Read tracks/genomics-alphagenome.md and walk me through a plain-English 4-step plan to pull 10 real SNVs from BigQuery and score their regulatory impact in Colab with AlphaGenome. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace (including AlphaGenome, ClinVar, and Ensembl from the DeepMind Science plugin) and explain what higher-ed-research enforces.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/genomics-alphagenome.md and drafts a plain-English 4-step study plan before running any queries or code."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini drafts the plan; the Higher-Ed Research Kit standing rules (rules/AGENTS.md) enforce plain-English explanations, verified schemas, and no hardcoded API keys."
          },
          {
            label: "Watch for",
            text: "A 4-step plan naming the exact BigQuery genomics table, target gene window (APOE or BRCA1), and Colab Secrets handling for AlphaGenome."
          }
        ]
      },
      {
        num: "02",
        short: "Query",
        title: "Inspect live schemas & query BigQuery",
        prompt:
          "Use /bq-to-colab-workflow to check the tables in bigquery-public-data.human_genome_variants (or gnomAD) and pull 10 real SNVs in the APOE or BRCA1 region with chromosome, position, ref, and alt. Explain the SQL in plain English and save it to queries/genomics_variants.sql.",
        stretch:
          "Filter to MAF < 0.05 and add a summary count of transitions vs. transversions.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP runs live (list_table_ids -> get_table_info -> execute_sql_readonly) to verify real column names and reference genome build before querying."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini writes Standard SQL; /bq-to-colab-workflow forbids SELECT *, keeps queries read-only, and adds genomics guardrails (chromosome/position filtering and GRCh37 vs. GRCh38 checks)."
          },
          {
            label: "Watch for",
            text: "Exact variant rows printed from BigQuery and a documented SQL file saved at queries/genomics_variants.sql with a provenance header."
          }
        ]
      },
      {
        num: "03",
        short: "Analyze & Plot",
        title: "Analyze & plot in Google Colab",
        prompt:
          "Now let's analyze the variants from queries/genomics_variants.sql in a Colab notebook and save it to notebooks/genomics_alphagenome.ipynb. Check the data quality, score the variants for gene expression and splicing impact with AlphaGenome, and plot a clear comparison chart (save the figure to reports/genomics_figure.png). If I don't have an AlphaGenome API key set yet, show me how to add it and run the chart on a labeled sample table so I can still see the full flow.",
        stretch:
          "Cross-check our top-scoring variants against ClinVar using the ClinVar science skill.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Google Colab MCP provisions a managed cloud runtime (create_runtime -> create_session -> execute_code), installs alphagenome, executes Python cells remotely, and saves the executed notebook and figure."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/bq-to-colab-workflow runs the notebook on Google Colab (never local Python), pins random seeds, applies colorblind-safe Okabe-Ito charts, and pairs with DeepMind's AlphaGenome skill for current SDK usage."
          },
          {
            label: "Watch for",
            text: "A reported Colab runtime ID, executed variant scores (or a clearly labeled sample table if no key is set), notebooks/genomics_alphagenome.ipynb, and reports/genomics_figure.png."
          }
        ]
      },
      {
        num: "04",
        short: "Document & Teach",
        title: "Draft Methods & teach your own lab skill",
        prompt:
          "Use /methods-writeup to draft reports/methods_summary.md from our SQL and notebook. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces Nature-style figure captions, HGVS variant notation with genome build, and never hardcoding API keys.",
        stretch:
          "Use /my-lab-standards to write a Nature-style figure caption for the main chart in our Genomics notebook.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads your saved SQL and executed Colab notebook to draft a transparent Methods summary, then saves a reusable SKILL.md tailored to your lab."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/methods-writeup enforces a 6-part provenance structure grounded strictly in executed outputs; authoring .agents/skills/my-lab-standards/SKILL.md encodes your own lab standards for future threads."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md grounded strictly in verified outputs, plus your reusable skill at .agents/skills/my-lab-standards/SKILL.md."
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
        title: "Plan your research workflow",
        prompt:
          "Read tracks/social-science.md and walk me through a plain-English 4-step plan to analyze US county remote-work rates, income, education, and poverty using BigQuery and Colab. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace, and list 3 ecological-fallacy caveats for county-level Census ACS data.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/social-science.md and drafts a plain-English 4-step study plan before running any database queries or Python."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini frames the quantitative design; the Higher-Ed Research Kit standing rules enforce plain-English explanations, verified Census denominators, and non-causal ecological-fallacy caveats."
          },
          {
            label: "Watch for",
            text: "A clear 4-step plan explaining how county remote-work (worked_at_home / workers_16_and_over) and education shares will be computed from Census ACS counts."
          }
        ]
      },
      {
        num: "02",
        short: "Query",
        title: "Inspect live schemas & query BigQuery",
        prompt:
          "Use /bq-to-colab-workflow to check the latest county table in bigquery-public-data.census_bureau_acs and pull county geo_id, total population, median household income, bachelor's degree rate, remote-work rate, and poverty rate. Explain the SQL in plain English and save it to queries/social_science_acs.sql.",
        stretch:
          "Group counties into population tiers (rural < 50k, midsize, urban > 250k) inside a SQL CTE.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP lists available ACS vintage tables (list_table_ids), checks exact column names (get_table_info), and executes read-only SQL (execute_sql_readonly)."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini generates the SQL; /bq-to-colab-workflow prevents guessing missing columns, enforces SAFE_DIVIDE with verified denominator columns, and saves documented SQL."
          },
          {
            label: "Watch for",
            text: "Verified county row counts, plain-English column definitions, and queries/social_science_acs.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Analyze & Plot",
        title: "Analyze & plot in Google Colab",
        prompt:
          "Now let's analyze our county data from queries/social_science_acs.sql in a Colab notebook and save it to notebooks/social_science_analysis.ipynb. Check for missing values, run a simple regression predicting remote-work rates from income and education, flag the top 10 positive and negative outlier counties, and plot a scatter chart saved to reports/social_science_figure.png.",
        stretch:
          "Add an urban vs. rural interaction with robust standard errors, and pull 3 recent papers on remote work and regional inequality from OpenAlex.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Google Colab MCP spins up a managed cloud runtime (create_runtime -> create_session -> execute_code), runs missingness checks, OLS regression, outlier ranking, and chart rendering remotely."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/bq-to-colab-workflow runs the notebook on Google Colab, pins random seeds, enforces data-quality checks before modeling, applies Okabe-Ito colorblind-safe palettes, and reports only executed numbers."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, verified regression R² and coefficients, top outlier counties, notebooks/social_science_analysis.ipynb, and reports/social_science_figure.png."
          }
        ]
      },
      {
        num: "04",
        short: "Document & Teach",
        title: "Draft Methods & teach your own lab skill",
        prompt:
          "Use /methods-writeup to draft reports/methods_summary.md from our SQL and notebook, including non-causal and ecological-fallacy caveats. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that formats regression tables in APA 7th edition style and checks for IRB approval before using non-public survey data.",
        stretch:
          "Use /my-lab-standards to format our OLS regression summary from notebooks/social_science_analysis.ipynb as an APA 7th edition Markdown table.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity audits your saved SQL and executed Colab outputs to draft a Methods summary, then saves a workspace-level skill encoding your lab's standards."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/methods-writeup structures provenance, assumptions, and non-causal caveats; writing .agents/skills/my-lab-standards/SKILL.md adds reusable APA and IRB guardrails of your own."
          },
          {
            label: "Watch for",
            text: "reports/methods_summary.md and your new reusable skill at .agents/skills/my-lab-standards/SKILL.md."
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
        title: "Plan your research workflow",
        prompt:
          "Read tracks/climate-science.md and walk me through a plain-English 4-step plan to analyze 30-year US summer heat trends using BigQuery and Colab. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace - and explain which data-cleaning traps (like station changes or sentinel 9999.9 values) higher-ed-research guards against.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/climate-science.md and proposes a plain-English 4-step climate analysis plan without running queries yet."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini plans the time-series workflow; the Higher-Ed Research Kit adds NOAA GSOD domain guardrails like 9999.9 missing-value filtering and Fahrenheit/Celsius unit checks."
          },
          {
            label: "Watch for",
            text: "Explicit mention of US station joins, June-August summer filtering, 9999.9 missing-value exclusion, and the 1995-2004 baseline."
          }
        ]
      },
      {
        num: "02",
        short: "Query",
        title: "Inspect live schemas & query BigQuery",
        prompt:
          "Use /bq-to-colab-workflow to check bigquery-public-data.noaa_gsod and its stations table. Pull US stations over the last 30 years, filter out the 9999.9 missing-value codes, and calculate summer (June-August) average and max temperatures by state and year. Explain the SQL in plain English and save it to queries/climate_noaa_summer.sql.",
        stretch:
          "Require each station to have at least 25 years of complete summer coverage to avoid station-turnover bias.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP inspects live noaa_gsod tables and station metadata (list_table_ids -> get_table_info), then scans 30 years of daily weather observations via execute_sql_readonly."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini builds the wildcard SQL join; /bq-to-colab-workflow prevents SELECT *, bounds _TABLE_SUFFIX, and enforces temp < 9000 checks so averages don't silently blow up."
          },
          {
            label: "Watch for",
            text: "State-by-year summer temperature aggregates (with 9999.9 missing-value codes excluded) and queries/climate_noaa_summer.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Analyze & Plot",
        title: "Analyze & plot in Google Colab",
        prompt:
          "Now let's analyze our summer data from queries/climate_noaa_summer.sql in a Colab notebook and save it to notebooks/climate_trends.ipynb. Compute 30-year warming slopes by region against a 1995-2004 baseline, check statistical significance, and plot the regional temperature trends (save the chart to reports/climate_figure.png).",
        stretch:
          "Count 95th-percentile extreme heat days per decade and test whether extremes are rising faster than the average.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Google Colab MCP provisions a managed cloud runtime (create_runtime -> create_session -> execute_code), computes regional warming slopes with confidence intervals, and renders a high-DPI chart."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/bq-to-colab-workflow runs the notebook on Google Colab, enforces Okabe-Ito colorblind-safe styling, explicit temperature units, source captions, and reporting only numbers printed by the Colab kernel."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, decadal warming slopes with p-values/error bars, notebooks/climate_trends.ipynb, and reports/climate_figure.png."
          }
        ]
      },
      {
        num: "04",
        short: "Document & Teach",
        title: "Draft Methods & teach your own lab skill",
        prompt:
          "Use /methods-writeup to draft reports/methods_summary.md from our SQL and notebook. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that always reports temperatures in Celsius, checks for missing-value codes, and uses colorblind-safe colormaps.",
        stretch:
          "Use /my-lab-standards to audit notebooks/climate_trends.ipynb against our Celsius, missing-value, and colorblind-colormap checklist.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity synthesizes your saved SQL and executed Colab notebook into a reproducible Methods summary and creates a custom skill file for your lab."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/methods-writeup structures provenance, baseline windows, and station-coverage limitations; creating .agents/skills/my-lab-standards/SKILL.md encodes your own lab conventions."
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
        title: "Plan your research workflow",
        prompt:
          "Read tracks/public-health.md and walk me through a plain-English 4-step plan to compare state-level Medicare hospital charges and actual payments using BigQuery and Colab. Don't run anything yet.",
        stretch:
          "Ask Antigravity to list the active skills, MCP tools, and standing rules in your workspace - and explain what extra governance checks apply when switching from public CMS data to institutional EHR data.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads tracks/public-health.md and drafts a plain-English 4-step health-services analysis plan before touching BigQuery or Colab."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini designs the comparison; the Higher-Ed Research Kit rules enforce separating hospital list charges from actual Medicare payments and add IRB/HIPAA reminders for clinical data."
          },
          {
            label: "Watch for",
            text: "A clear 4-step plan naming the CMS Medicare DRG metrics and regional comparison approach."
          }
        ]
      },
      {
        num: "02",
        short: "Query",
        title: "Inspect live schemas & query BigQuery",
        prompt:
          "Use /bq-to-colab-workflow to check bigquery-public-data.cms_medicare and pull state-level discharges, average hospital charges, and average Medicare payments for the 5 most common DRG procedures. Explain the SQL in plain English and save it to queries/public_health_cms.sql.",
        stretch:
          "Join state-level results with bigquery-public-data.census_bureau_acs median household income.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "BigQuery MCP discovers live CMS tables (list_table_ids -> get_table_info) and runs a read-only aggregation (execute_sql_readonly) for the top 5 inpatient DRGs."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "Base Gemini writes the aggregation SQL; /bq-to-colab-workflow verifies exact column names, avoids SELECT *, keeps queries read-only, and saves documented SQL."
          },
          {
            label: "Watch for",
            text: "Exact top-5 DRG state rows printed from BigQuery and saved at queries/public_health_cms.sql."
          }
        ]
      },
      {
        num: "03",
        short: "Analyze & Plot",
        title: "Analyze & plot in Google Colab",
        prompt:
          "Now let's analyze our Medicare data from queries/public_health_cms.sql in a Colab notebook and save it to notebooks/public_health_analysis.ipynb. Calculate the charge-to-payment ratio by state, compare US Census regions, and plot the spread in charges vs. actual payments (save the chart to reports/public_health_figure.png).",
        stretch:
          "Pull 3 peer-reviewed papers on US geographic healthcare cost variation using PubMed or OpenAlex.",
        openUnderHood: true,
        underHood: [
          {
            label: "What's running",
            text: "Google Colab MCP provisions a managed cloud runtime (create_runtime -> create_session -> execute_code), runs regional statistical tests, and renders a high-DPI plot."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/bq-to-colab-workflow runs the notebook on Google Colab, enforces data-quality checks, Okabe-Ito colorblind-safe styling with dollar units, and reporting only executed numbers."
          },
          {
            label: "Watch for",
            text: "Your Colab runtime ID, verified regional comparison statistics, notebooks/public_health_analysis.ipynb, and reports/public_health_figure.png."
          }
        ]
      },
      {
        num: "04",
        short: "Document & Teach",
        title: "Draft Methods & teach your own lab skill",
        prompt:
          "Use /methods-writeup to draft reports/methods_summary.md from our SQL and notebook. Then create a custom skill at .agents/skills/my-lab-standards/SKILL.md that enforces STROBE reporting checklists and pauses to check HIPAA and IRB compliance whenever clinical data comes up.",
        stretch:
          "Use /my-lab-standards to review reports/methods_summary.md against a STROBE reporting checklist and flag any gaps before submission.",
        underHood: [
          {
            label: "What's running",
            text: "Antigravity reads your saved SQL and executed Colab notebook to draft a reproducible Methods summary, then saves a reusable lab standards skill."
          },
          {
            label: "Base Gemini vs. Workshop Kit",
            text: "/methods-writeup enforces provenance and limitations formatting; creating .agents/skills/my-lab-standards/SKILL.md embeds STROBE and IRB/HIPAA checks for future threads."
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
    summary.textContent = "While it runs, watch for what's happening under the hood";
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
