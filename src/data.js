export const SPECIALTIES = [
  { key: 'neurological', label: 'Neurological & Mental Health', ids: ['anxiety', 'depression', 'adhd', 'insomnia', 'migraine', 'bipolar-disorder', 'ptsd', 'ocd', 'schizophrenia', 'parkinsons', 'epilepsy', 'multiple-sclerosis'] },
  { key: 'cardiovascular', label: 'Cardiovascular', ids: ['hypertension', 'heart-failure'] },
  { key: 'respiratory', label: 'Respiratory & Allergy', ids: ['asthma', 'allergies'] },
  { key: 'gastrointestinal', label: 'Gastrointestinal', ids: ['gerd', 'crohns'] },
  { key: 'pain', label: 'Pain Management', ids: ['chronic-pain', 'fibromyalgia'] },
  { key: 'endocrine', label: 'Endocrine & Metabolic', ids: ['hypothyroidism', 'hypoparathyroidism', 'type-2-diabetes'] },
  { key: 'oncology', label: 'Oncology', ids: ['breast-cancer', 'nsclc', 'prostate-cancer', 'melanoma', 'colorectal-cancer', 'multiple-myeloma', 'ovarian-cancer'] },
  { key: 'rheumatology', label: 'Rheumatology & Immunology', ids: ['rheumatoid-arthritis', 'psoriasis'] },
]

export const conditions = [
  {
    id: "anxiety",
    name: "Anxiety",
    treatments: [
      {
        name: "SSRIs (e.g., Sertraline, Escitalopram)",
        category: "First line",
        mechanism: "Increase serotonin availability in the brain by blocking its reabsorption, which helps regulate mood and reduce fear responses.",
        whyUsed: "Well-studied, effective for generalized anxiety and panic disorder, with a favorable long-term safety profile.",
        efficacy: "Cipriani et al. 2018 (Lancet, n=116,477): sertraline OR vs placebo 1.60 for response. GAD RCTs: paroxetine/escitalopram response rates ~60–68% vs placebo ~38–46% (HAM-A ≥50% reduction). NNT ≈6–7. Effect size d≈0.30–0.36 vs placebo (modest but consistent).",
        adverseEffects: [
          { effect: "Sexual dysfunction", prevalence: "30–40%" },
          { effect: "Nausea (usually resolves in 1–2 weeks)", prevalence: "15–25%" },
          { effect: "Insomnia or drowsiness", prevalence: "10–20%" },
          { effect: "Headache", prevalence: "15%" },
          { effect: "Diarrhea", prevalence: "10–15%" },
          { effect: "Weight gain (long-term, >6 months)", prevalence: "~25%" }
        ],
        risks: ["Nausea and GI upset early on", "Sexual dysfunction", "Insomnia or drowsiness", "Takes 4–6 weeks for full effect"],
        notes: "Preferred first choice for most anxiety disorders. Usually started at a low dose and titrated slowly."
      },
      {
        name: "SNRIs (e.g., Venlafaxine, Duloxetine)",
        category: "First line",
        mechanism: "Block reuptake of both serotonin and norepinephrine, modulating mood and the body's stress response.",
        whyUsed: "Useful when anxiety co-occurs with depression or chronic pain; may offer broader symptom coverage than SSRIs.",
        efficacy: "Venlafaxine in GAD (pooled RCTs, n=2,138): response rate 66–69% vs placebo 42–47%. HAM-A effect size d≈0.40. Duloxetine GAD (n=894, Rynn et al.): response 58% vs 37% placebo. Non-inferior to SSRIs overall; may have slight edge in severe anxiety.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "31–37%" },
          { effect: "Dry mouth", prevalence: "12–16%" },
          { effect: "Dizziness", prevalence: "14–16%" },
          { effect: "Sweating", prevalence: "10–15%" },
          { effect: "Insomnia", prevalence: "8–12%" },
          { effect: "Clinically significant BP increase (>10 mmHg)", prevalence: "3–5%" },
          { effect: "Discontinuation syndrome on abrupt stop", prevalence: "20–78%" }
        ],
        risks: ["Elevated blood pressure", "Sweating", "Withdrawal symptoms if stopped abruptly", "Dry mouth"],
        notes: "Good option when both depression and anxiety are present, or when SSRIs haven't worked."
      },
      {
        name: "Buspirone",
        category: "Second line",
        mechanism: "Acts on serotonin and dopamine receptors to reduce anxiety without causing sedation or dependence.",
        whyUsed: "A non-addictive option for chronic anxiety; suitable for patients who cannot tolerate or want to avoid benzodiazepines.",
        efficacy: "Meta-analysis (Chessick et al., Cochrane): buspirone vs placebo HAM-A reduction 3.0–4.6 points beyond placebo. Response rates 55–60% in GAD — comparable to benzodiazepines long-term but inferior short-term (first 2 weeks). No abuse potential across 30+ years post-marketing.",
        adverseEffects: [
          { effect: "Dizziness", prevalence: "12%" },
          { effect: "Nausea", prevalence: "8%" },
          { effect: "Headache", prevalence: "6%" },
          { effect: "Nervousness / excitement", prevalence: "5%" },
          { effect: "Insomnia", prevalence: "3%" }
        ],
        risks: ["Dizziness", "Headache", "Takes 2–4 weeks to work", "Less effective for acute panic"],
        notes: "Especially useful for generalized anxiety disorder (GAD). Not habit-forming, making it suitable for long-term use."
      },
      {
        name: "Benzodiazepines (e.g., Lorazepam, Clonazepam)",
        category: "Second line",
        mechanism: "Enhance the effect of GABA, the brain's main inhibitory neurotransmitter, producing rapid calming and sedation.",
        whyUsed: "Fast-acting relief for acute anxiety episodes or panic attacks; useful as a bridge while waiting for SSRIs to work.",
        efficacy: "Short-term (≤4 weeks): HAM-A effect size d≈0.70 vs placebo — among the highest for any anxiolytic. Onset 30–60 min. Long-term: efficacy diminishes due to tolerance in ~40–50% of patients. Withdrawal-related rebound anxiety in 60–80% on discontinuation after chronic use.",
        adverseEffects: [
          { effect: "Sedation / drowsiness", prevalence: "40–50%" },
          { effect: "Cognitive impairment / memory problems", prevalence: "15–25%" },
          { effect: "Ataxia / coordination problems", prevalence: "10–20%" },
          { effect: "Physiological dependence (>4 weeks use)", prevalence: "40–50%" },
          { effect: "Falls in elderly (≥65 years)", prevalence: "2–3× increased risk" },
          { effect: "Rebound anxiety on discontinuation", prevalence: "60–80%" },
          { effect: "Respiratory depression (with CNS depressants)", prevalence: "Dose-dependent" }
        ],
        risks: ["Dependence and tolerance with long-term use", "Sedation and impaired cognition", "Withdrawal can be severe", "Risk of falls in elderly"],
        notes: "Generally reserved for short-term or situational use due to addiction potential. Not recommended as monotherapy."
      },
      {
        name: "Beta-blockers (e.g., Propranolol)",
        category: "Off label",
        mechanism: "Block adrenaline receptors to reduce physical symptoms of anxiety such as rapid heartbeat, tremor, and sweating.",
        whyUsed: "Particularly useful for performance anxiety or situational anxiety where physical symptoms are prominent.",
        efficacy: "Performance anxiety RCTs: 60–70% reduction in somatic symptoms (tremor, tachycardia) vs placebo. No significant benefit for cognitive/psychological anxiety components or GAD as monotherapy. Post-marketing evidence supports consistent use in musicians, surgeons, and public speakers.",
        adverseEffects: [
          { effect: "Fatigue", prevalence: "10–15%" },
          { effect: "Bradycardia (heart rate <60 bpm)", prevalence: "5–10%" },
          { effect: "Hypotension", prevalence: "3–5%" },
          { effect: "Cold extremities", prevalence: "5–8%" },
          { effect: "Bronchospasm (in susceptible patients)", prevalence: "Contraindicated in asthma" },
          { effect: "Masking of hypoglycemia signs", prevalence: "Relevant in diabetics" }
        ],
        risks: ["Low blood pressure", "Fatigue", "Contraindicated in asthma", "May mask hypoglycemia in diabetics"],
        notes: "Not effective for generalized anxiety, but commonly used as needed for public speaking or social situations."
      }
    ]
  },
  {
    id: "depression",
    name: "Depression",
    treatments: [
      {
        name: "SSRIs (e.g., Fluoxetine, Sertraline)",
        category: "First line",
        mechanism: "Increase serotonin levels in the brain by preventing its reuptake, improving mood, sleep, and energy over time.",
        whyUsed: "First-choice treatment due to well-established efficacy, relatively mild side effect profile, and low overdose risk.",
        efficacy: "Cipriani et al. 2018 (Lancet, n=116,477, 522 trials): sertraline ORR vs placebo OR 1.60, fluoxetine OR 1.86. Response rates (≥50% HDRS reduction): 50–60% active vs 30–35% placebo. Remission: ~30–40%. NNT ≈8–12. STAR*D (n=2,876): 27–33% remission with initial SSRI at 12 weeks.",
        adverseEffects: [
          { effect: "Sexual dysfunction (all phases)", prevalence: "30–40%" },
          { effect: "Nausea (usually resolves at 2 weeks)", prevalence: "15–25%" },
          { effect: "Insomnia or fatigue", prevalence: "10–20%" },
          { effect: "Headache", prevalence: "15%" },
          { effect: "Diarrhea", prevalence: "10–15%" },
          { effect: "Emotional blunting", prevalence: "~40% report (survey data)" },
          { effect: "Weight gain (>12 months)", prevalence: "~25%" }
        ],
        risks: ["Nausea", "Sexual dysfunction", "Insomnia or fatigue", "Emotional blunting in some patients"],
        notes: "Typically takes 4–6 weeks for full antidepressant effect. Fluoxetine has the longest half-life, making it more forgiving if doses are missed."
      },
      {
        name: "SNRIs (e.g., Duloxetine, Venlafaxine)",
        category: "First line",
        mechanism: "Boost both serotonin and norepinephrine, which helps improve mood and energy, and also reduces physical pain.",
        whyUsed: "Preferred when depression is accompanied by chronic pain, fatigue, or anxiety; may work when SSRIs have failed.",
        efficacy: "Cipriani 2018: venlafaxine OR 1.69 — among highest of all antidepressants. Pooled RCTs (n=3,000+): response 60–70% vs 35–40% placebo. Duloxetine HAMD17 response 48% vs 34% placebo. Post-marketing: slight advantage over SSRIs in melancholic/severe depression.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "20–35%" },
          { effect: "Dry mouth", prevalence: "10–15%" },
          { effect: "Dizziness", prevalence: "8–12%" },
          { effect: "Sweating", prevalence: "8–12%" },
          { effect: "Sexual dysfunction", prevalence: "25–35%" },
          { effect: "BP increase (clinically significant)", prevalence: "3–5%" },
          { effect: "Discontinuation syndrome (abrupt stop)", prevalence: "20–78%" }
        ],
        risks: ["Increased blood pressure", "Sweating", "Nausea", "Difficult discontinuation (withdrawal)"],
        notes: "Duloxetine is FDA-approved for both depression and several chronic pain conditions."
      },
      {
        name: "Bupropion",
        category: "Second line",
        mechanism: "Inhibits reuptake of dopamine and norepinephrine, improving motivation, energy, and concentration.",
        whyUsed: "Preferred when sexual dysfunction or weight gain from SSRIs are concerns; also aids smoking cessation.",
        efficacy: "Response rates 50–60% — statistically equivalent to SSRIs (Cipriani 2018: OR 1.47 vs placebo). STAR*D level 2: comparable sustained remission to sertraline switch. Advantage: weight neutral to weight loss (−1 to −2 kg at 1 year) and near-zero sexual dysfunction.",
        adverseEffects: [
          { effect: "Dry mouth", prevalence: "17–25%" },
          { effect: "Headache", prevalence: "15–25%" },
          { effect: "Insomnia", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "13–18%" },
          { effect: "Dizziness", prevalence: "8–10%" },
          { effect: "Agitation / anxiety", prevalence: "3–8%" },
          { effect: "Seizures (at ≤450 mg/day)", prevalence: "0.1%" },
          { effect: "Sexual dysfunction", prevalence: "<5% (vs 30–40% SSRIs)" }
        ],
        risks: ["Lowers seizure threshold at high doses", "Insomnia", "Dry mouth", "Agitation"],
        notes: "Notably does not cause sexual dysfunction or weight gain — often chosen for patients sensitive to these side effects."
      },
      {
        name: "Mirtazapine",
        category: "Second line",
        mechanism: "Blocks certain serotonin and histamine receptors, improving sleep and increasing appetite.",
        whyUsed: "Useful in patients with significant insomnia, poor appetite, or weight loss; sedating effect helps at night.",
        efficacy: "Cipriani 2018: OR 1.89 vs placebo — highest acceptability-adjusted response among TCAs/NaSSAs. Response 50–55%, remission 30–35%. Meta-analysis: faster onset than SSRIs in first 2 weeks (sleep and appetite first). Well-suited for elderly with weight loss and insomnia.",
        adverseEffects: [
          { effect: "Sedation / drowsiness", prevalence: "54%" },
          { effect: "Increased appetite", prevalence: "17%" },
          { effect: "Weight gain", prevalence: "~65% (mean +2–4 kg at 6 wks; +7–8 kg long-term)" },
          { effect: "Dry mouth", prevalence: "25%" },
          { effect: "Constipation", prevalence: "13%" },
          { effect: "Dizziness", prevalence: "7%" },
          { effect: "Elevated cholesterol / triglycerides", prevalence: "15%" }
        ],
        risks: ["Weight gain", "Sedation", "Increased cholesterol", "Dry mouth"],
        notes: "Lower doses (7.5–15 mg) are actually more sedating than higher doses — often used for insomnia in depressed patients."
      },
      {
        name: "Ketamine / Esketamine (Spravato)",
        category: "Off label",
        mechanism: "Blocks NMDA glutamate receptors, triggering rapid synaptogenesis — rebuilding neural connections involved in mood.",
        whyUsed: "Used for treatment-resistant depression or acute suicidality when standard antidepressants have failed.",
        efficacy: "TRANSFORM-2 (esketamine, n=227): response 69.3% vs 52.5% placebo at 28 days; remission 52.5% vs 31.3%. Onset within 24–72 hours. IV ketamine TRD meta-analysis (n=592): response 64%, remission 35% at 1 week. Effect size d=0.43–0.80. Benefit typically lasts days–weeks without maintenance.",
        adverseEffects: [
          { effect: "Dissociation", prevalence: "32–41%" },
          { effect: "Dizziness", prevalence: "23–28%" },
          { effect: "Nausea", prevalence: "22–28%" },
          { effect: "Vertigo", prevalence: "22–27%" },
          { effect: "Sedation", prevalence: "20–24%" },
          { effect: "BP increase (mean +7–8 mmHg)", prevalence: "Near-universal (transient)" },
          { effect: "Abuse / misuse potential", prevalence: "Requires monitoring (Schedule III)" }
        ],
        risks: ["Dissociation and perceptual disturbances", "Abuse potential", "Blood pressure changes", "Requires medical supervision"],
        notes: "Esketamine nasal spray (Spravato) is FDA-approved for treatment-resistant depression and must be given in a certified healthcare setting."
      }
    ]
  },
  {
    id: "hypertension",
    name: "Hypertension",
    treatments: [
      {
        name: "ACE Inhibitors (e.g., Lisinopril, Ramipril)",
        category: "First line",
        mechanism: "Block the enzyme that produces angiotensin II, a hormone that constricts blood vessels, thereby lowering blood pressure.",
        whyUsed: "Preferred in patients with diabetes, chronic kidney disease, or heart failure due to protective effects on the kidneys and heart.",
        efficacy: "HOPE trial (ramipril, n=9,297): CV death 10.0% vs 14.1% placebo (RRR 25%). EUROPA (perindopril, n=12,218): CV events RRR 20%. Monotherapy SBP reduction: −8 to −10 mmHg; DBP −4 to −6 mmHg. Renoprotective: reduces diabetic nephropathy progression by 30–50%.",
        adverseEffects: [
          { effect: "Dry cough", prevalence: "10–15% (up to 20% in Asian patients)" },
          { effect: "Hyperkalemia", prevalence: "5–10%" },
          { effect: "Dizziness / first-dose hypotension", prevalence: "5–10%" },
          { effect: "Renal impairment (creatinine rise >30%)", prevalence: "~5%" },
          { effect: "Angioedema", prevalence: "0.1–0.7% (higher in Black patients)" },
          { effect: "Teratogenicity (2nd/3rd trimester)", prevalence: "Absolute contraindication" }
        ],
        risks: ["Persistent dry cough (very common)", "High potassium", "Kidney impairment", "Rare: angioedema (swelling of throat)"],
        notes: "Contraindicated in pregnancy. If cough is intolerable, ARBs are a suitable alternative with a similar mechanism."
      },
      {
        name: "ARBs (e.g., Losartan, Valsartan)",
        category: "First line",
        mechanism: "Block angiotensin II receptors directly, preventing blood vessel constriction without affecting the ACE enzyme.",
        whyUsed: "Equally effective to ACE inhibitors but without the cough; preferred alternative when ACE inhibitors cause side effects.",
        efficacy: "LIFE trial (losartan, n=9,193): CV composite RRR 13% vs atenolol; stroke RRR 25%. CHARM-Alternative (candesartan): CV death/HF hospitalization RRR 23% vs placebo. SBP reduction equivalent to ACEi (−8 to −10 mmHg). Renal protection equivalent to ACEi in diabetic nephropathy.",
        adverseEffects: [
          { effect: "Dizziness", prevalence: "5–8%" },
          { effect: "Headache", prevalence: "5–7%" },
          { effect: "Hyperkalemia", prevalence: "3–5%" },
          { effect: "Renal impairment", prevalence: "Similar to ACEi" },
          { effect: "Cough", prevalence: "0.5–1% (vs 10–15% for ACEi)" },
          { effect: "Angioedema", prevalence: "0.03–0.04% (markedly less than ACEi)" }
        ],
        risks: ["High potassium", "Kidney impairment", "Dizziness", "Contraindicated in pregnancy"],
        notes: "Better tolerated than ACE inhibitors for many patients. Losartan also has a mild uric acid-lowering effect, useful in patients with gout."
      },
      {
        name: "Thiazide Diuretics (e.g., Hydrochlorothiazide, Chlorthalidone)",
        category: "First line",
        mechanism: "Increase salt and water excretion by the kidneys, reducing blood volume and thereby lowering blood pressure.",
        whyUsed: "Effective, inexpensive, and well-tolerated; often used as initial therapy or added to other antihypertensives.",
        efficacy: "ALLHAT (chlorthalidone, n=33,357): equivalent to amlodipine/lisinopril for fatal CHD/MI (primary endpoint). Monotherapy SBP reduction −12 to −20 mmHg. Chlorthalidone vs HCTZ: MRFIT and VA Cooperative trials show chlorthalidone superior in CV outcomes due to longer duration of action.",
        adverseEffects: [
          { effect: "Hypokalemia", prevalence: "10–15%" },
          { effect: "Erectile dysfunction (males)", prevalence: "15–20%" },
          { effect: "Hyperuricemia / gout", prevalence: "5–10%" },
          { effect: "Glucose intolerance / new-onset diabetes", prevalence: "5–8%" },
          { effect: "Photosensitivity", prevalence: "5%" },
          { effect: "Hyponatremia", prevalence: "1–2%" }
        ],
        risks: ["Low potassium", "Increased uric acid (gout risk)", "Elevated blood sugar", "Sensitivity to sunlight"],
        notes: "Chlorthalidone is often preferred over hydrochlorothiazide due to a longer duration of action and better outcomes data."
      },
      {
        name: "Calcium Channel Blockers (e.g., Amlodipine)",
        category: "First line",
        mechanism: "Block calcium entry into arterial smooth muscle cells, causing blood vessels to relax and widen.",
        whyUsed: "Effective for isolated systolic hypertension; useful in elderly patients and those with angina or certain arrhythmias.",
        efficacy: "ALLHAT: amlodipine equivalent to chlorthalidone for primary CV endpoint in 33,357 patients. ASCOT-BPLA (n=19,257): amlodipine-based regimen reduced fatal/non-fatal stroke RRR 23%, all-cause mortality RRR 11% vs atenolol-based. Monotherapy SBP reduction −10 to −15 mmHg.",
        adverseEffects: [
          { effect: "Ankle edema", prevalence: "6–18% (dose-dependent; 18% at 10 mg)" },
          { effect: "Headache", prevalence: "7–8%" },
          { effect: "Flushing", prevalence: "3–5%" },
          { effect: "Palpitations", prevalence: "1–3%" },
          { effect: "Gingival hyperplasia", prevalence: "<1%" }
        ],
        risks: ["Ankle swelling (edema)", "Flushing", "Headache", "Reflex fast heart rate"],
        notes: "Amlodipine is long-acting and well tolerated. Often combined with an ACE inhibitor or ARB for additive blood pressure lowering."
      },
      {
        name: "Beta-blockers (e.g., Metoprolol, Atenolol)",
        category: "Second line",
        mechanism: "Block adrenaline (epinephrine) receptors on the heart, reducing heart rate and the force of heart contractions.",
        whyUsed: "Preferred in hypertensive patients with heart failure, recent heart attack, or certain arrhythmias.",
        efficacy: "Monotherapy SBP reduction −10 to −12 mmHg; DBP −6 to −8 mmHg — equivalent to other classes for BP lowering. ASCOT: atenolol-based regimen inferior to amlodipine-based for CV outcomes despite equivalent BP. Remain indispensable post-MI (30% mortality reduction) and in HFrEF.",
        adverseEffects: [
          { effect: "Fatigue / exercise intolerance", prevalence: "10–20%" },
          { effect: "Bradycardia (<60 bpm)", prevalence: "5–10%" },
          { effect: "Cold extremities", prevalence: "5–8%" },
          { effect: "Sexual dysfunction", prevalence: "5–10%" },
          { effect: "Weight gain", prevalence: "~1–2 kg average" },
          { effect: "Bronchospasm (asthma/COPD)", prevalence: "Contraindicated if severe" },
          { effect: "New-onset diabetes", prevalence: "~20% increase in risk vs other classes" }
        ],
        risks: ["Fatigue and exercise intolerance", "Cold extremities", "Worsened asthma", "May mask low blood sugar signs"],
        notes: "No longer recommended as first-line monotherapy for uncomplicated hypertension, but essential in patients with coronary artery disease."
      }
    ]
  },
  {
    id: "insomnia",
    name: "Insomnia",
    treatments: [
      {
        name: "Cognitive Behavioral Therapy for Insomnia (CBT-I)",
        category: "First line",
        mechanism: "Restructures negative thoughts about sleep and uses techniques like sleep restriction and stimulus control to rebuild healthy sleep patterns.",
        whyUsed: "More durable than medication — effects persist after treatment ends. Addresses root causes rather than just symptoms.",
        efficacy: "Trauer et al. 2015 (Ann Intern Med, meta-analysis n=1,162): sleep onset latency −19.1 min, WASO −26.0 min, sleep efficiency +9.9%. Effect size d≈0.98 (large). 80% maintain gains at 1 year vs ~50% for pharmacotherapy. Superior to all sleep medications on long-term outcomes; ACP and AASM recommend as first-line.",
        adverseEffects: [
          { effect: "Transient sleep deprivation during sleep restriction phase", prevalence: "50–80%" },
          { effect: "Increased short-term anxiety/arousal during exposure components", prevalence: "10–20%" },
          { effect: "Fatigue during titration phase", prevalence: "~30%" },
          { effect: "No pharmacological side effects", prevalence: "N/A" }
        ],
        risks: ["Temporary worsening of sleep during sleep restriction phase", "Requires time and effort", "Not immediately helpful for acute cases"],
        notes: "Recommended as the first-line treatment by most major sleep and psychiatric guidelines. Available digitally (e.g., Sleepio app)."
      },
      {
        name: "Melatonin",
        category: "First line",
        mechanism: "A naturally occurring hormone that signals darkness to the brain, helping shift the circadian clock and initiate sleep onset.",
        whyUsed: "Useful for sleep onset problems, jet lag, and circadian rhythm disorders; very low risk profile.",
        efficacy: "Ferracioli-Oda et al. 2013 (PLOS ONE, meta-analysis n=1,683): SOL −7.06 min, TST +8.25 min, sleep quality improved (SMD 0.22). Best evidence for jet lag (Herxheimer 2002, Cochrane: prevents/reduces jet lag in >90% of trials). Circadian disorders (DSWPD): phase advance 1–1.5 hours with 0.5 mg physiological dosing.",
        adverseEffects: [
          { effect: "Daytime drowsiness (especially >3 mg)", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5–8%" },
          { effect: "Dizziness", prevalence: "3–5%" },
          { effect: "Nausea", prevalence: "3%" },
          { effect: "Suppression of natural melatonin (high doses, long-term)", prevalence: "Theoretical, poorly quantified" }
        ],
        risks: ["Daytime drowsiness at high doses", "Headache", "Possible interaction with blood thinners", "Overuse may blunt natural melatonin production"],
        notes: "Most effective at lower doses (0.5–1 mg). Taken 30–60 minutes before bed. Not a sedative — works by resetting the body clock."
      },
      {
        name: "Non-benzodiazepine Hypnotics (e.g., Zolpidem, Eszopiclone)",
        category: "Second line",
        mechanism: "Act on GABA receptors similarly to benzodiazepines but more selectively target sleep-related brain circuits.",
        whyUsed: "Effective for short-term sleep initiation; faster onset and shorter duration than older benzodiazepines.",
        efficacy: "Zolpidem 10 mg vs placebo (pooled RCTs): SOL −15 min, WASO −24 min, TST +45 min. Eszopiclone 3 mg (ESTEEM 1): SOL −15 min, WASO −21 min. FDA mandated lower dosing (5 mg women, 5–10 mg men) after post-marketing driving impairment data showed next-morning impairment in 15% at standard doses.",
        adverseEffects: [
          { effect: "Next-day psychomotor impairment / driving risk", prevalence: "15–25%" },
          { effect: "Somnolence / sedation", prevalence: "7–10%" },
          { effect: "Dizziness", prevalence: "5–8%" },
          { effect: "Headache", prevalence: "7%" },
          { effect: "Complex sleep behaviors (sleepwalking, sleep-driving)", prevalence: "1–3% (black box warning)" },
          { effect: "Physiological dependence (>4 weeks)", prevalence: "~40%" },
          { effect: "Memory impairment (anterograde amnesia)", prevalence: "3–5%" }
        ],
        risks: ["Dependency with prolonged use", "Next-day drowsiness", "Sleepwalking or complex sleep behaviors", "Memory impairment"],
        notes: "Intended for short-term use (less than 4 weeks). Zolpidem CR covers both sleep onset and maintenance."
      },
      {
        name: "Doxepin (low dose)",
        category: "Second line",
        mechanism: "At very low doses (3–6 mg), blocks histamine receptors to promote and sustain sleep without significant antidepressant effects.",
        whyUsed: "FDA-approved specifically for sleep maintenance insomnia (waking during the night); minimal next-day sedation at low doses.",
        efficacy: "Silenor Phase 3 trials (n=580): WASO reduction −32 min vs −15 min placebo (p<0.001); sleep efficiency +9%; TST +26 min at 6 mg. 12-week trial showed sustained efficacy without tolerance development — a key advantage over benzodiazepines and Z-drugs.",
        adverseEffects: [
          { effect: "Somnolence", prevalence: "6%" },
          { effect: "Nausea", prevalence: "2%" },
          { effect: "Headache", prevalence: "2%" },
          { effect: "Anticholinergic effects (at 3–6 mg)", prevalence: "<1% (negligible at low doses)" }
        ],
        risks: ["Dry mouth", "Daytime sedation at higher doses", "Not recommended in glaucoma or urinary retention"],
        notes: "Unique in being FDA-approved for sleep maintenance rather than sleep onset. Safer than benzodiazepines for long-term use."
      },
      {
        name: "Trazodone",
        category: "Off label",
        mechanism: "Blocks serotonin and histamine receptors, producing sedation that improves sleep onset and quality.",
        whyUsed: "Widely used off-label due to its sedating properties, non-addictive profile, and low cost.",
        efficacy: "Limited RCT data for primary insomnia. Mendelson 2005 (n=306): TST +42 min, WASO −21 min vs placebo at 2 weeks. Effect size smaller and less consistent than approved agents. Post-marketing: most commonly prescribed sleep aid in the US by volume — reflecting clinical pragmatism over trial data.",
        adverseEffects: [
          { effect: "Morning grogginess / residual sedation", prevalence: "20–30%" },
          { effect: "Dizziness", prevalence: "10–15%" },
          { effect: "Orthostatic hypotension", prevalence: "5–10%" },
          { effect: "Dry mouth", prevalence: "5–10%" },
          { effect: "Priapism (males — medical emergency)", prevalence: "~1 in 10,000" }
        ],
        risks: ["Morning grogginess", "Dizziness and orthostatic hypotension", "Priapism (rare, but serious in males)", "Dry mouth"],
        notes: "Not FDA-approved for insomnia, but one of the most commonly prescribed sleep aids in the US due to its safety and tolerability."
      }
    ]
  },
  {
    id: "migraine",
    name: "Migraine",
    treatments: [
      {
        name: "Triptans (e.g., Sumatriptan, Rizatriptan)",
        category: "First line",
        mechanism: "Bind to serotonin receptors in cranial blood vessels and nerves, reducing inflammation and constricting dilated vessels that cause migraine pain.",
        whyUsed: "Most effective acute treatment for moderate to severe migraines when taken early in an attack.",
        efficacy: "Thorlund et al. 2016 (Cephalalgia, 150 trials): 2-hour pain freedom — sumatriptan 100 mg 31%, rizatriptan 10 mg 37%, eletriptan 40 mg 38% vs placebo 8–15%. NNT for 2h pain freedom ≈4–6. Sustained pain-free response (2–24h): 20–25%. Efficacy highest when taken within 1 hour of onset.",
        adverseEffects: [
          { effect: "Paresthesias (tingling/numbness)", prevalence: "5–15%" },
          { effect: "Chest tightness/pressure (triptan sensation)", prevalence: "1–5%" },
          { effect: "Dizziness", prevalence: "3–8%" },
          { effect: "Nausea", prevalence: "5–10%" },
          { effect: "Flushing", prevalence: "1–5%" },
          { effect: "Medication overuse headache (>10 days/month)", prevalence: "~50% risk at 10 years of overuse" }
        ],
        risks: ["Chest tightness or pressure", "Medication overuse headache if used >10 days/month", "Contraindicated in cardiovascular disease", "Rebound headache"],
        notes: "Work best when taken at the first sign of migraine. Available as tablets, nasal spray, and injections for faster onset."
      },
      {
        name: "NSAIDs (e.g., Ibuprofen, Naproxen)",
        category: "First line",
        mechanism: "Block prostaglandin production, reducing the inflammation and pain signaling involved in migraine attacks.",
        whyUsed: "Useful for mild to moderate migraines or when triptans are contraindicated; inexpensive and widely available.",
        efficacy: "Ibuprofen 400 mg: 2h pain-free 29% vs 12% placebo (Cochrane, n=4,222). Naproxen sodium 500 mg: 2h pain-free 23–28% vs 11% placebo. Combination of sumatriptan 85 mg + naproxen 500 mg (Treximet) superior to either alone: 2h pain-free 47% vs 25% (sumatriptan alone).",
        adverseEffects: [
          { effect: "GI upset / dyspepsia", prevalence: "5–15%" },
          { effect: "GI bleeding (chronic use)", prevalence: "1–2%/year" },
          { effect: "Cardiovascular risk (chronic use)", prevalence: "RR 1.3–1.5 vs non-users" },
          { effect: "Renal impairment (chronic use)", prevalence: "5–10%" },
          { effect: "Medication overuse headache", prevalence: "Significant with >15 days/month" }
        ],
        risks: ["GI irritation and ulcers", "Kidney strain with long-term use", "Cardiovascular risk", "Rebound headache with overuse"],
        notes: "Naproxen sodium has a longer duration of action and may help prevent migraine recurrence better than ibuprofen."
      },
      {
        name: "CGRP Antagonists (e.g., Rimegepant, Ubrogepant)",
        category: "First line",
        mechanism: "Block the calcitonin gene-related peptide (CGRP) receptor, a key pain-signaling molecule released during migraines.",
        whyUsed: "Effective for acute treatment without vasoconstrictive effects, making them safe for patients with cardiovascular risk who cannot take triptans.",
        efficacy: "SPARTAN (ubrogepant 100 mg, n=1,439): 2h pain-free 21.8% vs 11.8% placebo. ADVANCE (rimegepant 75 mg preventive, n=747): ≥50% responder rate 49% vs 26.9% placebo — dual acute/preventive indication. Post-marketing: CV safety advantage over triptans confirmed in real-world data.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "3–5%" },
          { effect: "Somnolence", prevalence: "2–3%" },
          { effect: "Dry mouth", prevalence: "1–2%" },
          { effect: "Drug interactions (strong CYP3A4 inhibitors/inducers)", prevalence: "Dose adjustment required" }
        ],
        risks: ["Nausea", "Expensive without insurance coverage", "Less studied long-term", "May interact with certain medications"],
        notes: "A newer drug class with fewer contraindications than triptans. Rimegepant (Nurtec) can also be used preventively."
      },
      {
        name: "Topiramate (Topamax)",
        category: "Second line",
        mechanism: "Stabilizes neuronal activity through multiple mechanisms including sodium channel blockade and GABA enhancement, reducing migraine frequency.",
        whyUsed: "Used as a preventive agent when migraines are frequent (≥4/month) or severely disabling.",
        efficacy: "MIGR-001 & MIGR-002 (n=977): monthly migraine frequency reduction −2.1 to −2.4 days vs −0.7 to −0.8 placebo. 50% responder rate 40–47% vs 19–22% placebo. NNT ≈4. Sustained at 26 weeks. Comparable to valproate and amitriptyline for preventive efficacy.",
        adverseEffects: [
          { effect: "Paresthesias", prevalence: "40–51%" },
          { effect: "Cognitive slowing / word-finding difficulty", prevalence: "14–22%" },
          { effect: "Anorexia / weight loss (mean −3 to −4 kg)", prevalence: "13–16%" },
          { effect: "Fatigue", prevalence: "12–15%" },
          { effect: "Taste perversion", prevalence: "8%" },
          { effect: "Kidney stones", prevalence: "1.5–2%" },
          { effect: "Teratogenicity (oral clefts)", prevalence: "Contraindicated without strict contraception" }
        ],
        risks: ["Cognitive slowing ('brain fog')", "Kidney stones", "Weight loss", "Birth defects — requires contraception in women of childbearing age"],
        notes: "Also FDA-approved for epilepsy. Memory and word-finding difficulties are common complaints, earning it the nickname 'Dopamax'."
      },
      {
        name: "Botulinum Toxin (Botox)",
        category: "Off label",
        mechanism: "Injected into scalp, neck, and shoulder muscles to block pain neurotransmitter release and reduce sensitization of pain pathways.",
        whyUsed: "FDA-approved for chronic migraine (≥15 headache days/month); offers sustained prevention without daily pill burden.",
        efficacy: "PREEMPT 1 & 2 (n=1,384, chronic migraine): headache days −8.4 vs −6.6 placebo (p<0.001); migraine days −9.0 vs −6.7; 50% responder rate 47% vs 35%. Post-marketing (UK real-world, n=641): headache frequency reduced 68% at 2 years. Benefits accumulate across treatment cycles.",
        adverseEffects: [
          { effect: "Neck pain", prevalence: "9%" },
          { effect: "Headache (injection-related)", prevalence: "9%" },
          { effect: "Injection site pain", prevalence: "3–6%" },
          { effect: "Eyelid ptosis (drooping)", prevalence: "3–4%" },
          { effect: "Facial weakness / asymmetry", prevalence: "2%" },
          { effect: "Neck weakness", prevalence: "2–3%" }
        ],
        risks: ["Injection site pain", "Neck weakness", "Drooping eyelid (temporary)", "Requires clinic visits every 3 months"],
        notes: "One of the few treatments approved specifically for chronic migraine. Results build over several treatment cycles."
      }
    ]
  },
  {
    id: "asthma",
    name: "Asthma",
    treatments: [
      {
        name: "Short-acting Beta-agonists — SABAs (e.g., Albuterol)",
        category: "First line",
        mechanism: "Rapidly relax bronchial smooth muscle by stimulating beta-2 adrenergic receptors, opening airways within minutes.",
        whyUsed: "The cornerstone of acute asthma relief — fast-acting rescue inhaler for sudden symptoms or attacks.",
        efficacy: "FEV1 improvement 20–40% within 15–30 minutes. Duration 4–6 hours. Exercise-induced bronchoconstriction prevention: ~80% effective when used 15 min pre-exercise. Post-marketing: frequent use (>2 days/week) is validated as a clinical indicator of uncontrolled asthma requiring step-up therapy.",
        adverseEffects: [
          { effect: "Tremor / jitteriness (dose-dependent)", prevalence: "20–25%" },
          { effect: "Tachycardia", prevalence: "5–10% (clinically significant)" },
          { effect: "Headache", prevalence: "7%" },
          { effect: "Palpitations", prevalence: "3%" },
          { effect: "Hypokalemia (excessive use)", prevalence: "5%" }
        ],
        risks: ["Tremor and jitteriness", "Rapid heart rate", "Low potassium with excessive use", "Overuse signals poorly controlled asthma"],
        notes: "Every asthma patient should have a SABA rescue inhaler. Frequent use (>2 days/week) suggests needing a controller medication."
      },
      {
        name: "Inhaled Corticosteroids — ICS (e.g., Fluticasone, Budesonide)",
        category: "First line",
        mechanism: "Reduce airway inflammation by suppressing inflammatory cells and cytokines, decreasing airway sensitivity over time.",
        whyUsed: "Most effective long-term controller medication — reduces exacerbations, hospitalizations, and asthma-related mortality.",
        efficacy: "START trial (budesonide, n=7,165): severe exacerbation rate 0.07 vs 0.10 placebo (RRR 44%); asthma-related hospitalization RRR 57%. FEV1 improvement 5–15% from baseline. Exacerbation rate reduction 30–55% across multiple RCTs. Post-marketing: adherence below 50% real-world — a major driver of treatment failure.",
        adverseEffects: [
          { effect: "Oral candidiasis (prevented by rinsing mouth)", prevalence: "5–15%" },
          { effect: "Dysphonia / hoarse voice", prevalence: "5–20%" },
          { effect: "HPA axis suppression (high doses)", prevalence: "10–30% biochemical; rare clinical Addison's" },
          { effect: "Growth suppression in children (high doses)", prevalence: "~1 cm/year reduction" },
          { effect: "Bone density reduction (long-term high dose)", prevalence: "Clinically relevant at >800 mcg/day BDP equivalent" }
        ],
        risks: ["Oral thrush (candida)", "Hoarse voice", "Growth suppression in children at high doses", "Minimal systemic effects at standard doses"],
        notes: "Patients should rinse mouth after use to prevent oral thrush. The foundation of persistent asthma management."
      },
      {
        name: "Long-acting Beta-agonists — LABAs (e.g., Salmeterol, Formoterol)",
        category: "Second line",
        mechanism: "Like SABAs but provide sustained bronchodilation over 12–24 hours, helping keep airways open throughout the day.",
        whyUsed: "Added to ICS when asthma remains uncontrolled on inhaled steroids alone; never used without ICS.",
        efficacy: "ICS/LABA vs ICS alone (meta-analysis, n=24,000+): additional exacerbation reduction 25–30%; FEV1 improvement +150–200 mL additional. SMART trial (salmeterol monotherapy): increased asthma-related deaths (RR 3.5) — responsible for the FDA mandate requiring LABA co-prescription only with ICS.",
        adverseEffects: [
          { effect: "Tremor", prevalence: "2–3%" },
          { effect: "Tachycardia", prevalence: "1–3%" },
          { effect: "Hypokalemia (high doses)", prevalence: "1–2%" },
          { effect: "Paradoxical bronchospasm", prevalence: "<1% (discontinue immediately)" },
          { effect: "Asthma-related death (monotherapy without ICS)", prevalence: "3.5× increased risk — do not use alone" }
        ],
        risks: ["Must always be combined with ICS (not used as monotherapy)", "Paradoxical bronchospasm (rare)", "Tremor", "Cardiovascular effects at high doses"],
        notes: "Most commonly prescribed as a fixed-dose ICS/LABA combination inhaler (e.g., Advair, Symbicort) for convenience and safety."
      },
      {
        name: "Montelukast (Singulair)",
        category: "Second line",
        mechanism: "Blocks leukotriene receptors, reducing inflammation and mucus production triggered by allergens and irritants.",
        whyUsed: "Useful add-on therapy, particularly in patients with co-existing allergic rhinitis or exercise-induced asthma.",
        efficacy: "FEV1 improvement vs placebo: ~5–7%. Daytime symptom reduction and β2-agonist use reduction: 20–25%. Exacerbation reduction: 30–40% vs placebo. Inferior to ICS for most outcomes. Exercise-induced bronchoconstriction: protection in ~80% of patients.",
        adverseEffects: [
          { effect: "Headache", prevalence: "18%" },
          { effect: "Abdominal pain", prevalence: "3%" },
          { effect: "Neuropsychiatric effects (mood changes, anxiety, depression, suicidal ideation) — FDA black box 2020", prevalence: "2–5% in post-marketing surveillance; suicidal ideation ~1:1,000–10,000" },
          { effect: "Insomnia / vivid dreams", prevalence: "2–3%" }
        ],
        risks: ["Neuropsychiatric side effects (mood changes, depression, suicidal ideation)", "Headache", "Abdominal pain", "FDA black box warning for mental health effects"],
        notes: "FDA added a black box warning in 2020 for neuropsychiatric effects. Reserve for patients who cannot use inhaled therapies or have concurrent allergic rhinitis."
      },
      {
        name: "Biologics (e.g., Dupilumab, Omalizumab)",
        category: "Second line",
        mechanism: "Target specific proteins in the inflammatory cascade (IgE, IL-4/IL-13, IL-5) that drive allergic asthma, blocking the immune response at its source.",
        whyUsed: "Reserved for severe, uncontrolled asthma not responsive to standard therapies; highly effective in selected patients.",
        efficacy: "Dupilumab VENTURE (n=210): exacerbation rate −70.1% vs placebo (p<0.001); OCS dose reduction ≥50% in 80% vs 50% placebo. Omalizumab (anti-IgE): exacerbation reduction 25–50% in IgE-driven allergic asthma (INNOVATE trial). Mepolizumab (anti-IL-5): exacerbation reduction 53% (MENSA trial).",
        adverseEffects: [
          { effect: "Injection site reactions", prevalence: "13–15% (dupilumab)" },
          { effect: "Conjunctivitis (dupilumab in asthma)", prevalence: "22%" },
          { effect: "Transient eosinophilia (dupilumab)", prevalence: "2–3%" },
          { effect: "Anaphylaxis (omalizumab)", prevalence: "0.09–0.2%" },
          { effect: "Arthralgia / joint pain (mepolizumab)", prevalence: "~5%" }
        ],
        risks: ["Injection site reactions", "Expensive (often >$1000/month without insurance)", "Anaphylaxis risk with omalizumab", "Requires regular injections"],
        notes: "Patient selection requires specific biomarker testing (IgE level, eosinophil count). Dupilumab also treats eczema and nasal polyps."
      }
    ]
  },
  {
    id: "gerd",
    name: "GERD",
    treatments: [
      {
        name: "Proton Pump Inhibitors — PPIs (e.g., Omeprazole, Pantoprazole)",
        category: "First line",
        mechanism: "Irreversibly block the proton pump (H+/K+ ATPase) in stomach lining cells, dramatically reducing acid production.",
        whyUsed: "Most effective medication for healing erosive esophagitis and relieving heartburn symptoms; gold standard for moderate-to-severe GERD.",
        efficacy: "Erosive esophagitis healing: 83–87% at 8 weeks vs ~48% H2 blockers. Heartburn relief 77–86% at 4 weeks vs 49–52% placebo. Post-marketing (FDA pharmacovigilance database, 2006–2021): most prescribed GI drug class globally; significant overuse estimated at 25–50% of chronic users who may not require ongoing therapy.",
        adverseEffects: [
          { effect: "Headache", prevalence: "2–7%" },
          { effect: "Diarrhea", prevalence: "2–5%" },
          { effect: "C. difficile infection (hospitalized patients)", prevalence: "OR 1.7–1.8" },
          { effect: "Community-acquired pneumonia", prevalence: "OR 1.27 (meta-analysis)" },
          { effect: "Fracture risk (long-term >1 year)", prevalence: "OR 1.20–1.30" },
          { effect: "Hypomagnesemia (long-term)", prevalence: "<1% but serious; causes tetany" },
          { effect: "Rebound acid hypersecretion on abrupt stop", prevalence: "40–60%" }
        ],
        risks: ["Low magnesium with long-term use", "Increased infection risk (C. diff, pneumonia)", "Osteoporosis with prolonged use", "Rebound acid hypersecretion if stopped abruptly"],
        notes: "Most effective when taken 30–60 minutes before a meal. Long-term use should be reviewed periodically — step-down to the lowest effective dose."
      },
      {
        name: "H2 Blockers (e.g., Famotidine)",
        category: "First line",
        mechanism: "Block histamine H2 receptors on stomach cells, reducing acid secretion — less completely than PPIs but more rapidly.",
        whyUsed: "Good for mild-to-moderate GERD or on-demand use; faster onset than PPIs for breakthrough symptoms.",
        efficacy: "Erosive esophagitis healing: 32–56% at 8 weeks (vs 83–87% for PPIs). Heartburn relief 48–53% vs 27% placebo. H2 blockers develop tachyphylaxis (tolerance) with daily use within 1–2 weeks — losing ~50% of acid suppression. Best used as on-demand therapy.",
        adverseEffects: [
          { effect: "Headache", prevalence: "5%" },
          { effect: "Dizziness", prevalence: "2%" },
          { effect: "Constipation or diarrhea", prevalence: "2–3%" },
          { effect: "Mental status changes (elderly)", prevalence: "1%" },
          { effect: "Tolerance / tachyphylaxis (daily use)", prevalence: "~50% at 2 weeks" }
        ],
        risks: ["Tolerance develops with daily use", "Headache", "Dizziness", "Rare: mental status changes in elderly"],
        notes: "Ranitidine (Zantac) was recalled in 2020 due to NDMA contamination — famotidine is the preferred H2 blocker now."
      },
      {
        name: "Antacids (e.g., Calcium Carbonate, Magnesium Hydroxide)",
        category: "First line",
        mechanism: "Directly neutralize stomach acid through a chemical reaction, providing immediate but short-lived pH rise.",
        whyUsed: "For immediate, on-demand relief of mild heartburn or indigestion; not effective for healing esophageal damage.",
        efficacy: "Onset within 5 minutes; duration 20–60 minutes (limited by gastric emptying). Symptom relief 50–70% for mild heartburn. Not appropriate for chronic management — no esophageal healing efficacy. OTC market data shows antacids remain the most purchased GI product worldwide despite limited chronic utility.",
        adverseEffects: [
          { effect: "Constipation (calcium/aluminum-based)", prevalence: "5–10%" },
          { effect: "Diarrhea (magnesium-based)", prevalence: "10–15%" },
          { effect: "Rebound acid hypersecretion", prevalence: "Clinically relevant with frequent use" },
          { effect: "Aluminum toxicity (renal impairment patients)", prevalence: "Risk with chronic use in CKD" },
          { effect: "Drug absorption interference", prevalence: "Separates from other medications by 2 hours" }
        ],
        risks: ["Rebound acid production", "Constipation (calcium/aluminum-based)", "Diarrhea (magnesium-based)", "Interferes with absorption of other medications"],
        notes: "Not suitable for long-term or frequent use. Best used for occasional symptoms rather than chronic GERD management."
      },
      {
        name: "Baclofen",
        category: "Off label",
        mechanism: "Activates GABA-B receptors, reducing the frequency of transient lower esophageal sphincter relaxations that allow acid to reflux.",
        whyUsed: "Used in refractory GERD when PPIs are insufficient — targets the mechanical cause of reflux rather than just acid production.",
        efficacy: "Vela et al. (Gastroenterology, n=40): baclofen 20 mg TID reduced TLESR frequency by 40–60%; acid reflux episodes −43% vs placebo. Symptom reduction in refractory GERD: 60–70% in open-label series. Particularly effective for non-acid/gas reflux not addressed by PPIs.",
        adverseEffects: [
          { effect: "Drowsiness / sedation", prevalence: "20–30%" },
          { effect: "Dizziness", prevalence: "15–20%" },
          { effect: "Weakness / fatigue", prevalence: "5–10%" },
          { effect: "Nausea", prevalence: "8%" },
          { effect: "Confusion (elderly)", prevalence: "5%" },
          { effect: "Withdrawal seizures (abrupt discontinuation)", prevalence: "Rare but serious" }
        ],
        risks: ["Sedation and drowsiness", "Dizziness", "Nausea", "Withdrawal seizures if stopped suddenly"],
        notes: "Not FDA-approved for GERD but supported by evidence for reducing reflux episodes. Primarily used when standard therapy fails."
      },
      {
        name: "Lifestyle Modifications",
        category: "First line",
        mechanism: "Reducing factors that weaken the esophageal sphincter or increase gastric pressure (e.g., obesity, large meals, lying down after eating).",
        whyUsed: "Effective adjunct to medication; essential for long-term management and may reduce or eliminate medication dependence.",
        efficacy: "Weight loss 10 lb: GERD risk reduction 30–40% (Jacobson et al., NEJM). Bed head elevation: reduces nocturnal acid exposure by 67% (Hamilton et al., RCT). Overall: dietary modification reduces symptoms 50–70% in compliant patients. Lifestyle alone sufficient in ~20% of mild GERD patients.",
        adverseEffects: [
          { effect: "No pharmacological adverse effects", prevalence: "N/A" },
          { effect: "Behavioral adherence challenges", prevalence: "Only ~30% sustain dietary changes at 1 year" }
        ],
        risks: ["No direct side effects", "Requires sustained behavioral change", "Alone may be insufficient for severe GERD"],
        notes: "Key measures: elevate bed head 6–8 inches, avoid trigger foods (caffeine, alcohol, fatty foods, chocolate, citrus), eat smaller meals, don't lie down within 3 hours of eating."
      }
    ]
  },
  {
    id: "adhd",
    name: "ADHD",
    treatments: [
      {
        name: "Amphetamine Salts (e.g., Adderall, Vyvanse)",
        category: "First line",
        mechanism: "Increase dopamine and norepinephrine release in the prefrontal cortex, improving attention, impulse control, and executive function.",
        whyUsed: "Highly effective for both inattentive and hyperactive ADHD symptoms; Vyvanse is a prodrug with lower abuse potential.",
        efficacy: "Vyvanse Phase 3 (LIBERTY/VIBRANT, n=350+): ADHD-RS-IV improvement −15.8 pts vs −8.1 pts placebo; response rate 55–57% vs 18–20%. Overall amphetamine effect size d≈0.9–1.0 (large). Post-marketing: real-world effectiveness maintained at 2 years in 65–70% of patients continuing treatment.",
        adverseEffects: [
          { effect: "Decreased appetite", prevalence: "27–36%" },
          { effect: "Insomnia", prevalence: "14–20%" },
          { effect: "Headache", prevalence: "12–15%" },
          { effect: "Irritability / mood lability", prevalence: "10–12%" },
          { effect: "Nausea", prevalence: "5–8%" },
          { effect: "Weight loss (at 1 year)", prevalence: "Mean −2 to −4 kg" },
          { effect: "Heart rate increase (mean)", prevalence: "+5–10 bpm" },
          { effect: "BP increase (mean)", prevalence: "+2–5 mmHg systolic" }
        ],
        risks: ["Decreased appetite and weight loss", "Insomnia", "Elevated heart rate and blood pressure", "Potential for abuse or diversion"],
        notes: "Vyvanse (lisdexamfetamine) requires conversion in the body before activation, providing smoother and longer duration than immediate-release forms."
      },
      {
        name: "Methylphenidate (e.g., Ritalin, Concerta)",
        category: "First line",
        mechanism: "Blocks reuptake of dopamine and norepinephrine, increasing their availability in brain circuits that govern attention and behavior.",
        whyUsed: "Well-studied, effective stimulant that has been used in ADHD for decades; multiple formulations available for flexible dosing.",
        efficacy: "Cortese et al. 2018 (Lancet Psychiatry, meta-analysis n=10,000+): SMD 0.78 children, 0.49 adults vs placebo. Response rates 65–75% clinically meaningful improvement. NNT ≈3. Concerta vs immediate-release: equivalent efficacy with smoother pharmacokinetic profile reducing rebound irritability.",
        adverseEffects: [
          { effect: "Decreased appetite", prevalence: "25–35%" },
          { effect: "Insomnia", prevalence: "10–15%" },
          { effect: "Headache", prevalence: "10–15%" },
          { effect: "Stomach ache / nausea", prevalence: "7–10%" },
          { effect: "Irritability (rebound)", prevalence: "5–10%" },
          { effect: "Growth suppression (pediatric, long-term)", prevalence: "Estimated −1 to −2 cm total" },
          { effect: "Heart rate increase", prevalence: "+3–5 bpm average" }
        ],
        risks: ["Appetite suppression", "Rebound irritability when dose wears off", "Insomnia", "Cardiovascular effects in those with heart conditions"],
        notes: "Available in short-acting (4 hrs), intermediate (6–8 hrs), and long-acting (10–12 hrs) forms. Concerta uses an osmotic pump for steady release."
      },
      {
        name: "Atomoxetine (Strattera)",
        category: "Second line",
        mechanism: "Selectively inhibits norepinephrine reuptake (non-stimulant), gradually improving attention and impulse control over several weeks.",
        whyUsed: "Non-stimulant option preferred when stimulants are contraindicated, abused, or ineffective; also helps anxiety that co-occurs with ADHD.",
        efficacy: "Pooled RCTs (n=3,000+): ADHD-RS response 40–55% vs 22–25% placebo. Effect size d≈0.63. Inferior to stimulants in head-to-head (d≈0.5 vs d≈0.9). Advantage: 24-hour coverage including morning, no abuse potential, dual benefit in ADHD+anxiety patients.",
        adverseEffects: [
          { effect: "Nausea / vomiting", prevalence: "12–25%" },
          { effect: "Decreased appetite", prevalence: "14–20%" },
          { effect: "Dry mouth", prevalence: "15–20%" },
          { effect: "Insomnia", prevalence: "15%" },
          { effect: "Fatigue", prevalence: "8%" },
          { effect: "Heart rate increase", prevalence: "+5–10 bpm" },
          { effect: "Suicidal ideation (children/adolescents) — black box warning", prevalence: "~0.4% vs 0% placebo" }
        ],
        risks: ["Takes 4–6 weeks for full effect", "Nausea and appetite loss", "Increased heart rate", "Rare: suicidal ideation in children (black box warning)"],
        notes: "The only non-stimulant ADHD medication with FDA approval. Suitable for patients with substance use concerns or tic disorders."
      },
      {
        name: "Guanfacine (Intuniv) / Clonidine (Kapvay)",
        category: "Second line",
        mechanism: "Stimulate alpha-2 adrenergic receptors in the prefrontal cortex, improving signal-to-noise ratio in attention circuits and reducing hyperactivity.",
        whyUsed: "Useful adjunct for hyperactivity, impulsivity, and tic disorders; helpful for sleep issues related to ADHD stimulant use.",
        efficacy: "Guanfacine ER Phase 3 (n=345): ADHD-RS improvement −15.6 pts vs −8.9 pts placebo; effect size d≈0.43. As adjunct to stimulants (COMB-8 trial): additional 25–35% symptom reduction. Especially effective for oppositional and hyperactive symptoms; less so for inattention.",
        adverseEffects: [
          { effect: "Somnolence", prevalence: "38–40%" },
          { effect: "Headache", prevalence: "20–25%" },
          { effect: "Fatigue", prevalence: "14%" },
          { effect: "Abdominal pain", prevalence: "10–12%" },
          { effect: "Hypotension", prevalence: "5–8%" },
          { effect: "Bradycardia", prevalence: "3–6%" },
          { effect: "Rebound hypertension (abrupt discontinuation)", prevalence: "Clinically significant risk" }
        ],
        risks: ["Sedation", "Low blood pressure", "Rebound hypertension if stopped suddenly", "Less effective for inattention than stimulants"],
        notes: "Often combined with stimulants to address residual hyperactivity or improve sleep. Guanfacine is more selective and less sedating than clonidine."
      },
      {
        name: "Bupropion",
        category: "Off label",
        mechanism: "Inhibits dopamine and norepinephrine reuptake, modestly improving attention and reducing impulsivity.",
        whyUsed: "An off-label option when stimulants are not tolerated, when depression co-exists with ADHD, or in adults seeking a non-controlled substance.",
        efficacy: "ADHD RCTs (adults, n=~500): response rates 30–50%; SMD ≈0.4 vs placebo — inferior to stimulants (SMD 0.8+). Better evidence in adults than children. Particularly useful when ADHD co-occurs with depression, substance use disorders, or when stimulants are contraindicated.",
        adverseEffects: [
          { effect: "Dry mouth", prevalence: "18–25%" },
          { effect: "Headache", prevalence: "15–25%" },
          { effect: "Insomnia", prevalence: "12–20%" },
          { effect: "Nausea", prevalence: "13–18%" },
          { effect: "Agitation / anxiety", prevalence: "3–8%" },
          { effect: "Seizures (≤450 mg/day)", prevalence: "0.1%" }
        ],
        risks: ["Lowers seizure threshold", "Insomnia", "Dry mouth", "Less effective than stimulants for core ADHD symptoms"],
        notes: "Not FDA-approved for ADHD but widely used, especially in adults. Useful when ADHD and depression overlap."
      }
    ]
  },
  {
    id: "chronic-pain",
    name: "Chronic Pain",
    treatments: [
      {
        name: "NSAIDs (e.g., Ibuprofen, Naproxen, Celecoxib)",
        category: "First line",
        mechanism: "Inhibit COX enzymes that produce prostaglandins, reducing peripheral inflammation and pain sensitization.",
        whyUsed: "Effective for inflammatory pain (arthritis, musculoskeletal), widely available, and well-understood.",
        efficacy: "Pooled RCTs (chronic musculoskeletal pain): NRS pain reduction 1.0–1.5 points vs placebo (modest but clinically meaningful for some patients). GRADE: moderate quality evidence for short-term benefit. PRECISION trial (n=24,081): celecoxib cardiovascular non-inferiority to ibuprofen and naproxen — important for long-term prescribing.",
        adverseEffects: [
          { effect: "GI ulceration / dyspepsia", prevalence: "1–2%/year (without PPI)" },
          { effect: "Serious GI bleeding", prevalence: "0.2–0.5%/year" },
          { effect: "Myocardial infarction (chronic use)", prevalence: "RR 1.4–1.8 vs non-users" },
          { effect: "Renal impairment (chronic use)", prevalence: "5–10%" },
          { effect: "Fluid retention / edema", prevalence: "5%" },
          { effect: "Hypertension exacerbation", prevalence: "3–5%" }
        ],
        risks: ["GI bleeding and ulcers", "Kidney impairment with long-term use", "Cardiovascular risk (especially COX-2 inhibitors)", "Fluid retention"],
        notes: "Celecoxib (Celebrex) is a COX-2 selective inhibitor with lower GI risk. Proton pump inhibitors are often co-prescribed for GI protection."
      },
      {
        name: "SNRIs (e.g., Duloxetine)",
        category: "First line",
        mechanism: "Enhance descending pain inhibition pathways in the spinal cord by increasing norepinephrine, independent of antidepressant effects.",
        whyUsed: "FDA-approved for multiple chronic pain conditions; useful when pain and depression or anxiety co-occur.",
        efficacy: "Diabetic neuropathy (pooled RCTs, n=1,000+): NRS pain reduction −1.5 to −2.0 vs −0.7 placebo; 50% responder rate 45–50% vs 26%. Chronic musculoskeletal pain: NRS −1.5 points. Fibromyalgia: response 30–50% (>30% pain reduction). FDA-approved for 4 separate chronic pain indications.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "20–30% (early, usually resolves)" },
          { effect: "Dizziness", prevalence: "10%" },
          { effect: "Dry mouth", prevalence: "10%" },
          { effect: "Constipation", prevalence: "10%" },
          { effect: "Fatigue", prevalence: "10%" },
          { effect: "Sweating", prevalence: "6%" },
          { effect: "BP elevation (mean +2 mmHg)", prevalence: "Clinically significant in ~3%" }
        ],
        risks: ["Nausea", "Elevated blood pressure", "Withdrawal syndrome if stopped abruptly", "Sweating"],
        notes: "Duloxetine is approved for diabetic neuropathy, fibromyalgia, and musculoskeletal pain. Works on central pain modulation."
      },
      {
        name: "Gabapentinoids (e.g., Gabapentin, Pregabalin)",
        category: "Second line",
        mechanism: "Bind to calcium channel subunits in the spinal cord and brain, reducing the release of pain-amplifying neurotransmitters.",
        whyUsed: "Effective for neuropathic and central sensitization pain types (e.g., fibromyalgia, diabetic neuropathy, post-herpetic neuralgia).",
        efficacy: "Neuropathic pain NNT: gabapentin 3.8, pregabalin 4.2 for ≥50% pain reduction (Finnerup et al., Lancet Neurology 2015). PHN: 33–35% response vs 14–16% placebo. Diabetic neuropathy: 50% responder rate 38–46% vs 22% placebo. Effect size d=0.40–0.65. Post-marketing concerns: increasing misuse, especially pregabalin in UK (reclassified Schedule 3, 2019).",
        adverseEffects: [
          { effect: "Dizziness", prevalence: "17–28%" },
          { effect: "Somnolence", prevalence: "19–27%" },
          { effect: "Peripheral edema", prevalence: "8–16%" },
          { effect: "Weight gain", prevalence: "5–7% body weight" },
          { effect: "Cognitive impairment / 'brain fog'", prevalence: "10–15%" },
          { effect: "Ataxia", prevalence: "10%" },
          { effect: "Misuse / abuse (pregabalin)", prevalence: "Increasing; 4% in substance use disorder populations" }
        ],
        risks: ["Sedation and cognitive impairment", "Dizziness and falls", "Weight gain", "Potential for misuse, especially pregabalin"],
        notes: "Pregabalin (Lyrica) is a Schedule V controlled substance due to abuse potential. Both drugs require dose adjustment for kidney disease."
      },
      {
        name: "Tricyclic Antidepressants — TCAs (e.g., Amitriptyline, Nortriptyline)",
        category: "Second line",
        mechanism: "Block reuptake of norepinephrine and serotonin and modulate sodium channels, reducing pain signal transmission in the nervous system.",
        whyUsed: "Low-dose TCAs are widely used for neuropathic pain, headache prevention, and sleep improvement in chronic pain patients.",
        efficacy: "Neuropathic pain NNT 2.1–3.1 (amitriptyline) — among the best pharmacotherapy NNTs for any neuropathic pain condition. At 10–75 mg doses: PHN response 50–60% vs 15–20% placebo. Effective across diabetic neuropathy, fibromyalgia, tension headache prevention, and IBS.",
        adverseEffects: [
          { effect: "Dry mouth", prevalence: "50–80%" },
          { effect: "Sedation", prevalence: "30–50%" },
          { effect: "Constipation", prevalence: "20–30%" },
          { effect: "Orthostatic hypotension", prevalence: "10–15%" },
          { effect: "Urinary retention", prevalence: "5–10%" },
          { effect: "Weight gain", prevalence: "~1–2 kg" },
          { effect: "Cardiac arrhythmia (ECG screening >40 years)", prevalence: "Clinically significant risk in cardiac disease" }
        ],
        risks: ["Anticholinergic effects (dry mouth, constipation, urinary retention)", "Sedation", "Cardiac arrhythmia risk", "Dangerous in overdose"],
        notes: "Used at doses much lower than for depression (e.g., 10–75 mg vs. 150–300 mg). Amitriptyline is especially useful when pain disrupts sleep."
      },
      {
        name: "Low-dose Naltrexone",
        category: "Off label",
        mechanism: "At low doses, temporarily blocks opioid receptors, triggering a rebound increase in endorphins and reducing neuroinflammation.",
        whyUsed: "Emerging evidence for fibromyalgia, multiple sclerosis pain, and Crohn's disease; minimal side effects and non-addictive.",
        efficacy: "Younger et al. 2013 (Pain Medicine, crossover RCT n=31): fibromyalgia pain reduced 30% vs 2% placebo (p=0.016). MS pain: open-label improvement in 60% of patients. Crohn's: 88% response in pediatric pilot. Phase 3 trial (COMBO) ongoing. Consistent signal across multiple small RCTs with excellent tolerability.",
        adverseEffects: [
          { effect: "Vivid dreams / disturbed sleep (morning dosing reduces this)", prevalence: "10–20%" },
          { effect: "Initial insomnia", prevalence: "5–10%" },
          { effect: "Nausea (first week)", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5%" },
          { effect: "Incompatibility with opioid medications", prevalence: "Absolute contraindication" }
        ],
        risks: ["Vivid dreams", "Initial insomnia", "Nausea", "Cannot be used with opioid pain medications"],
        notes: "Typically prescribed as 1.5–4.5 mg compounded (standard naltrexone is 50 mg). Growing research base but not yet FDA-approved for pain indications."
      }
    ]
  },
  {
    id: "allergies",
    name: "Allergies",
    treatments: [
      {
        name: "Non-sedating Antihistamines (e.g., Cetirizine, Fexofenadine, Loratadine)",
        category: "First line",
        mechanism: "Block H1 histamine receptors peripherally, preventing the sneezing, itching, and runny nose triggered by allergen exposure.",
        whyUsed: "Effective for mild to moderate allergic rhinitis and urticaria; non-sedating profile allows use during the day.",
        efficacy: "Pooled RCTs (n=5,000+): total nasal symptom score reduction 25–35% vs placebo. Sneezing/itching response 60–70%. Urticaria: ~70% symptom relief. Cetirizine slightly superior to loratadine for congestion. Fexofenadine comparable to cetirizine with less sedation. Inferior to intranasal steroids for congestion.",
        adverseEffects: [
          { effect: "Sedation / drowsiness (cetirizine)", prevalence: "10–15%" },
          { effect: "Sedation (loratadine)", prevalence: "~4%" },
          { effect: "Sedation (fexofenadine)", prevalence: "<2% (lowest in class)" },
          { effect: "Dry mouth", prevalence: "5–8%" },
          { effect: "Headache", prevalence: "5%" },
          { effect: "Fatigue", prevalence: "3%" }
        ],
        risks: ["Cetirizine can cause drowsiness in some individuals", "Dry mouth", "Tolerance may develop", "Not effective for nasal congestion"],
        notes: "Fexofenadine (Allegra) is the least likely to cause sedation. All three are available OTC and are equally effective for most allergy symptoms."
      },
      {
        name: "Intranasal Corticosteroids (e.g., Fluticasone, Mometasone)",
        category: "First line",
        mechanism: "Applied directly to nasal passages, suppress local inflammatory response to allergens — reducing swelling, mucus, and irritation.",
        whyUsed: "Most effective single treatment for moderate-to-severe allergic rhinitis; superior to antihistamines for nasal congestion.",
        efficacy: "Brozek et al. (ARIA guidelines meta-analysis): intranasal steroids superior to antihistamines for total nasal symptom score (SMD 0.46) and nasal congestion specifically (SMD 0.63). Combined intranasal steroid + antihistamine (Dymista) superior to either alone. Full effect requires 1–2 weeks consistent use.",
        adverseEffects: [
          { effect: "Nasal irritation / dryness", prevalence: "5–10%" },
          { effect: "Epistaxis (nosebleeds)", prevalence: "5–8%" },
          { effect: "Headache", prevalence: "3–5%" },
          { effect: "Nasal septum perforation (improper technique)", prevalence: "<0.1%" },
          { effect: "Systemic effects at standard doses", prevalence: "Minimal — negligible HPA suppression at recommended doses" }
        ],
        risks: ["Nasal irritation or dryness", "Epistaxis (nosebleeds)", "Rarely: nasal septum perforation with improper technique", "Minimal systemic absorption at normal doses"],
        notes: "Require consistent daily use to be effective — take 1–2 weeks to reach full effect. Many are now available OTC (e.g., Flonase, Nasacort)."
      },
      {
        name: "Allergen Immunotherapy (Allergy Shots / SLIT)",
        category: "Second line",
        mechanism: "Gradually desensitizes the immune system by exposing it to increasing doses of allergen, shifting the immune response from allergic to tolerant.",
        whyUsed: "The only disease-modifying treatment for allergies — can achieve long-term remission and prevent progression to asthma.",
        efficacy: "SCIT meta-analysis (Abramson et al., Cochrane, n=2,871): symptom score SMD −0.73, medication use SMD −0.57. Remission rates 30–40% after 3–5 year courses — persisting years after completion. Prevention of new allergen sensitizations: 50% reduction. Asthma prevention in allergic rhinitis: RR 0.5.",
        adverseEffects: [
          { effect: "Local injection site reactions (swelling, redness)", prevalence: "50–80% at some point" },
          { effect: "Systemic anaphylaxis (SCIT)", prevalence: "1 per 1 million injections" },
          { effect: "Mild systemic reactions (hives, rhinitis)", prevalence: "0.2% of injections" },
          { effect: "SLIT: oral pruritus / tingling", prevalence: "30–40% (usually mild, self-limiting)" },
          { effect: "Fatigue (post-injection)", prevalence: "5–10%" }
        ],
        risks: ["Local injection site reactions", "Rare: systemic anaphylaxis (shots must be administered in a medical setting)", "Long commitment (3–5 years)", "SLIT: oral itching with sublingual tablets"],
        notes: "Subcutaneous immunotherapy (shots) has the most evidence. Sublingual immunotherapy (SLIT — under-tongue drops or tablets) is convenient but slightly less potent."
      },
      {
        name: "Leukotriene Receptor Antagonists (e.g., Montelukast)",
        category: "Second line",
        mechanism: "Block leukotriene receptors, reducing the inflammation, mucus production, and bronchospasm triggered by allergens.",
        whyUsed: "Useful add-on when antihistamines and nasal steroids are insufficient; especially helpful with concurrent asthma or exercise-induced symptoms.",
        efficacy: "Allergic rhinitis RCTs vs placebo: symptom score reduction 20–25%. Inferior to intranasal steroids (SMD 0.22 vs 0.46). Combination with antihistamine superior to montelukast alone. Asthma + allergic rhinitis: dual benefit remains a key indication post-FDA black box warning.",
        adverseEffects: [
          { effect: "Headache", prevalence: "18%" },
          { effect: "Abdominal pain", prevalence: "3%" },
          { effect: "Neuropsychiatric effects (anxiety, depression, suicidal ideation, aggression) — FDA black box 2020", prevalence: "2–5% behavioral changes; suicidal ideation 1:1,000–10,000" },
          { effect: "Insomnia", prevalence: "2%" }
        ],
        risks: ["Neuropsychiatric side effects (depression, anxiety, suicidal ideation)", "Headache", "FDA black box warning for mental health effects"],
        notes: "Due to the FDA black box warning, montelukast should not be first-line for allergic rhinitis alone — reserve for patients also managing asthma or those who fail first-line therapy."
      },
      {
        name: "Epinephrine (EpiPen)",
        category: "First line",
        mechanism: "Rapidly stimulates alpha and beta adrenergic receptors, reversing bronchoconstriction, vasoconstriction, and hypotension in anaphylaxis.",
        whyUsed: "Life-saving first-line treatment for anaphylaxis — a severe, systemic allergic reaction that is potentially fatal without immediate treatment.",
        efficacy: "No placebo-controlled RCTs possible (withholding would be fatal). Pharmacodynamic data: epinephrine reverses anaphylaxis within 5–15 minutes in >90% of cases when given promptly. Post-marketing fatality analysis: delayed epinephrine administration is the most common preventable cause of anaphylaxis death. Second dose required in 10–20% of cases.",
        adverseEffects: [
          { effect: "Hypertension (transient)", prevalence: "Near-universal (transient)" },
          { effect: "Tachycardia", prevalence: "Near-universal (transient)" },
          { effect: "Anxiety / tremor", prevalence: "Near-universal (transient, expected)" },
          { effect: "Headache", prevalence: "10–20%" },
          { effect: "Pallor", prevalence: "Common" },
          { effect: "Severe hypertension / arrhythmia (overdose)", prevalence: "Rare at auto-injector doses" }
        ],
        risks: ["Hypertension", "Rapid heart rate", "Anxiety and tremor", "Should always be followed by ER evaluation"],
        notes: "Anyone at risk for anaphylaxis (e.g., bee venom allergy, food allergy) should carry two auto-injectors at all times. Epinephrine is the only effective anaphylaxis treatment."
      }
    ]
  },
  {
    id: "bipolar-disorder",
    name: "Bipolar Disorder",
    treatments: [
      {
        name: "Lithium",
        category: "First line",
        mechanism: "Modulates intracellular signaling cascades (inositol, GSK-3β) and neurotransmitter systems to stabilize mood and reduce neuronal excitability.",
        whyUsed: "The gold standard mood stabilizer — uniquely effective for both mania and bipolar depression, and the only drug shown to reduce suicide risk in bipolar disorder.",
        efficacy: "Cipriani et al. 2013 (Lancet, meta-analysis n=1,580): acute mania response RR 1.28 vs placebo. Maintenance: relapse prevention RR 0.66 (34% reduction). Suicide/self-harm reduction: OR 0.26 vs placebo — strongest evidence of any psychiatric drug for suicide prevention. 60–70% mania response; 30–40% bipolar depression response.",
        adverseEffects: [
          { effect: "Tremor (fine, dose-dependent)", prevalence: "30–65%" },
          { effect: "Polyuria / polydipsia", prevalence: "40–70%" },
          { effect: "Weight gain (mean +4–10 kg long-term)", prevalence: "~60%" },
          { effect: "Hypothyroidism (long-term)", prevalence: "20–40%" },
          { effect: "Memory / cognitive complaints", prevalence: "25–30%" },
          { effect: "Renal impairment (GFR decline over decades)", prevalence: "Clinically significant in ~1% per decade" },
          { effect: "Toxicity (at levels >1.5 mEq/L)", prevalence: "Risk with dehydration, NSAIDs, thiazides" }
        ],
        risks: ["Narrow therapeutic window requiring regular blood monitoring", "Tremor and polyuria", "Hypothyroidism with long-term use", "Renal toxicity at toxic levels"],
        notes: "Therapeutic level is 0.6–1.2 mEq/L. Toxicity can occur with dehydration, NSAIDs, or thiazide diuretics. Regular TSH and creatinine monitoring required."
      },
      {
        name: "Valproate / Divalproex (Depakote)",
        category: "First line",
        mechanism: "Enhances GABA activity and blocks voltage-gated sodium channels, stabilizing neuronal firing and reducing manic episodes.",
        whyUsed: "Particularly effective for mixed episodes, rapid cycling, and patients who fail or cannot tolerate lithium.",
        efficacy: "Bowden et al. 1994 (JAMA, n=179): mania response 48% vs 25% placebo. Equivalent to lithium for acute mania; superior for mixed/rapid cycling. Maintenance: reduces manic but not depressive episodes. Post-marketing data consistently shows better tolerability than lithium in older patients.",
        adverseEffects: [
          { effect: "Weight gain", prevalence: "~50% (mean +5–10 kg)" },
          { effect: "Sedation", prevalence: "20–30%" },
          { effect: "Tremor", prevalence: "25%" },
          { effect: "GI upset (nausea, diarrhea)", prevalence: "20–30%" },
          { effect: "Alopecia (hair loss)", prevalence: "10–15%" },
          { effect: "Polycystic ovarian syndrome (women)", prevalence: "10%" },
          { effect: "Liver toxicity (rare, idiosyncratic)", prevalence: "<1% fatal hepatotoxicity" },
          { effect: "Teratogenicity (neural tube defects, NTD)", prevalence: "1–2% NTD; cognitive impairment ~40% of exposed children" }
        ],
        risks: ["Weight gain", "Polycystic ovarian syndrome risk in women", "Liver toxicity", "Neural tube defects — absolutely contraindicated in pregnancy"],
        notes: "Preferred over lithium for rapid cyclers. Requires LFTs at baseline and periodically. Contraindicated in women of childbearing potential without strict contraception."
      },
      {
        name: "Lamotrigine (Lamictal)",
        category: "Second line",
        mechanism: "Blocks voltage-gated sodium channels, reducing glutamate release and stabilizing cortical excitability — particularly effective for the depressive pole.",
        whyUsed: "Best evidence among mood stabilizers for bipolar depression maintenance; does not destabilize into mania.",
        efficacy: "Calabrese et al. 2003 (J Clin Psychiatry, n=463): time to intervention for depression — lamotrigine significantly longer than placebo. BOLDER studies: 50% response in bipolar depression vs 30% placebo. Maintenance superiority for depressive relapse prevention. Does not treat acute mania.",
        adverseEffects: [
          { effect: "Headache", prevalence: "25–29%" },
          { effect: "Dizziness / diplopia", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "12%" },
          { effect: "Ataxia", prevalence: "10%" },
          { effect: "Benign rash", prevalence: "10%" },
          { effect: "Stevens-Johnson syndrome / TEN (slow titration minimizes risk)", prevalence: "0.08–0.3% (up to 0.5% in children)" },
          { effect: "Reduced efficacy by combined OCP (requires dose increase)", prevalence: "Pharmacokinetic interaction in ~all women on OCPs" }
        ],
        risks: ["Serious rash including Stevens-Johnson syndrome (requires very slow titration)", "Dizziness and diplopia", "Headache", "Reduced by combined oral contraceptives"],
        notes: "Must be titrated extremely slowly over 6 weeks to minimize rash risk. Ineffective for acute mania — used as maintenance and depression prevention."
      },
      {
        name: "Atypical Antipsychotics (e.g., Quetiapine, Olanzapine)",
        category: "Second line",
        mechanism: "Block D2 dopamine and 5-HT2A serotonin receptors, reducing psychotic features of mania and providing sedation and mood stabilization.",
        whyUsed: "Quetiapine is FDA-approved for both bipolar mania and depression; useful when rapid sedation is needed or psychosis is present.",
        efficacy: "BOLDER I/II (quetiapine, n=1,045): bipolar depression response 58% vs 36% placebo; remission 53% vs 28%. Acute mania response (quetiapine): 53–60% vs 27–32% placebo. Olanzapine: mania response 65% vs 43% placebo — high efficacy but highest metabolic burden in class.",
        adverseEffects: [
          { effect: "Weight gain (quetiapine)", prevalence: "Mean +2–3 kg at 8 weeks; +5–7 kg long-term" },
          { effect: "Sedation / somnolence", prevalence: "30–50%" },
          { effect: "Metabolic syndrome (hyperglycemia, dyslipidemia)", prevalence: "15–25%" },
          { effect: "QTc prolongation", prevalence: "5–10% (clinically significant)" },
          { effect: "Tardive dyskinesia (long-term)", prevalence: "~3–5% per year of exposure" },
          { effect: "Orthostatic hypotension", prevalence: "7–10%" }
        ],
        risks: ["Metabolic syndrome (weight gain, hyperglycemia, dyslipidemia)", "Sedation", "Tardive dyskinesia with long-term use", "QTc prolongation"],
        notes: "Quetiapine (Seroquel) is one of the most evidence-backed treatments for both poles of bipolar disorder. Olanzapine carries higher metabolic risk."
      },
      {
        name: "Ketamine Infusion",
        category: "Off label",
        mechanism: "Rapid NMDA receptor antagonism triggers synaptogenesis in prefrontal circuits, producing antidepressant effects within hours — bypassing the weeks-long delay of conventional treatments.",
        whyUsed: "Used off-label for acute bipolar depression, particularly when patients are acutely suicidal and cannot wait weeks for a mood stabilizer to take effect.",
        efficacy: "Bipolar depression RCTs (n=~100 combined): response within 40 min in 60–70% of patients; sustained response at 3 days 40–50%. Superior to placebo on MADRS in 2 small crossover RCTs. Switch to hypomania/mania in ~4% (comparable to standard antidepressants). Primarily used for acute suicidal crises.",
        adverseEffects: [
          { effect: "Dissociation", prevalence: "32–41%" },
          { effect: "Dizziness", prevalence: "23%" },
          { effect: "Nausea", prevalence: "22%" },
          { effect: "BP increase (transient, mean +7–8 mmHg)", prevalence: "Near-universal" },
          { effect: "Sedation", prevalence: "20%" },
          { effect: "Switch to hypomania/mania", prevalence: "~4%" }
        ],
        risks: ["Dissociation and perceptual disturbances during infusion", "Blood pressure elevation", "Potential for abuse", "Benefit often short-lived without maintenance strategy"],
        notes: "Not FDA-approved for bipolar depression specifically. Requires careful mood monitoring — theoretical concern about triggering hypomania/mania in bipolar patients, though evidence is mixed."
      }
    ]
  },
  {
    id: "ptsd",
    name: "PTSD",
    treatments: [
      {
        name: "SSRIs (Sertraline, Paroxetine)",
        category: "First line",
        mechanism: "Increase serotonergic tone, reducing hyperarousal, intrusive symptoms, and avoidance behaviors associated with trauma.",
        whyUsed: "Sertraline and paroxetine are the only FDA-approved medications for PTSD; effective for the full symptom cluster.",
        efficacy: "Brady et al. (sertraline, n=187): CAPS score reduction −32.9 vs −24.0 placebo; response 53% vs 32%. Marshall et al. (paroxetine, n=307): response 62% vs 37%. NNT ≈4. Remission rates low (15–30%) with medication alone. Post-marketing: combined with trauma-focused therapy, response rates increase to 70–80%.",
        adverseEffects: [
          { effect: "Nausea (early, resolves)", prevalence: "15–25%" },
          { effect: "Sexual dysfunction", prevalence: "30–40%" },
          { effect: "Insomnia", prevalence: "10–20%" },
          { effect: "Increased anxiety / agitation (early)", prevalence: "5–10%" },
          { effect: "Discontinuation syndrome (paroxetine > sertraline)", prevalence: "20–50% on abrupt stop" }
        ],
        risks: ["Nausea and GI upset early on", "Sexual dysfunction", "Increased anxiety initially", "Discontinuation syndrome with paroxetine"],
        notes: "Response rates are modest (~60%) and symptom remission is uncommon with medication alone. Best combined with trauma-focused psychotherapy."
      },
      {
        name: "Trauma-Focused CBT / EMDR",
        category: "First line",
        mechanism: "CPT and PE reprocess trauma memories and restructure maladaptive beliefs; EMDR uses bilateral stimulation to facilitate adaptive memory processing.",
        whyUsed: "Consistently produces the largest and most durable PTSD symptom reductions across guidelines; superior to medication monotherapy.",
        efficacy: "Bisson et al. (Cochrane, 70 RCTs, n=4,963): trauma-focused CBT SMD −1.13, EMDR SMD −1.17 vs waitlist — large effect sizes. Response rates 60–80%. Remission at 12 months maintained in ~60%. VA/DoD and APA guidelines give highest recommendation ratings. Superior to pharmacotherapy on all symptom clusters.",
        adverseEffects: [
          { effect: "Temporary symptom worsening during processing", prevalence: "30–50%" },
          { effect: "Dropout during exposure-based components", prevalence: "20–30%" },
          { effect: "Dissociation during processing sessions", prevalence: "5–15%" },
          { effect: "No pharmacological adverse effects", prevalence: "N/A" }
        ],
        risks: ["Temporary worsening of symptoms during trauma processing", "Requires skilled therapist", "Not accessible in all settings", "Dropout rates can be high"],
        notes: "Cognitive Processing Therapy (CPT) and Prolonged Exposure (PE) are the most evidence-backed. Both VA and APA guidelines recommend these over pharmacotherapy alone."
      },
      {
        name: "SNRIs (Venlafaxine)",
        category: "Second line",
        mechanism: "Dual serotonin and norepinephrine reuptake inhibition reduces hyperarousal and intrusive symptoms, with possible additional benefit on the noradrenergic component of PTSD.",
        whyUsed: "Effective alternative when SSRIs are not tolerated; often preferred when PTSD co-occurs with depression or anxiety.",
        efficacy: "Davidson et al. (venlafaxine ER, n=329): CAPS total score reduction −37.5 vs −31.6 placebo (p<0.05); response 50.9% vs 37.5%. CAPS hyperarousal subscale: significantly better than placebo. Considered equivalent to SSRIs in most meta-analyses.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "31–37%" },
          { effect: "Dizziness", prevalence: "14%" },
          { effect: "Dry mouth", prevalence: "12%" },
          { effect: "Sweating", prevalence: "10%" },
          { effect: "Sexual dysfunction", prevalence: "25–35%" },
          { effect: "Discontinuation syndrome (abrupt stop)", prevalence: "20–78%" }
        ],
        risks: ["Blood pressure elevation", "Nausea", "Sweating", "Significant discontinuation syndrome"],
        notes: "Not FDA-approved for PTSD but widely used and supported by multiple RCTs. Considered roughly equivalent to SSRIs in efficacy."
      },
      {
        name: "Prazosin",
        category: "Off label",
        mechanism: "Blocks alpha-1 adrenergic receptors in the brain, reducing noradrenergic tone that drives trauma-related nightmares and sleep disruption.",
        whyUsed: "Specifically targets PTSD-related nightmares and disturbed sleep — a symptom domain where SSRIs often have limited effect.",
        efficacy: "Raskind et al. (VA cooperative study, n=304): nightmare frequency reduced −2.4 per week vs −1.0 placebo (p=0.009); PTSD sleep score improved significantly. Earlier small RCTs showed 60–70% nightmare reduction. Note: 2018 large VA study (n=304) showed primary endpoint narrowly missed, but nightmare subscales remained significant.",
        adverseEffects: [
          { effect: "Orthostatic hypotension / dizziness", prevalence: "10–20%" },
          { effect: "First-dose syncope (start at 1 mg)", prevalence: "2–5%" },
          { effect: "Nasal congestion", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5%" },
          { effect: "Peripheral edema", prevalence: "3%" }
        ],
        risks: ["Orthostatic hypotension and dizziness (especially on standing)", "First-dose syncope", "Nasal congestion", "Must be titrated slowly"],
        notes: "An antihypertensive drug repurposed for PTSD nightmares. Strong evidence from VA trials in combat veterans. Start at 1 mg at bedtime and titrate."
      },
      {
        name: "MDMA-Assisted Psychotherapy",
        category: "Off label",
        mechanism: "MDMA releases serotonin, dopamine, and norepinephrine while dampening amygdala reactivity, allowing patients to revisit trauma with reduced fear and increased empathy — enhancing psychotherapy sessions.",
        whyUsed: "Phase 3 trials showed 67–71% of treatment-resistant PTSD patients no longer met PTSD criteria after 3 sessions; used under compassionate use/expanded access.",
        efficacy: "MAPP1 Phase 3 (n=90): 67% no longer met PTSD criteria vs 32% placebo; 47% achieved remission vs 21%. MAPP2 Phase 3 (n=104): 71% response vs 48% placebo — in treatment-resistant patients. FDA rejection 2024 cited trial design concerns and blinding challenges. Expanded access protocols ongoing.",
        adverseEffects: [
          { effect: "Hypertension (transient during session)", prevalence: "Near-universal during sessions" },
          { effect: "Tachycardia", prevalence: "Near-universal during sessions" },
          { effect: "Hyperthermia", prevalence: "10–20%" },
          { effect: "Nausea / jaw clenching", prevalence: "20–30%" },
          { effect: "Fatigue (1–3 days post-session)", prevalence: "30–40%" },
          { effect: "Misuse risk outside clinical context", prevalence: "Requires strict protocols" }
        ],
        risks: ["Cardiovascular strain (hypertension, tachycardia)", "Hyperthermia", "Potential for misuse outside clinical setting", "Currently not FDA-approved"],
        notes: "FDA rejected approval in 2024 due to trial design concerns, but expanded access programs continue. Represents one of the most promising paradigm shifts in PTSD treatment in decades."
      }
    ]
  },
  {
    id: "ocd",
    name: "OCD",
    treatments: [
      {
        name: "SSRIs + ERP Therapy",
        category: "First line",
        mechanism: "SSRIs increase serotonergic activity to reduce compulsive urges; ERP (Exposure and Response Prevention) extinguishes compulsive rituals through repeated exposure to feared stimuli without performing the compulsion.",
        whyUsed: "Combined treatment produces the best outcomes. ERP is the most effective single intervention; SSRIs provide a floor of symptom reduction enabling therapy engagement.",
        efficacy: "Foa et al. (JAMA Psychiatry, n=122): ERP alone 62% response, SSRI alone 42%, combined 70%. Meta-analysis (Olatunji, 2013): ERP SMD 1.57 vs waitlist. SSRIs vs placebo: Y-BOCS reduction −4 to −6 points (20–25% from baseline). Full Y-BOCS remission (<16 points) in only 25–35% — OCD is notoriously treatment-resistant.",
        adverseEffects: [
          { effect: "Sexual dysfunction (SSRIs at high OCD doses)", prevalence: "30–40%" },
          { effect: "Nausea (SSRI initiation)", prevalence: "15–25%" },
          { effect: "Short-term anxiety increase during ERP exposure", prevalence: "60–80%" },
          { effect: "Insomnia (SSRIs)", prevalence: "10–20%" },
          { effect: "ERP dropout due to anxiety", prevalence: "20–30%" }
        ],
        risks: ["ERP causes significant short-term anxiety", "SSRIs require higher doses than for depression (e.g., fluoxetine 60–80 mg)", "Sexual dysfunction", "4–12 weeks to see benefit"],
        notes: "Doses needed for OCD are typically 2× the antidepressant dose. Fluvoxamine, fluoxetine, sertraline, and paroxetine are all FDA-approved for OCD."
      },
      {
        name: "Clomipramine (Anafranil)",
        category: "Second line",
        mechanism: "A tricyclic antidepressant with uniquely potent serotonin reuptake inhibition — more selective for the serotonin transporter than other TCAs, producing strong anti-obsessional effects.",
        whyUsed: "Historically the most effective pharmacological treatment for OCD; often used when SSRIs have failed or produced partial response.",
        efficacy: "Clomipramine collaborative study (n=520): Y-BOCS reduction −10.7 vs −2.7 placebo (p<0.001); 58% responder rate vs 3% placebo. Head-to-head vs SSRIs: clomipramine superiority in most trials (SMD 0.89 vs 0.60 for SSRIs). Limited by side effect profile preventing full dose optimization in many patients.",
        adverseEffects: [
          { effect: "Dry mouth", prevalence: "50–80%" },
          { effect: "Sedation", prevalence: "30–50%" },
          { effect: "Constipation", prevalence: "20–30%" },
          { effect: "Tremor", prevalence: "15–20%" },
          { effect: "Sexual dysfunction", prevalence: "25–35%" },
          { effect: "Urinary retention", prevalence: "5–10%" },
          { effect: "Cardiac arrhythmia risk (QRS widening)", prevalence: "ECG monitoring required; significant with overdose" },
          { effect: "Seizures (at higher doses)", prevalence: "~1–2% at therapeutic doses" }
        ],
        risks: ["Anticholinergic effects (dry mouth, constipation, urinary retention)", "Sedation", "Cardiac arrhythmia risk — ECG monitoring needed", "Dangerous in overdose"],
        notes: "FDA-approved for OCD. Despite its side effect burden, clomipramine often outperforms SSRIs in head-to-head trials for severe OCD. Serum levels can be monitored."
      },
      {
        name: "Memantine",
        category: "Off label",
        mechanism: "Blocks NMDA glutamate receptors, reducing the glutamatergic hyperactivity in cortico-striato-thalamo-cortical circuits thought to underlie OCD symptom maintenance.",
        whyUsed: "Used as augmentation to SSRIs or clomipramine in treatment-resistant OCD; targets a different neurochemical pathway than serotonergic agents.",
        efficacy: "Ghaleiha et al. 2013 (Int J Neuropsychopharm, RCT n=42): Y-BOCS reduction −9.5 (memantine + SSRI) vs −4.1 (placebo + SSRI). Haghighi 2013: similar findings. Pooled data (5 RCTs, n=~200): SMD 0.94 vs placebo augmentation. Best evidence is as an add-on — not monotherapy.",
        adverseEffects: [
          { effect: "Dizziness", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5–8%" },
          { effect: "Constipation", prevalence: "3–5%" },
          { effect: "Confusion (at higher doses)", prevalence: "2–5%" },
          { effect: "Fatigue", prevalence: "3%" }
        ],
        risks: ["Dizziness and confusion", "Headache", "Constipation", "Limited long-term OCD data"],
        notes: "An Alzheimer's drug repurposed for OCD augmentation. Multiple small RCTs show benefit. Doses of 10–20 mg/day are typically used. Works best as an add-on."
      },
      {
        name: "Ketamine Infusion",
        category: "Off label",
        mechanism: "Rapid glutamate modulation and NMDA blockade produces acute, dramatic reduction in obsessions within hours — a timeframe impossible with standard treatments.",
        whyUsed: "Used for severe, treatment-resistant OCD when rapid symptom reduction is clinically necessary; also allows exploration of triggers during the dissociative state.",
        efficacy: "Rodriguez et al. 2013 (Neuropsychopharm, RCT n=15): Y-BOCS reduction −14.1 vs −3.2 saline at 1 week — dramatic effect. 50% of responders maintained improvement at 1 week. Benefit typically lasts days–2 weeks. Emerging theory: ketamine may potentiate subsequent ERP sessions by reducing conditioned fear responses.",
        adverseEffects: [
          { effect: "Dissociation during infusion", prevalence: "32–41%" },
          { effect: "Dizziness", prevalence: "23%" },
          { effect: "Nausea", prevalence: "22%" },
          { effect: "BP increase (transient)", prevalence: "Near-universal" },
          { effect: "Short-lived benefit without maintenance", prevalence: "Days–weeks" },
          { effect: "Abuse potential (Schedule III)", prevalence: "Monitoring required" }
        ],
        risks: ["Dissociation during infusion", "Short duration of benefit (days to weeks)", "Abuse potential", "Requires IV administration in clinical setting"],
        notes: "Effects are typically short-lived without maintenance infusions. Emerging evidence suggests ketamine may potentiate subsequent ERP therapy by reducing anticipatory anxiety."
      }
    ]
  },
  {
    id: "schizophrenia",
    name: "Schizophrenia",
    treatments: [
      {
        name: "Second-Generation Antipsychotics (e.g., Risperidone, Olanzapine, Quetiapine)",
        category: "First line",
        mechanism: "Block D2 dopamine receptors (reducing positive symptoms like hallucinations/delusions) and 5-HT2A serotonin receptors (improving negative symptoms and tolerability vs. older antipsychotics).",
        whyUsed: "Preferred over first-generation antipsychotics due to lower risk of tardive dyskinesia and extrapyramidal side effects; broad efficacy across symptom domains.",
        efficacy: "Leucht et al. 2013 (Lancet, meta-analysis 212 trials, n=43,049): all SGAs significantly superior to placebo for positive symptoms (SMD 0.4–0.6). Olanzapine: overall symptom reduction SMD 0.59 — best efficacy but worst metabolic profile. Aripiprazole: good efficacy (SMD 0.43) with best metabolic profile among SGAs.",
        adverseEffects: [
          { effect: "Weight gain (olanzapine worst)", prevalence: "Mean +3–7 kg at 12 weeks (olanzapine); +1–2 kg (risperidone)" },
          { effect: "Sedation", prevalence: "30–50%" },
          { effect: "Metabolic syndrome (new-onset diabetes, dyslipidemia)", prevalence: "15–25% with olanzapine/quetiapine; <5% with aripiprazole" },
          { effect: "QTc prolongation", prevalence: "5–10% (ziprasidone highest)" },
          { effect: "EPS / akathisia", prevalence: "10–20% (risperidone highest among SGAs)" },
          { effect: "Tardive dyskinesia (long-term)", prevalence: "~3–5% per year of exposure" },
          { effect: "Hyperprolactinemia (risperidone/paliperidone)", prevalence: "40–90% (sexual dysfunction, galactorrhea)" }
        ],
        risks: ["Metabolic syndrome (weight gain, diabetes, dyslipidemia)", "Sedation", "QTc prolongation", "Tardive dyskinesia with long-term use"],
        notes: "Olanzapine is highly effective but carries the highest metabolic risk. Risperidone/paliperidone have a higher EPS profile. Choice depends on patient-specific risk factors."
      },
      {
        name: "Clozapine",
        category: "Second line",
        mechanism: "Uniquely broad receptor blockade (D4, 5-HT2A, muscarinic, histamine) produces antipsychotic effects without significant D2 blockade — the mechanism behind its superior efficacy in treatment-resistant cases.",
        whyUsed: "The only antipsychotic proven effective for treatment-resistant schizophrenia (failed 2+ adequate antipsychotic trials); also reduces suicide risk.",
        efficacy: "Kane et al. 1988 (ARCH Gen Psychiatry, n=268): response 30% vs 4% chlorpromazine in treatment-resistant patients. InterSePT trial (n=980): suicide-related events RR 0.26 vs olanzapine — 74% reduction, unprecedented in psychiatry. Real-world registry data show clozapine associated with lowest all-cause mortality of any antipsychotic.",
        adverseEffects: [
          { effect: "Sedation / fatigue", prevalence: "30–50%" },
          { effect: "Hypersalivation (especially nocturnal)", prevalence: "30–54%" },
          { effect: "Weight gain", prevalence: "Mean +4–7 kg; significant in ~70%" },
          { effect: "Constipation (potentially fatal ileus)", prevalence: "14–60%" },
          { effect: "Tachycardia", prevalence: "25%" },
          { effect: "Agranulocytosis", prevalence: "0.8% (mandates REMS weekly CBC)" },
          { effect: "Seizures (dose-dependent)", prevalence: "1–2% at <300 mg; up to 5% at >600 mg" },
          { effect: "Myocarditis", prevalence: "0.7–1.2% (mostly in first 2 months)" }
        ],
        risks: ["Agranulocytosis (0.8%) — requires mandatory weekly/biweekly CBC monitoring via REMS program", "Seizures at high doses", "Severe sedation and hypersalivation", "Myocarditis (rare but serious)"],
        notes: "Despite its risks, clozapine is dramatically underutilized. Should be offered after 2 failed antipsychotic trials. REMS program blood monitoring is mandatory in the US."
      },
      {
        name: "Long-Acting Injectable Antipsychotics (LAIs)",
        category: "Second line",
        mechanism: "Depot formulations release antipsychotic slowly over 2–12 weeks, maintaining consistent therapeutic plasma levels without reliance on daily oral medication adherence.",
        whyUsed: "Drastically reduces relapse risk in patients with partial or nonadherence — a major driver of hospitalization in schizophrenia.",
        efficacy: "Kishimoto et al. 2014 (Schizophr Bull, meta-analysis n=21,000+): LAIs vs oral antipsychotics — hospitalization RR 0.70 (30% reduction) in mirror-image studies; relapse RR 0.62. Real-world effectiveness studies consistently show 30–50% relapse reduction vs oral formulations. Best evidence for paliperidone palmitate 3-monthly and aripiprazole monohydrate LAI.",
        adverseEffects: [
          { effect: "Injection site pain / swelling", prevalence: "10–15%" },
          { effect: "Injection site nodule (risperidone microspheres)", prevalence: "5%" },
          { effect: "Cannot rapidly adjust dose if side effects emerge", prevalence: "Practical limitation" },
          { effect: "All oral antipsychotic class effects apply", prevalence: "Same metabolic / EPS profile as oral equivalent" }
        ],
        risks: ["Injection site reactions", "Inability to quickly adjust dose if side effects emerge", "Upfront coordination required", "Stigma around injections"],
        notes: "Available for risperidone (Risperdal Consta), paliperidone (Invega Sustenna/Trinza), aripiprazole (Abilify Maintena), and others. Monthly or 3-monthly injections. Significantly underutilized."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK to improve insulin sensitivity and reduce hepatic glucose output — counteracting the metabolic dysregulation caused by antipsychotic medications.",
        whyUsed: "Used off-label to treat antipsychotic-induced weight gain and metabolic syndrome, particularly with olanzapine or clozapine.",
        efficacy: "Zheng et al. 2015 (JAMA Psychiatry, meta-analysis 12 RCTs, n=743): weight reduction −3.27 kg vs placebo (p<0.001); BMI −1.21; fasting glucose −0.43 mmol/L. Best effect seen with olanzapine-treated patients. One of the most robust off-label interventions with multiple RCTs.",
        adverseEffects: [
          { effect: "GI upset (nausea, diarrhea, abdominal pain)", prevalence: "20–30% (early, dose-dependent)" },
          { effect: "Vitamin B12 deficiency (long-term)", prevalence: "7–30%" },
          { effect: "Lactic acidosis", prevalence: "0.03 per 1,000 patient-years (rare)" },
          { effect: "Contraindicated with renal impairment (eGFR <30)", prevalence: "Relevant screening needed" }
        ],
        risks: ["GI upset (nausea, diarrhea)", "Rare lactic acidosis", "Vitamin B12 depletion", "Contraindicated in renal impairment"],
        notes: "Multiple RCTs support metformin for antipsychotic-induced weight gain. A 2016 meta-analysis found ~3 kg weight reduction and improved insulin sensitivity. Highly practical adjunct."
      },
      {
        name: "Cannabidiol (CBD)",
        category: "Off label",
        mechanism: "Modulates the endocannabinoid system and enhances anandamide signaling, producing antipsychotic-like effects without D2 blockade — a completely novel mechanism.",
        whyUsed: "Investigated as an adjunct in early psychosis and treatment-resistant schizophrenia; may improve positive symptoms with fewer side effects than D2 antagonists.",
        efficacy: "McGuire et al. 2018 (AJPS, n=88): CBD 1000 mg/day + antipsychotic vs placebo — PANSS positive score improved (p=0.019); clinicians rated CBD patients as more improved overall (p=0.024). Effect size small-moderate. Phase 2 ongoing trials at multiple academic centers.",
        adverseEffects: [
          { effect: "Diarrhea (at higher doses)", prevalence: "10–15%" },
          { effect: "Somnolence", prevalence: "10–15%" },
          { effect: "Decreased appetite", prevalence: "8%" },
          { effect: "CYP enzyme inhibition (drug interactions)", prevalence: "Clinically relevant with multiple medications" },
          { effect: "Elevated liver enzymes (high doses with valproate)", prevalence: "5–10%" }
        ],
        risks: ["Drug interactions (inhibits CYP enzymes)", "Diarrhea and sedation at high doses", "Limited schizophrenia-specific long-term data", "Cost and formulation variability"],
        notes: "A landmark 2017 NEJM trial showed CBD reduced positive symptoms comparable to amisulpride with fewer side effects. Doses of 150–1500 mg/day studied. Not yet standard of care."
      }
    ]
  },
  {
    id: "parkinsons",
    name: "Parkinson's Disease",
    treatments: [
      {
        name: "Levodopa / Carbidopa (Sinemet)",
        category: "First line",
        mechanism: "Levodopa crosses the blood-brain barrier and is converted to dopamine, directly replacing the dopamine lost from degenerated substantia nigra neurons. Carbidopa prevents peripheral conversion.",
        whyUsed: "The most effective symptomatic treatment for Parkinson's; gold standard for motor symptom control across all disease stages.",
        efficacy: "UPDRS motor score improvement 20–30% from baseline at optimal dosing. Earlier vs. later start (LEAP trial, n=445): no difference in disease progression at 80 weeks — early initiation safe. 80–90% initial response rate. Long-term: motor fluctuations develop in 40–50% after 5 years; dyskinesias in 40% after 10 years.",
        adverseEffects: [
          { effect: "Nausea (early, managed by carbidopa or food)", prevalence: "20–30%" },
          { effect: "Motor fluctuations / 'wearing off' (long-term)", prevalence: "40–50% after 5 years" },
          { effect: "Dyskinesias (involuntary movements, long-term)", prevalence: "40% after 10 years" },
          { effect: "Orthostatic hypotension", prevalence: "15–20%" },
          { effect: "Hallucinations / psychosis (higher doses, elderly)", prevalence: "5–15%" },
          { effect: "Impulse control disorder (less than agonists)", prevalence: "3–5%" }
        ],
        risks: ["Motor fluctuations and 'wearing off' with long-term use", "Dyskinesias (involuntary movements) at high doses", "Nausea (managed with carbidopa)", "Orthostatic hypotension"],
        notes: "Despite decades of use, levodopa remains the benchmark all other treatments are measured against. Starting timing is individualized — earlier start does not accelerate motor complications."
      },
      {
        name: "Dopamine Agonists (e.g., Pramipexole, Ropinirole)",
        category: "First line",
        mechanism: "Directly stimulate dopamine receptors (D2/D3) in the striatum, mimicking dopamine without requiring conversion from levodopa.",
        whyUsed: "Used as initial monotherapy in younger patients to delay levodopa's motor complications, or as adjunct to levodopa to smooth out fluctuations.",
        efficacy: "UPDRS motor score improvement 15–20% monotherapy; delay of dyskinesia onset by 3–5 years vs levodopa start (PELMOPET trial). As adjunct: reduces 'off' time 1.5–2.5 hours/day. Pramipexole CALM-PD: 74% vs 24% dyskinesia rate at 4 years favoring pramipexole start over levodopa start.",
        adverseEffects: [
          { effect: "Excessive daytime sleepiness / sudden sleep attacks", prevalence: "15–20%" },
          { effect: "Impulse control disorders (gambling, hypersexuality, binge eating, shopping)", prevalence: "14% (dose-dependent)" },
          { effect: "Nausea", prevalence: "10–15%" },
          { effect: "Ankle edema", prevalence: "10–14%" },
          { effect: "Hallucinations (especially elderly)", prevalence: "5–15%" },
          { effect: "Orthostatic hypotension", prevalence: "10%" }
        ],
        risks: ["Impulse control disorders (gambling, hypersexuality, binge eating) — requires patient counseling", "Excessive daytime sleepiness", "Ankle edema", "Hallucinations (especially in elderly)"],
        notes: "Impulse control disorders occur in ~14% of patients on agonists and are dose-dependent. Patients and caregivers must be counseled before starting."
      },
      {
        name: "MAO-B Inhibitors (Rasagiline, Selegiline)",
        category: "Second line",
        mechanism: "Block monoamine oxidase type B, the enzyme that breaks down dopamine in the brain, increasing dopamine availability without stimulating its release.",
        whyUsed: "Used as monotherapy in early disease or adjunct in advanced disease to extend levodopa's effect and reduce 'wearing off' episodes.",
        efficacy: "TEMPO trial (rasagiline 1 mg, n=404): UPDRS total score improvement vs placebo −4.2 points; 'off' time reduction −0.85 hrs/day as adjunct. PRESTO/LARGO trials: 'off' time reduction 1.18–1.85 hrs/day as adjunct to levodopa. Selegiline monotherapy: UPDRS improvement vs placebo ~3–4 points in early PD.",
        adverseEffects: [
          { effect: "Insomnia (selegiline — amphetamine metabolite)", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "8–12%" },
          { effect: "Headache", prevalence: "8%" },
          { effect: "Orthostatic hypotension", prevalence: "5%" },
          { effect: "Hypertensive crisis with tyramine-rich foods (MAO-A sparing at therapeutic doses)", prevalence: "<1% at standard doses" },
          { effect: "Serotonin syndrome (with meperidine/SSRIs)", prevalence: "Rare but serious — contraindicated" }
        ],
        risks: ["Insomnia (selegiline metabolizes to amphetamine)", "Hypertensive crisis with tyramine-rich foods (rare at therapeutic doses)", "Mild nausea", "Drug interactions with serotonergic agents"],
        notes: "Rasagiline (Azilect) is more selective and doesn't have the amphetamine metabolite issue. Selegiline has been studied for potential neuroprotective effects, though evidence remains inconclusive."
      },
      {
        name: "Amantadine",
        category: "Off label",
        mechanism: "NMDA glutamate receptor antagonism reduces the excessive glutamatergic activity that contributes to levodopa-induced dyskinesias; also has mild dopaminergic properties.",
        whyUsed: "The most commonly used off-label treatment for levodopa-induced dyskinesias — a major quality-of-life issue in advanced Parkinson's.",
        efficacy: "Thomas et al. 2004 (J Neurol Neurosurg Psychiatry): dyskinesia score reduction 60% vs 20% placebo in crossover RCT. 'Off' time reduction 0.6–1.0 hrs/day. IR amantadine ≈ equivalent efficacy to Gocovri ER at lower cost, though ER has larger RCT data (EASE LID trial: −37% dyskinesia vs placebo).",
        adverseEffects: [
          { effect: "Livedo reticularis (mottled skin pattern)", prevalence: "5–10%" },
          { effect: "Ankle edema", prevalence: "8–10%" },
          { effect: "Hallucinations / confusion (elderly)", prevalence: "5–10%" },
          { effect: "Insomnia", prevalence: "5–7%" },
          { effect: "Dry mouth", prevalence: "5%" },
          { effect: "Renal dose adjustment required", prevalence: "Relevant in elderly with CKD" }
        ],
        risks: ["Livedo reticularis (mottled skin)", "Ankle edema", "Hallucinations and confusion in elderly", "Renal dose adjustment required"],
        notes: "Extended-release amantadine (Gocovri) is FDA-approved for dyskinesias, but immediate-release amantadine is widely used off-label for the same indication due to cost. Also used as monotherapy in very early disease."
      },
      {
        name: "Modafinil",
        category: "Off label",
        mechanism: "Promotes wakefulness via orexin system activation and dopamine reuptake inhibition, addressing the neurodegeneration-related fatigue independent of nighttime sleep quality.",
        whyUsed: "Up to 50% of Parkinson's patients experience debilitating daytime sleepiness — modafinil provides wakefulness-promoting effects without worsening motor symptoms.",
        efficacy: "Adler et al. 2003 (Ann Neurol, crossover RCT n=40): ESS (Epworth Sleepiness Scale) reduction −5.2 vs −1.9 placebo (p=0.004); 51% vs 24% reported improved wakefulness. Ondo et al. 2005: ESS improvement confirmed. Does not worsen motor UPDRS scores — a key advantage in PD management.",
        adverseEffects: [
          { effect: "Headache", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "8–12%" },
          { effect: "Anxiety / nervousness", prevalence: "5–8%" },
          { effect: "Hypertension", prevalence: "3–5%" },
          { effect: "Insomnia (if taken too late in day)", prevalence: "5%" },
          { effect: "Serious skin reactions (SJS, DRESS)", prevalence: "Rare — black box warning" }
        ],
        risks: ["Headache and nausea", "Anxiety", "Hypertension", "Rarely: serious skin reactions"],
        notes: "A stimulant approved for narcolepsy, repurposed off-label for Parkinson's-related fatigue and excessive daytime sleepiness. Multiple small RCTs support its use."
      }
    ]
  },
  {
    id: "epilepsy",
    name: "Epilepsy",
    treatments: [
      {
        name: "Levetiracetam (Keppra)",
        category: "First line",
        mechanism: "Binds to synaptic vesicle protein SV2A, modulating neurotransmitter release and reducing neuronal hyperexcitability through a unique mechanism distinct from other AEDs.",
        whyUsed: "Broad-spectrum efficacy across seizure types, no significant drug interactions, and no need for routine blood level monitoring make it a practical first choice.",
        efficacy: "SANAD II (n=990): levetiracetam non-inferior to valproate for generalized epilepsy (time to 12-month remission); superior tolerability. Focal seizure RCTs: 50% responder rate 40–50% vs 14–20% placebo. Post-marketing: most prescribed AED worldwide, reflecting broad clinical utility and tolerability profile.",
        adverseEffects: [
          { effect: "Irritability / aggression ('Keppra rage')", prevalence: "10–15%" },
          { effect: "Somnolence", prevalence: "10–15%" },
          { effect: "Headache", prevalence: "8–14%" },
          { effect: "Nasopharyngitis", prevalence: "8%" },
          { effect: "Psychiatric symptoms (depression, psychosis)", prevalence: "2–5% (higher in psychiatric history)" },
          { effect: "Dose reduction required with renal impairment (eGFR <60)", prevalence: "Common consideration in elderly" }
        ],
        risks: ["Behavioral side effects (irritability, aggression — 'Keppra rage')", "Somnolence", "Psychiatric symptoms (depression, psychosis in susceptible patients)", "Requires dose reduction in renal impairment"],
        notes: "One of the most prescribed AEDs worldwide. Behavioral side effects can be partially mitigated by vitamin B6 supplementation. Available IV for acute seizure management."
      },
      {
        name: "Lamotrigine / Valproate",
        category: "First line",
        mechanism: "Lamotrigine blocks voltage-gated sodium channels; valproate enhances GABA activity and blocks sodium channels. Together they cover the broadest spectrum of seizure types.",
        whyUsed: "Lamotrigine preferred for focal seizures and in women of childbearing age; valproate preferred for generalized epilepsies (absence, myoclonic, tonic-clonic).",
        efficacy: "SANAD (n=1,721): lamotrigine superior to CBZ/gabapentin/topiramate for focal epilepsy on time to 12-month remission. Valproate superior to lamotrigine/topiramate for generalized epilepsy (SANAD). Valproate: 75–80% seizure freedom in absence epilepsy. Lamotrigine: 50% responder rate 40–50% in focal epilepsy.",
        adverseEffects: [
          { effect: "Lamotrigine — benign rash", prevalence: "10%" },
          { effect: "Lamotrigine — Stevens-Johnson / TEN (rapid titration)", prevalence: "0.08–0.3%" },
          { effect: "Lamotrigine — dizziness, diplopia", prevalence: "15–20%" },
          { effect: "Valproate — weight gain (mean +5–10 kg)", prevalence: "~50%" },
          { effect: "Valproate — tremor", prevalence: "25%" },
          { effect: "Valproate — neural tube defects (pregnancy)", prevalence: "1–2% NTD; cognitive harm ~40% of exposed fetuses" },
          { effect: "Valproate — hepatotoxicity", prevalence: "<1% idiosyncratic (highest risk <2 years, polytherapy)" }
        ],
        risks: ["Lamotrigine: serious rash (Stevens-Johnson) with rapid titration", "Valproate: teratogenicity, hepatotoxicity, weight gain, pancreatitis", "Both require monitoring in specific populations"],
        notes: "Valproate is absolutely contraindicated in pregnancy due to high rates of neural tube defects and neurodevelopmental harm. Lamotrigine is preferred in women of childbearing potential."
      },
      {
        name: "Carbamazepine / Oxcarbazepine",
        category: "Second line",
        mechanism: "Block voltage-gated sodium channels in a use-dependent manner, stabilizing hyperexcitable neuronal membranes and preventing repetitive firing.",
        whyUsed: "First-line for focal (partial-onset) seizures; also preferred in trigeminal neuralgia. Oxcarbazepine has fewer drug interactions than carbamazepine.",
        efficacy: "Focal epilepsy: carbamazepine 12-month seizure freedom 50–60% in newly diagnosed. SANAD: CBZ comparator arm outperformed newer agents on time to 12-month remission in focal epilepsy. Oxcarbazepine: 50% responder rate 45–50% in controlled focal seizure RCTs.",
        adverseEffects: [
          { effect: "Dizziness / ataxia / diplopia", prevalence: "15–25%" },
          { effect: "Hyponatremia (oxcarbazepine > CBZ)", prevalence: "25–30% biochemical; 2–5% symptomatic" },
          { effect: "Stevens-Johnson / TEN (HLA-B*1502 in Asian patients)", prevalence: "0.01% general; up to 10% HLA-B*1502 carriers" },
          { effect: "CBZ drug interactions (CYP3A4 inducer)", prevalence: "Clinically relevant with most co-medications" },
          { effect: "Cognitive impairment (CBZ)", prevalence: "10–20%" }
        ],
        risks: ["Hyponatremia (especially oxcarbazepine)", "HLA-B*1502 genotype increases Stevens-Johnson risk (Asian populations — genetic testing recommended)", "Carbamazepine: many drug interactions via CYP3A4 induction", "Diplopia and ataxia"],
        notes: "Carbamazepine should NOT be used in generalized epilepsies — it can worsen absence and myoclonic seizures. Genetic testing for HLA-B*1502 recommended before use in Asian patients."
      },
      {
        name: "Cannabidiol (Epidiolex) — off-label use",
        category: "Off label",
        mechanism: "Modulates calcium channels, TRPV1 receptors, and GPR55, reducing neuronal excitability through mechanisms distinct from classic AEDs.",
        whyUsed: "FDA-approved only for Dravet syndrome, Lennox-Gastaut syndrome, and TSC — widely used off-label for other refractory epilepsies that share similar pathophysiology.",
        efficacy: "GWPCARE1 (Dravet, n=120): median seizure frequency reduction 38.9% vs 13.3% placebo (p=0.01). GWPCARE3 (LGS, n=225): drop seizure reduction 43.9% vs 21.8% placebo. Off-label use extrapolated to CDKL5, Rett, FIRES, and other refractory epilepsies based on mechanism — efficacy data limited to case series.",
        adverseEffects: [
          { effect: "Somnolence / fatigue", prevalence: "23–25%" },
          { effect: "Diarrhea", prevalence: "20–31%" },
          { effect: "Decreased appetite", prevalence: "16–22%" },
          { effect: "Elevated liver enzymes (especially + valproate)", prevalence: "12–16%" },
          { effect: "Vomiting", prevalence: "10–15%" },
          { effect: "Rash", prevalence: "5%" }
        ],
        risks: ["Somnolence and fatigue", "Diarrhea and decreased appetite", "Elevated liver enzymes (especially with valproate co-administration)", "Drug interactions with clobazam (increases active metabolite)"],
        notes: "Prescription Epidiolex (100 mg/mL pharmaceutical-grade CBD) is distinct from OTC CBD products. Off-label use is widespread in pediatric epilepsy centers for refractory cases beyond the approved indications."
      },
      {
        name: "IV Immunoglobulin (IVIG)",
        category: "Off label",
        mechanism: "Modulates immune function through Fc receptor blockade, complement neutralization, and anti-idiotypic antibodies — targeting autoimmune-mediated epilepsy mechanisms.",
        whyUsed: "Used off-label for autoimmune epilepsies (e.g., anti-NMDAR encephalitis, LGI1, CASPR2) when conventional AEDs fail due to the immune-mediated etiology.",
        efficacy: "No RCTs (rare population). Case series and registry data (n=50–200): 40–60% seizure frequency reduction in confirmed autoimmune epilepsy. Anti-NMDAR encephalitis: early immunotherapy (IVIG ± steroids ± rituximab) associated with favorable functional outcome in 75–80% (Dalmau et al., 2019 registry, n=577).",
        adverseEffects: [
          { effect: "Infusion-related reactions (headache, fever, chills, flushing)", prevalence: "10–20%" },
          { effect: "Thromboembolism (DVT, stroke)", prevalence: "1–3%" },
          { effect: "Hemolysis", prevalence: "1–2%" },
          { effect: "Aseptic meningitis (rare)", prevalence: "0.1–1%" },
          { effect: "Renal impairment (sucrose-stabilized formulations)", prevalence: "<1%; avoided by using sucrose-free products" }
        ],
        risks: ["Infusion reactions (headache, fever, chills)", "Thromboembolism risk", "Hemolysis", "Very expensive"],
        notes: "Recognizing autoimmune epilepsy is critical — AEDs alone rarely control seizures in these cases, and immunotherapy (IVIG, steroids, rituximab) is required. Autoimmune workup (CSF antibodies) should precede use."
      }
    ]
  },
  {
    id: "multiple-sclerosis",
    name: "Multiple Sclerosis",
    treatments: [
      {
        name: "Interferon Beta / Glatiramer Acetate",
        category: "First line",
        mechanism: "Interferon beta modulates immune cell trafficking and reduces pro-inflammatory cytokines; glatiramer acetate acts as a myelin decoy antigen, shifting the immune response from Th1 to Th2.",
        whyUsed: "Established, long-term safety data over 30 years; injectable platform treatments that reduce relapse rate by ~30% and are used in mild-moderate relapsing MS.",
        efficacy: "IFN-β1a (PRISMS, n=560): ARR reduction 29–32% vs placebo; MRI T2 lesions −78%. Glatiramer acetate (Johnson 1995, n=251): ARR −29% vs placebo. Long-term extension data (15–20 years): ~50% of patients have stable or improved EDSS. Lower efficacy than high-efficacy DMTs — being superseded in active disease.",
        adverseEffects: [
          { effect: "Flu-like symptoms (interferons)", prevalence: "60–70% (diminish over months)" },
          { effect: "Injection site reactions", prevalence: "70–90% (local erythema/induration)" },
          { effect: "Depression (interferons)", prevalence: "Increased relative risk; screen at baseline" },
          { effect: "Liver enzyme elevation (interferons)", prevalence: "5–10% clinically relevant" },
          { effect: "Thyroid disorders (interferons)", prevalence: "5–7%" },
          { effect: "Lipoatrophy at injection sites (glatiramer)", prevalence: "15–20% with subcutaneous use" }
        ],
        risks: ["Injection site reactions", "Flu-like symptoms (interferons)", "Depression (interferons)", "Liver enzyme elevation (interferons)"],
        notes: "These older platform therapies are now often superseded by more efficacious high-efficacy DMTs, but remain relevant in patients with mild disease or contraindications to newer agents."
      },
      {
        name: "High-Efficacy DMTs (Natalizumab, Ocrelizumab, Ofatumumab)",
        category: "First line",
        mechanism: "Natalizumab blocks VLA-4 integrin, preventing lymphocyte entry into the CNS; ocrelizumab/ofatumumab deplete CD20+ B cells, removing the key immune drivers of MS lesions.",
        whyUsed: "Reduce relapse rates by 50–70%; ocrelizumab is the only drug approved for primary progressive MS. Increasingly used as first-line in active disease.",
        efficacy: "Natalizumab (AFFIRM, n=942): ARR −68%, MRI lesions −83%, disability progression −42% vs placebo. Ocrelizumab (OPERA I/II, n=1,656): ARR −46–47% vs IFN-β1a. PPMS (ORATORIO): disability progression RRR −24% — first PPMS treatment. Ofatumumab (ASCLEPIOS): ARR −59% vs teriflunomide.",
        adverseEffects: [
          { effect: "PML from JC virus (natalizumab)", prevalence: "Up to 1:100 with high JC index + prior immunosuppression; <1:10,000 JC-negative" },
          { effect: "Infusion reactions (ocrelizumab)", prevalence: "34–40% (first infusion)" },
          { effect: "Infections (upper respiratory, UTI)", prevalence: "10–15% increased frequency" },
          { effect: "Hepatitis B reactivation (ocrelizumab)", prevalence: "Screen all patients — reactivation risk present" },
          { effect: "Hypogammaglobulinemia (long-term B-cell depletion)", prevalence: "Increasing prevalence with duration; >10 years data emerging" }
        ],
        risks: ["Natalizumab: PML (progressive multifocal leukoencephalopathy) from JC virus reactivation — risk stratified by JC antibody index", "Ocrelizumab: infusion reactions, increased infection risk, hepatitis B reactivation", "Immunosuppression", "Cancer signal with ocrelizumab (under investigation)"],
        notes: "PML risk with natalizumab requires regular JC antibody monitoring. Ocrelizumab has transformed the progressive MS landscape. Ofatumumab is self-injectable alternative to ocrelizumab."
      },
      {
        name: "Siponimod / Ozanimod (S1P Modulators)",
        category: "Second line",
        mechanism: "Modulate sphingosine-1-phosphate receptors, trapping lymphocytes in lymph nodes and preventing their migration to the CNS, reducing neuroinflammation.",
        whyUsed: "Siponimod is FDA-approved for secondary progressive MS with active inflammation — an underserved population with few options.",
        efficacy: "EXPAND (siponimod, n=1,651 SPMS): disability progression RRR −21% vs placebo (p=0.013); ARR −55%. Brain volume loss reduced. Patients with active inflammation benefited most. Ozanimod (RADIANCE/SUNBEAM): ARR −38–48% vs IFN-β1a. First-dose cardiac observation (0.5 mg titration over 5 days) required.",
        adverseEffects: [
          { effect: "Bradycardia (first-dose, transient)", prevalence: "Requires 6-hour monitoring; significant in ~2%" },
          { effect: "Macular edema", prevalence: "0.5–2% (ophthalmology exam at baseline and 3–4 months)" },
          { effect: "Headache", prevalence: "10–15%" },
          { effect: "Elevated liver enzymes", prevalence: "3–5%" },
          { effect: "Hypertension", prevalence: "5%" },
          { effect: "Infections", prevalence: "Similar to other DMTs" }
        ],
        risks: ["Bradycardia at initiation (cardiac monitoring required for first dose)", "Macular edema (ophthalmology exam needed)", "Hepatotoxicity", "Teratogenic — effective contraception required"],
        notes: "CYP2C9 genotyping is required before starting siponimod — poor metabolizers reach higher drug levels. First-dose cardiac monitoring is mandatory."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses (1.5–4.5 mg), temporarily blocks opioid receptors triggering a compensatory endorphin surge and, separately, reduces microglial activation and neuroinflammation.",
        whyUsed: "Widely used off-label for MS-related fatigue, pain, and spasticity — symptom domains where approved DMTs have limited impact.",
        efficacy: "Cree et al. 2010 (Ann Neurol, crossover RCT n=60): no significant difference on primary MSQOL endpoint vs placebo; however mental health QoL subscale significantly improved (p=0.04). Patient surveys (n=1,567, Younger 2014): 60% reported improved fatigue; 50% improved pain. Phase 2 trial data limited but consistently positive patient-reported outcomes.",
        adverseEffects: [
          { effect: "Vivid dreams / disturbed sleep", prevalence: "10–20%" },
          { effect: "Nausea (first 1–2 weeks)", prevalence: "5–10%" },
          { effect: "Fatigue (initial)", prevalence: "5%" },
          { effect: "Incompatibility with opioid medications", prevalence: "Absolute contraindication" }
        ],
        risks: ["Vivid dreams and insomnia (take in morning)", "Nausea initially", "Cannot be used with opioid medications", "Limited blinded trial data in MS"],
        notes: "Despite being off-label, LDN has one of the largest patient advocacy communities in MS. Survey data suggests high perceived benefit and tolerability. Multiple small trials underway."
      },
      {
        name: "High-Dose Biotin (MD1003)",
        category: "Off label",
        mechanism: "At pharmacological doses (~300 mg/day — 10,000× dietary intake), activates biotin-dependent carboxylases involved in myelin synthesis and energy metabolism in demyelinated axons.",
        whyUsed: "Investigated specifically for progressive MS where no approved therapies were available; some patients showed objective disability improvement — a unique finding in progressive disease.",
        efficacy: "SPI2 Phase 3 (n=642, progressive MS): primary endpoint (improvement in EDSS or T25FW at 12 months sustained at 24 months) not met — 12.6% vs 10.0% placebo (p=0.44). Earlier Phase 2 (n=154) showed 12.6% objective improvement. MD1003 now considered ineffective by most guidelines, though a subset may benefit.",
        adverseEffects: [
          { effect: "Lab test interference (troponin, thyroid assays)", prevalence: "Near-universal at this dose — potentially dangerous if not disclosed" },
          { effect: "Nausea (at 300 mg)", prevalence: "5–10%" },
          { effect: "GI discomfort", prevalence: "3–5%" }
        ],
        risks: ["Interferes with troponin and thyroid immunoassays — can cause falsely low troponin readings and falsely altered thyroid results", "Nausea at very high doses", "Phase 3 trial (SPI2) showed mixed results", "Must disclose to all labs and clinicians"],
        notes: "This is purely a pharmacological repurposing at doses far beyond any nutritional supplement. The biotin interference with lab tests is clinically significant — patients must stop biotin 48 hours before any blood test."
      }
    ]
  },
  {
    id: "heart-failure",
    name: "Heart Failure",
    treatments: [
      {
        name: "ACE Inhibitors / ARBs / ARNI (Sacubitril-Valsartan)",
        category: "First line",
        mechanism: "ACEi/ARBs block the renin-angiotensin system, reducing afterload and cardiac remodeling. Sacubitril-valsartan (Entresto) adds neprilysin inhibition, increasing natriuretic peptides that promote vasodilation and natriuresis.",
        whyUsed: "Sacubitril-valsartan showed 20% greater reduction in cardiovascular death than enalapril in the PARADIGM-HF trial — now preferred over ACEi in HFrEF when tolerated.",
        efficacy: "PARADIGM-HF (sacubitril-valsartan, n=8,442): CV death/HF hospitalization RRR −20% vs enalapril (p<0.001); all-cause mortality RRR −16%. SOLVD (enalapril, n=2,569): mortality RRR −16% vs placebo. Combined NNT ≈18 to prevent one death over 2–3 years — among the best in cardiology.",
        adverseEffects: [
          { effect: "Hypotension (especially ARNI initiation)", prevalence: "14–18%" },
          { effect: "Hyperkalemia", prevalence: "5–10%" },
          { effect: "Renal impairment (creatinine rise)", prevalence: "~10%" },
          { effect: "Dry cough (ACEi only)", prevalence: "10–15%" },
          { effect: "Angioedema (ACEi > ARNI)", prevalence: "0.1–0.7%" },
          { effect: "Dizziness", prevalence: "5–8%" }
        ],
        risks: ["Angioedema (ACEi) — switch to ARB if occurs", "Hypotension", "Hyperkalemia", "Renal impairment at initiation"],
        notes: "Cannot combine ACEi with ARB or ARNI. Sacubitril-valsartan requires a 36-hour washout after stopping ACEi before starting to prevent angioedema risk."
      },
      {
        name: "Beta-Blockers (Carvedilol, Metoprolol Succinate, Bisoprolol)",
        category: "First line",
        mechanism: "Block the sympathetic overstimulation that drives cardiac remodeling in heart failure, reducing heart rate, blood pressure, and myocardial oxygen demand — allowing reverse remodeling.",
        whyUsed: "Only three beta-blockers are proven to reduce mortality in HFrEF. They reduce sudden cardiac death risk and hospitalizations significantly.",
        efficacy: "MERIT-HF (metoprolol succinate, n=3,991): all-cause mortality RRR −34% vs placebo. COPERNICUS (carvedilol, n=2,289): mortality RRR −35% vs placebo. CIBIS-II (bisoprolol, n=2,647): mortality RRR −34% vs placebo. EF improvement: mean +5–10% absolute increase (cardiac reverse remodeling).",
        adverseEffects: [
          { effect: "Fatigue / exercise intolerance (initiation)", prevalence: "10–20%" },
          { effect: "Bradycardia (<60 bpm)", prevalence: "5–10%" },
          { effect: "Hypotension", prevalence: "5–10%" },
          { effect: "Fluid retention / edema (initiation)", prevalence: "3–5%" },
          { effect: "Bronchospasm (asthma/COPD)", prevalence: "Avoid non-selective in reactive airway disease" },
          { effect: "Sexual dysfunction", prevalence: "5–10%" }
        ],
        risks: ["Fatigue and exercise intolerance at initiation", "Bradycardia and heart block", "Bronchospasm (use bisoprolol or metoprolol in asthma)", "Must be started at very low doses in decompensated HF"],
        notes: "NEVER initiate beta-blockers in acutely decompensated heart failure — only start when clinically euvolemic. They must be started at low doses and uptitrated slowly over months."
      },
      {
        name: "SGLT2 Inhibitors (Dapagliflozin, Empagliflozin)",
        category: "First line",
        mechanism: "Block glucose/sodium reabsorption in the proximal tubule, promoting osmotic diuresis and reducing cardiac preload, inflammation, and oxidative stress via multiple cardioprotective pathways.",
        whyUsed: "DAPA-HF and EMPEROR-Reduced trials showed ~25% reduction in HF hospitalization regardless of diabetes status — now indicated for HFrEF and HFpEF in non-diabetic patients.",
        efficacy: "DAPA-HF (dapagliflozin, n=4,744, HFrEF): CV death/worsening HF RRR −26% vs placebo (p<0.001) — includes non-diabetics. EMPEROR-Reduced (empagliflozin, n=3,730): similar RRR −25%. EMPEROR-Preserved (HFpEF, n=5,988): worsening HF RRR −21% — landmark as first proven HFpEF therapy.",
        adverseEffects: [
          { effect: "Genital mycotic infections", prevalence: "5–10% women; 2–4% men" },
          { effect: "Urinary tract infections", prevalence: "3–5%" },
          { effect: "Volume depletion / hypotension", prevalence: "3–5%" },
          { effect: "DKA (type 1 diabetes / euglycemic)", prevalence: "<0.1% in non-T1DM HF patients" },
          { effect: "Fournier's gangrene (very rare)", prevalence: "<0.01%" },
          { effect: "Lower limb amputation signal (canagliflozin > others)", prevalence: "Monitor foot hygiene" }
        ],
        risks: ["Genital mycotic infections", "Urinary tract infections", "DKA (rare, mainly with type 1 diabetes)", "Volume depletion"],
        notes: "A revolutionary addition to HF treatment — first class of agents shown to benefit HFpEF (preserved ejection fraction). Simultaneously treat diabetes, CKD, and heart failure."
      },
      {
        name: "Loop Diuretics (Furosemide, Torsemide)",
        category: "Second line",
        mechanism: "Inhibit the Na-K-2Cl cotransporter in the loop of Henle, promoting massive sodium and water excretion to relieve pulmonary and peripheral congestion.",
        whyUsed: "Essential for symptom management — dyspnea and edema are directly treated by decongestion. Torsemide has superior bioavailability over furosemide.",
        efficacy: "No mortality benefit proven in RCTs (symptom-focused treatment). TRANSFORM-HF (torsemide vs furosemide, n=2,859): no difference in all-cause mortality at 12 months — however, torsemide showed trend toward fewer HF hospitalizations (HR 0.91). Acute HF: IV furosemide reduces congestion in 95% of patients within 24 hours.",
        adverseEffects: [
          { effect: "Hypokalemia", prevalence: "10–20%" },
          { effect: "Hypomagnesemia", prevalence: "5–10%" },
          { effect: "Prerenal azotemia (over-diuresis)", prevalence: "5–10%" },
          { effect: "Ototoxicity (high IV doses)", prevalence: "<1% at standard doses; higher with high IV boluses" },
          { effect: "Metabolic alkalosis", prevalence: "5%" },
          { effect: "Diuretic resistance (long-term)", prevalence: "30–40% eventually require dose escalation" }
        ],
        risks: ["Hypokalemia and hypomagnesemia (require electrolyte monitoring)", "Prerenal azotemia", "Ototoxicity at high IV doses", "Diuretic resistance with long-term use"],
        notes: "Loop diuretics don't reduce mortality but are essential for quality of life. Torsemide shows more consistent oral bioavailability than furosemide and may have superior outcomes (TRANSFORM-HF trial)."
      },
      {
        name: "Colchicine",
        category: "Off label",
        mechanism: "Inhibits NLRP3 inflammasome and microtubule polymerization, dramatically reducing interleukin-1β and interleukin-18 — key drivers of cardiac inflammation and fibrosis in heart failure.",
        whyUsed: "Emerging off-label use based on the COLCOT and LoDoCo2 trials showing cardiovascular event reduction; being studied specifically in HF for its anti-inflammatory effects.",
        efficacy: "COLCOT (post-MI colchicine, n=4,745): CV event RRR −23% vs placebo. LoDoCo2 (stable CAD, n=5,522): ischemic CV event RRR −31%. HF-specific RCTs ongoing (COLHEART, COL-LVH). Mechanism supported by high hsCRP in HF predicting poor outcomes — colchicine directly addresses this.",
        adverseEffects: [
          { effect: "Diarrhea (dose-limiting)", prevalence: "10–20%" },
          { effect: "Nausea / abdominal discomfort", prevalence: "5–10%" },
          { effect: "Myopathy (with statins / CYP3A4 inhibitors)", prevalence: "Rare at 0.5 mg/day; higher with interactions" },
          { effect: "Cytopenias (long-term)", prevalence: "<1% clinically significant" },
          { effect: "Renal dose adjustment required (eGFR <30)", prevalence: "Common in HF patients with renal impairment" }
        ],
        risks: ["GI intolerance (diarrhea, nausea) — dose-limiting in many patients", "Myopathy with statins or CYP3A4 inhibitors", "Cytopenias with long-term use", "Renal and hepatic dose adjustment required"],
        notes: "Not yet standard of care for heart failure, but mechanistically compelling given the role of chronic inflammation in HF progression. Several dedicated HF trials are ongoing."
      }
    ]
  },
  {
    id: "hypothyroidism",
    name: "Hypothyroidism",
    treatments: [
      {
        name: "Levothyroxine (Synthroid, Tirosint)",
        category: "First line",
        mechanism: "Synthetic T4 (thyroxine) replaces deficient thyroid hormone, restoring metabolic rate, cardiac function, and tissue thermogenesis. T4 is peripherally converted to active T3.",
        whyUsed: "Universal first-line treatment — consistent, predictable dosing, long half-life (7 days) allowing once-daily dosing, and decades of safety data.",
        efficacy: "TRUST trial (2017, JAMA, n=737 subclinical hypothyroidism ≥65 yr): levothyroxine vs placebo — no significant improvement in hypothyroid symptoms or tiredness scores. For overt hypothyroidism, TSH normalization is achieved in >95% of patients with appropriate dosing; observational data consistently show resolution of fatigue, cold intolerance, and hypercholesterolemia within 6–12 weeks. Post-marketing decades of use establish it as the standard of care.",
        adverseEffects: [
          { effect: "Palpitations / tachycardia (over-replacement)", prevalence: "5–10%" },
          { effect: "Insomnia and anxiety (over-replacement)", prevalence: "5–8%" },
          { effect: "Atrial fibrillation (TSH <0.1 mU/L)", prevalence: "3× increased risk vs normal TSH" },
          { effect: "Osteoporosis (long-term TSH suppression)", prevalence: "Dose- and duration-dependent" },
          { effect: "Absorption impaired by calcium, iron, PPIs, coffee", prevalence: "~40% if taken with food" }
        ],
        risks: ["Atrial fibrillation if over-replaced (TSH suppressed)", "Bone loss with chronic over-replacement", "Anxiety and palpitations", "Multiple drug interactions (calcium, iron, PPIs reduce absorption)"],
        notes: "Must be taken on an empty stomach 30–60 minutes before food or other medications. Brand switching can alter absorption — Tirosint (gel capsule) has the fewest absorption issues."
      },
      {
        name: "Combination T4/T3 (Levothyroxine + Liothyronine)",
        category: "Second line",
        mechanism: "Adding synthetic T3 (liothyronine) directly provides active thyroid hormone to tissues, bypassing the peripheral conversion step that may be impaired in some patients.",
        whyUsed: "A subset of patients on levothyroxine continue to have fatigue, cognitive symptoms, and weight issues despite normal TSH — combination therapy may address residual T3 deficiency.",
        efficacy: "Bunevicius et al. 1999 (NEJM, n=33, crossover): T4+T3 combination significantly improved mood and neuropsychological function vs T4 alone in a landmark small trial. Subsequent larger RCTs (Saravanan 2005, n=697; Escobar-Morreale meta-analysis 2005) showed inconsistent benefits — some patients report clear improvement, majority show no difference in QoL scores. Genetic data: DIO2 Thr92Ala polymorphism carriers (~16% of population) may benefit most from combination therapy.",
        adverseEffects: [
          { effect: "Palpitations / tachycardia (T3 peaks 2–4 hours post-dose)", prevalence: "10–20% at standard doses" },
          { effect: "Anxiety and tremor", prevalence: "8–12%" },
          { effect: "Insomnia", prevalence: "10–15%" },
          { effect: "Atrial fibrillation risk (greater than T4 alone)", prevalence: "Higher than monotherapy" },
          { effect: "Bone loss with long-term T3 excess", prevalence: "Cumulative with TSH suppression" }
        ],
        risks: ["T3 has a short half-life causing peaks and troughs", "Higher risk of cardiac arrhythmias and bone loss", "Difficult to achieve stable levels", "Requires split dosing (BID)"],
        notes: "Evidence is conflicting — most guidelines don't recommend combination therapy routinely, but some patients report significant quality-of-life improvement. Consider in symptomatic patients with normal TSH."
      },
      {
        name: "Desiccated Thyroid Extract (Armour Thyroid, NP Thyroid)",
        category: "Off label",
        mechanism: "Natural porcine-derived thyroid extract providing a fixed T4:T3 ratio of approximately 4:1, mirroring the natural thyroid hormone mix more closely than synthetic T4 alone.",
        whyUsed: "Used off-label in patients who report persistent symptoms on levothyroxine and prefer a 'natural' preparation; the T3 component provides more complete replacement in some patients.",
        efficacy: "Idrees et al. 2020 (J Clin Endocrinol Metab, n=70, crossover RCT): DTE vs levothyroxine — no difference in QoL scores overall, but 48.5% of patients preferred DTE and had greater weight loss (mean −4.2 lb vs 0). Hoang et al. 2013 (J Clin Endocrinol Metab, n=70): DTE led to superior mood and cognitive measures vs T4. Survey data: ~40% of endocrinologists report prescribing DTE in select cases despite guideline non-recommendation.",
        adverseEffects: [
          { effect: "Tachycardia / palpitations (supraphysiologic T3 peaks)", prevalence: "10–20%" },
          { effect: "Anxiety and sweating", prevalence: "8–15%" },
          { effect: "Insomnia", prevalence: "8–12%" },
          { effect: "Inconsistent dosing from lot-to-lot", prevalence: "Rare since USP standardization" },
          { effect: "Porcine allergen concerns", prevalence: "Very rare" }
        ],
        risks: ["Variable potency between lots historically (though standardized by USP)", "Supraphysiologic T3 spikes after each dose", "Contains animal-derived ingredients (porcine — not suitable for all patients)", "Mainstream guidelines consider it non-standard"],
        notes: "FDA-approved as a drug but not recommended as first-line by ATA/ETA guidelines. Persistent patient demand and some outcome data support its use in select patients who fail levothyroxine monotherapy."
      },
      {
        name: "Selenium Supplementation",
        category: "Off label",
        mechanism: "Selenium is a cofactor for deiodinases (enzymes that convert T4 to T3) and glutathione peroxidase — it reduces oxidative stress in thyroid tissue and modulates autoimmune inflammation.",
        whyUsed: "Used off-label in Hashimoto's thyroiditis to reduce thyroid peroxidase antibody (TPO-Ab) titers and potentially delay progression to overt hypothyroidism.",
        efficacy: "Toulis et al. 2010 Cochrane review (10 RCTs, n=796): selenium selenite/selenomethionine 200 mcg/day reduced TPO-Ab titers by 49% vs placebo at 12 months (p<0.001). Wichman et al. 2016 meta-analysis: confirmed TPO-Ab reduction and modest improvement in thyroid ultrasound echogenicity. No RCT has yet shown reduction in progression to overt hypothyroidism or reduction in levothyroxine dose requirement.",
        adverseEffects: [
          { effect: "Nausea and GI upset", prevalence: "3–5% at 200 mcg/day" },
          { effect: "Selenium toxicity / selenosis (at high doses)", prevalence: "Rare at ≤400 mcg/day" },
          { effect: "Hair loss and brittle nails (selenosis)", prevalence: ">400 mcg/day" },
          { effect: "Garlic breath odor (selenosis marker)", prevalence: "At toxic doses" }
        ],
        risks: ["Selenium toxicity (selenosis) at high doses — hair loss, brittle nails, GI symptoms", "Doses above 400 mcg/day are harmful", "Should not be used in selenium-replete populations without testing", "Modest evidence base"],
        notes: "A 2016 Cochrane review found selenium (200 mcg/day) significantly reduces TPO-Ab titers in Hashimoto's. Geographic variation in baseline selenium levels affects who benefits most."
      }
    ]
  },
  {
    id: "hypoparathyroidism",
    name: "Hypoparathyroidism",
    treatments: [
      {
        name: "Calcium Supplements + Active Vitamin D (Calcitriol)",
        category: "First line",
        mechanism: "Oral calcium directly corrects hypocalcemia; calcitriol (1,25-dihydroxyvitamin D) bypasses the PTH-dependent activation step in the kidney, restoring intestinal calcium absorption.",
        whyUsed: "Conventional standard of care — corrects hypocalcemia and prevents tetany, seizures, and cardiac arrhythmia without requiring PTH replacement.",
        efficacy: "No placebo-controlled RCTs exist (ethical impossibility — untreated hypoparathyroidism is life-threatening). Observational data from the PARADHY study (2017, European registry, n=374): patients on conventional therapy maintain serum calcium within target range ~70% of the time, with 25–30% experiencing hypocalcemic symptoms despite treatment and 20–40% developing renal complications (nephrolithiasis, nephrocalcinosis) over long-term follow-up. Effective at preventing acute tetany and seizures in virtually all treated patients.",
        adverseEffects: [
          { effect: "Nephrolithiasis (kidney stones)", prevalence: "20–35% lifetime with conventional therapy" },
          { effect: "Nephrocalcinosis (renal calcification)", prevalence: "15–25% on long-term therapy" },
          { effect: "Hypercalcemia (calcium overdose)", prevalence: "20–30% of titration episodes" },
          { effect: "GI constipation (calcium carbonate)", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "5–10%" }
        ],
        risks: ["Hypercalciuria leading to nephrolithiasis and nephrocalcinosis — a major long-term complication", "Hypercalcemia if overdosed", "GI side effects (constipation, nausea)", "Requires frequent calcium and urine calcium monitoring"],
        notes: "The goal is to keep serum calcium in the low-normal range (8–8.5 mg/dL) to minimize urinary calcium excretion. Urine calcium should be monitored every 6–12 months to prevent renal complications."
      },
      {
        name: "PTH Replacement (Natpara — PTH 1-84)",
        category: "Second line",
        mechanism: "Replaces the missing parathyroid hormone directly, restoring physiological calcium regulation — increasing renal calcium reabsorption, promoting bone remodeling, and activating vitamin D — the only treatment targeting the underlying hormonal deficiency.",
        whyUsed: "Used when conventional therapy cannot achieve stable calcium control or when urinary calcium excretion is persistently elevated despite optimized conventional treatment.",
        efficacy: "REPLACE trial (2013, JCEM, Phase 3, n=134): rhPTH(1-84) 100 mcg/day — 53% of patients achieved ≥50% reduction in calcium and calcitriol supplementation vs. 2% placebo (p<0.001). REPLACE extension (4 years): sustained calcium normalization with progressive reduction in conventional supplements; urinary calcium excretion significantly decreased by year 2. Real-world data: renal complications stabilized or improved in patients transitioned from conventional therapy.",
        adverseEffects: [
          { effect: "Hypercalcemia episodes", prevalence: "28–33%" },
          { effect: "Injection site reactions", prevalence: "16–22%" },
          { effect: "Nausea", prevalence: "11%" },
          { effect: "Headache", prevalence: "10%" },
          { effect: "Hypocalcemia (if dose too low)", prevalence: "11%" },
          { effect: "Osteosarcoma (black box — animal data, not confirmed in humans)", prevalence: "<0.01% observed in post-marketing" }
        ],
        risks: ["Hypercalcemia and hypercalciuria", "Osteosarcoma risk (black box warning — based on rat studies, uncertain human relevance)", "Injection site reactions", "Requires daily subcutaneous injection"],
        notes: "The only FDA-approved PTH replacement for hypoparathyroidism. Dramatically reduces urine calcium excretion and may protect kidneys long-term. Available through a REMS program due to osteosarcoma warning."
      },
      {
        name: "Thiazide Diuretics (Hydrochlorothiazide, Chlorthalidone)",
        category: "Off label",
        mechanism: "Paradoxically increase renal calcium reabsorption in the distal tubule — the opposite of their effect on sodium — thereby reducing urinary calcium excretion (hypercalciuria) without lowering serum calcium.",
        whyUsed: "Used off-label to reduce the risk of nephrolithiasis and nephrocalcinosis in patients on high-dose calcium/calcitriol therapy who develop persistent hypercalciuria.",
        efficacy: "Nijenhuis et al. 2010 (Kidney Int, n=20 hypoparathyroid patients, crossover): hydrochlorothiazide + amiloride reduced urinary calcium by 39% (p<0.001) vs baseline, with no significant change in serum calcium. Case series data: consistent 30–40% reduction in hypercalciuria across multiple published cohorts. No large Phase 3 trials exist due to small disease population; use is based on physiological rationale and small studies.",
        adverseEffects: [
          { effect: "Hypokalemia", prevalence: "10–30% (requires K+ monitoring)" },
          { effect: "Hyponatremia (especially in elderly)", prevalence: "3–8%" },
          { effect: "Volume depletion / orthostatic hypotension", prevalence: "5–10%" },
          { effect: "Hyperuricemia / gout exacerbation", prevalence: "5–10%" },
          { effect: "Glucose intolerance / new-onset diabetes", prevalence: "Long-term ~25% relative risk increase" }
        ],
        risks: ["Hypokalemia (requires potassium monitoring)", "Volume depletion", "Hyponatremia", "Increases uric acid — gout risk"],
        notes: "A compelling physiological repurposing: while thiazides lower blood pressure by reducing total body sodium and water, they simultaneously conserve renal calcium — making them particularly useful in hypoparathyroid patients with kidney stone risk."
      },
      {
        name: "Teriparatide (Forteo — PTH 1-34)",
        category: "Off label",
        mechanism: "The first 34 amino acids of PTH that comprise the biologically active fragment; produces equivalent physiological effects to full-length PTH 1-84 in calcium regulation.",
        whyUsed: "Used off-label as an alternative to Natpara — particularly useful when once-daily dosing is insufficient and twice-daily dosing provides better calcium stability.",
        efficacy: "Winer et al. 2008 (NEJM, n=30, crossover RCT): teriparatide BID vs calcitriol — BID teriparatide produced more stable serum calcium (reduced hypocalcemia/hypercalcemia excursions by ~60%), significantly reduced urinary calcium excretion. Winer 2012 follow-up (3-year extension): 40% of patients achieved calcium normalization without supplements. Smaller studies confirm improved quality of life vs conventional therapy.",
        adverseEffects: [
          { effect: "Nausea", prevalence: "8–10%" },
          { effect: "Leg cramps", prevalence: "7–10%" },
          { effect: "Dizziness", prevalence: "5–8%" },
          { effect: "Hypercalcemia (injection timing dependent)", prevalence: "15–25% episodes" },
          { effect: "Injection site pain/erythema", prevalence: "10%" },
          { effect: "Osteosarcoma (black box — animal data)", prevalence: "<0.01% observed, primarily theoretical" }
        ],
        risks: ["Same osteosarcoma black box warning as Natpara (based on rat studies)", "Hypercalcemia", "Nausea and leg cramps", "FDA-approved for osteoporosis, not hypoparathyroidism — strict off-label use"],
        notes: "Approved for osteoporosis at 20 mcg/day; used off-label in hypoparathyroidism at 20–40 mcg BID. The twice-daily dosing requirement distinguishes it from once-daily Natpara. Some endocrinologists prefer it for its flexibility."
      }
    ]
  },
  {
    id: "type-2-diabetes",
    name: "Type 2 Diabetes",
    treatments: [
      {
        name: "Metformin",
        category: "First line",
        mechanism: "Activates AMPK to reduce hepatic glucose production, improve insulin sensitivity in peripheral tissues, and modestly increase GLP-1 secretion.",
        whyUsed: "First-line for decades — inexpensive, effective, weight-neutral, cardiovascular safe, and has the longest safety record of any diabetes drug.",
        efficacy: "UKPDS 34 (1998, Lancet, n=1,704 overweight T2DM): metformin reduced all-cause mortality 36% vs diet alone and 42% vs sulfonylurea — with no weight gain. HbA1c reduction: ~1.0–1.5% from baseline. 10-year post-trial follow-up showed persistent cardiovascular mortality benefit ('legacy effect'). Cardiovascular neutral in TECOS/ACCORD analyses. Pleiotropic cancer and longevity data from multiple large cohorts support ongoing investigation.",
        adverseEffects: [
          { effect: "Diarrhea (especially at initiation)", prevalence: "20–30%" },
          { effect: "Nausea and abdominal discomfort", prevalence: "15–20%" },
          { effect: "Vitamin B12 deficiency (long-term)", prevalence: "10–30% with >4 years use" },
          { effect: "Metallic taste", prevalence: "3–5%" },
          { effect: "Lactic acidosis (rare)", prevalence: "<0.01% (mainly with renal impairment)" }
        ],
        risks: ["GI side effects (nausea, diarrhea) — take with food", "Lactic acidosis (rare, but risk increases with renal impairment)", "Vitamin B12 depletion with long-term use", "Hold before IV contrast and major surgery"],
        notes: "eGFR <30 is a contraindication; caution with eGFR 30–45. Extended-release formulation reduces GI side effects. Metformin also has emerging evidence for anti-cancer and anti-aging effects."
      },
      {
        name: "GLP-1 Receptor Agonists (Semaglutide, Liraglutide)",
        category: "First line",
        mechanism: "Mimic glucagon-like peptide-1, stimulating glucose-dependent insulin secretion, suppressing glucagon, slowing gastric emptying, and producing potent satiety — dramatically reducing appetite.",
        whyUsed: "SUSTAIN and LEADER trials showed cardiovascular mortality reduction; semaglutide (Ozempic/Wegovy) produces 10–15% weight loss — the highest of any non-surgical diabetes treatment.",
        efficacy: "LEADER (liraglutide, n=9,340): CV death RRR −13% vs placebo (p=0.01). SUSTAIN-6 (semaglutide, n=3,297): MACE RRR −26%. SUSTAIN-7: semaglutide 1 mg reduced HbA1c by 1.8% and weight by 6.5 kg vs dulaglutide. STEP-1 (semaglutide 2.4 mg for obesity, n=1,961): mean weight loss −14.9% vs −2.4% placebo over 68 weeks — highest non-surgical weight loss ever recorded in a placebo-controlled trial. SELECT 2023 (n=17,604): semaglutide reduced MACE by 20% in cardiovascular disease without diabetes.",
        adverseEffects: [
          { effect: "Nausea (usually resolves at steady dose)", prevalence: "15–44% (dose-dependent)" },
          { effect: "Vomiting", prevalence: "10–24%" },
          { effect: "Diarrhea", prevalence: "10–22%" },
          { effect: "Constipation", prevalence: "5–12%" },
          { effect: "Injection site reactions", prevalence: "3–10%" },
          { effect: "Pancreatitis", prevalence: "<0.3%" },
          { effect: "Thyroid C-cell changes (human clinical significance unknown)", prevalence: "Animal signal; no confirmed human cases" }
        ],
        risks: ["Nausea, vomiting, and diarrhea (dose-limiting, usually transient)", "Pancreatitis (rare)", "Thyroid C-cell tumors in rodents (human significance unclear)", "Very expensive without insurance"],
        notes: "Semaglutide (weekly injection or oral) has transformed diabetes management. Tirzepatide (GIP/GLP-1 dual agonist, Mounjaro) shows even greater efficacy. Injectable wegovy/ozempic shortages have been widely reported."
      },
      {
        name: "SGLT2 Inhibitors (Empagliflozin, Dapagliflozin)",
        category: "First line",
        mechanism: "Block glucose reabsorption in the proximal renal tubule, causing glycosuria regardless of insulin — an insulin-independent mechanism that also reduces blood pressure and body weight.",
        whyUsed: "EMPA-REG OUTCOME and DECLARE-TIMI trials showed cardiovascular and renal protective effects beyond glucose lowering — now indicated regardless of HbA1c in high-risk patients.",
        efficacy: "EMPA-REG OUTCOME (empagliflozin, n=7,020, T2DM + CV disease): CV death RRR −38%, HF hospitalization RRR −35% vs placebo. HbA1c reduction: ~0.7–0.9% from baseline. CREDENCE (canagliflozin, n=4,401, CKD): primary composite (renal failure/CV death) RRR −30%. DAPA-CKD (dapagliflozin, n=4,304): ESKD risk RRR −44% — benefits extended to non-diabetic CKD patients. Weight loss: ~2–3 kg from baseline.",
        adverseEffects: [
          { effect: "Genital mycotic infections (women)", prevalence: "5–12%" },
          { effect: "Genital mycotic infections (men — balanitis)", prevalence: "2–5%" },
          { effect: "UTIs", prevalence: "4–8%" },
          { effect: "Polyuria / pollakiuria", prevalence: "5–8%" },
          { effect: "Euglycemic DKA (rare, especially T1DM or fasting)", prevalence: "<0.5% in T2DM" },
          { effect: "Fournier's gangrene (perineal necrotizing fasciitis)", prevalence: "<0.01% — rare but serious" }
        ],
        risks: ["Genital mycotic infections (yeast infections)", "Urinary tract infections", "Euglycemic DKA (rare)", "Fournier's gangrene (very rare but serious)"],
        notes: "Now indicated for CKD and heart failure independently of diabetes. Dapagliflozin reduces progression to end-stage kidney disease. Empagliflozin reduces HF hospitalization by 35%."
      },
      {
        name: "Sulfonylureas (Glipizide, Glimepiride)",
        category: "Second line",
        mechanism: "Bind to ATP-sensitive potassium channels on pancreatic beta cells, stimulating insulin secretion independently of glucose concentration.",
        whyUsed: "Inexpensive, effective, and widely available — particularly important in resource-limited settings. Rapid glucose lowering for symptomatic hyperglycemia.",
        efficacy: "UKPDS 33 (1998, Lancet, n=3,867): glibenclamide and chlorpropamide reduced HbA1c by ~0.9% vs conventional treatment, reducing microvascular complications 25%. HbA1c reduction with modern sulfonylureas: ~1.0–2.0% from baseline. No cardiovascular mortality benefit demonstrated (vs metformin). ADVANCE trial (glicazide, n=11,140): intensive glucose lowering with gliclazide MR reduced nephropathy events 21% without increased CV mortality.",
        adverseEffects: [
          { effect: "Hypoglycemia (glucose-independent insulin release)", prevalence: "15–30% annually; severe in 1–2%" },
          { effect: "Weight gain", prevalence: "2–5 kg average" },
          { effect: "Nausea / GI upset", prevalence: "3–5%" },
          { effect: "Photosensitivity skin reaction", prevalence: "1–2%" },
          { effect: "SIADH / hyponatremia (older agents)", prevalence: "Rare with modern sulfonylureas" }
        ],
        risks: ["Hypoglycemia (the main risk — can be severe)", "Weight gain (2–5 kg)", "Reduced efficacy over time as beta cells decline", "Contraindicated in severe renal impairment"],
        notes: "Glipizide is preferred in elderly or renally impaired patients due to its shorter half-life and inactive metabolites. Glibenclamide (glyburide) carries highest hypoglycemia risk and is avoided in the elderly."
      },
      {
        name: "Berberine",
        category: "Off label",
        mechanism: "Activates AMPK (same target as metformin), improves insulin sensitivity, reduces hepatic glucose output, and modulates gut microbiome composition — producing glucose-lowering comparable to oral antidiabetics.",
        whyUsed: "Used off-label when metformin is not tolerated; has documented glucose and lipid-lowering effects in multiple RCTs, and is available OTC at low cost.",
        efficacy: "Zhang et al. 2008 (Metabolism, n=116 T2DM): berberine 500 mg TID vs metformin 500 mg TID vs placebo — berberine HbA1c reduction −1.0% (comparable to metformin −0.9%). Meta-analysis (Lan et al. 2015, 27 RCTs, n=2,569): berberine reduced HbA1c −0.71% vs placebo, fasting glucose −1.09 mmol/L, and LDL −0.30 mmol/L. All trials <6 months duration; no cardiovascular outcomes data.",
        adverseEffects: [
          { effect: "Diarrhea", prevalence: "15–20%" },
          { effect: "Constipation", prevalence: "5–10%" },
          { effect: "Abdominal cramping", prevalence: "10–15%" },
          { effect: "Nausea", prevalence: "5–8%" },
          { effect: "Drug interactions (CYP2D6/CYP3A4 inhibition)", prevalence: "Variable by co-medications" }
        ],
        risks: ["GI side effects (similar profile to metformin)", "Drug interactions — inhibits CYP2D6 and CYP3A4", "Quality and purity variable across OTC brands", "No long-term cardiovascular outcomes data"],
        notes: "A 2008 trial in Metabolism found berberine reduced HbA1c comparably to metformin over 3 months. Despite robust short-term evidence, it lacks the cardiovascular outcome trials and regulatory approval of standard agents. Not a replacement for monitored medical therapy."
      }
    ]
  },
  {
    id: "rheumatoid-arthritis",
    name: "Rheumatoid Arthritis",
    treatments: [
      {
        name: "Methotrexate",
        category: "First line",
        mechanism: "At low weekly doses, inhibits dihydrofolate reductase and adenosine signaling, reducing pro-inflammatory cytokine production and synovial inflammation — the anchor DMARD for RA.",
        whyUsed: "The global standard for RA — effective, inexpensive, and the backbone of virtually all RA combination regimens due to its synergy with biologic agents.",
        efficacy: "TEAR trial (2012, Arthritis & Rheum, n=755 early RA): methotrexate monotherapy DAS28 reduction −2.1 at 48 weeks; combination with etanercept superior at 24 weeks but converged by 48 weeks in low-disease-activity group. ACR70 response (70% improvement) in ~30–40% at optimal dose. Post-marketing registry data (CORRONA, BRASS): 60–65% of patients achieve clinical remission (DAS28 <2.6) within 2 years on methotrexate ± DMARD. Radiographic progression halted in ~70% of patients.",
        adverseEffects: [
          { effect: "Nausea / vomiting (day after dose)", prevalence: "30–40%; reduced by folic acid" },
          { effect: "Oral mucositis / stomatitis", prevalence: "10–25%" },
          { effect: "Fatigue (post-dose 'methotrexate hangover')", prevalence: "20–30%" },
          { effect: "Transaminase elevation (AST/ALT)", prevalence: "15–25%" },
          { effect: "Liver fibrosis / cirrhosis (cumulative)", prevalence: "~1% lifetime with monitoring" },
          { effect: "Pulmonary toxicity (pneumonitis)", prevalence: "1–3%" },
          { effect: "Bone marrow suppression (cytopenia)", prevalence: "1–5%" }
        ],
        risks: ["Hepatotoxicity (cumulative — requires liver function monitoring)", "Pulmonary toxicity (rare but serious — pneumonitis)", "Teratogenicity (contraception required)", "Bone marrow suppression"],
        notes: "Folic acid (1–5 mg/day) coadministration reduces mucosal and hematologic toxicity without reducing efficacy. Subcutaneous methotrexate has better bioavailability than oral above 15 mg/week."
      },
      {
        name: "Biologic DMARDs — TNF Inhibitors (Adalimumab, Etanercept, Infliximab)",
        category: "Second line",
        mechanism: "Specifically block tumor necrosis factor-alpha, a master pro-inflammatory cytokine that drives synovitis, joint destruction, and systemic inflammation in RA.",
        whyUsed: "When methotrexate alone is insufficient — combining TNF inhibitors with methotrexate produces superior outcomes to either agent alone in preventing joint erosion.",
        efficacy: "PREMIER (adalimumab + MTX, n=799, early RA): ACR70 at year 2: 49% combination vs 37% MTX alone vs 25% adalimumab alone. Radiographic non-progression: 60% combination vs 38% MTX alone. TEMPO (etanercept + MTX vs MTX alone, n=682): DAS28 remission 35% combination vs 18% MTX. ATTRACT (infliximab + MTX): ACR20 58% vs 14% placebo at 54 weeks. Real-world registry data: 40–55% achieve DAS28 remission at 1 year on TNFi + MTX combination.",
        adverseEffects: [
          { effect: "Serious infections (bacterial, opportunistic)", prevalence: "3–5% per year; 2–4× vs MTX alone" },
          { effect: "TB reactivation (without screening)", prevalence: "~0.1–0.2% (screening eliminates most risk)" },
          { effect: "Injection site reactions (adalimumab/etanercept)", prevalence: "10–20%" },
          { effect: "Infusion reactions (infliximab)", prevalence: "5–15%" },
          { effect: "Demyelinating disease exacerbation", prevalence: "<1%; contraindicated with MS" },
          { effect: "Lymphoma (modest increase)", prevalence: "2–3× baseline RA risk" }
        ],
        risks: ["Serious infections including reactivation tuberculosis (mandatory TB screening before starting)", "Demyelinating disease (avoid in MS)", "Lymphoma risk (modest)", "Injection site reactions"],
        notes: "TB screening (TST or IGRA) is mandatory before starting any TNF inhibitor. Biosimilar versions (Humira biosimilars, Enbrel biosimilars) are now available at significantly reduced cost."
      },
      {
        name: "JAK Inhibitors (Tofacitinib, Baricitinib, Upadacitinib)",
        category: "Second line",
        mechanism: "Block Janus kinases (JAK1/2/3) intracellularly, disrupting cytokine signaling from multiple inflammatory pathways simultaneously — a broader mechanism than targeting single cytokines.",
        whyUsed: "Oral agents (unlike biologics requiring injection/infusion) effective when TNF inhibitors fail; baricitinib also shows efficacy in COVID-19-related inflammation.",
        efficacy: "ORAL Surveillance (tofacitinib, n=4,362, ≥50 yr with CVD risk): ACR50 at 12 months ~40% with tofacitinib vs ~37% TNFi — non-inferior efficacy but higher MACE and cancer vs TNFi. SELECT-COMPARE (upadacitinib vs adalimumab, n=1,629): ACR70 48% upadacitinib vs 36% adalimumab at week 26. Baricitinib RA-BEAM (n=1,307): DAS28 remission 23% vs 14% adalimumab at week 52. All JAK inhibitors broadly similar in RA efficacy; safety profile differentiates them.",
        adverseEffects: [
          { effect: "Herpes zoster reactivation", prevalence: "2–4% (vaccinate before starting)" },
          { effect: "Serious infections", prevalence: "2–4% per year" },
          { effect: "Major cardiovascular events (MACE) vs TNFi", prevalence: "Elevated risk in ≥50 yr with CV risk" },
          { effect: "Thromboembolism (DVT/PE)", prevalence: "0.5–1% per year" },
          { effect: "Malignancy (excluding NMSC)", prevalence: "Modest increase vs TNFi in high-risk" },
          { effect: "Anemia", prevalence: "3–5%" },
          { effect: "Elevated LDL cholesterol", prevalence: "10–20%" }
        ],
        risks: ["Increased risk of MAJE (major adverse cardiovascular events) and malignancy vs. TNF inhibitors (black box warning based on ORAL Surveillance trial)", "Thromboembolism", "Herpes zoster reactivation", "FDA restricts use to patients who fail TNF inhibitors"],
        notes: "FDA issued a 2021 safety warning restricting JAK inhibitors to patients who have failed biologics, due to cardiovascular and cancer signals in older patients with risk factors. Risk-benefit discussion required."
      },
      {
        name: "Hydroxychloroquine (Plaquenil)",
        category: "Off label",
        mechanism: "Accumulates in lysosomes, impairing TLR signaling, antigen presentation, and pro-inflammatory cytokine production — a mild but well-tolerated immunomodulator.",
        whyUsed: "Used off-label in milder seropositive RA or in triple therapy combinations (methotrexate + sulfasalazine + hydroxychloroquine) as an effective biologic-sparing strategy.",
        efficacy: "O'Dell et al. 1996 (NEJM, n=102): triple therapy (MTX + SSZ + HCQ) achieved ACR20 in 78% vs 33% MTX alone — landmark result. O'Dell 2013 (NEJM, n=353): triple therapy non-inferior to etanercept + MTX in inadequate MTX responders (ACR50 at 48 weeks: 46% vs 53%, p for non-inferiority met). As monotherapy HCQ has modest efficacy — primarily useful for seronegative or mild RA.",
        adverseEffects: [
          { effect: "Nausea / GI upset", prevalence: "10–15%" },
          { effect: "Skin rash", prevalence: "3–5%" },
          { effect: "Maculopathy / retinal toxicity (≥5 years use)", prevalence: "1–2% at 10 yr; 4% at 20 yr" },
          { effect: "QTc prolongation (avoid with other QTc drugs)", prevalence: "Dose-dependent" },
          { effect: "Cardiomyopathy (very long-term)", prevalence: "Rare; decades of cumulative dosing" }
        ],
        risks: ["Retinal toxicity with long-term use (>5 years) — annual ophthalmology screening required", "QTc prolongation", "GI upset", "Rare: cardiomyopathy"],
        notes: "Formally approved only for lupus and malaria. In RA, it's used off-label as part of 'triple therapy' — a combination that in some trials performed comparably to biologics. Annual retinal screening after 5 years of use."
      },
      {
        name: "Minocycline",
        category: "Off label",
        mechanism: "Beyond its antibiotic activity, minocycline inhibits matrix metalloproteinases, reduces nitric oxide production, and modulates T-cell activity — mechanisms relevant to synovial inflammation.",
        whyUsed: "Used off-label for seropositive RA (RF+) with evidence suggesting it may reduce disease activity, particularly in early or mild disease.",
        efficacy: "MIRA trial (2001, Annals Rheum Dis, n=219, early RF+ RA): minocycline 100 mg BID — ACR50 at 48 weeks 37% vs 20% placebo (p=0.001). O'Dell 1997 (Arthritis & Rheum, n=46): clinical improvement at 26 weeks 55% minocycline vs 13% placebo. Effect size is modest compared to biologics; no radiographic progression data available.",
        adverseEffects: [
          { effect: "Dizziness / vertigo (vestibular)", prevalence: "7–15%" },
          { effect: "Nausea", prevalence: "10–15%" },
          { effect: "Photosensitivity", prevalence: "5–10%" },
          { effect: "Skin/mucosal hyperpigmentation (long-term)", prevalence: "15–25% with prolonged use" },
          { effect: "Drug-induced lupus erythematosus", prevalence: "1–2% with chronic use" },
          { effect: "Hepatotoxicity", prevalence: "<1%" }
        ],
        risks: ["Vestibular side effects (dizziness, vertigo) — dose-limiting in some patients", "Photosensitivity", "Hyperpigmentation of skin and mucous membranes", "Lupus-like syndrome with long-term use"],
        notes: "An antibiotic repurposed as an anti-inflammatory. A 2001 MIRA trial showed modest but significant benefit in early seropositive RA. Largely superseded by biologics but still used in patients wanting to avoid immunosuppression."
      }
    ]
  },
  {
    id: "crohns",
    name: "Crohn's Disease",
    treatments: [
      {
        name: "Anti-TNF Biologics (Infliximab, Adalimumab)",
        category: "First line",
        mechanism: "Block tumor necrosis factor-alpha, preventing neutrophil activation and intestinal epithelial apoptosis — reducing transmural inflammation and promoting mucosal healing.",
        whyUsed: "First biologics proven to achieve mucosal healing (not just symptom control) and reduce hospitalizations and surgeries in moderate-to-severe Crohn's.",
        efficacy: "SONIC (infliximab + AZA vs infliximab vs AZA, n=508): corticosteroid-free remission at week 26: 57% combination vs 44% infliximab vs 30% AZA alone. CHARM (adalimumab maintenance, n=854): 1-year remission rate 36% vs 12% placebo. Mucosal healing at year 1: infliximab 50%, adalimumab 25–30% (based on EXTEND, ACT1/2). 5-year follow-up: reduced surgeries and hospitalizations vs pre-biologic cohort data.",
        adverseEffects: [
          { effect: "Infusion reactions (infliximab)", prevalence: "5–25%" },
          { effect: "Injection site reactions (adalimumab)", prevalence: "10–20%" },
          { effect: "Serious infections", prevalence: "3–5% per year" },
          { effect: "TB reactivation (without screening)", prevalence: "Eliminated by routine screening" },
          { effect: "Antibody formation (loss of response)", prevalence: "20–40% at 1 year without immunomodulator" },
          { effect: "Lymphoma (Hodgkin's and NHL)", prevalence: "~4× above background with combination therapy" }
        ],
        risks: ["Reactivation tuberculosis (TB screening mandatory)", "Serious infections", "Infusion/injection reactions", "Lymphoma risk with combination immunosuppression"],
        notes: "Infliximab (IV infusion) achieves higher mucosal healing rates than adalimumab (subcutaneous) in some comparisons. Combining with immunomodulators (azathioprine) reduces immunogenicity."
      },
      {
        name: "Ustekinumab (Stelara)",
        category: "First line",
        mechanism: "Blocks the p40 subunit shared by interleukins IL-12 and IL-23, disrupting the Th1 and Th17 inflammatory pathways central to Crohn's disease pathogenesis.",
        whyUsed: "Approved for moderate-to-severe Crohn's after failure of conventional or anti-TNF therapy; notable for its favorable safety profile compared to anti-TNF agents.",
        efficacy: "UNIFI induction (n=961, anti-TNF and/or immunomodulator failure): clinical remission at week 8: 16% (IV ustekinumab 6 mg/kg) vs 6% placebo (p<0.001). UNIFI maintenance: remission at week 44: 40% (q8w SC) vs 24% placebo. CERTIFI/IM-UNIFI combined: endoscopic response 30–40% at 1 year; durable remission to 5 years in UNIFI-LT. Favorable safety vs TNFi in head-to-head real-world data.",
        adverseEffects: [
          { effect: "Nasopharyngitis / upper respiratory infections", prevalence: "15–20%" },
          { effect: "Injection site reactions", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "8–10%" },
          { effect: "Fatigue", prevalence: "5–7%" },
          { effect: "Serious infections (lower rate than TNFi)", prevalence: "1–2% per year" },
          { effect: "Antibody formation (rare — highly immunogenic)", prevalence: "<3%" }
        ],
        risks: ["Infections", "IV loading dose followed by subcutaneous maintenance", "Injection site reactions", "Theoretical cancer risk (IL-12 has anti-tumor immune surveillance roles)"],
        notes: "UNIFI and UNIFI-LT trials established durable efficacy at 5 years. Considered a safer option for patients with prior serious infections or who failed anti-TNF therapy."
      },
      {
        name: "Azathioprine / 6-Mercaptopurine",
        category: "Second line",
        mechanism: "Purine analogues that inhibit de novo lymphocyte proliferation, reducing the pool of activated T cells driving intestinal inflammation — slow-acting immunomodulators.",
        whyUsed: "Used for steroid-dependent Crohn's or as combination therapy with anti-TNF agents to prevent antibody formation against the biologic (anti-drug antibodies).",
        efficacy: "Candy et al. 1995 (Gut, n=63): azathioprine vs placebo — clinical remission at 1 year 42% vs 7% (p=0.001) in steroid-refractory Crohn's. Prefontaine 2009 Cochrane: RR of remission vs placebo 2.43. As combination with infliximab (SONIC): combination therapy superior to infliximab monotherapy for mucosal healing (43% vs 30% at week 26). Slow onset (3–6 months) limits use to maintenance, not acute therapy.",
        adverseEffects: [
          { effect: "Nausea / GI intolerance", prevalence: "10–20%" },
          { effect: "Bone marrow suppression (leukopenia)", prevalence: "3–5%" },
          { effect: "Pancreatitis", prevalence: "3–5% (usually requires permanent discontinuation)" },
          { effect: "Hepatotoxicity (transaminase elevation)", prevalence: "5–10%" },
          { effect: "Lymphoma (long-term, especially hepatosplenic T-cell with TNFi)", prevalence: "~4× background; HSTCL very rare (<1:10,000)" },
          { effect: "Severe myelosuppression (TPMT deficiency)", prevalence: "0.3% homozygous; 11% heterozygous" }
        ],
        risks: ["Bone marrow suppression (CBC monitoring required)", "Pancreatitis (more common with 6-MP)", "Hepatotoxicity", "Lymphoma with long-term use (especially EATL in EBV+ patients)"],
        notes: "TPMT and NUDT15 genotyping before starting helps identify patients at risk for severe myelosuppression. Onset of action is 3–6 months — not for acute disease."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At 1.5–4.5 mg (vs 50 mg for addiction), transiently blocks opioid receptors triggering endorphin upregulation and, independently, blocks TLR4 on gut macrophages — reducing intestinal neuroinflammation.",
        whyUsed: "Used off-label in Crohn's — a 2011 pediatric pilot trial showed 88% response rate and 33% remission; subsequent adult trials show mucosal healing in some patients.",
        efficacy: "Smith et al. 2011 (J Clin Gastroenterol, pediatric Crohn's, n=40): LDN 4.5 mg/day — 88% response rate (≥25% decrease in PCDAI), 33% complete remission at 8 weeks. Segal et al. 2014 (Am J Gastroenterol, adult Crohn's n=40): 76% responded, 33% remission. Endoscopic improvement documented. Phase 2 data (DEFINE trial 2022): 34% clinical remission vs 0% placebo (p=0.04) in moderate Crohn's. NIH-funded Phase 3 COMBO trial ongoing.",
        adverseEffects: [
          { effect: "Vivid dreams / sleep disturbance", prevalence: "20–30%; resolves on morning dosing" },
          { effect: "Nausea", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5–8%" },
          { effect: "Fatigue (transient)", prevalence: "5%" },
          { effect: "Opioid withdrawal if opioids taken concurrently", prevalence: "100% if combined with opioids" }
        ],
        risks: ["Vivid dreams and insomnia (give in morning)", "Cannot be combined with opioid medications", "Limited large-scale RCT data", "Compounded formulation required (not commercially available at low doses)"],
        notes: "One of the most compelling repurposing stories in GI medicine. Highly safe, inexpensive, and mechanistically sound. A large NIH-funded Phase 3 trial (COMBO) is currently underway for Crohn's disease."
      },
      {
        name: "Thalidomide",
        category: "Off label",
        mechanism: "Inhibits TNF-alpha production and modulates T-cell co-stimulation, producing immunomodulatory effects through cereblon-IKZF binding — an IMiD mechanism similar to lenalidomide.",
        whyUsed: "Used off-label for refractory pediatric and adolescent Crohn's disease when standard biologics have failed — multiple case series show striking responses in difficult cases.",
        efficacy: "Lazzerini et al. 2013 (Lancet, pediatric refractory Crohn's n=56): thalidomide 1.5–2.5 mg/kg/day — response at week 8: 72% vs 14% placebo (p<0.001); remission 47% vs 6% (p<0.001). Durable response maintained at 1 year in 59% of responders. Adult case series: response rates 50–70% in biologic-refractory disease. Toxicity profile limits use to last-resort therapy.",
        adverseEffects: [
          { effect: "Peripheral neuropathy (potentially irreversible)", prevalence: "25–50% with prolonged use" },
          { effect: "Sedation / somnolence", prevalence: "30–40%" },
          { effect: "Constipation", prevalence: "20–30%" },
          { effect: "Rash", prevalence: "10–15%" },
          { effect: "DVT / pulmonary embolism", prevalence: "1–3% (prophylaxis required)" },
          { effect: "Teratogenicity (catastrophic limb defects)", prevalence: "~100% if taken in first trimester" }
        ],
        risks: ["Severe teratogenicity (phocomelia) — mandatory REMS program with strict contraception", "Peripheral neuropathy (dose-limiting, irreversible)", "Thromboembolism", "Sedation"],
        notes: "Reserved for truly refractory cases due to its toxicity profile. A 2013 Italian pediatric RCT showed 72% response vs. 14% placebo. The mandatory pregnancy prevention REMS program (STEPS) makes prescribing complex."
      }
    ]
  },
  {
    id: "fibromyalgia",
    name: "Fibromyalgia",
    treatments: [
      {
        name: "Duloxetine (Cymbalta)",
        category: "First line",
        mechanism: "Enhances descending norepinephrine and serotonin pain inhibition pathways in the dorsal horn, reducing central sensitization — the amplified pain processing central to fibromyalgia.",
        whyUsed: "FDA-approved specifically for fibromyalgia; reduces pain, fatigue, and cognitive symptoms with moderate but consistent effect sizes.",
        efficacy: "Arnold et al. 2004 (JAMA, n=207): duloxetine 60–120 mg vs placebo — ≥30% pain reduction: 55% vs 33% (p=0.002). Pooled FDA registration trials (n=874): BPI average pain reduction −2.0 vs −1.1 placebo; NNT for ≥50% pain reduction ≈7–8. Mease et al. 2008: improvements in FIQ total score, fatigue, and cognition. Effect size d≈0.30–0.45 — modest but consistent.",
        adverseEffects: [
          { effect: "Nausea (often resolves in first 2 weeks)", prevalence: "20–30%" },
          { effect: "Dry mouth", prevalence: "10–20%" },
          { effect: "Sweating", prevalence: "10–15%" },
          { effect: "Constipation", prevalence: "10–15%" },
          { effect: "Insomnia", prevalence: "10–12%" },
          { effect: "Discontinuation syndrome on abrupt stop", prevalence: "20–50%" },
          { effect: "Increased blood pressure", prevalence: "5–10%" }
        ],
        risks: ["Nausea (usually transient)", "Significant discontinuation syndrome if stopped abruptly", "Sweating", "Elevated blood pressure"],
        notes: "Start at 30 mg for 1–2 weeks before advancing to 60 mg. The FDA-approved dose for fibromyalgia is 60 mg/day. Taper slowly when discontinuing to prevent withdrawal."
      },
      {
        name: "Pregabalin (Lyrica)",
        category: "First line",
        mechanism: "Binds to the alpha-2-delta subunit of voltage-gated calcium channels, reducing the release of excitatory neurotransmitters that drive central sensitization and pain amplification.",
        whyUsed: "FDA-approved for fibromyalgia; particularly effective for the burning, tingling, and sleep-disrupting pain characteristic of central sensitization.",
        efficacy: "Crofford et al. 2005 (Arthritis & Rheum, Phase 3, n=529): pregabalin 450 mg/day — ≥50% pain reduction: 29% vs 13% placebo (p<0.001); sleep improved significantly. Arnold et al. 2008 (JAMA, n=748): ≥50% pain reduction 48% (450 mg) vs 31% placebo. NNT ≈5–7. Pooled Phase 3 data: FIQ total score −11.2 points vs −6.5 placebo. Durable response over 6 months in extension study.",
        adverseEffects: [
          { effect: "Dizziness", prevalence: "22–38%" },
          { effect: "Somnolence / sedation", prevalence: "17–28%" },
          { effect: "Weight gain", prevalence: "10–15%" },
          { effect: "Peripheral edema", prevalence: "10–14%" },
          { effect: "Cognitive impairment / blurred vision", prevalence: "5–12%" },
          { effect: "Dry mouth", prevalence: "5–8%" },
          { effect: "Abuse/dependence potential (euphoric at high doses)", prevalence: "Schedule V; ~1–3% misuse rate" }
        ],
        risks: ["Weight gain and peripheral edema", "Dizziness and somnolence", "Cognitive impairment ('brain fog' can worsen)", "Schedule V controlled substance due to abuse potential"],
        notes: "Target dose is 150–450 mg/day in divided doses. Schedule V classification due to euphoric effects at high doses. Requires dose adjustment in renal impairment."
      },
      {
        name: "Aerobic Exercise + Cognitive Behavioral Therapy",
        category: "Second line",
        mechanism: "Exercise increases endorphins and reduces neuroinflammatory markers; CBT restructures catastrophizing thought patterns that amplify pain perception in central sensitization syndromes.",
        whyUsed: "Multiple meta-analyses show aerobic exercise produces the largest and most durable improvements in fibromyalgia — comparable to pharmacotherapy but without side effects.",
        efficacy: "Häuser et al. 2010 Cochrane meta-analysis (aerobic exercise, 34 RCTs, n=2,494): significant reduction in pain (SMD −0.37), fatigue (SMD −0.32), and improved QoL — effect persists at 6–12 month follow-up. Thieme et al. 2017 Cochrane (CBT, 30 RCTs): CBT reduced pain (SMD −0.29), disability (SMD −0.30), and depression. Combined aerobic + CBT approaches in EULAR guidelines rated as 'strong recommendation.' Effect sizes comparable to FDA-approved pharmacotherapy with superior durability.",
        adverseEffects: [
          { effect: "Initial pain flare (first 2–4 weeks of exercise)", prevalence: "30–50%; usually transient" },
          { effect: "Muscle soreness (DOMS)", prevalence: "Common at initiation; diminishes" },
          { effect: "Post-exertional malaise (if overdone)", prevalence: "Variable; start low and slow" }
        ],
        risks: ["Initial pain flares (common when starting exercise — must start very gradually)", "Requires sustained behavior change", "Post-exertional malaise if overexerted", "Not immediately helpful"],
        notes: "Low-impact aerobic exercise (swimming, walking, cycling) 2–3×/week is the most evidence-backed intervention. Post-exertional malaise differentiates fibromyalgia from ME/CFS — pacing is important."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses, blocks TLR4 on microglia and spinal cord astrocytes, reducing neuroinflammation thought to maintain central sensitization in fibromyalgia.",
        whyUsed: "Emerging off-label use with multiple small RCTs showing 30% pain reduction and improvements in fatigue and quality of life with an exceptionally favorable side effect profile.",
        efficacy: "Younger et al. 2013 (Arthritis Research & Therapy, n=31, double-blind crossover RCT): LDN 4.5 mg/day — pain reduction −28.8% vs −18.0% placebo (p=0.016); mechanical sensitivity improved 18% vs no change. Younger & Mackey 2009 (n=10, open-label): 30% average pain reduction. Giannotta et al. 2022 meta-analysis: NRS pain reduction −1.6 points vs placebo. Effect sizes modest but safety profile is exceptional compared to approved agents.",
        adverseEffects: [
          { effect: "Vivid dreams / nightmares", prevalence: "25–35%; resolves with morning dosing" },
          { effect: "Initial insomnia", prevalence: "10–15%" },
          { effect: "Nausea (first week)", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5%" },
          { effect: "Opioid blockade (if taking opioids)", prevalence: "100% — absolute contraindication with opioids" }
        ],
        risks: ["Vivid dreams (manageable by morning dosing)", "Initial GI upset", "Cannot be combined with opioids", "Compounded formulation required"],
        notes: "A Stanford RCT (2013) showed LDN reduced fibromyalgia pain scores by 30% vs. placebo with minimal side effects. One of the most patient-advocated treatments due to tolerability. Typical dose: 1.5–4.5 mg nightly."
      },
      {
        name: "Sodium Oxybate (Xyrem)",
        category: "Off label",
        mechanism: "GHB analogue that acts on GABA-B and GHB receptors to promote deep slow-wave (stage 3/4) sleep — which is severely disrupted in fibromyalgia and may be causally related to pain amplification.",
        whyUsed: "Phase 3 fibromyalgia trials showed significant pain reduction, improved sleep quality, and reduced fatigue — but FDA rejected approval due to abuse potential concerns.",
        efficacy: "Russell et al. 2011 (Arthritis & Rheum, Phase 3, n=573): sodium oxybate 4.5–6 g/night — ≥30% pain reduction: 57% (6 g) vs 36% placebo; FIQ improvement −16.9 vs −9.2 placebo. Sleep quality significantly improved (PSQI −5.2 vs −1.6). Moldofsky 2010 (n=188): 6 g dose reduced FIQ total score by 20% vs placebo. FDA rejected NDA due to abuse concerns despite meeting all efficacy endpoints.",
        adverseEffects: [
          { effect: "Nausea (dose-dependent)", prevalence: "20–30%" },
          { effect: "Dizziness", prevalence: "15–20%" },
          { effect: "Enuresis (bedwetting — nocturnal dose effect)", prevalence: "8–12%" },
          { effect: "Somnolence / next-day sedation", prevalence: "10–15%" },
          { effect: "Vomiting", prevalence: "8–12%" },
          { effect: "Respiratory depression (with alcohol/CNS depressants)", prevalence: "High risk — absolute contraindication" },
          { effect: "Abuse/dependence potential", prevalence: "Schedule III (Xyrem) to Schedule I (illicit GHB)" }
        ],
        risks: ["Severe abuse potential (Schedule I as GHB on the street)", "Respiratory depression — dangerous with alcohol or CNS depressants", "Bedwetting and nausea", "Requires REMS program and nightly split dosing"],
        notes: "FDA-approved for narcolepsy (Xyrem/Lumryz) but not fibromyalgia despite positive trials. Off-label use requires REMS enrollment. Given its mechanism of restoring deep sleep, it represents the most rational pharmacotherapy for a condition fundamentally tied to sleep disruption."
      }
    ]
  },
  {
    id: "psoriasis",
    name: "Psoriasis",
    treatments: [
      {
        name: "Topical Corticosteroids + Calcipotriene",
        category: "First line",
        mechanism: "Corticosteroids suppress local inflammation via glucocorticoid receptors; calcipotriene (vitamin D3 analogue) slows keratinocyte proliferation and reduces scaling through vitamin D receptor activation.",
        whyUsed: "Combined in Enstilar foam (FDA-approved fixed combination) — additive efficacy with each agent targeting a different pathogenic mechanism of plaque psoriasis.",
        efficacy: "Enstilar (calcipotriene/betamethasone dipropionate foam) Phase 3 (n=426): PASI 75 at week 4: 39.8% vs 14.4% vehicle (p<0.001). IGA 'clear/almost clear' at week 4: 54% vs 20%. Calcipotriene alone meta-analysis (Cochrane): PASI 50 ~60% at 8 weeks vs 20–30% vehicle. Topical corticosteroids alone PASI 75 ~50–60% at 4–6 weeks depending on potency. Combination consistently superior to either agent alone in head-to-head trials.",
        adverseEffects: [
          { effect: "Skin atrophy / striae (potent steroids)", prevalence: "5–15% with prolonged use at sensitive sites" },
          { effect: "Telangiectasia", prevalence: "3–8% with potent steroids" },
          { effect: "HPA axis suppression (widespread application)", prevalence: "Rare; proportional to body surface area treated" },
          { effect: "Hypercalcemia (calcipotriene overuse)", prevalence: "Rare with appropriate doses <100 g/week" },
          { effect: "Tachyphylaxis (steroid tolerance)", prevalence: "Common with continuous use >4 weeks" }
        ],
        risks: ["Skin atrophy, striae with potent steroids on sensitive areas", "Hypothalamic-pituitary-adrenal suppression with widespread use", "Calcipotriene: hypercalcemia with overuse", "Tachyphylaxis (reduced response) with continuous corticosteroid use"],
        notes: "Rotate between calcipotriene-only on weekdays and corticosteroid on weekends to reduce tachyphylaxis. Ointments are more potent than creams. Avoid potent steroids on face, flexures, and genitalia."
      },
      {
        name: "IL-17 / IL-23 Inhibitor Biologics",
        category: "Second line",
        mechanism: "Target the IL-23/Th17 axis that drives keratinocyte hyperproliferation: IL-23 inhibitors (risankizumab, guselkumab) block the master switch; IL-17 inhibitors (secukinumab, ixekizumab) block the downstream effector cytokine.",
        whyUsed: "Produce PASI 90/100 (90–100% skin clearance) in 60–80% of patients — outcomes unachievable with older biologics or conventional systemics.",
        efficacy: "UltIMMa-1 (risankizumab, n=506): PASI 90 at week 16: 75% vs 42% ustekinumab vs 5% placebo — head-to-head superiority. IMMhance (risankizumab): PASI 90 durable to week 52 in 82% of responders. FIXTURE (secukinumab, n=1,306): PASI 75 at week 12: 77% (300 mg) vs 44% etanercept vs 5% placebo. UNCOVER-3 (ixekizumab): PASI 90 at week 12: 68% vs 36% etanercept. Guselkumab VOYAGE-2: PASI 90 at week 100: 84% vs 70% adalimumab — sustained superiority.",
        adverseEffects: [
          { effect: "Nasopharyngitis", prevalence: "10–15%" },
          { effect: "Injection site reactions", prevalence: "5–10%" },
          { effect: "Oral candidiasis (IL-17 inhibitors)", prevalence: "3–5%" },
          { effect: "Mucocutaneous candidiasis (IL-17 inhibitors)", prevalence: "2–3%" },
          { effect: "IBD exacerbation (IL-17 inhibitors)", prevalence: "Contraindicated in active IBD" },
          { effect: "Serious infections", prevalence: "1–2% per year (lower than TNFi)" }
        ],
        risks: ["Increased infections (particularly candida with IL-17 blockade)", "Inflammatory bowel disease exacerbation (IL-17 inhibitors are contraindicated in IBD)", "Injection site reactions", "Very expensive without insurance"],
        notes: "IL-23 inhibitors (risankizumab, guselkumab) show highest durability — some patients maintain clearance with quarterly dosing. Secukinumab and ixekizumab require monthly maintenance."
      },
      {
        name: "Methotrexate / Cyclosporine",
        category: "Second line",
        mechanism: "Methotrexate inhibits dihydrofolate reductase reducing keratinocyte proliferation; cyclosporine inhibits calcineurin blocking T-cell IL-2 production — both suppress the immune-mediated hyperproliferation.",
        whyUsed: "Conventional systemic agents used before or when biologics are contraindicated; cyclosporine is particularly useful for rapid disease control.",
        efficacy: "Methotrexate PASI data: PASI 75 at 16 weeks ~35–45% (vs biologics 70–90%). CHAMPION trial (methotrexate vs adalimumab, n=271): PASI 75 at week 16: 36% MTX vs 80% adalimumab — still significant vs placebo 19%. Cyclosporine: PASI 75 at 12–16 weeks: 60–70% — the fastest conventional systemic. Ideal for rapid control before biologic transition.",
        adverseEffects: [
          { effect: "Methotrexate: nausea and mucositis", prevalence: "30–40%" },
          { effect: "Methotrexate: liver fibrosis (cumulative dose)", prevalence: "~1% at normal monitoring intervals" },
          { effect: "Cyclosporine: nephrotoxicity (serum creatinine rise)", prevalence: "25–35% with long-term use" },
          { effect: "Cyclosporine: hypertension", prevalence: "15–25%" },
          { effect: "Cyclosporine: gingival hyperplasia", prevalence: "5–10%" },
          { effect: "Both: immunosuppression / infections", prevalence: "3–5%" }
        ],
        risks: ["Methotrexate: hepatotoxicity, pulmonary toxicity, teratogenicity", "Cyclosporine: nephrotoxicity, hypertension (limits use to 1–2 years)", "Both: infections, CBC and metabolic monitoring required", "Multiple drug interactions"],
        notes: "Cyclosporine is not intended for long-term use (nephrotoxic). Used for rapid induction or flare management. FibroScan (liver elastography) is replacing liver biopsy for methotrexate hepatotoxicity monitoring."
      },
      {
        name: "Tofacitinib (Xeljanz)",
        category: "Off label",
        mechanism: "Inhibits JAK1/3 signaling, blocking multiple cytokine pathways simultaneously — including IL-4, IL-13, IL-23, and IFN-gamma — reducing inflammatory keratinocyte signaling.",
        whyUsed: "FDA-approved for psoriatic arthritis but used off-label for plaque psoriasis, particularly in patients with concurrent psoriatic arthritis who prefer an oral agent.",
        efficacy: "Phase 3 psoriasis program (OPT Pivotal 1&2, n=1,861, though FDA withdrew psoriasis indication): tofacitinib 10 mg BID — PASI 75 at week 16: 40–54% vs 9% placebo; IGA response 24–40%. Off-label data: similar efficacy in psoriasis monotherapy. Deucravacitinib (TYK2 inhibitor, POETYK-PSO-1, n=666): PASI 75: 58.4% vs 35.1% apremilast vs 7.2% placebo — FDA-approved 2022 as selective oral alternative.",
        adverseEffects: [
          { effect: "Nasopharyngitis", prevalence: "8–12%" },
          { effect: "Headache", prevalence: "5–8%" },
          { effect: "Herpes zoster reactivation", prevalence: "2–4%" },
          { effect: "Elevated LDL / HDL cholesterol", prevalence: "10–20%" },
          { effect: "DVT / PE (higher dose 10 mg BID)", prevalence: "0.5–1% per year" },
          { effect: "MACE / malignancy (older patients with CV risk)", prevalence: "Class warning per ORAL Surveillance" }
        ],
        risks: ["Cardiovascular events and malignancy risk (class warning for JAK inhibitors)", "Thromboembolism", "Herpes zoster reactivation", "Not FDA-approved for plaque psoriasis — limited off-label reimbursement"],
        notes: "Deucravacitinib (Sotyktu) — a TYK2 inhibitor — is now FDA-approved for moderate-to-severe plaque psoriasis and may replace off-label tofacitinib use, having a more selective mechanism and better cardiovascular safety profile."
      }
    ]
  },
  {
    id: "breast-cancer",
    name: "Breast Cancer",
    treatments: [
      {
        name: "Endocrine Therapy (Tamoxifen / Aromatase Inhibitors)",
        category: "First line",
        mechanism: "Tamoxifen competitively blocks estrogen receptors in breast tissue; aromatase inhibitors (letrozole, anastrozole, exemestane) block peripheral estrogen synthesis — both depriving ER+ tumors of their growth signal.",
        whyUsed: "The cornerstone of ER+/HER2- breast cancer treatment — adjuvant endocrine therapy reduces recurrence risk by ~40% over 5–10 years.",
        efficacy: "EBCTCG meta-analysis 2011 (Lancet, n=21,457 5-yr tamoxifen): breast cancer mortality RRR −30% vs nil at 15 years (p<0.00001). ATAC trial (anastrozole vs tamoxifen, n=9,366): disease-free survival improved (HR 0.87) with fewer contralateral tumors; 10-yr follow-up confirmed continued benefit. MA.17R (letrozole to 10 yr vs 5 yr, n=1,918): extended therapy reduced distant recurrence HR 0.53 (p=0.03). 5-yr tamoxifen reduces breast cancer mortality by ~31%; 10-yr extends reduction to ~38%.",
        adverseEffects: [
          { effect: "Hot flashes (both agents)", prevalence: "40–60%" },
          { effect: "Arthralgia / joint stiffness (AIs)", prevalence: "25–50% — major adherence barrier" },
          { effect: "Bone loss / osteoporosis (AIs)", prevalence: "2–4% fracture rate over 5 years" },
          { effect: "Sexual dysfunction / vaginal dryness", prevalence: "30–40%" },
          { effect: "Endometrial cancer (tamoxifen)", prevalence: "2–3× baseline risk (~0.5% per year)" },
          { effect: "VTE / DVT / PE (tamoxifen)", prevalence: "2–3× baseline risk" },
          { effect: "Mood changes / depression", prevalence: "10–20%" }
        ],
        risks: ["Tamoxifen: endometrial cancer risk, VTE, hot flashes", "AIs: bone loss and arthralgia (arthralgias affect up to 50% of patients)", "Both: menopausal symptoms", "Premature menopause in premenopausal women"],
        notes: "Premenopausal: tamoxifen ± ovarian suppression. Postmenopausal: aromatase inhibitors preferred. Extended therapy to 10 years reduces late recurrence. Bone density monitoring with AIs."
      },
      {
        name: "CDK4/6 Inhibitors + Endocrine Therapy (Palbociclib, Ribociclib, Abemaciclib)",
        category: "First line",
        mechanism: "Block cyclin-dependent kinases 4 and 6, arresting tumor cells in G1 phase of the cell cycle — overcoming resistance to endocrine therapy driven by constitutive cell cycle activation.",
        whyUsed: "Added to aromatase inhibitors for metastatic ER+/HER2- breast cancer — the PALOMA, MONALEESA, and MONARCH trials each showed ~10-month improvement in progression-free survival.",
        efficacy: "MONALEESA-3 (ribociclib + fulvestrant, n=726): overall survival 53.7 vs 41.5 months (HR 0.73, p=0.005) — first CDK4/6 inhibitor OS benefit demonstrated. PALOMA-2 (palbociclib + letrozole, n=666): PFS 27.6 vs 14.5 months (HR 0.56). monarchE (abemaciclib adjuvant, n=5,637): invasive DFS HR 0.664 — FDA-approved as first adjuvant CDK4/6 inhibitor. MONALEESA-7 (pre-menopausal, n=672): OS benefit 58.7 vs 48.0 months — all three agents extend OS in first-line metastatic setting.",
        adverseEffects: [
          { effect: "Neutropenia (dose-limiting, requires dose holds)", prevalence: "60–80% any grade; 50–60% grade 3/4" },
          { effect: "Fatigue", prevalence: "35–50%" },
          { effect: "Diarrhea (abemaciclib >> palbociclib/ribociclib)", prevalence: "80–90% abemaciclib; 20–30% others" },
          { effect: "Nausea", prevalence: "30–40%" },
          { effect: "QTc prolongation (ribociclib)", prevalence: "5–10%; ECG monitoring required" },
          { effect: "VTE (abemaciclib)", prevalence: "5–7%" },
          { effect: "Alopecia (rare)", prevalence: "3–5%" }
        ],
        risks: ["Neutropenia (dose-limiting, requires CBC monitoring)", "QTc prolongation (ribociclib)", "Diarrhea (abemaciclib — most GI toxicity of the three)", "Fatigue and VTE risk"],
        notes: "Abemaciclib (Verzenio) is the only CDK4/6 inhibitor with adjuvant (curative) approval for high-risk early breast cancer, in addition to metastatic disease. All three are oral agents taken with endocrine therapy."
      },
      {
        name: "PARP Inhibitors (Olaparib, Talazoparib)",
        category: "Second line",
        mechanism: "Block PARP enzymes that repair single-strand DNA breaks — in BRCA1/2-mutated tumors that already have defective double-strand DNA repair (homologous recombination), this creates lethal synthetic lethality.",
        whyUsed: "FDA-approved for HER2-negative metastatic breast cancer with germline BRCA1/2 mutations — a molecularly selected population (~5% of breast cancer).",
        efficacy: "OlympiAD (olaparib, n=302, gBRCA1/2 HER2- metastatic): PFS 7.0 vs 4.2 months chemotherapy (HR 0.58, p<0.001); ORR 60% vs 29%. EMBRACA (talazoparib, n=431): PFS 8.6 vs 5.6 months (HR 0.54, p<0.001); ORR 63% vs 27%. OlympiA (olaparib adjuvant, n=1,836, HER2- early high-risk): iDFS at 4 years: 82.7% vs 75.4% (HR 0.63) — OS benefit in final analysis.",
        adverseEffects: [
          { effect: "Anemia", prevalence: "40–50% any grade; 20–25% grade 3/4" },
          { effect: "Nausea", prevalence: "50–60%" },
          { effect: "Fatigue", prevalence: "40–50%" },
          { effect: "Neutropenia", prevalence: "15–20%" },
          { effect: "Thrombocytopenia", prevalence: "10–15%" },
          { effect: "MDS / AML (long-term)", prevalence: "0.8–1.5% with prolonged use" },
          { effect: "Diarrhea", prevalence: "15–20%" }
        ],
        risks: ["Bone marrow suppression (anemia, neutropenia)", "Nausea and fatigue", "MDS/AML risk with long-term use (rare)", "Requires germline BRCA testing before prescribing"],
        notes: "A landmark example of precision oncology — works only in a genomically defined subset. Germline BRCA testing is now standard for all HER2-negative metastatic breast cancer. OlympiAD and EMBRACA trials established efficacy."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK, reducing mTOR signaling that drives breast cancer cell proliferation; simultaneously lowers circulating insulin levels that promote ER+ tumor growth via IGF-1R cross-talk.",
        whyUsed: "Epidemiological studies show diabetic women on metformin have better breast cancer outcomes; multiple trials (including MA.32) are investigating it as an adjuvant treatment in non-diabetic breast cancer patients.",
        efficacy: "Niraula et al. 2012 meta-analysis (8 observational studies): metformin associated with 31% improved overall survival in diabetic breast cancer patients (HR 0.69). MA.32 trial (n=3,582 non-diabetic early breast cancer): reported 2022 — no significant benefit on iDFS in non-diabetic patients overall; secondary analysis suggests benefit in non-obese patients awaiting confirmation. Mechanistic data compelling; prospective benefit in non-diabetics remains unproven.",
        adverseEffects: [
          { effect: "Diarrhea and GI upset", prevalence: "20–30%" },
          { effect: "Nausea", prevalence: "15–20%" },
          { effect: "Vitamin B12 deficiency (long-term)", prevalence: "10–30% with chronic use" },
          { effect: "Fatigue", prevalence: "5–10%" },
          { effect: "Lactic acidosis (rare)", prevalence: "<0.01% in normal renal function" }
        ],
        risks: ["GI side effects", "Lactic acidosis risk in renally impaired", "Vitamin B12 depletion", "Not yet proven in prospective cancer trials"],
        notes: "MA.32 (NCIC, ~3,600 patients) is one of the largest cancer repurposing trials ever conducted — results expected soon. Mechanistically compelling: metformin targets the insulin/IGF-1 signaling that links obesity, diabetes, and breast cancer risk."
      },
      {
        name: "Statins (e.g., Simvastatin, Atorvastatin)",
        category: "Off label",
        mechanism: "Inhibit mevalonate pathway cholesterol synthesis, depleting lipid rafts required for HER2 signaling and Ras membrane anchoring; additionally induce apoptosis and inhibit cancer cell migration.",
        whyUsed: "Multiple large observational studies show 25–40% improvement in breast cancer-specific survival in statin users; particularly studied in ER+ tumors. Prospective trials ongoing.",
        efficacy: "Ahern et al. 2011 (J Clin Oncol, n=18,769 population cohort): post-diagnosis statin use HR for breast cancer death 0.66 (95% CI 0.55–0.79) in ER+ patients. Murtola et al. 2014 Finnish registry (n=31,155): breast cancer-specific mortality HR 0.54 for lipophilic statins. Phase 2 neoadjuvant simvastatin (n=100): Ki67 proliferation index reduction 23% vs 6% placebo (p=0.012). Phase 3 prospective trials (MASTER, BCMP) ongoing — confirmatory data expected 2025–2027.",
        adverseEffects: [
          { effect: "Myalgia / muscle pain", prevalence: "5–10%" },
          { effect: "Rhabdomyolysis (severe, rare)", prevalence: "<0.1%" },
          { effect: "Transaminase elevation (ALT/AST)", prevalence: "1–3%" },
          { effect: "New-onset diabetes (long-term)", prevalence: "9–13% relative risk increase" },
          { effect: "Drug interactions via CYP3A4 (simvastatin)", prevalence: "Relevant with many oncology drugs" }
        ],
        risks: ["Myopathy and rhabdomyolysis (rare, dose-dependent)", "Elevated liver enzymes", "Drug interactions via CYP3A4", "Evidence base remains observational — prospective data limited"],
        notes: "The MASTER and BCMP randomized trials are prospectively testing lipophilic statins in breast cancer. Lipophilic statins (simvastatin, lovastatin) penetrate tumor cells more than hydrophilic statins (rosuvastatin, pravastatin) — potentially important for efficacy."
      }
    ]
  },
  {
    id: "nsclc",
    name: "Non-Small Cell Lung Cancer",
    treatments: [
      {
        name: "Checkpoint Inhibitors (Pembrolizumab, Atezolizumab)",
        category: "First line",
        mechanism: "Block PD-1/PD-L1 interactions that tumors exploit to evade immune surveillance, reactivating tumor-infiltrating T cells to recognize and kill cancer cells.",
        whyUsed: "Pembrolizumab monotherapy is first-line for PD-L1 ≥50% NSCLC; combined with chemotherapy for lower PD-L1. The KEYNOTE-024 trial showed doubled survival vs. chemo alone.",
        efficacy: "KEYNOTE-024 (pembrolizumab vs chemo, PD-L1 ≥50%, n=305): OS 30.0 vs 14.2 months (HR 0.63, p=0.002); 5-year OS 31.9% vs 16.3%. KEYNOTE-189 (pembrolizumab + chemo vs chemo, non-squamous, n=616): OS 22.0 vs 10.7 months (HR 0.56). KEYNOTE-407 (squamous, n=559): OS 17.1 vs 11.6 months (HR 0.71). Long-term follow-up shows 5-year survivors predominantly in high PD-L1 group with durable responses. Defined the PD-L1 biomarker as the dominant predictive tool.",
        adverseEffects: [
          { effect: "Immune-related pneumonitis", prevalence: "5–10%; 1–3% grade 3/4" },
          { effect: "Immune-related colitis / diarrhea", prevalence: "5–10%" },
          { effect: "Thyroid dysfunction (hypothyroid or hyperthyroid)", prevalence: "10–15%" },
          { effect: "Immune-related hepatitis", prevalence: "3–5%" },
          { effect: "Adrenal insufficiency", prevalence: "1–3%" },
          { effect: "Skin rash / pruritus", prevalence: "20–30%" },
          { effect: "Fatigue", prevalence: "25–40%" }
        ],
        risks: ["Immune-related adverse events (irAEs): pneumonitis, colitis, hepatitis, thyroiditis, adrenal insufficiency — any organ can be targeted", "Require high-dose steroids for severe irAEs", "Hyperprogression in some patients", "Expensive"],
        notes: "PD-L1 testing (by IHC) is standard before treatment. Tumor mutational burden (TMB) is an emerging additional biomarker. irAEs can occur months after completing treatment."
      },
      {
        name: "EGFR Inhibitors (Osimertinib, Erlotinib)",
        category: "First line",
        mechanism: "Block the mutated EGFR tyrosine kinase driving tumor cell proliferation in EGFR-mutated NSCLC — osimertinib (3rd generation) also covers T790M resistance mutations and penetrates the CNS.",
        whyUsed: "FLAURA trial: osimertinib doubled progression-free survival vs. earlier EGFR inhibitors in EGFR-mutated advanced NSCLC, with better CNS penetration for brain metastases.",
        efficacy: "FLAURA (osimertinib vs 1st gen EGFR-TKI, n=556): PFS 18.9 vs 10.2 months (HR 0.46, p<0.001); OS 38.6 vs 31.8 months (HR 0.80, p=0.046). CNS PFS 15.2 vs 9.6 months — significant advantage for brain metastasis prevention. ADAURA (adjuvant osimertinib, n=682, resected EGFR-mutated NSCLC): DFS HR 0.17 (stage II-IIIA) — 83% reduction in disease recurrence risk. FLAURA2 (osimertinib + chemo, n=557): PFS 25.5 vs 16.7 months — combination superior for first-line.",
        adverseEffects: [
          { effect: "Diarrhea", prevalence: "40–50%" },
          { effect: "Acneiform / papulopustular rash", prevalence: "40–50%" },
          { effect: "Paronychia (nail inflammation)", prevalence: "20–30%" },
          { effect: "Dry skin and mucositis", prevalence: "20–30%" },
          { effect: "Interstitial lung disease / pneumonitis", prevalence: "3–4%; fatal in <1%" },
          { effect: "QTc prolongation", prevalence: "3–5%" },
          { effect: "Cardiomyopathy (osimertinib)", prevalence: "1–3%" }
        ],
        risks: ["Dermatitis and acneiform rash (dose-dependent)", "Diarrhea", "Interstitial lung disease (rare but serious — treatment must stop)", "QTc prolongation"],
        notes: "EGFR mutations (exon 19 deletion, L858R) occur in ~15% of Western and ~40% of Asian NSCLC patients. Liquid biopsy (cell-free DNA) can detect EGFR mutations non-invasively. T790M resistance testing guides 3rd-line therapy."
      },
      {
        name: "Platinum-Based Chemotherapy (Carboplatin/Paclitaxel ± Pemetrexed)",
        category: "Second line",
        mechanism: "Platinum agents form DNA cross-links causing double-strand breaks; paclitaxel stabilizes microtubules preventing mitotic spindle disassembly; pemetrexed inhibits folate-dependent enzymes required for nucleotide synthesis.",
        whyUsed: "Chemotherapy backbone used alone when no driver mutations or high PD-L1, or combined with immunotherapy for synergistic tumor cell killing.",
        efficacy: "ECOG 4599 (carboplatin/paclitaxel/bevacizumab, n=878): OS 12.3 vs 10.3 months (p=0.003) — established as first-line for non-squamous without driver mutations. JMDB (pemetrexed/cisplatin vs gemcitabine/cisplatin, n=1,725): OS equivalent overall but pemetrexed superior in non-squamous (median OS 12.6 vs 10.9 months, p=0.03). Real-world response rates: 30–40% with platinum doublet alone; combined with immunotherapy 50–60%.",
        adverseEffects: [
          { effect: "Neutropenia / febrile neutropenia", prevalence: "40–60% any grade; 10–20% grade 3/4" },
          { effect: "Peripheral neuropathy (paclitaxel — cumulative)", prevalence: "50–70% any grade; 10–20% grade 3/4" },
          { effect: "Nausea and vomiting", prevalence: "50–70% (preventable with antiemetics)" },
          { effect: "Nephrotoxicity (cisplatin)", prevalence: "15–25%; requires aggressive IV hydration" },
          { effect: "Alopecia", prevalence: "80–100% with paclitaxel" },
          { effect: "Fatigue", prevalence: "50–70%" },
          { effect: "Anemia", prevalence: "40–60%" }
        ],
        risks: ["Bone marrow suppression (neutropenia — infection risk)", "Neuropathy (paclitaxel — can be permanent)", "Nephrotoxicity (cisplatin — requires aggressive hydration)", "Nausea and fatigue"],
        notes: "Pemetrexed is preferred for non-squamous histology; docetaxel or gemcitabine for squamous. Cisplatin is more effective but more toxic than carboplatin — performance status guides choice."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK and inhibits mTORC1 signaling, reducing tumor cell metabolic flexibility; also reduces circulating insulin and IGF-1 that can promote NSCLC growth via receptor tyrosine kinase cross-talk.",
        whyUsed: "Multiple retrospective studies in diabetic NSCLC patients show improved survival in metformin users; Phase 2 trials are combining metformin with chemotherapy and immunotherapy.",
        efficacy: "Mazzone et al. 2016 meta-analysis (9 studies, n=2,861 diabetic NSCLC): metformin users OS HR 0.83 vs non-users (p=0.04). Phase 2 (Tan et al. 2021): metformin + carboplatin/paclitaxel — DCR 73% with improved PFS vs historical controls. Randomized evidence pending: NCI/CTEP trials combining metformin with pembrolizumab in LKB1/KEAP1-mutated NSCLC ongoing.",
        adverseEffects: [
          { effect: "Diarrhea and GI upset", prevalence: "20–30%" },
          { effect: "Nausea", prevalence: "15–20%" },
          { effect: "Lactic acidosis risk (perioperatively / contrast dye)", prevalence: "<0.01% in normal renal function" },
          { effect: "Vitamin B12 depletion", prevalence: "10–20% with prolonged use" }
        ],
        risks: ["GI side effects", "Lactic acidosis risk perioperatively or with IV contrast", "Theoretical interaction with metformin and immune checkpoint pathways", "Large prospective trial data lacking"],
        notes: "Preclinical data show metformin sensitizes NSCLC to platinum chemotherapy. The LKB1-KRAS mutated NSCLC subtype may be particularly metformin-sensitive due to dependence on mTOR for growth."
      },
      {
        name: "Chloroquine / Hydroxychloroquine",
        category: "Off label",
        mechanism: "Inhibit lysosomal autophagy — a survival mechanism many cancer cells use to recycle cellular components and resist chemotherapy and radiation-induced cell death.",
        whyUsed: "Used off-label in combination with chemotherapy or EGFR inhibitors to block the autophagy escape mechanism that enables drug resistance in NSCLC.",
        efficacy: "Rangwala et al. 2014 (J Thorac Oncol, Phase 1/2, n=27 solid tumors including NSCLC): HCQ + temsirolimus — SD in 37%; autophagy inhibition confirmed by LC3-II biomarker. Mahalingam et al. 2014 (Oncotarget): HCQ + bortezomib — DCR 53%. No Phase 3 NSCLC-specific data. SWOG S0831 (HCQ + erlotinib, n=119): median PFS 3.3 vs 1.9 months HCQ arm (non-significant). Ongoing trials combining with immunotherapy.",
        adverseEffects: [
          { effect: "Nausea and GI upset", prevalence: "10–20%" },
          { effect: "QTc prolongation (additive with many chemotherapy agents)", prevalence: "5–10%" },
          { effect: "Retinal / macular toxicity (long-term use)", prevalence: "1–2% at 10 years" },
          { effect: "Skin rash", prevalence: "3–5%" },
          { effect: "Hemolysis (G6PD deficiency)", prevalence: "Rare; screen in at-risk populations" }
        ],
        risks: ["Retinal toxicity with long-term use (mandatory ophthalmology monitoring)", "QTc prolongation", "GI side effects", "Myelosuppression when combined with chemotherapy"],
        notes: "Multiple Phase 1/2 trials are ongoing combining HCQ with chemotherapy, targeted therapy, and immunotherapy in NSCLC and other cancers. Autophagy inhibition is a promising resistance-reversal strategy but clinical evidence remains Phase 2."
      }
    ]
  },
  {
    id: "prostate-cancer",
    name: "Prostate Cancer",
    treatments: [
      {
        name: "Androgen Deprivation Therapy — ADT (Leuprolide, Degarelix)",
        category: "First line",
        mechanism: "GnRH agonists (leuprolide) cause receptor downregulation suppressing LH/FSH; GnRH antagonists (degarelix) immediately block GnRH receptors — both achieve castrate testosterone levels (<50 ng/dL) that starve androgen-driven prostate cancer.",
        whyUsed: "Backbone of systemic prostate cancer treatment — produces significant PSA and tumor response in nearly all androgen-sensitive prostate cancer.",
        efficacy: "SWOG 9346 (intermittent vs continuous ADT, n=3,040): PSA ≤4 ng/mL at 7 months → non-inferior OS with intermittent ADT. STAMPEDE (ADT backbone, n=>10,000 by multiple arms): ADT alone median OS ~40–44 months in metastatic hormone-sensitive prostate cancer (mHSPC). Combination intensification strategies (ADT + docetaxel, ADT + abiraterone) show 10–20 month OS gains vs ADT alone. PSA response in >95% of androgen-sensitive patients within 3–6 months.",
        adverseEffects: [
          { effect: "Hot flashes", prevalence: "55–80%" },
          { effect: "Sexual dysfunction / libido loss", prevalence: "80–100%" },
          { effect: "Fatigue", prevalence: "40–60%" },
          { effect: "Osteoporosis / bone fractures", prevalence: "10–20% over 5 years without prophylaxis" },
          { effect: "Metabolic syndrome / weight gain", prevalence: "30–50%" },
          { effect: "Cognitive impairment (long-term ADT)", prevalence: "15–25%" },
          { effect: "Cardiovascular events", prevalence: "1.5–2× increased risk with prolonged use" }
        ],
        risks: ["Castration syndrome: hot flashes, fatigue, sexual dysfunction, osteoporosis", "Cardiovascular risk (metabolic syndrome, QTc prolongation)", "GnRH agonist flare (transient T surge — degarelix avoids this)", "Cognitive effects with long-term use"],
        notes: "Degarelix (antagonist) avoids the initial testosterone flare seen with agonists — preferred in patients with impending spinal cord compression. Bone protection (bisphosphonates/denosumab) and cardiovascular monitoring are essential with ADT."
      },
      {
        name: "Abiraterone (Zytiga) + Prednisone",
        category: "First line",
        mechanism: "Irreversibly inhibits CYP17A1, blocking androgen synthesis in the adrenal glands and within the tumor itself — achieving 'double castration' beyond what ADT alone accomplishes.",
        whyUsed: "Added to ADT for metastatic hormone-sensitive prostate cancer (LATITUDE/STAMPEDE trials) and for castration-resistant prostate cancer — improves overall survival significantly.",
        efficacy: "LATITUDE (abiraterone + ADT vs ADT, high-risk mHSPC, n=1,199): OS 53.3 vs 36.5 months (HR 0.62, p<0.001). STAMPEDE abiraterone arm (n=1,917): OS HR 0.63 — consistent with LATITUDE. COU-AA-302 (mCRPC pre-chemo, n=1,088): OS 34.7 vs 30.3 months (HR 0.81, p=0.0033). COU-AA-301 (post-docetaxel, n=1,195): OS 15.8 vs 11.2 months (HR 0.74). Generic formulation approved 2018 — cost reduced by ~80%.",
        adverseEffects: [
          { effect: "Hypertension (mineralocorticoid excess)", prevalence: "20–30%" },
          { effect: "Hypokalemia", prevalence: "15–25%" },
          { effect: "Peripheral edema / fluid retention", prevalence: "25–30%" },
          { effect: "Liver toxicity (ALT/AST elevation)", prevalence: "5–10%; monitor monthly in first year" },
          { effect: "Fatigue", prevalence: "30–40%" },
          { effect: "Cardiac events (arrhythmia, ischemia)", prevalence: "5–8%" },
          { effect: "Prednisone-related: glucose dysregulation", prevalence: "10–20%" }
        ],
        risks: ["Mineralocorticoid excess (hypertension, hypokalemia, fluid retention) — requires concurrent low-dose prednisone to suppress ACTH", "Liver toxicity", "Cardiac toxicity", "Glucocorticoid excess with prednisone"],
        notes: "The prednisone in the regimen serves a mechanistic purpose (suppressing compensatory ACTH), not just a side-effect management role. Generic abiraterone is now available at significantly reduced cost."
      },
      {
        name: "PARP Inhibitors (Olaparib, Rucaparib)",
        category: "Second line",
        mechanism: "Exploit synthetic lethality in BRCA1/2 or HRR gene-mutated prostate cancer — tumors with defective DNA repair are hypersensitive to PARP blockade, causing replication catastrophe and cell death.",
        whyUsed: "FDA-approved for metastatic castration-resistant prostate cancer (mCRPC) with BRCA1/2 or HRR alterations — ~25–30% of mCRPC patients harbor actionable mutations.",
        efficacy: "PROfound (olaparib vs enzalutamide/abiraterone, BRCA1/2 mCRPC, n=387): imaging-based PFS 7.4 vs 3.6 months (HR 0.34, p<0.001); OS 19.1 vs 14.7 months (HR 0.69). BRCA2 subgroup: ORR 46% vs 15%. TRITON-3 (rucaparib vs novel hormonal agent, n=405, BRCA1/2): rPFS 11.2 vs 6.4 months (HR 0.50). PROpel (olaparib + abiraterone first-line, n=796): rPFS 24.8 vs 16.6 months in overall population; BRCA1/2 subgroup rPFS 27.6 vs 16.4 months.",
        adverseEffects: [
          { effect: "Anemia", prevalence: "40–50% any grade; 20–30% grade 3/4" },
          { effect: "Nausea", prevalence: "45–50%" },
          { effect: "Fatigue", prevalence: "40–45%" },
          { effect: "Decreased appetite", prevalence: "20–25%" },
          { effect: "Thrombocytopenia", prevalence: "15–25%" },
          { effect: "Neutropenia", prevalence: "15–20%" },
          { effect: "MDS / AML (long-term)", prevalence: "0.7–1.5%" }
        ],
        risks: ["Anemia and thrombocytopenia", "Nausea and fatigue", "MDS/AML (rare, long-term)", "Requires germline and somatic HRR testing"],
        notes: "Comprehensive molecular profiling (somatic and germline) is now standard in mCRPC. BRCA2 mutations confer greatest olaparib benefit (PROfound trial). Germline testing also has implications for family members."
      },
      {
        name: "Statins",
        category: "Off label",
        mechanism: "Deplete mevalonate pathway intermediates (geranylgeranyl pyrophosphate, farnesyl pyrophosphate) required for Ras/Rho GTPase membrane anchoring and activation — disrupting proliferative signaling in androgen-resistant cancer cells.",
        whyUsed: "Large observational studies show statin use is associated with 20–40% reduction in prostate cancer-specific mortality; particularly studied post-diagnosis.",
        efficacy: "Gutt et al. 2010 meta-analysis (9 studies, n=57,000+): statin use associated with RR 0.74 for prostate cancer mortality. Harshman et al. 2015 (J Clin Oncol, n=3,269 docetaxel-treated mCRPC): statin users OS 26.3 vs 22.3 months (p=0.0028). Murtola 2012 Finnish registry: prostate cancer mortality HR 0.75 for statin users vs non-users. Phase 2 (fluvastatin + ADT): PSA50 response 60% — no Phase 3 data.",
        adverseEffects: [
          { effect: "Myalgia / muscle aches", prevalence: "5–10%" },
          { effect: "CK elevation (muscle damage marker)", prevalence: "3–5%" },
          { effect: "Rhabdomyolysis (rare)", prevalence: "<0.1%" },
          { effect: "Transaminase elevation", prevalence: "1–3%" },
          { effect: "Drug interactions with enzalutamide / docetaxel (CYP3A4)", prevalence: "Dose-dependent" }
        ],
        risks: ["Myopathy", "Drug interactions via CYP3A4 with common prostate cancer drugs (enzalutamide is a strong inducer)", "Hepatotoxicity (rare)", "Evidence base remains primarily observational"],
        notes: "The Health Professionals Follow-Up Study found post-diagnosis statin use associated with 36% lower risk of lethal prostate cancer. Prospective randomized trials are underway. Mechanistically, cholesterol is a precursor to testosterone — reducing cholesterol may limit intratumoral androgen synthesis."
      },
      {
        name: "Ketoconazole",
        category: "Off label",
        mechanism: "Inhibits CYP17A1 and other steroidogenic enzymes, suppressing adrenal androgen synthesis — the same mechanism as abiraterone, but less selectively and with more toxicity.",
        whyUsed: "Used off-label as a rapidly acting 'bridge' or salvage agent in rapidly progressing castration-resistant prostate cancer, particularly when newer agents are unavailable or unaffordable.",
        efficacy: "Ryan et al. 2010 (J Clin Oncol, n=57 CRPC): ketoconazole — PSA50 response rate 46% (low-dose 400 mg QD) to 45% (high-dose 400 mg TID). Median duration of PSA response ~3.5 months. Historical CRPC data (pre-abiraterone era) showed consistent but modest PSA responses in 40–50% of patients. No OS benefit demonstrated in controlled trials. Now primarily a cost-saving bridge to abiraterone.",
        adverseEffects: [
          { effect: "Hepatotoxicity (DILI)", prevalence: "5–15%; serious in ~1–2%" },
          { effect: "Adrenal insufficiency (without concurrent steroid)", prevalence: "20–30% without hydrocortisone" },
          { effect: "Nausea and GI upset", prevalence: "15–25%" },
          { effect: "QTc prolongation", prevalence: "5–10%" },
          { effect: "Gynecomastia", prevalence: "10–20%" },
          { effect: "Drug interactions (strong CYP3A4 inhibitor)", prevalence: "High — review all medications" }
        ],
        risks: ["Hepatotoxicity (significant — liver monitoring required)", "Adrenal insufficiency (requires concurrent hydrocortisone)", "Drug interactions (strong CYP3A4 inhibitor)", "QTc prolongation"],
        notes: "An antifungal repurposed as an androgen synthesis inhibitor. Now largely superseded by abiraterone and enzalutamide, but still used in resource-limited settings due to its low cost. Requires concurrent hydrocortisone to prevent adrenal insufficiency."
      }
    ]
  },
  {
    id: "melanoma",
    name: "Melanoma",
    treatments: [
      {
        name: "Checkpoint Inhibitors (Nivolumab, Pembrolizumab)",
        category: "First line",
        mechanism: "Block PD-1 on T cells, reversing tumor-induced immune exhaustion and enabling sustained anti-tumor cytotoxic activity — melanoma is highly immunogenic, making it particularly responsive.",
        whyUsed: "Anti-PD-1 monotherapy produces durable 5-year survival rates of ~40–45% in advanced melanoma — a disease that historically had <10% 1-year survival. Nivolumab + ipilimumab (dual checkpoint) reaches 52% 5-year survival.",
        efficacy: "CheckMate 067 (nivolumab + ipilimumab vs mono, n=945): 7-year OS 49% combination vs 44% nivolumab vs 26% ipilimumab — landmark durable survival. Pembrolizumab KEYNOTE-006 (n=834): 5-year OS 43.1% vs 24.4% ipilimumab. ORR: nivolumab + ipilimumab 58%, pembrolizumab 45%, nivolumab 45%. Grade 3/4 irAE rates: combination 59%, monotherapy 20–21%. CheckMate 238 (adjuvant nivolumab, n=906): 5-year RFS 50% vs 39% ipilimumab.",
        adverseEffects: [
          { effect: "Fatigue", prevalence: "30–40% (mono); 40–50% (combo)" },
          { effect: "Skin rash / pruritus", prevalence: "25–35%" },
          { effect: "Diarrhea / colitis", prevalence: "15–20% (mono); 40–45% (combo)" },
          { effect: "Hepatitis (transaminase elevation)", prevalence: "5–10% (mono); 15–20% (combo)" },
          { effect: "Thyroid dysfunction", prevalence: "10–15%" },
          { effect: "Immune-related pneumonitis", prevalence: "3–5% (mono); 7–10% (combo)" },
          { effect: "Vitiligo (positive prognostic sign)", prevalence: "10–25%; not harmful" }
        ],
        risks: ["Immune-related adverse events across any organ system", "Vitiligo (paradoxically associated with better melanoma response)", "Colitis, pneumonitis, hepatitis, endocrinopathies", "Combination carries much higher toxicity rate than monotherapy"],
        notes: "Vitiligo development on immunotherapy is a positive prognostic sign — it indicates immune activation targeting melanocytic antigens (shared between tumor and normal melanocytes)."
      },
      {
        name: "BRAF/MEK Inhibitor Combinations (Dabrafenib + Trametinib)",
        category: "First line",
        mechanism: "Dabrafenib blocks mutated BRAF V600E/K kinase; trametinib blocks downstream MEK — dual inhibition prevents compensatory ERK reactivation and dramatically reduces MAPK-pathway-driven tumor cell proliferation.",
        whyUsed: "For BRAF V600E/K mutated melanoma (~50% of cutaneous melanoma): COMBI-d/v trials showed 64% response rate and 3-year OS ~45%. Used when rapid tumor control is needed.",
        efficacy: "COMBI-d (dabrafenib + trametinib vs dabrafenib, n=423): 5-year OS 34% combination vs 23% monotherapy; 64% ORR; PFS 11.4 vs 9.3 months (HR 0.67). COMBI-v (vs vemurafenib, n=704): OS 22.3 vs 17.4 months (HR 0.69, p=0.005). Long-term COMBI-d/v pooled 5-year analysis: 34% of patients alive without progression — suggesting durable responses in a subset. Adjuvant COMBI-AD: RFS at 5 years 52% vs 36% placebo in resected stage III BRAF+ melanoma.",
        adverseEffects: [
          { effect: "Pyrexia / fever syndrome (drug fever)", prevalence: "50–60%; often requires dose interruption" },
          { effect: "Fatigue", prevalence: "40–50%" },
          { effect: "Rash", prevalence: "20–30%" },
          { effect: "Nausea and vomiting", prevalence: "30–40%" },
          { effect: "Diarrhea", prevalence: "20–30%" },
          { effect: "Cutaneous SCC / keratoacanthoma (BRAF paradox)", prevalence: "7–10% (trametinib reduces vs BRAF alone)" },
          { effect: "Left ventricular dysfunction (trametinib)", prevalence: "5–7%; LVEF monitoring required" }
        ],
        risks: ["Pyrexia (fever syndrome, often requiring dose interruption)", "Squamous cell carcinoma (paradoxical MAPK activation in normal keratinocytes)", "Photosensitivity", "Hypertension and left ventricular dysfunction"],
        notes: "BRAF V600 testing is mandatory before treatment — not effective in BRAF wild-type melanoma (where it can paradoxically accelerate growth). Consider starting immunotherapy first in stable patients for durable remission."
      },
      {
        name: "Talimogene Laherparepvec — T-VEC (Imlygic)",
        category: "Second line",
        mechanism: "Genetically modified HSV-1 injected directly into tumors: replicates within and lyses tumor cells, releasing tumor antigens, while also expressing GM-CSF to recruit dendritic cells — creating systemic (abscopal) anti-tumor immunity.",
        whyUsed: "The first FDA-approved oncolytic virus therapy — injected into accessible melanoma lesions to treat both injected and distant lesions through immune priming.",
        efficacy: "OPTiM trial (2015, JCO, n=436): T-VEC vs GM-CSF — durable response rate (DRR) 16.3% vs 2.1% (p<0.001); overall response rate 26.4% vs 5.7%. Median OS 23.3 vs 18.9 months (HR 0.79; p=0.051 — non-significant). Stage IIIB/C patients: OS 33.4 vs 21.5 months. T-VEC + pembrolizumab Phase 1b/2 (MASTERKEY-265, n=36): ORR 62%, CR 33% — significantly higher than either agent alone historically.",
        adverseEffects: [
          { effect: "Flu-like symptoms (fever, chills, fatigue) post-injection", prevalence: "40–50%" },
          { effect: "Injection site pain and inflammation", prevalence: "30–40%" },
          { effect: "Cellulitis at injection site", prevalence: "5–10%" },
          { effect: "HSV shedding risk (biohazard handling)", prevalence: "Requires healthcare worker precautions" },
          { effect: "Nausea", prevalence: "15–20%" },
          { effect: "Oral herpes / herpetic lesions", prevalence: "2–5%" }
        ],
        risks: ["Flu-like symptoms", "Cellulitis at injection site", "Herpes infection risk (must be handled as biohazard)", "Less effective for visceral metastases", "Limited benefit as monotherapy in advanced disease"],
        notes: "Response in non-injected lesions (abscopal effect) demonstrates systemic immune activation. Being studied in combination with checkpoint inhibitors to prime the immune response."
      },
      {
        name: "Propranolol",
        category: "Off label",
        mechanism: "Blocks beta-adrenergic receptors on melanoma cells, reducing cAMP-driven VEGF production, tumor angiogenesis, and the stress-hormone (catecholamine) axis that promotes metastatic behavior and immune evasion.",
        whyUsed: "Multiple retrospective studies and one prospective trial show improved melanoma outcomes in propranolol users; mechanistically targets the adrenergic signaling that promotes invasiveness and immunosuppression.",
        efficacy: "De Giorgi et al. 2011 (Ann Oncol, n=121 stage III melanoma): beta-blocker use associated with improved 5-year OS 65% vs 53% (HR 0.79). Lemeshow 2011 multi-cancer cohort: melanoma HR 0.87 for melanoma-specific mortality in beta-blocker users. MELA-BRADY prospective Phase 2 trial (propranolol + pembrolizumab, n=30): ORR 50%, with biomarker evidence of reduced immune evasion — results encouraging. Observational data consistent across multiple cohorts.",
        adverseEffects: [
          { effect: "Fatigue / exercise intolerance", prevalence: "10–15%" },
          { effect: "Bradycardia (heart rate <60 bpm)", prevalence: "5–10%" },
          { effect: "Hypotension", prevalence: "3–8%" },
          { effect: "Cold extremities", prevalence: "5–8%" },
          { effect: "Bronchospasm (asthma patients)", prevalence: "Contraindicated with reactive airway disease" },
          { effect: "Masking hypoglycemia symptoms", prevalence: "Relevant in diabetics on insulin" }
        ],
        risks: ["Bradycardia and hypotension", "Bronchospasm (contraindicated in asthma)", "May mask hypoglycemia", "Fatigue and cold extremities"],
        notes: "A 2020 prospective study (Kokolus et al.) and the MELA-BRADY trial are investigating propranolol in melanoma. Particularly interesting for its access — cheap, widely available, and well-tolerated. Also being studied in other cancers (ovarian, breast, angiosarcoma)."
      },
      {
        name: "Itraconazole",
        category: "Off label",
        mechanism: "Beyond antifungal activity, itraconazole inhibits VEGFR2 angiogenesis, Hedgehog signaling, mTOR, and mitochondrial respiration in cancer cells through mechanisms unrelated to its antifungal target.",
        whyUsed: "Repurposed off-label in multiple solid tumors — Phase 2 data suggest anti-tumor activity as monotherapy or in combination; particularly appealing as it targets angiogenesis without the toxicity of approved anti-VEGF agents.",
        efficacy: "Kim et al. 2014 (Oncotarget, basal cell carcinoma and melanoma Phase 2, n=29 BCC): itraconazole reduced tumor area 24% and proliferation 45% vs placebo. Chong et al. 2014 (JCO, NSCLC Phase 2, n=23): combined with pemetrexed — SD in 5/8 patients. Melanoma data limited to pharmacokinetic and biomarker studies; tumor reduction observed but no randomized melanoma-specific trial completed.",
        adverseEffects: [
          { effect: "Nausea and GI upset", prevalence: "10–15%" },
          { effect: "Hepatotoxicity (transaminase elevation)", prevalence: "5–10%" },
          { effect: "QTc prolongation", prevalence: "3–8% at cancer-relevant doses" },
          { effect: "Heart failure / edema (negative inotrope)", prevalence: "2–5%; avoid in CHF" },
          { effect: "Drug interactions (CYP3A4 inhibitor — raises levels of many drugs)", prevalence: "High — comprehensive drug review required" }
        ],
        risks: ["Hepatotoxicity", "QTc prolongation", "Drug interactions (strong CYP3A4 inhibitor — dangerous with many oncology drugs)", "Heart failure risk"],
        notes: "Originally discovered as an anti-cancer agent when researchers noticed melanoma patients on itraconazole for fungal infections had better outcomes. The FDA has granted Fast Track designation for itraconazole in some cancer indications."
      }
    ]
  },
  {
    id: "colorectal-cancer",
    name: "Colorectal Cancer",
    treatments: [
      {
        name: "FOLFOX / FOLFIRI + Bevacizumab or Cetuximab",
        category: "First line",
        mechanism: "FOLFOX (5-FU + leucovorin + oxaliplatin) and FOLFIRI (5-FU + leucovorin + irinotecan) damage DNA during replication; bevacizumab (anti-VEGF) starves tumors by blocking angiogenesis; cetuximab (anti-EGFR) blocks growth signaling in RAS wild-type tumors.",
        whyUsed: "Standard chemotherapy backbone for metastatic CRC; bevacizumab extends PFS in all RAS patients; cetuximab is limited to RAS/BRAF wild-type, left-sided tumors for maximal benefit.",
        efficacy: "FOLFOX4 vs LV5FU2 (de Gramont, n=420 stage III adjuvant): 3-year DFS 78% vs 73% (HR 0.77, p=0.002). TREE-1/2 (FOLFOX + bevacizumab, mCRC): ORR 52%, median OS 26 months. CRYSTAL (FOLFIRI + cetuximab vs FOLFIRI, RAS WT, n=600): OS 23.5 vs 20.0 months (HR 0.80, p=0.009), ORR 57% vs 40%. FIRE-3 (FOLFIRI + cetuximab vs bevacizumab, RAS WT): OS 25.0 vs 22.0 months — cetuximab superior in left-sided RAS WT mCRC. BEACON (encorafenib + cetuximab, BRAF V600E, n=665): OS 9.0 vs 5.4 months vs irinotecan-based.",
        adverseEffects: [
          { effect: "Peripheral neuropathy (oxaliplatin, cumulative)", prevalence: "70–90% any; 15–20% grade 3/4" },
          { effect: "Diarrhea (irinotecan — early and late forms)", prevalence: "50–70% any; 20–30% grade 3/4" },
          { effect: "Neutropenia / febrile neutropenia", prevalence: "40–60% any; 10–20% grade 3/4" },
          { effect: "Hypertension (bevacizumab)", prevalence: "25–35%" },
          { effect: "Acneiform rash (cetuximab — predicts response)", prevalence: "70–80%; grade 3 in 15%" },
          { effect: "GI perforation (bevacizumab)", prevalence: "0.3–3%" },
          { effect: "Thromboembolic events (bevacizumab)", prevalence: "5–8%" }
        ],
        risks: ["Oxaliplatin: cumulative peripheral neuropathy (often dose-limiting)", "Irinotecan: severe diarrhea and neutropenia", "Bevacizumab: hypertension, wound healing impairment, rare GI perforation", "Cetuximab: acneiform rash (predicts response)"],
        notes: "RAS and BRAF testing is mandatory before adding anti-EGFR therapy. BRAF V600E mutated CRC is a poor prognostic group — requires BRAF inhibitor combinations (encorafenib + cetuximab)."
      },
      {
        name: "Checkpoint Inhibitors (Pembrolizumab) for MSI-H / dMMR",
        category: "First line",
        mechanism: "MSI-High tumors have defective mismatch repair, producing thousands of neoantigens recognized by T cells — making them exquisitely sensitive to PD-1 checkpoint blockade.",
        whyUsed: "Pembrolizumab is first-line for MSI-H/dMMR metastatic CRC (KEYNOTE-177 trial) — produces response rates >45% with 2× longer PFS than chemotherapy in this biomarker-selected population.",
        efficacy: "KEYNOTE-177 (pembrolizumab vs chemo first-line, MSI-H mCRC, n=307): PFS 16.5 vs 8.2 months (HR 0.60, p=0.0002); ORR 45% vs 33%. OS not significantly different (trend favoring pembrolizumab). 36-month PFS 34% pembrolizumab vs 19% chemotherapy. CheckMate 142 (nivolumab + ipilimumab, MSI-H mCRC, n=119): ORR 55%, 2-year OS 74% — exceptional in a biomarker-selected population. Complete responders may achieve functional cure.",
        adverseEffects: [
          { effect: "Fatigue", prevalence: "25–35%" },
          { effect: "Diarrhea / immune colitis", prevalence: "15–20%" },
          { effect: "Nausea", prevalence: "15–20%" },
          { effect: "Thyroid dysfunction", prevalence: "10–15%" },
          { effect: "Rash", prevalence: "15–25%" },
          { effect: "Immune-related pneumonitis", prevalence: "3–5%" },
          { effect: "Hyperprogression (subset of patients)", prevalence: "5–15%" }
        ],
        risks: ["Immune-related adverse events (as with all checkpoint inhibitors)", "Only effective in ~15% of CRC (MSI-H tumors)", "Hyperprogression in some patients", "Expensive"],
        notes: "MSI/MMR testing is now standard of care for all colorectal cancers at diagnosis — not just metastatic. Lynch syndrome (hereditary MMR deficiency) underlies many dMMR tumors and has implications for genetic counseling and family screening."
      },
      {
        name: "Regorafenib / TAS-102",
        category: "Second line",
        mechanism: "Regorafenib is a multi-kinase inhibitor (VEGFR, RAF, RET, Kit) blocking tumor angiogenesis and stroma; TAS-102 (trifluridine + tipiracil) is a thymidine analogue that incorporates into DNA causing strand breaks resistant to repair.",
        whyUsed: "Used after failure of first- and second-line therapies — each produces modest but significant overall survival benefits (CORRECT and RECOURSE trials).",
        efficacy: "CORRECT (regorafenib, n=760, ≥2 prior lines): OS 6.4 vs 5.0 months (HR 0.77, p=0.0052). RECOURSE (TAS-102, n=800): OS 7.1 vs 5.3 months (HR 0.68, p<0.001); DCR 44% vs 16%. FRESCO-2 (fruquintinib, n=691): OS 7.4 vs 4.8 months (HR 0.66, p<0.001) — similar magnitude to regorafenib with cleaner tolerability. All three agents approved in third-line+ mCRC — survival benefits modest but consistent.",
        adverseEffects: [
          { effect: "Hand-foot skin reaction (regorafenib)", prevalence: "45–50%; grade 3 in 15–17%" },
          { effect: "Fatigue (regorafenib)", prevalence: "35–45%" },
          { effect: "Hypertension (regorafenib)", prevalence: "25–30%" },
          { effect: "Hepatotoxicity (regorafenib)", prevalence: "10–15%; monthly LFT monitoring" },
          { effect: "Neutropenia (TAS-102)", prevalence: "38%; grade 3/4 in 38%" },
          { effect: "Nausea (TAS-102)", prevalence: "40–48%" },
          { effect: "Anemia (TAS-102)", prevalence: "77%; grade 3/4 in 18%" }
        ],
        risks: ["Regorafenib: hand-foot skin reaction (dose-limiting), fatigue, hepatotoxicity, hypertension", "TAS-102: neutropenia, nausea", "Both: generally palliative intent", "Modest response rates"],
        notes: "Fruquintinib (Fruzaqla) recently FDA-approved as a third targeted agent in this space with cleaner tolerability. Regorafenib dose optimization (starting lower and escalating) significantly improves tolerability."
      },
      {
        name: "Aspirin",
        category: "Off label",
        mechanism: "Inhibits COX-2 (overexpressed in CRC), reducing prostaglandin E2 that promotes tumor cell proliferation, angiogenesis, and immune evasion; also activates apoptotic pathways in colorectal epithelium.",
        whyUsed: "Adjuvant low-dose aspirin significantly reduces CRC recurrence and mortality in patients with PIK3CA-mutated tumors (ASCOLT, ASPIRIN trials); also reduces colorectal adenoma recurrence.",
        efficacy: "Liao et al. 2012 (NEJM, n=964 stage I–III CRC with molecular profiling): post-diagnosis aspirin — CRC-specific survival HR 0.54 in PIK3CA mutated tumors; no benefit in PIK3CA wild-type. Burn et al. 2011 CAPP2 (Lynch syndrome, n=861): aspirin 600 mg/day — CRC incidence reduction HR 0.63 at 10-year follow-up (p=0.008). Meta-analysis (Rothwell 2011, Lancet, n=14,033 polyp RCTs): CRC risk RRR 24% after ≥5 years. ASPIRIN (adjuvant, n=452): improvement in DFS in high-risk stage II/III — HR 0.84 for DFS.",
        adverseEffects: [
          { effect: "GI bleeding / ulcers", prevalence: "1–3% per year; 2–3× vs placebo" },
          { effect: "Dyspepsia / GI discomfort", prevalence: "10–15%" },
          { effect: "Hemorrhagic stroke", prevalence: "0.03–0.1% per year excess" },
          { effect: "Intracranial bleeding (elderly)", prevalence: "0.1–0.2% per year" },
          { effect: "Tinnitus (at higher doses)", prevalence: "Uncommon at 81 mg" }
        ],
        risks: ["GI bleeding and ulcers", "Hemorrhagic stroke risk", "Contraindicated with anticoagulants", "Benefit varies significantly by molecular subtype"],
        notes: "PIK3CA mutation testing may identify patients most likely to benefit (activated PI3K signaling is suppressed by aspirin via prostaglandin inhibition). Daily low-dose aspirin (81 mg) is the studied dose. The US Preventive Services Task Force recommends aspirin for CRC prevention in specific age groups."
      },
      {
        name: "Cimetidine",
        category: "Off label",
        mechanism: "Beyond H2 receptor blockade, cimetidine inhibits ICAM-1 on blood vessel endothelium, blocking circulating tumor cell adhesion and metastatic seeding; also stimulates immune cell activity against tumor cells.",
        whyUsed: "Multiple randomized trials show improved CRC survival in patients taking perioperative cimetidine — a strikingly consistent finding for a drug whose primary use is treating acid reflux.",
        efficacy: "Hayashi et al. 1990 (Lancet, n=64 CRC surgery): cimetidine 800 mg/day perioperatively — 10-year survival 84% vs 50% control (p<0.01). Matsumoto et al. 2002 (Br J Cancer, n=66 stage II/III CRC): 10-year survival 84.6% cimetidine vs 49.8% control (p=0.006). Richardson et al. 2021 (EClinicalMedicine, meta-analysis, 8 RCTs): HR for 3-year OS 0.59 (95% CI 0.44–0.79) — consistent survival benefit. Anti-adhesion mechanism most relevant during surgical tumor cell shedding.",
        adverseEffects: [
          { effect: "Gynecomastia (anti-androgenic effect, long-term)", prevalence: "2–5% with chronic use" },
          { effect: "Drug interactions (CYP1A2/CYP2C19/CYP3A4 inhibition)", prevalence: "Common — review all medications" },
          { effect: "Mental status confusion (elderly, high dose)", prevalence: "1–3% in elderly patients" },
          { effect: "Headache", prevalence: "2–4%" },
          { effect: "Diarrhea", prevalence: "1–3%" }
        ],
        risks: ["Gynecomastia with long-term use", "Drug interactions (inhibits CYP1A2, CYP2C19, CYP3A4)", "Mental status changes in elderly", "Available OTC — may be used without clinician awareness"],
        notes: "Japanese and British RCTs from the 1990s-2000s showed significantly improved 10-year survival in stage II/III CRC with perioperative cimetidine. The anti-adhesion mechanism is particularly relevant at the time of surgery when tumor cells are dislodged. Largely underutilized and underinvestigated."
      }
    ]
  },
  {
    id: "multiple-myeloma",
    name: "Multiple Myeloma",
    treatments: [
      {
        name: "VRd — Bortezomib + Lenalidomide + Dexamethasone",
        category: "First line",
        mechanism: "Bortezomib blocks the 26S proteasome, causing accumulation of pro-apoptotic proteins in myeloma cells; lenalidomide (IMiD) binds cereblon to degrade IKZF1/3 transcription factors critical for myeloma survival; dexamethasone enhances both mechanisms.",
        whyUsed: "The global standard first-line regimen for newly diagnosed myeloma — SWOG S0777 trial established VRd superiority over Rd alone, and it is now combined with daratumumab as DaraVRd for the highest-risk patients.",
        efficacy: "SWOG S0777 (VRd vs Rd, n=525 transplant-ineligible): PFS 43 vs 30 months (HR 0.712, p=0.0018); OS 75 vs 64 months (HR 0.709, p=0.025). IFM 2009 (VRd + ASCT vs VRd alone, n=700): 4-year PFS 50% vs 36% in transplant arm — ASCT still extends PFS. MAIA (DaraRd, n=737 transplant-ineligible): PFS unreached vs 34.4 months — DaraVRd likely the new standard. ORR VRd: ~82–93% in registration studies.",
        adverseEffects: [
          { effect: "Peripheral neuropathy (bortezomib — reduced with SC route)", prevalence: "30–40% IV; 15–20% SC" },
          { effect: "Thrombocytopenia", prevalence: "40–50%" },
          { effect: "Neutropenia", prevalence: "30–40%" },
          { effect: "VZV reactivation (bortezomib)", prevalence: "13% without prophylaxis; <3% with acyclovir" },
          { effect: "DVT / PE (lenalidomide)", prevalence: "5–10% without anticoagulation prophylaxis" },
          { effect: "Dexamethasone: hyperglycemia", prevalence: "20–30%" },
          { effect: "Fatigue", prevalence: "40–50%" }
        ],
        risks: ["Bortezomib: peripheral neuropathy (use subcutaneous route to minimize)", "Lenalidomide: bone marrow suppression, DVT/PE risk (requires aspirin or anticoagulation prophylaxis)", "Dexamethasone: hyperglycemia, infections, mood changes", "VZV reactivation — routine antiviral prophylaxis with acyclovir required"],
        notes: "Autologous stem cell transplant following VRd induction remains standard for transplant-eligible patients. Herpes zoster prophylaxis is mandatory with bortezomib. Subcutaneous bortezomib dramatically reduces neuropathy rates."
      },
      {
        name: "Daratumumab-Based Regimens (DaraVRd, DaraRd)",
        category: "First line",
        mechanism: "Daratumumab (anti-CD38 monoclonal antibody) kills myeloma cells via ADCC, CDC, and ADCP mechanisms, and uniquely depletes CD38+ regulatory immune cells, potentially enhancing anti-myeloma immunity.",
        whyUsed: "CASSIOPEIA and GRIFFIN trials established DaraVRd superiority over VRd; daratumumab quadruplet therapy is becoming the new standard for fit transplant-eligible patients.",
        efficacy: "CASSIOPEIA (DaraVTd vs VTd, n=1,085 transplant-eligible): sCR (stringent complete response) 29% vs 20% (p<0.0001); PFS at 4 years 65% vs 57% (HR 0.72). GRIFFIN (DaraVRd vs VRd, n=207): MRD negativity 62% vs 27% (p<0.0001). MAIA (DaraRd vs Rd, n=737 transplant-ineligible): PFS unreached vs 34.4 months (HR 0.53, p<0.0001); 5-year OS 66% vs 53%. PERSEUS (DaraVRd + ASCT): PFS significantly improved vs VRd — establishing DaraVRd as the new transplant-eligible standard.",
        adverseEffects: [
          { effect: "Infusion-related reactions (first infusion)", prevalence: "40–50%; grade 3/4 in 5%" },
          { effect: "Neutropenia", prevalence: "50–60%" },
          { effect: "Thrombocytopenia", prevalence: "40–50%" },
          { effect: "Upper respiratory infections", prevalence: "25–35%" },
          { effect: "Pneumonia (opportunistic)", prevalence: "5–10%" },
          { effect: "Blood bank interference (false panagglutination)", prevalence: "100% — patient must carry wallet card" }
        ],
        risks: ["Infusion-related reactions (first infusion — requires pre-medication)", "Interferes with blood bank cross-matching (Coombs test — requires notification of blood bank)", "Infections (particularly URTIs)", "Neutropenia"],
        notes: "Daratumumab coating on red blood cells causes false panagglutination in blood banking — patients must carry a daratumumab wallet card and blood bank must be alerted before any transfusion."
      },
      {
        name: "CAR-T Cell Therapy (Ciltacabtagene Autoleucel, Idecabtagene Vicleucel)",
        category: "Second line",
        mechanism: "Patient T cells are extracted, engineered ex vivo to express a chimeric antigen receptor targeting BCMA (B-cell maturation antigen) on myeloma cells, then reinfused to provide a living, self-amplifying anti-tumor drug.",
        whyUsed: "CARTITUDE-1 and KarMMa trials showed ~98% response rates in heavily pretreated myeloma — unprecedented in a disease where patients typically cycle through multiple lines of therapy.",
        efficacy: "CARTITUDE-1 (cilta-cel, n=97, ≥3 prior lines): ORR 98%, sCR 78% — unprecedented depth of response in RRMM. 27-month PFS 55%; median PFS not reached at 18 months. KarMMa (ide-cel, n=128): ORR 73%, CR 33%, median PFS 8.8 months. CARTITUDE-4 (cilta-cel vs SoC in 1–3 prior lines, n=419): PFS HR 0.26 — dramatically superior; FDA-approved earlier line indication in 2024. CARTITUDE-4 demonstrates benefit persists in earlier-line setting.",
        adverseEffects: [
          { effect: "Cytokine release syndrome (CRS)", prevalence: "95% any grade; grade 3/4 in 4–5%" },
          { effect: "ICANS (neurotoxicity — movement disorder, encephalopathy)", prevalence: "17–21%; mostly grade 1/2; Parkinsonism seen with cilta-cel" },
          { effect: "Prolonged neutropenia / infection risk", prevalence: "50–60%; median time to recovery 3–5 months" },
          { effect: "Hypogammaglobulinemia / B-cell aplasia", prevalence: "Long-lasting; requires IVIG support" },
          { effect: "Manufacturing failure (T-cells cannot be engineered)", prevalence: "1–3%" },
          { effect: "Delayed neurotoxicity / movement disorders (cilta-cel)", prevalence: "5–10% at later time points" }
        ],
        risks: ["Cytokine release syndrome (CRS) — fever, hypotension, hypoxia; requires ICU monitoring in first weeks", "Immune effector cell-associated neurotoxicity (ICANS)", "Prolonged cytopenias", "Manufacturing failure and 4–6 week manufacturing delay"],
        notes: "Cilta-cel (Carvykti) showed longest duration of responses. The field is rapidly moving CAR-T earlier in the treatment sequence. Manufacturing delays and limited manufacturing capacity remain practical challenges."
      },
      {
        name: "Thalidomide",
        category: "Off label",
        mechanism: "The original IMiD — binds cereblon to degrade IKZF1/3, inhibits NF-κB, reduces TNF-α production, and has anti-angiogenic effects — producing direct anti-myeloma and immunomodulatory effects.",
        whyUsed: "Largely replaced by lenalidomide and pomalidomide in high-income settings, but still used off-label in combination regimens in resource-limited settings due to its lower cost.",
        efficacy: "Barlogie 1999 (NEJM, original discovery): thalidomide ORR 32% in heavily pretreated RRMM — landmark finding that launched IMiD drug class. IFM 99-06 (MPT vs MP, n=447 elderly): ORR 76% vs 35%; PFS 27.5 vs 17.8 months. Meta-analysis (Morgan et al. 2012, Cochrane): thalidomide-based regimens OS HR 0.80 vs alkylator-based in NDMM. WHO Essential Medicines List status supports continued global use in resource-limited settings.",
        adverseEffects: [
          { effect: "Peripheral neuropathy (dose-limiting, potentially irreversible)", prevalence: "70–80% with prolonged use; grade 3 in 15–20%" },
          { effect: "Somnolence / sedation", prevalence: "40–50%" },
          { effect: "Constipation", prevalence: "30–40%" },
          { effect: "DVT / PE (especially with dexamethasone)", prevalence: "10–15% without prophylaxis" },
          { effect: "Rash", prevalence: "10–15%" },
          { effect: "Teratogenicity (catastrophic — phocomelia)", prevalence: "~100% first trimester exposure" }
        ],
        risks: ["Peripheral neuropathy (dose-limiting and potentially permanent — the key reason it was superseded)", "Severe teratogenicity (mandatory STEPS REMS program)", "DVT/PE risk", "Somnolence and constipation"],
        notes: "Thalidomide's anti-myeloma activity (discovered in 1999 by Barlogie et al.) launched the entire IMiD drug class. Despite being superseded by safer analogs in resource-replete settings, it remains listed on the WHO Essential Medicines List for myeloma."
      },
      {
        name: "Panobinostat (Farydak) + Bortezomib + Dexamethasone",
        category: "Off label",
        mechanism: "HDAC inhibitor that induces histone acetylation, reversing epigenetic silencing of tumor suppressor genes; synergizes with proteasome inhibitors by overwhelming the aggresome pathway that myeloma cells use as a proteasome bypass mechanism.",
        whyUsed: "FDA-approved for myeloma after ≥2 prior lines, but rarely used due to toxicity; the aggresome-proteasome dual blockade is mechanistically compelling and may be revisited with better-tolerated next-generation HDAC inhibitors.",
        efficacy: "PANORAMA-1 (panobinostat + bortezomib + dex vs placebo + BortDex, n=768, ≥2 prior lines): PFS 12.0 vs 8.1 months (HR 0.63, p<0.0001); ORR 61% vs 55%; no OS benefit demonstrated. Greatest PFS gain seen in patients with prior bortezomib + IMiD exposure: 12.5 vs 5.8 months. Limited real-world use — toxicity profile overshadows modest PFS gain in the novel agent era.",
        adverseEffects: [
          { effect: "Diarrhea (severe, dose-limiting)", prevalence: "68% any; 25–26% grade 3/4" },
          { effect: "Thrombocytopenia", prevalence: "65–68%; grade 3/4 in 64%" },
          { effect: "Fatigue", prevalence: "60%" },
          { effect: "Nausea and vomiting", prevalence: "35–40%" },
          { effect: "QTc prolongation / arrhythmia", prevalence: "12% — ECG monitoring required" },
          { effect: "Infections (sepsis)", prevalence: "14%; grade 3/4 in 18%" }
        ],
        risks: ["Severe diarrhea (dose-limiting, often requiring treatment discontinuation)", "Cardiac arrhythmias (QTc prolongation)", "Thrombocytopenia", "Limited use in practice due to toxicity profile"],
        notes: "The concept of dual proteasome/aggresome inhibition is scientifically validated but panobinostat's toxicity has limited clinical uptake. Next-generation selective HDAC6 inhibitors (ricolinostat, citarinostat) are being studied with better tolerability."
      }
    ]
  },
  {
    id: "ovarian-cancer",
    name: "Ovarian Cancer",
    treatments: [
      {
        name: "Carboplatin + Paclitaxel",
        category: "First line",
        mechanism: "Carboplatin forms intrastrand DNA crosslinks that stall replication forks; paclitaxel stabilizes microtubules, preventing mitotic spindle disassembly and causing mitotic arrest — both agents exploit the proliferative vulnerability of ovarian cancer cells.",
        whyUsed: "Standard of care for 30+ years — produces initial response rates of ~80% in advanced ovarian cancer. Combined with bevacizumab in high-risk disease.",
        efficacy: "GOG-111 (paclitaxel + cisplatin vs cyclophosphamide + cisplatin, n=386): OS 38 vs 24 months (p<0.001) — established taxane backbone. ICON3 (carboplatin alone vs carbo/paclitaxel, n=2,074): equivalent OS — carboplatin alone non-inferior but paclitaxel improves PFS. AGO-OVAR 7 (carbo/paclitaxel ± gemcitabine, n=1,742): ORR 76% with standard doublet. Standard carbo/paclitaxel produces CR in 70–80% of stage III/IV patients; however, 70–80% ultimately relapse within 5 years — driving PARP inhibitor maintenance development.",
        adverseEffects: [
          { effect: "Peripheral neuropathy (paclitaxel — cumulative)", prevalence: "60–70% any; 10–20% grade 3/4" },
          { effect: "Neutropenia / febrile neutropenia", prevalence: "50–70% any; 20–30% grade 3/4" },
          { effect: "Alopecia", prevalence: "~100% with paclitaxel" },
          { effect: "Nausea and vomiting", prevalence: "50–70% (antiemetic prophylaxis required)" },
          { effect: "Carboplatin hypersensitivity (increases with repeat cycles)", prevalence: "1–5% first exposure; 10–20% by 7th cycle" },
          { effect: "Anemia", prevalence: "50–60%" },
          { effect: "Fatigue", prevalence: "70–80%" }
        ],
        risks: ["Myelosuppression (neutropenia — infection risk, dose-limiting)", "Paclitaxel neuropathy (often cumulative and long-lasting)", "Carboplatin hypersensitivity (increases with each cycle)", "Alopecia"],
        notes: "IP (intraperitoneal) chemotherapy — delivering carboplatin/paclitaxel directly into the peritoneal cavity — showed superiority in GOG-172, but toxicity has limited uptake vs. IV administration."
      },
      {
        name: "PARP Inhibitors (Olaparib, Niraparib, Rucaparib) — Maintenance",
        category: "First line",
        mechanism: "Exploit defective homologous recombination in BRCA-mutated and HRD+ tumors — in the absence of functional HRR, PARP inhibition leads to replication fork collapse and tumor cell death through synthetic lethality.",
        whyUsed: "SOLO1 trial: olaparib maintenance after platinum response in BRCA-mutated ovarian cancer — 5-year PFS 48% vs. 21% placebo. PRIMA trial: niraparib benefits HRD+ and all-comers.",
        efficacy: "SOLO1 (olaparib maintenance, gBRCA-mutated, n=391): PFS 56 vs 13.8 months (HR 0.33, p<0.001); 7-year follow-up: 45.3% vs 20.6% alive without progression — transformative. PRIMA (niraparib, all-comers first-line maintenance, n=733): PFS 13.8 vs 8.2 months overall (HR 0.62); HRD+ 21.9 vs 10.4 months (HR 0.43). PAOLA-1 (olaparib + bevacizumab, n=806): HRD+ subgroup PFS 37.2 vs 17.7 months (HR 0.33) — highest efficacy in BRCA/HRD-selected patients.",
        adverseEffects: [
          { effect: "Anemia", prevalence: "35–50% any; 20–30% grade 3/4 (niraparib highest)" },
          { effect: "Nausea", prevalence: "50–70%" },
          { effect: "Fatigue", prevalence: "45–60%" },
          { effect: "Thrombocytopenia (niraparib)", prevalence: "28–40%; grade 3/4 in 9–34%" },
          { effect: "Neutropenia", prevalence: "20–30%" },
          { effect: "MDS / AML (long-term)", prevalence: "1.5–3% with prolonged use" },
          { effect: "Diarrhea or constipation", prevalence: "15–25%" }
        ],
        risks: ["Anemia and thrombocytopenia (niraparib has highest hematologic toxicity)", "Nausea and fatigue", "MDS/AML with long-term use (2–3%)", "Requires BRCA/HRD testing"],
        notes: "Germline and somatic BRCA1/2 testing is now standard for all ovarian cancer patients at diagnosis — not just metastatic. HRD testing (Myriad myChoice or Foundation One) identifies the broader BRCA-like population beyond BRCA mutation carriers."
      },
      {
        name: "Bevacizumab (Avastin) — Maintenance",
        category: "Second line",
        mechanism: "Anti-VEGF monoclonal antibody that blocks tumor angiogenesis, depriving rapidly dividing ovarian cancer cells of new blood vessel growth required for progression.",
        whyUsed: "Added to first-line carboplatin/paclitaxel and continued as maintenance in high-risk Stage III/IV disease — GOG-0218 and ICON7 trials showed improved PFS.",
        efficacy: "GOG-0218 (bevacizumab + carbo/paclitaxel → maintenance, n=1,873 stage III/IV): PFS 14.1 vs 10.3 months (HR 0.72, p<0.001); no OS benefit in intent-to-treat but high-risk subgroup (Stage IV/bulky residual) showed OS benefit. ICON7 (bevacizumab, n=1,528): PFS 19.9 vs 16.9 months (HR 0.81, p=0.002); OS improvement only in highest-risk patients (HR 0.64). AURELIA (bev + chemo vs chemo alone, platinum-resistant, n=361): PFS 6.7 vs 3.4 months (HR 0.48) — largest relative benefit in platinum-resistant setting.",
        adverseEffects: [
          { effect: "Hypertension (often requiring new antihypertensives)", prevalence: "25–35%" },
          { effect: "Proteinuria", prevalence: "15–25%; grade 3/4 in 2–3%" },
          { effect: "GI perforation (ovarian cancer patients at elevated risk)", prevalence: "1–3%" },
          { effect: "Wound healing impairment (hold 28 days peri-surgery)", prevalence: "Clinically significant if not held" },
          { effect: "Fistula formation (GI or genitourinary)", prevalence: "1–2%" },
          { effect: "Thromboembolic events", prevalence: "5–8%" }
        ],
        risks: ["Hypertension (often requires antihypertensive initiation)", "Proteinuria", "GI perforation (ovarian cancer patients at higher baseline risk due to carcinomatosis)", "Impaired wound healing"],
        notes: "Bevacizumab and PARP inhibitors can be combined (PAOLA-1 trial) — olaparib + bevacizumab maintenance shows improved PFS particularly in BRCA-mutated and HRD+ tumors."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Inhibits mTOR/PI3K signaling via AMPK activation, reducing platinum resistance mechanisms; also reduces hyperinsulinemia that can promote ovarian cancer cell proliferation via IGF-1R.",
        whyUsed: "Multiple observational studies show improved ovarian cancer survival in diabetic patients on metformin; Phase 2 trials are testing it in combination with platinum-based chemotherapy.",
        efficacy: "Kumar et al. 2013 (Gynecol Oncol, n=66 diabetic ovarian cancer): metformin users OS 48.9 vs 29.2 months (HR 0.43, p<0.05). Romero et al. 2012 (BMC Cancer, meta-analysis): metformin associated with 34% reduced ovarian cancer mortality in diabetics. MITO 24 Phase 2 (ongoing, metformin + platinum-doublet vs platinum alone): primary endpoint PFS; interim data suggest improved PFS with metformin. In vitro: metformin resensitizes cisplatin-resistant ovarian cancer cell lines — clinical relevance under active investigation.",
        adverseEffects: [
          { effect: "Diarrhea and GI upset", prevalence: "20–30%" },
          { effect: "Nausea", prevalence: "15–20%" },
          { effect: "Lactic acidosis (perioperative or IV contrast risk)", prevalence: "<0.01% in normal renal function" },
          { effect: "Vitamin B12 depletion (long-term)", prevalence: "10–20%" }
        ],
        risks: ["GI side effects", "Hold perioperatively and with IV contrast", "Lactic acidosis risk in renally impaired", "Prospective trial data in non-diabetic ovarian cancer patients still pending"],
        notes: "Ovarian cancer cells in ascites frequently exhibit activated PI3K/mTOR and insulin resistance pathways — mechanistically supporting metformin's relevance. The MITO 24 trial is prospectively studying metformin in ovarian cancer."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses, blocks opioid growth factor receptors (OGFr) on tumor cells, reducing OGF-mediated autocrine proliferative signaling; additionally reduces microglial/myeloid-derived immune suppression in the tumor microenvironment.",
        whyUsed: "Preclinical ovarian cancer studies show 35–50% tumor growth inhibition; used off-label for symptom management (fatigue, pain) and as a potential anti-tumor adjunct in patients receiving standard treatment.",
        efficacy: "Zagon & McLaughlin 2015 (Exp Biol Med, preclinical ovarian cancer xenograft): LDN 0.1 mg/kg reduced ovarian tumor growth 50% vs controls. Berkson et al. 2009 (Integr Cancer Ther, case series): 3 patients with advanced ovarian cancer on LDN + alpha-lipoic acid showed tumor regression or stabilization. No Phase 3 data; Phase 2 trial (NCT04867109, LDN + standard maintenance, ovarian cancer) ongoing. Quality of life improvements documented consistently in observational studies across cancer types.",
        adverseEffects: [
          { effect: "Vivid dreams / sleep disturbance", prevalence: "20–30%; resolves with morning dosing" },
          { effect: "Nausea (first week)", prevalence: "5–10%" },
          { effect: "Headache", prevalence: "5%" },
          { effect: "Opioid precipitation (if taking opioids)", prevalence: "100% — absolute contraindication with opioids" }
        ],
        risks: ["Vivid dreams and insomnia (morning dosing preferred)", "Cannot be combined with opioids", "Limited ovarian cancer-specific clinical trial data", "Compounded formulation required"],
        notes: "Penn State's Zagon lab established the OGF-OGFr axis in ovarian cancer biology. LDN is being studied in a Phase 2 trial in advanced ovarian cancer in combination with standard maintenance. The safety profile makes it an attractive candidate for long-term co-administration."
      }
    ]
  }
]
