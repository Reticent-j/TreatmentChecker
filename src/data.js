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
        risks: ["Nausea and GI upset early on", "Sexual dysfunction", "Insomnia or drowsiness", "Takes 4–6 weeks for full effect"],
        notes: "Preferred first choice for most anxiety disorders. Usually started at a low dose and titrated slowly."
      },
      {
        name: "SNRIs (e.g., Venlafaxine, Duloxetine)",
        category: "First line",
        mechanism: "Block reuptake of both serotonin and norepinephrine, modulating mood and the body's stress response.",
        whyUsed: "Useful when anxiety co-occurs with depression or chronic pain; may offer broader symptom coverage than SSRIs.",
        risks: ["Elevated blood pressure", "Sweating", "Withdrawal symptoms if stopped abruptly", "Dry mouth"],
        notes: "Good option when both depression and anxiety are present, or when SSRIs haven't worked."
      },
      {
        name: "Buspirone",
        category: "Second line",
        mechanism: "Acts on serotonin and dopamine receptors to reduce anxiety without causing sedation or dependence.",
        whyUsed: "A non-addictive option for chronic anxiety; suitable for patients who cannot tolerate or want to avoid benzodiazepines.",
        risks: ["Dizziness", "Headache", "Takes 2–4 weeks to work", "Less effective for acute panic"],
        notes: "Especially useful for generalized anxiety disorder (GAD). Not habit-forming, making it suitable for long-term use."
      },
      {
        name: "Benzodiazepines (e.g., Lorazepam, Clonazepam)",
        category: "Second line",
        mechanism: "Enhance the effect of GABA, the brain's main inhibitory neurotransmitter, producing rapid calming and sedation.",
        whyUsed: "Fast-acting relief for acute anxiety episodes or panic attacks; useful as a bridge while waiting for SSRIs to work.",
        risks: ["Dependence and tolerance with long-term use", "Sedation and impaired cognition", "Withdrawal can be severe", "Risk of falls in elderly"],
        notes: "Generally reserved for short-term or situational use due to addiction potential. Not recommended as monotherapy."
      },
      {
        name: "Beta-blockers (e.g., Propranolol)",
        category: "Off label",
        mechanism: "Block adrenaline receptors to reduce physical symptoms of anxiety such as rapid heartbeat, tremor, and sweating.",
        whyUsed: "Particularly useful for performance anxiety or situational anxiety where physical symptoms are prominent.",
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
        risks: ["Nausea", "Sexual dysfunction", "Insomnia or fatigue", "Emotional blunting in some patients"],
        notes: "Typically takes 4–6 weeks for full antidepressant effect. Fluoxetine has the longest half-life, making it more forgiving if doses are missed."
      },
      {
        name: "SNRIs (e.g., Duloxetine, Venlafaxine)",
        category: "First line",
        mechanism: "Boost both serotonin and norepinephrine, which helps improve mood and energy, and also reduces physical pain.",
        whyUsed: "Preferred when depression is accompanied by chronic pain, fatigue, or anxiety; may work when SSRIs have failed.",
        risks: ["Increased blood pressure", "Sweating", "Nausea", "Difficult discontinuation (withdrawal)"],
        notes: "Duloxetine is FDA-approved for both depression and several chronic pain conditions."
      },
      {
        name: "Bupropion",
        category: "Second line",
        mechanism: "Inhibits reuptake of dopamine and norepinephrine, improving motivation, energy, and concentration.",
        whyUsed: "Preferred when sexual dysfunction or weight gain from SSRIs are concerns; also aids smoking cessation.",
        risks: ["Lowers seizure threshold at high doses", "Insomnia", "Dry mouth", "Agitation"],
        notes: "Notably does not cause sexual dysfunction or weight gain — often chosen for patients sensitive to these side effects."
      },
      {
        name: "Mirtazapine",
        category: "Second line",
        mechanism: "Blocks certain serotonin and histamine receptors, improving sleep and increasing appetite.",
        whyUsed: "Useful in patients with significant insomnia, poor appetite, or weight loss; sedating effect helps at night.",
        risks: ["Weight gain", "Sedation", "Increased cholesterol", "Dry mouth"],
        notes: "Lower doses (7.5–15 mg) are actually more sedating than higher doses — often used for insomnia in depressed patients."
      },
      {
        name: "Ketamine / Esketamine (Spravato)",
        category: "Off label",
        mechanism: "Blocks NMDA glutamate receptors, triggering rapid synaptogenesis — rebuilding neural connections involved in mood.",
        whyUsed: "Used for treatment-resistant depression or acute suicidality when standard antidepressants have failed.",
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
        risks: ["Persistent dry cough (very common)", "High potassium", "Kidney impairment", "Rare: angioedema (swelling of throat)"],
        notes: "Contraindicated in pregnancy. If cough is intolerable, ARBs are a suitable alternative with a similar mechanism."
      },
      {
        name: "ARBs (e.g., Losartan, Valsartan)",
        category: "First line",
        mechanism: "Block angiotensin II receptors directly, preventing blood vessel constriction without affecting the ACE enzyme.",
        whyUsed: "Equally effective to ACE inhibitors but without the cough; preferred alternative when ACE inhibitors cause side effects.",
        risks: ["High potassium", "Kidney impairment", "Dizziness", "Contraindicated in pregnancy"],
        notes: "Better tolerated than ACE inhibitors for many patients. Losartan also has a mild uric acid-lowering effect, useful in patients with gout."
      },
      {
        name: "Thiazide Diuretics (e.g., Hydrochlorothiazide, Chlorthalidone)",
        category: "First line",
        mechanism: "Increase salt and water excretion by the kidneys, reducing blood volume and thereby lowering blood pressure.",
        whyUsed: "Effective, inexpensive, and well-tolerated; often used as initial therapy or added to other antihypertensives.",
        risks: ["Low potassium", "Increased uric acid (gout risk)", "Elevated blood sugar", "Sensitivity to sunlight"],
        notes: "Chlorthalidone is often preferred over hydrochlorothiazide due to a longer duration of action and better outcomes data."
      },
      {
        name: "Calcium Channel Blockers (e.g., Amlodipine)",
        category: "First line",
        mechanism: "Block calcium entry into arterial smooth muscle cells, causing blood vessels to relax and widen.",
        whyUsed: "Effective for isolated systolic hypertension; useful in elderly patients and those with angina or certain arrhythmias.",
        risks: ["Ankle swelling (edema)", "Flushing", "Headache", "Reflex fast heart rate"],
        notes: "Amlodipine is long-acting and well tolerated. Often combined with an ACE inhibitor or ARB for additive blood pressure lowering."
      },
      {
        name: "Beta-blockers (e.g., Metoprolol, Atenolol)",
        category: "Second line",
        mechanism: "Block adrenaline (epinephrine) receptors on the heart, reducing heart rate and the force of heart contractions.",
        whyUsed: "Preferred in hypertensive patients with heart failure, recent heart attack, or certain arrhythmias.",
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
        risks: ["Temporary worsening of sleep during sleep restriction phase", "Requires time and effort", "Not immediately helpful for acute cases"],
        notes: "Recommended as the first-line treatment by most major sleep and psychiatric guidelines. Available digitally (e.g., Sleepio app)."
      },
      {
        name: "Melatonin",
        category: "First line",
        mechanism: "A naturally occurring hormone that signals darkness to the brain, helping shift the circadian clock and initiate sleep onset.",
        whyUsed: "Useful for sleep onset problems, jet lag, and circadian rhythm disorders; very low risk profile.",
        risks: ["Daytime drowsiness at high doses", "Headache", "Possible interaction with blood thinners", "Overuse may blunt natural melatonin production"],
        notes: "Most effective at lower doses (0.5–1 mg). Taken 30–60 minutes before bed. Not a sedative — works by resetting the body clock."
      },
      {
        name: "Non-benzodiazepine Hypnotics (e.g., Zolpidem, Eszopiclone)",
        category: "Second line",
        mechanism: "Act on GABA receptors similarly to benzodiazepines but more selectively target sleep-related brain circuits.",
        whyUsed: "Effective for short-term sleep initiation; faster onset and shorter duration than older benzodiazepines.",
        risks: ["Dependency with prolonged use", "Next-day drowsiness", "Sleepwalking or complex sleep behaviors", "Memory impairment"],
        notes: "Intended for short-term use (less than 4 weeks). Zolpidem CR covers both sleep onset and maintenance."
      },
      {
        name: "Doxepin (low dose)",
        category: "Second line",
        mechanism: "At very low doses (3–6 mg), blocks histamine receptors to promote and sustain sleep without significant antidepressant effects.",
        whyUsed: "FDA-approved specifically for sleep maintenance insomnia (waking during the night); minimal next-day sedation at low doses.",
        risks: ["Dry mouth", "Daytime sedation at higher doses", "Not recommended in glaucoma or urinary retention"],
        notes: "Unique in being FDA-approved for sleep maintenance rather than sleep onset. Safer than benzodiazepines for long-term use."
      },
      {
        name: "Trazodone",
        category: "Off label",
        mechanism: "Blocks serotonin and histamine receptors, producing sedation that improves sleep onset and quality.",
        whyUsed: "Widely used off-label due to its sedating properties, non-addictive profile, and low cost.",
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
        risks: ["Chest tightness or pressure", "Medication overuse headache if used >10 days/month", "Contraindicated in cardiovascular disease", "Rebound headache"],
        notes: "Work best when taken at the first sign of migraine. Available as tablets, nasal spray, and injections for faster onset."
      },
      {
        name: "NSAIDs (e.g., Ibuprofen, Naproxen)",
        category: "First line",
        mechanism: "Block prostaglandin production, reducing the inflammation and pain signaling involved in migraine attacks.",
        whyUsed: "Useful for mild to moderate migraines or when triptans are contraindicated; inexpensive and widely available.",
        risks: ["GI irritation and ulcers", "Kidney strain with long-term use", "Cardiovascular risk", "Rebound headache with overuse"],
        notes: "Naproxen sodium has a longer duration of action and may help prevent migraine recurrence better than ibuprofen."
      },
      {
        name: "CGRP Antagonists (e.g., Rimegepant, Ubrogepant)",
        category: "First line",
        mechanism: "Block the calcitonin gene-related peptide (CGRP) receptor, a key pain-signaling molecule released during migraines.",
        whyUsed: "Effective for acute treatment without vasoconstrictive effects, making them safe for patients with cardiovascular risk who cannot take triptans.",
        risks: ["Nausea", "Expensive without insurance coverage", "Less studied long-term", "May interact with certain medications"],
        notes: "A newer drug class with fewer contraindications than triptans. Rimegepant (Nurtec) can also be used preventively."
      },
      {
        name: "Topiramate (Topamax)",
        category: "Second line",
        mechanism: "Stabilizes neuronal activity through multiple mechanisms including sodium channel blockade and GABA enhancement, reducing migraine frequency.",
        whyUsed: "Used as a preventive agent when migraines are frequent (≥4/month) or severely disabling.",
        risks: ["Cognitive slowing ('brain fog')", "Kidney stones", "Weight loss", "Birth defects — requires contraception in women of childbearing age"],
        notes: "Also FDA-approved for epilepsy. Memory and word-finding difficulties are common complaints, earning it the nickname 'Dopamax'."
      },
      {
        name: "Botulinum Toxin (Botox)",
        category: "Off label",
        mechanism: "Injected into scalp, neck, and shoulder muscles to block pain neurotransmitter release and reduce sensitization of pain pathways.",
        whyUsed: "FDA-approved for chronic migraine (≥15 headache days/month); offers sustained prevention without daily pill burden.",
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
        risks: ["Tremor and jitteriness", "Rapid heart rate", "Low potassium with excessive use", "Overuse signals poorly controlled asthma"],
        notes: "Every asthma patient should have a SABA rescue inhaler. Frequent use (>2 days/week) suggests needing a controller medication."
      },
      {
        name: "Inhaled Corticosteroids — ICS (e.g., Fluticasone, Budesonide)",
        category: "First line",
        mechanism: "Reduce airway inflammation by suppressing inflammatory cells and cytokines, decreasing airway sensitivity over time.",
        whyUsed: "Most effective long-term controller medication — reduces exacerbations, hospitalizations, and asthma-related mortality.",
        risks: ["Oral thrush (candida)", "Hoarse voice", "Growth suppression in children at high doses", "Minimal systemic effects at standard doses"],
        notes: "Patients should rinse mouth after use to prevent oral thrush. The foundation of persistent asthma management."
      },
      {
        name: "Long-acting Beta-agonists — LABAs (e.g., Salmeterol, Formoterol)",
        category: "Second line",
        mechanism: "Like SABAs but provide sustained bronchodilation over 12–24 hours, helping keep airways open throughout the day.",
        whyUsed: "Added to ICS when asthma remains uncontrolled on inhaled steroids alone; never used without ICS.",
        risks: ["Must always be combined with ICS (not used as monotherapy)", "Paradoxical bronchospasm (rare)", "Tremor", "Cardiovascular effects at high doses"],
        notes: "Most commonly prescribed as a fixed-dose ICS/LABA combination inhaler (e.g., Advair, Symbicort) for convenience and safety."
      },
      {
        name: "Montelukast (Singulair)",
        category: "Second line",
        mechanism: "Blocks leukotriene receptors, reducing inflammation and mucus production triggered by allergens and irritants.",
        whyUsed: "Useful add-on therapy, particularly in patients with co-existing allergic rhinitis or exercise-induced asthma.",
        risks: ["Neuropsychiatric side effects (mood changes, depression, suicidal ideation)", "Headache", "Abdominal pain", "FDA black box warning for mental health effects"],
        notes: "FDA added a black box warning in 2020 for neuropsychiatric effects. Reserve for patients who cannot use inhaled therapies or have concurrent allergic rhinitis."
      },
      {
        name: "Biologics (e.g., Dupilumab, Omalizumab)",
        category: "Second line",
        mechanism: "Target specific proteins in the inflammatory cascade (IgE, IL-4/IL-13, IL-5) that drive allergic asthma, blocking the immune response at its source.",
        whyUsed: "Reserved for severe, uncontrolled asthma not responsive to standard therapies; highly effective in selected patients.",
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
        risks: ["Low magnesium with long-term use", "Increased infection risk (C. diff, pneumonia)", "Osteoporosis with prolonged use", "Rebound acid hypersecretion if stopped abruptly"],
        notes: "Most effective when taken 30–60 minutes before a meal. Long-term use should be reviewed periodically — step-down to the lowest effective dose."
      },
      {
        name: "H2 Blockers (e.g., Famotidine)",
        category: "First line",
        mechanism: "Block histamine H2 receptors on stomach cells, reducing acid secretion — less completely than PPIs but more rapidly.",
        whyUsed: "Good for mild-to-moderate GERD or on-demand use; faster onset than PPIs for breakthrough symptoms.",
        risks: ["Tolerance develops with daily use", "Headache", "Dizziness", "Rare: mental status changes in elderly"],
        notes: "Ranitidine (Zantac) was recalled in 2020 due to NDMA contamination — famotidine is the preferred H2 blocker now."
      },
      {
        name: "Antacids (e.g., Calcium Carbonate, Magnesium Hydroxide)",
        category: "First line",
        mechanism: "Directly neutralize stomach acid through a chemical reaction, providing immediate but short-lived pH rise.",
        whyUsed: "For immediate, on-demand relief of mild heartburn or indigestion; not effective for healing esophageal damage.",
        risks: ["Rebound acid production", "Constipation (calcium/aluminum-based)", "Diarrhea (magnesium-based)", "Interferes with absorption of other medications"],
        notes: "Not suitable for long-term or frequent use. Best used for occasional symptoms rather than chronic GERD management."
      },
      {
        name: "Baclofen",
        category: "Off label",
        mechanism: "Activates GABA-B receptors, reducing the frequency of transient lower esophageal sphincter relaxations that allow acid to reflux.",
        whyUsed: "Used in refractory GERD when PPIs are insufficient — targets the mechanical cause of reflux rather than just acid production.",
        risks: ["Sedation and drowsiness", "Dizziness", "Nausea", "Withdrawal seizures if stopped suddenly"],
        notes: "Not FDA-approved for GERD but supported by evidence for reducing reflux episodes. Primarily used when standard therapy fails."
      },
      {
        name: "Lifestyle Modifications",
        category: "First line",
        mechanism: "Reducing factors that weaken the esophageal sphincter or increase gastric pressure (e.g., obesity, large meals, lying down after eating).",
        whyUsed: "Effective adjunct to medication; essential for long-term management and may reduce or eliminate medication dependence.",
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
        risks: ["Decreased appetite and weight loss", "Insomnia", "Elevated heart rate and blood pressure", "Potential for abuse or diversion"],
        notes: "Vyvanse (lisdexamfetamine) requires conversion in the body before activation, providing smoother and longer duration than immediate-release forms."
      },
      {
        name: "Methylphenidate (e.g., Ritalin, Concerta)",
        category: "First line",
        mechanism: "Blocks reuptake of dopamine and norepinephrine, increasing their availability in brain circuits that govern attention and behavior.",
        whyUsed: "Well-studied, effective stimulant that has been used in ADHD for decades; multiple formulations available for flexible dosing.",
        risks: ["Appetite suppression", "Rebound irritability when dose wears off", "Insomnia", "Cardiovascular effects in those with heart conditions"],
        notes: "Available in short-acting (4 hrs), intermediate (6–8 hrs), and long-acting (10–12 hrs) forms. Concerta uses an osmotic pump for steady release."
      },
      {
        name: "Atomoxetine (Strattera)",
        category: "Second line",
        mechanism: "Selectively inhibits norepinephrine reuptake (non-stimulant), gradually improving attention and impulse control over several weeks.",
        whyUsed: "Non-stimulant option preferred when stimulants are contraindicated, abused, or ineffective; also helps anxiety that co-occurs with ADHD.",
        risks: ["Takes 4–6 weeks for full effect", "Nausea and appetite loss", "Increased heart rate", "Rare: suicidal ideation in children (black box warning)"],
        notes: "The only non-stimulant ADHD medication with FDA approval. Suitable for patients with substance use concerns or tic disorders."
      },
      {
        name: "Guanfacine (Intuniv) / Clonidine (Kapvay)",
        category: "Second line",
        mechanism: "Stimulate alpha-2 adrenergic receptors in the prefrontal cortex, improving signal-to-noise ratio in attention circuits and reducing hyperactivity.",
        whyUsed: "Useful adjunct for hyperactivity, impulsivity, and tic disorders; helpful for sleep issues related to ADHD stimulant use.",
        risks: ["Sedation", "Low blood pressure", "Rebound hypertension if stopped suddenly", "Less effective for inattention than stimulants"],
        notes: "Often combined with stimulants to address residual hyperactivity or improve sleep. Guanfacine is more selective and less sedating than clonidine."
      },
      {
        name: "Bupropion",
        category: "Off label",
        mechanism: "Inhibits dopamine and norepinephrine reuptake, modestly improving attention and reducing impulsivity.",
        whyUsed: "An off-label option when stimulants are not tolerated, when depression co-exists with ADHD, or in adults seeking a non-controlled substance.",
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
        risks: ["GI bleeding and ulcers", "Kidney impairment with long-term use", "Cardiovascular risk (especially COX-2 inhibitors)", "Fluid retention"],
        notes: "Celecoxib (Celebrex) is a COX-2 selective inhibitor with lower GI risk. Proton pump inhibitors are often co-prescribed for GI protection."
      },
      {
        name: "SNRIs (e.g., Duloxetine)",
        category: "First line",
        mechanism: "Enhance descending pain inhibition pathways in the spinal cord by increasing norepinephrine, independent of antidepressant effects.",
        whyUsed: "FDA-approved for multiple chronic pain conditions; useful when pain and depression or anxiety co-occur.",
        risks: ["Nausea", "Elevated blood pressure", "Withdrawal syndrome if stopped abruptly", "Sweating"],
        notes: "Duloxetine is approved for diabetic neuropathy, fibromyalgia, and musculoskeletal pain. Works on central pain modulation."
      },
      {
        name: "Gabapentinoids (e.g., Gabapentin, Pregabalin)",
        category: "Second line",
        mechanism: "Bind to calcium channel subunits in the spinal cord and brain, reducing the release of pain-amplifying neurotransmitters.",
        whyUsed: "Effective for neuropathic and central sensitization pain types (e.g., fibromyalgia, diabetic neuropathy, post-herpetic neuralgia).",
        risks: ["Sedation and cognitive impairment", "Dizziness and falls", "Weight gain", "Potential for misuse, especially pregabalin"],
        notes: "Pregabalin (Lyrica) is a Schedule V controlled substance due to abuse potential. Both drugs require dose adjustment for kidney disease."
      },
      {
        name: "Tricyclic Antidepressants — TCAs (e.g., Amitriptyline, Nortriptyline)",
        category: "Second line",
        mechanism: "Block reuptake of norepinephrine and serotonin and modulate sodium channels, reducing pain signal transmission in the nervous system.",
        whyUsed: "Low-dose TCAs are widely used for neuropathic pain, headache prevention, and sleep improvement in chronic pain patients.",
        risks: ["Anticholinergic effects (dry mouth, constipation, urinary retention)", "Sedation", "Cardiac arrhythmia risk", "Dangerous in overdose"],
        notes: "Used at doses much lower than for depression (e.g., 10–75 mg vs. 150–300 mg). Amitriptyline is especially useful when pain disrupts sleep."
      },
      {
        name: "Low-dose Naltrexone",
        category: "Off label",
        mechanism: "At low doses, temporarily blocks opioid receptors, triggering a rebound increase in endorphins and reducing neuroinflammation.",
        whyUsed: "Emerging evidence for fibromyalgia, multiple sclerosis pain, and Crohn's disease; minimal side effects and non-addictive.",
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
        risks: ["Cetirizine can cause drowsiness in some individuals", "Dry mouth", "Tolerance may develop", "Not effective for nasal congestion"],
        notes: "Fexofenadine (Allegra) is the least likely to cause sedation. All three are available OTC and are equally effective for most allergy symptoms."
      },
      {
        name: "Intranasal Corticosteroids (e.g., Fluticasone, Mometasone)",
        category: "First line",
        mechanism: "Applied directly to nasal passages, suppress local inflammatory response to allergens — reducing swelling, mucus, and irritation.",
        whyUsed: "Most effective single treatment for moderate-to-severe allergic rhinitis; superior to antihistamines for nasal congestion.",
        risks: ["Nasal irritation or dryness", "Epistaxis (nosebleeds)", "Rarely: nasal septum perforation with improper technique", "Minimal systemic absorption at normal doses"],
        notes: "Require consistent daily use to be effective — take 1–2 weeks to reach full effect. Many are now available OTC (e.g., Flonase, Nasacort)."
      },
      {
        name: "Allergen Immunotherapy (Allergy Shots / SLIT)",
        category: "Second line",
        mechanism: "Gradually desensitizes the immune system by exposing it to increasing doses of allergen, shifting the immune response from allergic to tolerant.",
        whyUsed: "The only disease-modifying treatment for allergies — can achieve long-term remission and prevent progression to asthma.",
        risks: ["Local injection site reactions", "Rare: systemic anaphylaxis (shots must be administered in a medical setting)", "Long commitment (3–5 years)", "SLIT: oral itching with sublingual tablets"],
        notes: "Subcutaneous immunotherapy (shots) has the most evidence. Sublingual immunotherapy (SLIT — under-tongue drops or tablets) is convenient but slightly less potent."
      },
      {
        name: "Leukotriene Receptor Antagonists (e.g., Montelukast)",
        category: "Second line",
        mechanism: "Block leukotriene receptors, reducing the inflammation, mucus production, and bronchospasm triggered by allergens.",
        whyUsed: "Useful add-on when antihistamines and nasal steroids are insufficient; especially helpful with concurrent asthma or exercise-induced symptoms.",
        risks: ["Neuropsychiatric side effects (depression, anxiety, suicidal ideation)", "Headache", "FDA black box warning for mental health effects"],
        notes: "Due to the FDA black box warning, montelukast should not be first-line for allergic rhinitis alone — reserve for patients also managing asthma or those who fail first-line therapy."
      },
      {
        name: "Epinephrine (EpiPen)",
        category: "First line",
        mechanism: "Rapidly stimulates alpha and beta adrenergic receptors, reversing bronchoconstriction, vasoconstriction, and hypotension in anaphylaxis.",
        whyUsed: "Life-saving first-line treatment for anaphylaxis — a severe, systemic allergic reaction that is potentially fatal without immediate treatment.",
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
        risks: ["Narrow therapeutic window requiring regular blood monitoring", "Tremor and polyuria", "Hypothyroidism with long-term use", "Renal toxicity at toxic levels"],
        notes: "Therapeutic level is 0.6–1.2 mEq/L. Toxicity can occur with dehydration, NSAIDs, or thiazide diuretics. Regular TSH and creatinine monitoring required."
      },
      {
        name: "Valproate / Divalproex (Depakote)",
        category: "First line",
        mechanism: "Enhances GABA activity and blocks voltage-gated sodium channels, stabilizing neuronal firing and reducing manic episodes.",
        whyUsed: "Particularly effective for mixed episodes, rapid cycling, and patients who fail or cannot tolerate lithium.",
        risks: ["Weight gain", "Polycystic ovarian syndrome risk in women", "Liver toxicity", "Neural tube defects — absolutely contraindicated in pregnancy"],
        notes: "Preferred over lithium for rapid cyclers. Requires LFTs at baseline and periodically. Contraindicated in women of childbearing potential without strict contraception."
      },
      {
        name: "Lamotrigine (Lamictal)",
        category: "Second line",
        mechanism: "Blocks voltage-gated sodium channels, reducing glutamate release and stabilizing cortical excitability — particularly effective for the depressive pole.",
        whyUsed: "Best evidence among mood stabilizers for bipolar depression maintenance; does not destabilize into mania.",
        risks: ["Serious rash including Stevens-Johnson syndrome (requires very slow titration)", "Dizziness and diplopia", "Headache", "Reduced by combined oral contraceptives"],
        notes: "Must be titrated extremely slowly over 6 weeks to minimize rash risk. Ineffective for acute mania — used as maintenance and depression prevention."
      },
      {
        name: "Atypical Antipsychotics (e.g., Quetiapine, Olanzapine)",
        category: "Second line",
        mechanism: "Block D2 dopamine and 5-HT2A serotonin receptors, reducing psychotic features of mania and providing sedation and mood stabilization.",
        whyUsed: "Quetiapine is FDA-approved for both bipolar mania and depression; useful when rapid sedation is needed or psychosis is present.",
        risks: ["Metabolic syndrome (weight gain, hyperglycemia, dyslipidemia)", "Sedation", "Tardive dyskinesia with long-term use", "QTc prolongation"],
        notes: "Quetiapine (Seroquel) is one of the most evidence-backed treatments for both poles of bipolar disorder. Olanzapine carries higher metabolic risk."
      },
      {
        name: "Ketamine Infusion",
        category: "Off label",
        mechanism: "Rapid NMDA receptor antagonism triggers synaptogenesis in prefrontal circuits, producing antidepressant effects within hours — bypassing the weeks-long delay of conventional treatments.",
        whyUsed: "Used off-label for acute bipolar depression, particularly when patients are acutely suicidal and cannot wait weeks for a mood stabilizer to take effect.",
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
        risks: ["Nausea and GI upset early on", "Sexual dysfunction", "Increased anxiety initially", "Discontinuation syndrome with paroxetine"],
        notes: "Response rates are modest (~60%) and symptom remission is uncommon with medication alone. Best combined with trauma-focused psychotherapy."
      },
      {
        name: "Trauma-Focused CBT / EMDR",
        category: "First line",
        mechanism: "CPT and PE reprocess trauma memories and restructure maladaptive beliefs; EMDR uses bilateral stimulation to facilitate adaptive memory processing.",
        whyUsed: "Consistently produces the largest and most durable PTSD symptom reductions across guidelines; superior to medication monotherapy.",
        risks: ["Temporary worsening of symptoms during trauma processing", "Requires skilled therapist", "Not accessible in all settings", "Dropout rates can be high"],
        notes: "Cognitive Processing Therapy (CPT) and Prolonged Exposure (PE) are the most evidence-backed. Both VA and APA guidelines recommend these over pharmacotherapy alone."
      },
      {
        name: "SNRIs (Venlafaxine)",
        category: "Second line",
        mechanism: "Dual serotonin and norepinephrine reuptake inhibition reduces hyperarousal and intrusive symptoms, with possible additional benefit on the noradrenergic component of PTSD.",
        whyUsed: "Effective alternative when SSRIs are not tolerated; often preferred when PTSD co-occurs with depression or anxiety.",
        risks: ["Blood pressure elevation", "Nausea", "Sweating", "Significant discontinuation syndrome"],
        notes: "Not FDA-approved for PTSD but widely used and supported by multiple RCTs. Considered roughly equivalent to SSRIs in efficacy."
      },
      {
        name: "Prazosin",
        category: "Off label",
        mechanism: "Blocks alpha-1 adrenergic receptors in the brain, reducing noradrenergic tone that drives trauma-related nightmares and sleep disruption.",
        whyUsed: "Specifically targets PTSD-related nightmares and disturbed sleep — a symptom domain where SSRIs often have limited effect.",
        risks: ["Orthostatic hypotension and dizziness (especially on standing)", "First-dose syncope", "Nasal congestion", "Must be titrated slowly"],
        notes: "An antihypertensive drug repurposed for PTSD nightmares. Strong evidence from VA trials in combat veterans. Start at 1 mg at bedtime and titrate."
      },
      {
        name: "MDMA-Assisted Psychotherapy",
        category: "Off label",
        mechanism: "MDMA releases serotonin, dopamine, and norepinephrine while dampening amygdala reactivity, allowing patients to revisit trauma with reduced fear and increased empathy — enhancing psychotherapy sessions.",
        whyUsed: "Phase 3 trials showed 67–71% of treatment-resistant PTSD patients no longer met PTSD criteria after 3 sessions; used under compassionate use/expanded access.",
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
        risks: ["ERP causes significant short-term anxiety", "SSRIs require higher doses than for depression (e.g., fluoxetine 60–80 mg)", "Sexual dysfunction", "4–12 weeks to see benefit"],
        notes: "Doses needed for OCD are typically 2× the antidepressant dose. Fluvoxamine, fluoxetine, sertraline, and paroxetine are all FDA-approved for OCD."
      },
      {
        name: "Clomipramine (Anafranil)",
        category: "Second line",
        mechanism: "A tricyclic antidepressant with uniquely potent serotonin reuptake inhibition — more selective for the serotonin transporter than other TCAs, producing strong anti-obsessional effects.",
        whyUsed: "Historically the most effective pharmacological treatment for OCD; often used when SSRIs have failed or produced partial response.",
        risks: ["Anticholinergic effects (dry mouth, constipation, urinary retention)", "Sedation", "Cardiac arrhythmia risk — ECG monitoring needed", "Dangerous in overdose"],
        notes: "FDA-approved for OCD. Despite its side effect burden, clomipramine often outperforms SSRIs in head-to-head trials for severe OCD. Serum levels can be monitored."
      },
      {
        name: "Memantine",
        category: "Off label",
        mechanism: "Blocks NMDA glutamate receptors, reducing the glutamatergic hyperactivity in cortico-striato-thalamo-cortical circuits thought to underlie OCD symptom maintenance.",
        whyUsed: "Used as augmentation to SSRIs or clomipramine in treatment-resistant OCD; targets a different neurochemical pathway than serotonergic agents.",
        risks: ["Dizziness and confusion", "Headache", "Constipation", "Limited long-term OCD data"],
        notes: "An Alzheimer's drug repurposed for OCD augmentation. Multiple small RCTs show benefit. Doses of 10–20 mg/day are typically used. Works best as an add-on."
      },
      {
        name: "Ketamine Infusion",
        category: "Off label",
        mechanism: "Rapid glutamate modulation and NMDA blockade produces acute, dramatic reduction in obsessions within hours — a timeframe impossible with standard treatments.",
        whyUsed: "Used for severe, treatment-resistant OCD when rapid symptom reduction is clinically necessary; also allows exploration of triggers during the dissociative state.",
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
        risks: ["Metabolic syndrome (weight gain, diabetes, dyslipidemia)", "Sedation", "QTc prolongation", "Tardive dyskinesia with long-term use"],
        notes: "Olanzapine is highly effective but carries the highest metabolic risk. Risperidone/paliperidone have a higher EPS profile. Choice depends on patient-specific risk factors."
      },
      {
        name: "Clozapine",
        category: "Second line",
        mechanism: "Uniquely broad receptor blockade (D4, 5-HT2A, muscarinic, histamine) produces antipsychotic effects without significant D2 blockade — the mechanism behind its superior efficacy in treatment-resistant cases.",
        whyUsed: "The only antipsychotic proven effective for treatment-resistant schizophrenia (failed 2+ adequate antipsychotic trials); also reduces suicide risk.",
        risks: ["Agranulocytosis (0.8%) — requires mandatory weekly/biweekly CBC monitoring via REMS program", "Seizures at high doses", "Severe sedation and hypersalivation", "Myocarditis (rare but serious)"],
        notes: "Despite its risks, clozapine is dramatically underutilized. Should be offered after 2 failed antipsychotic trials. REMS program blood monitoring is mandatory in the US."
      },
      {
        name: "Long-Acting Injectable Antipsychotics (LAIs)",
        category: "Second line",
        mechanism: "Depot formulations release antipsychotic slowly over 2–12 weeks, maintaining consistent therapeutic plasma levels without reliance on daily oral medication adherence.",
        whyUsed: "Drastically reduces relapse risk in patients with partial or nonadherence — a major driver of hospitalization in schizophrenia.",
        risks: ["Injection site reactions", "Inability to quickly adjust dose if side effects emerge", "Upfront coordination required", "Stigma around injections"],
        notes: "Available for risperidone (Risperdal Consta), paliperidone (Invega Sustenna/Trinza), aripiprazole (Abilify Maintena), and others. Monthly or 3-monthly injections. Significantly underutilized."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK to improve insulin sensitivity and reduce hepatic glucose output — counteracting the metabolic dysregulation caused by antipsychotic medications.",
        whyUsed: "Used off-label to treat antipsychotic-induced weight gain and metabolic syndrome, particularly with olanzapine or clozapine.",
        risks: ["GI upset (nausea, diarrhea)", "Rare lactic acidosis", "Vitamin B12 depletion", "Contraindicated in renal impairment"],
        notes: "Multiple RCTs support metformin for antipsychotic-induced weight gain. A 2016 meta-analysis found ~3 kg weight reduction and improved insulin sensitivity. Highly practical adjunct."
      },
      {
        name: "Cannabidiol (CBD)",
        category: "Off label",
        mechanism: "Modulates the endocannabinoid system and enhances anandamide signaling, producing antipsychotic-like effects without D2 blockade — a completely novel mechanism.",
        whyUsed: "Investigated as an adjunct in early psychosis and treatment-resistant schizophrenia; may improve positive symptoms with fewer side effects than D2 antagonists.",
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
        risks: ["Motor fluctuations and 'wearing off' with long-term use", "Dyskinesias (involuntary movements) at high doses", "Nausea (managed with carbidopa)", "Orthostatic hypotension"],
        notes: "Despite decades of use, levodopa remains the benchmark all other treatments are measured against. Starting timing is individualized — earlier start does not accelerate motor complications."
      },
      {
        name: "Dopamine Agonists (e.g., Pramipexole, Ropinirole)",
        category: "First line",
        mechanism: "Directly stimulate dopamine receptors (D2/D3) in the striatum, mimicking dopamine without requiring conversion from levodopa.",
        whyUsed: "Used as initial monotherapy in younger patients to delay levodopa's motor complications, or as adjunct to levodopa to smooth out fluctuations.",
        risks: ["Impulse control disorders (gambling, hypersexuality, binge eating) — requires patient counseling", "Excessive daytime sleepiness", "Ankle edema", "Hallucinations (especially in elderly)"],
        notes: "Impulse control disorders occur in ~14% of patients on agonists and are dose-dependent. Patients and caregivers must be counseled before starting."
      },
      {
        name: "MAO-B Inhibitors (Rasagiline, Selegiline)",
        category: "Second line",
        mechanism: "Block monoamine oxidase type B, the enzyme that breaks down dopamine in the brain, increasing dopamine availability without stimulating its release.",
        whyUsed: "Used as monotherapy in early disease or adjunct in advanced disease to extend levodopa's effect and reduce 'wearing off' episodes.",
        risks: ["Insomnia (selegiline metabolizes to amphetamine)", "Hypertensive crisis with tyramine-rich foods (rare at therapeutic doses)", "Mild nausea", "Drug interactions with serotonergic agents"],
        notes: "Rasagiline (Azilect) is more selective and doesn't have the amphetamine metabolite issue. Selegiline has been studied for potential neuroprotective effects, though evidence remains inconclusive."
      },
      {
        name: "Amantadine",
        category: "Off label",
        mechanism: "NMDA glutamate receptor antagonism reduces the excessive glutamatergic activity that contributes to levodopa-induced dyskinesias; also has mild dopaminergic properties.",
        whyUsed: "The most commonly used off-label treatment for levodopa-induced dyskinesias — a major quality-of-life issue in advanced Parkinson's.",
        risks: ["Livedo reticularis (mottled skin)", "Ankle edema", "Hallucinations and confusion in elderly", "Renal dose adjustment required"],
        notes: "Extended-release amantadine (Gocovri) is FDA-approved for dyskinesias, but immediate-release amantadine is widely used off-label for the same indication due to cost. Also used as monotherapy in very early disease."
      },
      {
        name: "Modafinil",
        category: "Off label",
        mechanism: "Promotes wakefulness via orexin system activation and dopamine reuptake inhibition, addressing the neurodegeneration-related fatigue independent of nighttime sleep quality.",
        whyUsed: "Up to 50% of Parkinson's patients experience debilitating daytime sleepiness — modafinil provides wakefulness-promoting effects without worsening motor symptoms.",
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
        risks: ["Behavioral side effects (irritability, aggression — 'Keppra rage')", "Somnolence", "Psychiatric symptoms (depression, psychosis in susceptible patients)", "Requires dose reduction in renal impairment"],
        notes: "One of the most prescribed AEDs worldwide. Behavioral side effects can be partially mitigated by vitamin B6 supplementation. Available IV for acute seizure management."
      },
      {
        name: "Lamotrigine / Valproate",
        category: "First line",
        mechanism: "Lamotrigine blocks voltage-gated sodium channels; valproate enhances GABA activity and blocks sodium channels. Together they cover the broadest spectrum of seizure types.",
        whyUsed: "Lamotrigine preferred for focal seizures and in women of childbearing age; valproate preferred for generalized epilepsies (absence, myoclonic, tonic-clonic).",
        risks: ["Lamotrigine: serious rash (Stevens-Johnson) with rapid titration", "Valproate: teratogenicity, hepatotoxicity, weight gain, pancreatitis", "Both require monitoring in specific populations"],
        notes: "Valproate is absolutely contraindicated in pregnancy due to high rates of neural tube defects and neurodevelopmental harm. Lamotrigine is preferred in women of childbearing potential."
      },
      {
        name: "Carbamazepine / Oxcarbazepine",
        category: "Second line",
        mechanism: "Block voltage-gated sodium channels in a use-dependent manner, stabilizing hyperexcitable neuronal membranes and preventing repetitive firing.",
        whyUsed: "First-line for focal (partial-onset) seizures; also preferred in trigeminal neuralgia. Oxcarbazepine has fewer drug interactions than carbamazepine.",
        risks: ["Hyponatremia (especially oxcarbazepine)", "HLA-B*1502 genotype increases Stevens-Johnson risk (Asian populations — genetic testing recommended)", "Carbamazepine: many drug interactions via CYP3A4 induction", "Diplopia and ataxia"],
        notes: "Carbamazepine should NOT be used in generalized epilepsies — it can worsen absence and myoclonic seizures. Genetic testing for HLA-B*1502 recommended before use in Asian patients."
      },
      {
        name: "Cannabidiol (Epidiolex) — off-label use",
        category: "Off label",
        mechanism: "Modulates calcium channels, TRPV1 receptors, and GPR55, reducing neuronal excitability through mechanisms distinct from classic AEDs.",
        whyUsed: "FDA-approved only for Dravet syndrome, Lennox-Gastaut syndrome, and TSC — widely used off-label for other refractory epilepsies that share similar pathophysiology.",
        risks: ["Somnolence and fatigue", "Diarrhea and decreased appetite", "Elevated liver enzymes (especially with valproate co-administration)", "Drug interactions with clobazam (increases active metabolite)"],
        notes: "Prescription Epidiolex (100 mg/mL pharmaceutical-grade CBD) is distinct from OTC CBD products. Off-label use is widespread in pediatric epilepsy centers for refractory cases beyond the approved indications."
      },
      {
        name: "IV Immunoglobulin (IVIG)",
        category: "Off label",
        mechanism: "Modulates immune function through Fc receptor blockade, complement neutralization, and anti-idiotypic antibodies — targeting autoimmune-mediated epilepsy mechanisms.",
        whyUsed: "Used off-label for autoimmune epilepsies (e.g., anti-NMDAR encephalitis, LGI1, CASPR2) when conventional AEDs fail due to the immune-mediated etiology.",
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
        risks: ["Injection site reactions", "Flu-like symptoms (interferons)", "Depression (interferons)", "Liver enzyme elevation (interferons)"],
        notes: "These older platform therapies are now often superseded by more efficacious high-efficacy DMTs, but remain relevant in patients with mild disease or contraindications to newer agents."
      },
      {
        name: "High-Efficacy DMTs (Natalizumab, Ocrelizumab, Ofatumumab)",
        category: "First line",
        mechanism: "Natalizumab blocks VLA-4 integrin, preventing lymphocyte entry into the CNS; ocrelizumab/ofatumumab deplete CD20+ B cells, removing the key immune drivers of MS lesions.",
        whyUsed: "Reduce relapse rates by 50–70%; ocrelizumab is the only drug approved for primary progressive MS. Increasingly used as first-line in active disease.",
        risks: ["Natalizumab: PML (progressive multifocal leukoencephalopathy) from JC virus reactivation — risk stratified by JC antibody index", "Ocrelizumab: infusion reactions, increased infection risk, hepatitis B reactivation", "Immunosuppression", "Cancer signal with ocrelizumab (under investigation)"],
        notes: "PML risk with natalizumab requires regular JC antibody monitoring. Ocrelizumab has transformed the progressive MS landscape. Ofatumumab is self-injectable alternative to ocrelizumab."
      },
      {
        name: "Siponimod / Ozanimod (S1P Modulators)",
        category: "Second line",
        mechanism: "Modulate sphingosine-1-phosphate receptors, trapping lymphocytes in lymph nodes and preventing their migration to the CNS, reducing neuroinflammation.",
        whyUsed: "Siponimod is FDA-approved for secondary progressive MS with active inflammation — an underserved population with few options.",
        risks: ["Bradycardia at initiation (cardiac monitoring required for first dose)", "Macular edema (ophthalmology exam needed)", "Hepatotoxicity", "Teratogenic — effective contraception required"],
        notes: "CYP2C9 genotyping is required before starting siponimod — poor metabolizers reach higher drug levels. First-dose cardiac monitoring is mandatory."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses (1.5–4.5 mg), temporarily blocks opioid receptors triggering a compensatory endorphin surge and, separately, reduces microglial activation and neuroinflammation.",
        whyUsed: "Widely used off-label for MS-related fatigue, pain, and spasticity — symptom domains where approved DMTs have limited impact.",
        risks: ["Vivid dreams and insomnia (take in morning)", "Nausea initially", "Cannot be used with opioid medications", "Limited blinded trial data in MS"],
        notes: "Despite being off-label, LDN has one of the largest patient advocacy communities in MS. Survey data suggests high perceived benefit and tolerability. Multiple small trials underway."
      },
      {
        name: "High-Dose Biotin (MD1003)",
        category: "Off label",
        mechanism: "At pharmacological doses (~300 mg/day — 10,000× dietary intake), activates biotin-dependent carboxylases involved in myelin synthesis and energy metabolism in demyelinated axons.",
        whyUsed: "Investigated specifically for progressive MS where no approved therapies were available; some patients showed objective disability improvement — a unique finding in progressive disease.",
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
        risks: ["Angioedema (ACEi) — switch to ARB if occurs", "Hypotension", "Hyperkalemia", "Renal impairment at initiation"],
        notes: "Cannot combine ACEi with ARB or ARNI. Sacubitril-valsartan requires a 36-hour washout after stopping ACEi before starting to prevent angioedema risk."
      },
      {
        name: "Beta-Blockers (Carvedilol, Metoprolol Succinate, Bisoprolol)",
        category: "First line",
        mechanism: "Block the sympathetic overstimulation that drives cardiac remodeling in heart failure, reducing heart rate, blood pressure, and myocardial oxygen demand — allowing reverse remodeling.",
        whyUsed: "Only three beta-blockers are proven to reduce mortality in HFrEF. They reduce sudden cardiac death risk and hospitalizations significantly.",
        risks: ["Fatigue and exercise intolerance at initiation", "Bradycardia and heart block", "Bronchospasm (use bisoprolol or metoprolol in asthma)", "Must be started at very low doses in decompensated HF"],
        notes: "NEVER initiate beta-blockers in acutely decompensated heart failure — only start when clinically euvolemic. They must be started at low doses and uptitrated slowly over months."
      },
      {
        name: "SGLT2 Inhibitors (Dapagliflozin, Empagliflozin)",
        category: "First line",
        mechanism: "Block glucose/sodium reabsorption in the proximal tubule, promoting osmotic diuresis and reducing cardiac preload, inflammation, and oxidative stress via multiple cardioprotective pathways.",
        whyUsed: "DAPA-HF and EMPEROR-Reduced trials showed ~25% reduction in HF hospitalization regardless of diabetes status — now indicated for HFrEF and HFpEF in non-diabetic patients.",
        risks: ["Genital mycotic infections", "Urinary tract infections", "DKA (rare, mainly with type 1 diabetes)", "Volume depletion"],
        notes: "A revolutionary addition to HF treatment — first class of agents shown to benefit HFpEF (preserved ejection fraction). Simultaneously treat diabetes, CKD, and heart failure."
      },
      {
        name: "Loop Diuretics (Furosemide, Torsemide)",
        category: "Second line",
        mechanism: "Inhibit the Na-K-2Cl cotransporter in the loop of Henle, promoting massive sodium and water excretion to relieve pulmonary and peripheral congestion.",
        whyUsed: "Essential for symptom management — dyspnea and edema are directly treated by decongestion. Torsemide has superior bioavailability over furosemide.",
        risks: ["Hypokalemia and hypomagnesemia (require electrolyte monitoring)", "Prerenal azotemia", "Ototoxicity at high IV doses", "Diuretic resistance with long-term use"],
        notes: "Loop diuretics don't reduce mortality but are essential for quality of life. Torsemide shows more consistent oral bioavailability than furosemide and may have superior outcomes (TRANSFORM-HF trial)."
      },
      {
        name: "Colchicine",
        category: "Off label",
        mechanism: "Inhibits NLRP3 inflammasome and microtubule polymerization, dramatically reducing interleukin-1β and interleukin-18 — key drivers of cardiac inflammation and fibrosis in heart failure.",
        whyUsed: "Emerging off-label use based on the COLCOT and LoDoCo2 trials showing cardiovascular event reduction; being studied specifically in HF for its anti-inflammatory effects.",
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
        risks: ["Atrial fibrillation if over-replaced (TSH suppressed)", "Bone loss with chronic over-replacement", "Anxiety and palpitations", "Multiple drug interactions (calcium, iron, PPIs reduce absorption)"],
        notes: "Must be taken on an empty stomach 30–60 minutes before food or other medications. Brand switching can alter absorption — Tirosint (gel capsule) has the fewest absorption issues."
      },
      {
        name: "Combination T4/T3 (Levothyroxine + Liothyronine)",
        category: "Second line",
        mechanism: "Adding synthetic T3 (liothyronine) directly provides active thyroid hormone to tissues, bypassing the peripheral conversion step that may be impaired in some patients.",
        whyUsed: "A subset of patients on levothyroxine continue to have fatigue, cognitive symptoms, and weight issues despite normal TSH — combination therapy may address residual T3 deficiency.",
        risks: ["T3 has a short half-life causing peaks and troughs", "Higher risk of cardiac arrhythmias and bone loss", "Difficult to achieve stable levels", "Requires split dosing (BID)"],
        notes: "Evidence is conflicting — most guidelines don't recommend combination therapy routinely, but some patients report significant quality-of-life improvement. Consider in symptomatic patients with normal TSH."
      },
      {
        name: "Desiccated Thyroid Extract (Armour Thyroid, NP Thyroid)",
        category: "Off label",
        mechanism: "Natural porcine-derived thyroid extract providing a fixed T4:T3 ratio of approximately 4:1, mirroring the natural thyroid hormone mix more closely than synthetic T4 alone.",
        whyUsed: "Used off-label in patients who report persistent symptoms on levothyroxine and prefer a 'natural' preparation; the T3 component provides more complete replacement in some patients.",
        risks: ["Variable potency between lots historically (though standardized by USP)", "Supraphysiologic T3 spikes after each dose", "Contains animal-derived ingredients (porcine — not suitable for all patients)", "Mainstream guidelines consider it non-standard"],
        notes: "FDA-approved as a drug but not recommended as first-line by ATA/ETA guidelines. Persistent patient demand and some outcome data support its use in select patients who fail levothyroxine monotherapy."
      },
      {
        name: "Selenium Supplementation",
        category: "Off label",
        mechanism: "Selenium is a cofactor for deiodinases (enzymes that convert T4 to T3) and glutathione peroxidase — it reduces oxidative stress in thyroid tissue and modulates autoimmune inflammation.",
        whyUsed: "Used off-label in Hashimoto's thyroiditis to reduce thyroid peroxidase antibody (TPO-Ab) titers and potentially delay progression to overt hypothyroidism.",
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
        risks: ["Hypercalciuria leading to nephrolithiasis and nephrocalcinosis — a major long-term complication", "Hypercalcemia if overdosed", "GI side effects (constipation, nausea)", "Requires frequent calcium and urine calcium monitoring"],
        notes: "The goal is to keep serum calcium in the low-normal range (8–8.5 mg/dL) to minimize urinary calcium excretion. Urine calcium should be monitored every 6–12 months to prevent renal complications."
      },
      {
        name: "PTH Replacement (Natpara — PTH 1-84)",
        category: "Second line",
        mechanism: "Replaces the missing parathyroid hormone directly, restoring physiological calcium regulation — increasing renal calcium reabsorption, promoting bone remodeling, and activating vitamin D — the only treatment targeting the underlying hormonal deficiency.",
        whyUsed: "Used when conventional therapy cannot achieve stable calcium control or when urinary calcium excretion is persistently elevated despite optimized conventional treatment.",
        risks: ["Hypercalcemia and hypercalciuria", "Osteosarcoma risk (black box warning — based on rat studies, uncertain human relevance)", "Injection site reactions", "Requires daily subcutaneous injection"],
        notes: "The only FDA-approved PTH replacement for hypoparathyroidism. Dramatically reduces urine calcium excretion and may protect kidneys long-term. Available through a REMS program due to osteosarcoma warning."
      },
      {
        name: "Thiazide Diuretics (Hydrochlorothiazide, Chlorthalidone)",
        category: "Off label",
        mechanism: "Paradoxically increase renal calcium reabsorption in the distal tubule — the opposite of their effect on sodium — thereby reducing urinary calcium excretion (hypercalciuria) without lowering serum calcium.",
        whyUsed: "Used off-label to reduce the risk of nephrolithiasis and nephrocalcinosis in patients on high-dose calcium/calcitriol therapy who develop persistent hypercalciuria.",
        risks: ["Hypokalemia (requires potassium monitoring)", "Volume depletion", "Hyponatremia", "Increases uric acid — gout risk"],
        notes: "A compelling physiological repurposing: while thiazides lower blood pressure by reducing total body sodium and water, they simultaneously conserve renal calcium — making them particularly useful in hypoparathyroid patients with kidney stone risk."
      },
      {
        name: "Teriparatide (Forteo — PTH 1-34)",
        category: "Off label",
        mechanism: "The first 34 amino acids of PTH that comprise the biologically active fragment; produces equivalent physiological effects to full-length PTH 1-84 in calcium regulation.",
        whyUsed: "Used off-label as an alternative to Natpara — particularly useful when once-daily dosing is insufficient and twice-daily dosing provides better calcium stability.",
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
        risks: ["GI side effects (nausea, diarrhea) — take with food", "Lactic acidosis (rare, but risk increases with renal impairment)", "Vitamin B12 depletion with long-term use", "Hold before IV contrast and major surgery"],
        notes: "eGFR <30 is a contraindication; caution with eGFR 30–45. Extended-release formulation reduces GI side effects. Metformin also has emerging evidence for anti-cancer and anti-aging effects."
      },
      {
        name: "GLP-1 Receptor Agonists (Semaglutide, Liraglutide)",
        category: "First line",
        mechanism: "Mimic glucagon-like peptide-1, stimulating glucose-dependent insulin secretion, suppressing glucagon, slowing gastric emptying, and producing potent satiety — dramatically reducing appetite.",
        whyUsed: "SUSTAIN and LEADER trials showed cardiovascular mortality reduction; semaglutide (Ozempic/Wegovy) produces 10–15% weight loss — the highest of any non-surgical diabetes treatment.",
        risks: ["Nausea, vomiting, and diarrhea (dose-limiting, usually transient)", "Pancreatitis (rare)", "Thyroid C-cell tumors in rodents (human significance unclear)", "Very expensive without insurance"],
        notes: "Semaglutide (weekly injection or oral) has transformed diabetes management. Tirzepatide (GIP/GLP-1 dual agonist, Mounjaro) shows even greater efficacy. Injectable wegovy/ozempic shortages have been widely reported."
      },
      {
        name: "SGLT2 Inhibitors (Empagliflozin, Dapagliflozin)",
        category: "First line",
        mechanism: "Block glucose reabsorption in the proximal renal tubule, causing glycosuria regardless of insulin — an insulin-independent mechanism that also reduces blood pressure and body weight.",
        whyUsed: "EMPA-REG OUTCOME and DECLARE-TIMI trials showed cardiovascular and renal protective effects beyond glucose lowering — now indicated regardless of HbA1c in high-risk patients.",
        risks: ["Genital mycotic infections (yeast infections)", "Urinary tract infections", "Euglycemic DKA (rare)", "Fournier's gangrene (very rare but serious)"],
        notes: "Now indicated for CKD and heart failure independently of diabetes. Dapagliflozin reduces progression to end-stage kidney disease. Empagliflozin reduces HF hospitalization by 35%."
      },
      {
        name: "Sulfonylureas (Glipizide, Glimepiride)",
        category: "Second line",
        mechanism: "Bind to ATP-sensitive potassium channels on pancreatic beta cells, stimulating insulin secretion independently of glucose concentration.",
        whyUsed: "Inexpensive, effective, and widely available — particularly important in resource-limited settings. Rapid glucose lowering for symptomatic hyperglycemia.",
        risks: ["Hypoglycemia (the main risk — can be severe)", "Weight gain (2–5 kg)", "Reduced efficacy over time as beta cells decline", "Contraindicated in severe renal impairment"],
        notes: "Glipizide is preferred in elderly or renally impaired patients due to its shorter half-life and inactive metabolites. Glibenclamide (glyburide) carries highest hypoglycemia risk and is avoided in the elderly."
      },
      {
        name: "Berberine",
        category: "Off label",
        mechanism: "Activates AMPK (same target as metformin), improves insulin sensitivity, reduces hepatic glucose output, and modulates gut microbiome composition — producing glucose-lowering comparable to oral antidiabetics.",
        whyUsed: "Used off-label when metformin is not tolerated; has documented glucose and lipid-lowering effects in multiple RCTs, and is available OTC at low cost.",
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
        risks: ["Hepatotoxicity (cumulative — requires liver function monitoring)", "Pulmonary toxicity (rare but serious — pneumonitis)", "Teratogenicity (contraception required)", "Bone marrow suppression"],
        notes: "Folic acid (1–5 mg/day) coadministration reduces mucosal and hematologic toxicity without reducing efficacy. Subcutaneous methotrexate has better bioavailability than oral above 15 mg/week."
      },
      {
        name: "Biologic DMARDs — TNF Inhibitors (Adalimumab, Etanercept, Infliximab)",
        category: "Second line",
        mechanism: "Specifically block tumor necrosis factor-alpha, a master pro-inflammatory cytokine that drives synovitis, joint destruction, and systemic inflammation in RA.",
        whyUsed: "When methotrexate alone is insufficient — combining TNF inhibitors with methotrexate produces superior outcomes to either agent alone in preventing joint erosion.",
        risks: ["Serious infections including reactivation tuberculosis (mandatory TB screening before starting)", "Demyelinating disease (avoid in MS)", "Lymphoma risk (modest)", "Injection site reactions"],
        notes: "TB screening (TST or IGRA) is mandatory before starting any TNF inhibitor. Biosimilar versions (Humira biosimilars, Enbrel biosimilars) are now available at significantly reduced cost."
      },
      {
        name: "JAK Inhibitors (Tofacitinib, Baricitinib, Upadacitinib)",
        category: "Second line",
        mechanism: "Block Janus kinases (JAK1/2/3) intracellularly, disrupting cytokine signaling from multiple inflammatory pathways simultaneously — a broader mechanism than targeting single cytokines.",
        whyUsed: "Oral agents (unlike biologics requiring injection/infusion) effective when TNF inhibitors fail; baricitinib also shows efficacy in COVID-19-related inflammation.",
        risks: ["Increased risk of MAJE (major adverse cardiovascular events) and malignancy vs. TNF inhibitors (black box warning based on ORAL Surveillance trial)", "Thromboembolism", "Herpes zoster reactivation", "FDA restricts use to patients who fail TNF inhibitors"],
        notes: "FDA issued a 2021 safety warning restricting JAK inhibitors to patients who have failed biologics, due to cardiovascular and cancer signals in older patients with risk factors. Risk-benefit discussion required."
      },
      {
        name: "Hydroxychloroquine (Plaquenil)",
        category: "Off label",
        mechanism: "Accumulates in lysosomes, impairing TLR signaling, antigen presentation, and pro-inflammatory cytokine production — a mild but well-tolerated immunomodulator.",
        whyUsed: "Used off-label in milder seropositive RA or in triple therapy combinations (methotrexate + sulfasalazine + hydroxychloroquine) as an effective biologic-sparing strategy.",
        risks: ["Retinal toxicity with long-term use (>5 years) — annual ophthalmology screening required", "QTc prolongation", "GI upset", "Rare: cardiomyopathy"],
        notes: "Formally approved only for lupus and malaria. In RA, it's used off-label as part of 'triple therapy' — a combination that in some trials performed comparably to biologics. Annual retinal screening after 5 years of use."
      },
      {
        name: "Minocycline",
        category: "Off label",
        mechanism: "Beyond its antibiotic activity, minocycline inhibits matrix metalloproteinases, reduces nitric oxide production, and modulates T-cell activity — mechanisms relevant to synovial inflammation.",
        whyUsed: "Used off-label for seropositive RA (RF+) with evidence suggesting it may reduce disease activity, particularly in early or mild disease.",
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
        risks: ["Reactivation tuberculosis (TB screening mandatory)", "Serious infections", "Infusion/injection reactions", "Lymphoma risk with combination immunosuppression"],
        notes: "Infliximab (IV infusion) achieves higher mucosal healing rates than adalimumab (subcutaneous) in some comparisons. Combining with immunomodulators (azathioprine) reduces immunogenicity."
      },
      {
        name: "Ustekinumab (Stelara)",
        category: "First line",
        mechanism: "Blocks the p40 subunit shared by interleukins IL-12 and IL-23, disrupting the Th1 and Th17 inflammatory pathways central to Crohn's disease pathogenesis.",
        whyUsed: "Approved for moderate-to-severe Crohn's after failure of conventional or anti-TNF therapy; notable for its favorable safety profile compared to anti-TNF agents.",
        risks: ["Infections", "IV loading dose followed by subcutaneous maintenance", "Injection site reactions", "Theoretical cancer risk (IL-12 has anti-tumor immune surveillance roles)"],
        notes: "UNIFI and UNIFI-LT trials established durable efficacy at 5 years. Considered a safer option for patients with prior serious infections or who failed anti-TNF therapy."
      },
      {
        name: "Azathioprine / 6-Mercaptopurine",
        category: "Second line",
        mechanism: "Purine analogues that inhibit de novo lymphocyte proliferation, reducing the pool of activated T cells driving intestinal inflammation — slow-acting immunomodulators.",
        whyUsed: "Used for steroid-dependent Crohn's or as combination therapy with anti-TNF agents to prevent antibody formation against the biologic (anti-drug antibodies).",
        risks: ["Bone marrow suppression (CBC monitoring required)", "Pancreatitis (more common with 6-MP)", "Hepatotoxicity", "Lymphoma with long-term use (especially EATL in EBV+ patients)"],
        notes: "TPMT and NUDT15 genotyping before starting helps identify patients at risk for severe myelosuppression. Onset of action is 3–6 months — not for acute disease."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At 1.5–4.5 mg (vs 50 mg for addiction), transiently blocks opioid receptors triggering endorphin upregulation and, independently, blocks TLR4 on gut macrophages — reducing intestinal neuroinflammation.",
        whyUsed: "Used off-label in Crohn's — a 2011 pediatric pilot trial showed 88% response rate and 33% remission; subsequent adult trials show mucosal healing in some patients.",
        risks: ["Vivid dreams and insomnia (give in morning)", "Cannot be combined with opioid medications", "Limited large-scale RCT data", "Compounded formulation required (not commercially available at low doses)"],
        notes: "One of the most compelling repurposing stories in GI medicine. Highly safe, inexpensive, and mechanistically sound. A large NIH-funded Phase 3 trial (COMBO) is currently underway for Crohn's disease."
      },
      {
        name: "Thalidomide",
        category: "Off label",
        mechanism: "Inhibits TNF-alpha production and modulates T-cell co-stimulation, producing immunomodulatory effects through cereblon-IKZF binding — an IMiD mechanism similar to lenalidomide.",
        whyUsed: "Used off-label for refractory pediatric and adolescent Crohn's disease when standard biologics have failed — multiple case series show striking responses in difficult cases.",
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
        risks: ["Nausea (usually transient)", "Significant discontinuation syndrome if stopped abruptly", "Sweating", "Elevated blood pressure"],
        notes: "Start at 30 mg for 1–2 weeks before advancing to 60 mg. The FDA-approved dose for fibromyalgia is 60 mg/day. Taper slowly when discontinuing to prevent withdrawal."
      },
      {
        name: "Pregabalin (Lyrica)",
        category: "First line",
        mechanism: "Binds to the alpha-2-delta subunit of voltage-gated calcium channels, reducing the release of excitatory neurotransmitters that drive central sensitization and pain amplification.",
        whyUsed: "FDA-approved for fibromyalgia; particularly effective for the burning, tingling, and sleep-disrupting pain characteristic of central sensitization.",
        risks: ["Weight gain and peripheral edema", "Dizziness and somnolence", "Cognitive impairment ('brain fog' can worsen)", "Schedule V controlled substance due to abuse potential"],
        notes: "Target dose is 150–450 mg/day in divided doses. Schedule V classification due to euphoric effects at high doses. Requires dose adjustment in renal impairment."
      },
      {
        name: "Aerobic Exercise + Cognitive Behavioral Therapy",
        category: "Second line",
        mechanism: "Exercise increases endorphins and reduces neuroinflammatory markers; CBT restructures catastrophizing thought patterns that amplify pain perception in central sensitization syndromes.",
        whyUsed: "Multiple meta-analyses show aerobic exercise produces the largest and most durable improvements in fibromyalgia — comparable to pharmacotherapy but without side effects.",
        risks: ["Initial pain flares (common when starting exercise — must start very gradually)", "Requires sustained behavior change", "Post-exertional malaise if overexerted", "Not immediately helpful"],
        notes: "Low-impact aerobic exercise (swimming, walking, cycling) 2–3×/week is the most evidence-backed intervention. Post-exertional malaise differentiates fibromyalgia from ME/CFS — pacing is important."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses, blocks TLR4 on microglia and spinal cord astrocytes, reducing neuroinflammation thought to maintain central sensitization in fibromyalgia.",
        whyUsed: "Emerging off-label use with multiple small RCTs showing 30% pain reduction and improvements in fatigue and quality of life with an exceptionally favorable side effect profile.",
        risks: ["Vivid dreams (manageable by morning dosing)", "Initial GI upset", "Cannot be combined with opioids", "Compounded formulation required"],
        notes: "A Stanford RCT (2013) showed LDN reduced fibromyalgia pain scores by 30% vs. placebo with minimal side effects. One of the most patient-advocated treatments due to tolerability. Typical dose: 1.5–4.5 mg nightly."
      },
      {
        name: "Sodium Oxybate (Xyrem)",
        category: "Off label",
        mechanism: "GHB analogue that acts on GABA-B and GHB receptors to promote deep slow-wave (stage 3/4) sleep — which is severely disrupted in fibromyalgia and may be causally related to pain amplification.",
        whyUsed: "Phase 3 fibromyalgia trials showed significant pain reduction, improved sleep quality, and reduced fatigue — but FDA rejected approval due to abuse potential concerns.",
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
        risks: ["Skin atrophy, striae with potent steroids on sensitive areas", "Hypothalamic-pituitary-adrenal suppression with widespread use", "Calcipotriene: hypercalcemia with overuse", "Tachyphylaxis (reduced response) with continuous corticosteroid use"],
        notes: "Rotate between calcipotriene-only on weekdays and corticosteroid on weekends to reduce tachyphylaxis. Ointments are more potent than creams. Avoid potent steroids on face, flexures, and genitalia."
      },
      {
        name: "IL-17 / IL-23 Inhibitor Biologics",
        category: "Second line",
        mechanism: "Target the IL-23/Th17 axis that drives keratinocyte hyperproliferation: IL-23 inhibitors (risankizumab, guselkumab) block the master switch; IL-17 inhibitors (secukinumab, ixekizumab) block the downstream effector cytokine.",
        whyUsed: "Produce PASI 90/100 (90–100% skin clearance) in 60–80% of patients — outcomes unachievable with older biologics or conventional systemics.",
        risks: ["Increased infections (particularly candida with IL-17 blockade)", "Inflammatory bowel disease exacerbation (IL-17 inhibitors are contraindicated in IBD)", "Injection site reactions", "Very expensive without insurance"],
        notes: "IL-23 inhibitors (risankizumab, guselkumab) show highest durability — some patients maintain clearance with quarterly dosing. Secukinumab and ixekizumab require monthly maintenance."
      },
      {
        name: "Methotrexate / Cyclosporine",
        category: "Second line",
        mechanism: "Methotrexate inhibits dihydrofolate reductase reducing keratinocyte proliferation; cyclosporine inhibits calcineurin blocking T-cell IL-2 production — both suppress the immune-mediated hyperproliferation.",
        whyUsed: "Conventional systemic agents used before or when biologics are contraindicated; cyclosporine is particularly useful for rapid disease control.",
        risks: ["Methotrexate: hepatotoxicity, pulmonary toxicity, teratogenicity", "Cyclosporine: nephrotoxicity, hypertension (limits use to 1–2 years)", "Both: infections, CBC and metabolic monitoring required", "Multiple drug interactions"],
        notes: "Cyclosporine is not intended for long-term use (nephrotoxic). Used for rapid induction or flare management. FibroScan (liver elastography) is replacing liver biopsy for methotrexate hepatotoxicity monitoring."
      },
      {
        name: "Tofacitinib (Xeljanz)",
        category: "Off label",
        mechanism: "Inhibits JAK1/3 signaling, blocking multiple cytokine pathways simultaneously — including IL-4, IL-13, IL-23, and IFN-gamma — reducing inflammatory keratinocyte signaling.",
        whyUsed: "FDA-approved for psoriatic arthritis but used off-label for plaque psoriasis, particularly in patients with concurrent psoriatic arthritis who prefer an oral agent.",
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
        risks: ["Tamoxifen: endometrial cancer risk, VTE, hot flashes", "AIs: bone loss and arthralgia (arthralgias affect up to 50% of patients)", "Both: menopausal symptoms", "Premature menopause in premenopausal women"],
        notes: "Premenopausal: tamoxifen ± ovarian suppression. Postmenopausal: aromatase inhibitors preferred. Extended therapy to 10 years reduces late recurrence. Bone density monitoring with AIs."
      },
      {
        name: "CDK4/6 Inhibitors + Endocrine Therapy (Palbociclib, Ribociclib, Abemaciclib)",
        category: "First line",
        mechanism: "Block cyclin-dependent kinases 4 and 6, arresting tumor cells in G1 phase of the cell cycle — overcoming resistance to endocrine therapy driven by constitutive cell cycle activation.",
        whyUsed: "Added to aromatase inhibitors for metastatic ER+/HER2- breast cancer — the PALOMA, MONALEESA, and MONARCH trials each showed ~10-month improvement in progression-free survival.",
        risks: ["Neutropenia (dose-limiting, requires CBC monitoring)", "QTc prolongation (ribociclib)", "Diarrhea (abemaciclib — most GI toxicity of the three)", "Fatigue and VTE risk"],
        notes: "Abemaciclib (Verzenio) is the only CDK4/6 inhibitor with adjuvant (curative) approval for high-risk early breast cancer, in addition to metastatic disease. All three are oral agents taken with endocrine therapy."
      },
      {
        name: "PARP Inhibitors (Olaparib, Talazoparib)",
        category: "Second line",
        mechanism: "Block PARP enzymes that repair single-strand DNA breaks — in BRCA1/2-mutated tumors that already have defective double-strand DNA repair (homologous recombination), this creates lethal synthetic lethality.",
        whyUsed: "FDA-approved for HER2-negative metastatic breast cancer with germline BRCA1/2 mutations — a molecularly selected population (~5% of breast cancer).",
        risks: ["Bone marrow suppression (anemia, neutropenia)", "Nausea and fatigue", "MDS/AML risk with long-term use (rare)", "Requires germline BRCA testing before prescribing"],
        notes: "A landmark example of precision oncology — works only in a genomically defined subset. Germline BRCA testing is now standard for all HER2-negative metastatic breast cancer. OlympiAD and EMBRACA trials established efficacy."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK, reducing mTOR signaling that drives breast cancer cell proliferation; simultaneously lowers circulating insulin levels that promote ER+ tumor growth via IGF-1R cross-talk.",
        whyUsed: "Epidemiological studies show diabetic women on metformin have better breast cancer outcomes; multiple trials (including MA.32) are investigating it as an adjuvant treatment in non-diabetic breast cancer patients.",
        risks: ["GI side effects", "Lactic acidosis risk in renally impaired", "Vitamin B12 depletion", "Not yet proven in prospective cancer trials"],
        notes: "MA.32 (NCIC, ~3,600 patients) is one of the largest cancer repurposing trials ever conducted — results expected soon. Mechanistically compelling: metformin targets the insulin/IGF-1 signaling that links obesity, diabetes, and breast cancer risk."
      },
      {
        name: "Statins (e.g., Simvastatin, Atorvastatin)",
        category: "Off label",
        mechanism: "Inhibit mevalonate pathway cholesterol synthesis, depleting lipid rafts required for HER2 signaling and Ras membrane anchoring; additionally induce apoptosis and inhibit cancer cell migration.",
        whyUsed: "Multiple large observational studies show 25–40% improvement in breast cancer-specific survival in statin users; particularly studied in ER+ tumors. Prospective trials ongoing.",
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
        risks: ["Immune-related adverse events (irAEs): pneumonitis, colitis, hepatitis, thyroiditis, adrenal insufficiency — any organ can be targeted", "Require high-dose steroids for severe irAEs", "Hyperprogression in some patients", "Expensive"],
        notes: "PD-L1 testing (by IHC) is standard before treatment. Tumor mutational burden (TMB) is an emerging additional biomarker. irAEs can occur months after completing treatment."
      },
      {
        name: "EGFR Inhibitors (Osimertinib, Erlotinib)",
        category: "First line",
        mechanism: "Block the mutated EGFR tyrosine kinase driving tumor cell proliferation in EGFR-mutated NSCLC — osimertinib (3rd generation) also covers T790M resistance mutations and penetrates the CNS.",
        whyUsed: "FLAURA trial: osimertinib doubled progression-free survival vs. earlier EGFR inhibitors in EGFR-mutated advanced NSCLC, with better CNS penetration for brain metastases.",
        risks: ["Dermatitis and acneiform rash (dose-dependent)", "Diarrhea", "Interstitial lung disease (rare but serious — treatment must stop)", "QTc prolongation"],
        notes: "EGFR mutations (exon 19 deletion, L858R) occur in ~15% of Western and ~40% of Asian NSCLC patients. Liquid biopsy (cell-free DNA) can detect EGFR mutations non-invasively. T790M resistance testing guides 3rd-line therapy."
      },
      {
        name: "Platinum-Based Chemotherapy (Carboplatin/Paclitaxel ± Pemetrexed)",
        category: "Second line",
        mechanism: "Platinum agents form DNA cross-links causing double-strand breaks; paclitaxel stabilizes microtubules preventing mitotic spindle disassembly; pemetrexed inhibits folate-dependent enzymes required for nucleotide synthesis.",
        whyUsed: "Chemotherapy backbone used alone when no driver mutations or high PD-L1, or combined with immunotherapy for synergistic tumor cell killing.",
        risks: ["Bone marrow suppression (neutropenia — infection risk)", "Neuropathy (paclitaxel — can be permanent)", "Nephrotoxicity (cisplatin — requires aggressive hydration)", "Nausea and fatigue"],
        notes: "Pemetrexed is preferred for non-squamous histology; docetaxel or gemcitabine for squamous. Cisplatin is more effective but more toxic than carboplatin — performance status guides choice."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Activates AMPK and inhibits mTORC1 signaling, reducing tumor cell metabolic flexibility; also reduces circulating insulin and IGF-1 that can promote NSCLC growth via receptor tyrosine kinase cross-talk.",
        whyUsed: "Multiple retrospective studies in diabetic NSCLC patients show improved survival in metformin users; Phase 2 trials are combining metformin with chemotherapy and immunotherapy.",
        risks: ["GI side effects", "Lactic acidosis risk perioperatively or with IV contrast", "Theoretical interaction with metformin and immune checkpoint pathways", "Large prospective trial data lacking"],
        notes: "Preclinical data show metformin sensitizes NSCLC to platinum chemotherapy. The LKB1-KRAS mutated NSCLC subtype may be particularly metformin-sensitive due to dependence on mTOR for growth."
      },
      {
        name: "Chloroquine / Hydroxychloroquine",
        category: "Off label",
        mechanism: "Inhibit lysosomal autophagy — a survival mechanism many cancer cells use to recycle cellular components and resist chemotherapy and radiation-induced cell death.",
        whyUsed: "Used off-label in combination with chemotherapy or EGFR inhibitors to block the autophagy escape mechanism that enables drug resistance in NSCLC.",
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
        risks: ["Castration syndrome: hot flashes, fatigue, sexual dysfunction, osteoporosis", "Cardiovascular risk (metabolic syndrome, QTc prolongation)", "GnRH agonist flare (transient T surge — degarelix avoids this)", "Cognitive effects with long-term use"],
        notes: "Degarelix (antagonist) avoids the initial testosterone flare seen with agonists — preferred in patients with impending spinal cord compression. Bone protection (bisphosphonates/denosumab) and cardiovascular monitoring are essential with ADT."
      },
      {
        name: "Abiraterone (Zytiga) + Prednisone",
        category: "First line",
        mechanism: "Irreversibly inhibits CYP17A1, blocking androgen synthesis in the adrenal glands and within the tumor itself — achieving 'double castration' beyond what ADT alone accomplishes.",
        whyUsed: "Added to ADT for metastatic hormone-sensitive prostate cancer (LATITUDE/STAMPEDE trials) and for castration-resistant prostate cancer — improves overall survival significantly.",
        risks: ["Mineralocorticoid excess (hypertension, hypokalemia, fluid retention) — requires concurrent low-dose prednisone to suppress ACTH", "Liver toxicity", "Cardiac toxicity", "Glucocorticoid excess with prednisone"],
        notes: "The prednisone in the regimen serves a mechanistic purpose (suppressing compensatory ACTH), not just a side-effect management role. Generic abiraterone is now available at significantly reduced cost."
      },
      {
        name: "PARP Inhibitors (Olaparib, Rucaparib)",
        category: "Second line",
        mechanism: "Exploit synthetic lethality in BRCA1/2 or HRR gene-mutated prostate cancer — tumors with defective DNA repair are hypersensitive to PARP blockade, causing replication catastrophe and cell death.",
        whyUsed: "FDA-approved for metastatic castration-resistant prostate cancer (mCRPC) with BRCA1/2 or HRR alterations — ~25–30% of mCRPC patients harbor actionable mutations.",
        risks: ["Anemia and thrombocytopenia", "Nausea and fatigue", "MDS/AML (rare, long-term)", "Requires germline and somatic HRR testing"],
        notes: "Comprehensive molecular profiling (somatic and germline) is now standard in mCRPC. BRCA2 mutations confer greatest olaparib benefit (PROfound trial). Germline testing also has implications for family members."
      },
      {
        name: "Statins",
        category: "Off label",
        mechanism: "Deplete mevalonate pathway intermediates (geranylgeranyl pyrophosphate, farnesyl pyrophosphate) required for Ras/Rho GTPase membrane anchoring and activation — disrupting proliferative signaling in androgen-resistant cancer cells.",
        whyUsed: "Large observational studies show statin use is associated with 20–40% reduction in prostate cancer-specific mortality; particularly studied post-diagnosis.",
        risks: ["Myopathy", "Drug interactions via CYP3A4 with common prostate cancer drugs (enzalutamide is a strong inducer)", "Hepatotoxicity (rare)", "Evidence base remains primarily observational"],
        notes: "The Health Professionals Follow-Up Study found post-diagnosis statin use associated with 36% lower risk of lethal prostate cancer. Prospective randomized trials are underway. Mechanistically, cholesterol is a precursor to testosterone — reducing cholesterol may limit intratumoral androgen synthesis."
      },
      {
        name: "Ketoconazole",
        category: "Off label",
        mechanism: "Inhibits CYP17A1 and other steroidogenic enzymes, suppressing adrenal androgen synthesis — the same mechanism as abiraterone, but less selectively and with more toxicity.",
        whyUsed: "Used off-label as a rapidly acting 'bridge' or salvage agent in rapidly progressing castration-resistant prostate cancer, particularly when newer agents are unavailable or unaffordable.",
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
        risks: ["Immune-related adverse events across any organ system", "Vitiligo (paradoxically associated with better melanoma response)", "Colitis, pneumonitis, hepatitis, endocrinopathies", "Combination carries much higher toxicity rate than monotherapy"],
        notes: "Vitiligo development on immunotherapy is a positive prognostic sign — it indicates immune activation targeting melanocytic antigens (shared between tumor and normal melanocytes)."
      },
      {
        name: "BRAF/MEK Inhibitor Combinations (Dabrafenib + Trametinib)",
        category: "First line",
        mechanism: "Dabrafenib blocks mutated BRAF V600E/K kinase; trametinib blocks downstream MEK — dual inhibition prevents compensatory ERK reactivation and dramatically reduces MAPK-pathway-driven tumor cell proliferation.",
        whyUsed: "For BRAF V600E/K mutated melanoma (~50% of cutaneous melanoma): COMBI-d/v trials showed 64% response rate and 3-year OS ~45%. Used when rapid tumor control is needed.",
        risks: ["Pyrexia (fever syndrome, often requiring dose interruption)", "Squamous cell carcinoma (paradoxical MAPK activation in normal keratinocytes)", "Photosensitivity", "Hypertension and left ventricular dysfunction"],
        notes: "BRAF V600 testing is mandatory before treatment — not effective in BRAF wild-type melanoma (where it can paradoxically accelerate growth). Consider starting immunotherapy first in stable patients for durable remission."
      },
      {
        name: "Talimogene Laherparepvec — T-VEC (Imlygic)",
        category: "Second line",
        mechanism: "Genetically modified HSV-1 injected directly into tumors: replicates within and lyses tumor cells, releasing tumor antigens, while also expressing GM-CSF to recruit dendritic cells — creating systemic (abscopal) anti-tumor immunity.",
        whyUsed: "The first FDA-approved oncolytic virus therapy — injected into accessible melanoma lesions to treat both injected and distant lesions through immune priming.",
        risks: ["Flu-like symptoms", "Cellulitis at injection site", "Herpes infection risk (must be handled as biohazard)", "Less effective for visceral metastases", "Limited benefit as monotherapy in advanced disease"],
        notes: "Response in non-injected lesions (abscopal effect) demonstrates systemic immune activation. Being studied in combination with checkpoint inhibitors to prime the immune response."
      },
      {
        name: "Propranolol",
        category: "Off label",
        mechanism: "Blocks beta-adrenergic receptors on melanoma cells, reducing cAMP-driven VEGF production, tumor angiogenesis, and the stress-hormone (catecholamine) axis that promotes metastatic behavior and immune evasion.",
        whyUsed: "Multiple retrospective studies and one prospective trial show improved melanoma outcomes in propranolol users; mechanistically targets the adrenergic signaling that promotes invasiveness and immunosuppression.",
        risks: ["Bradycardia and hypotension", "Bronchospasm (contraindicated in asthma)", "May mask hypoglycemia", "Fatigue and cold extremities"],
        notes: "A 2020 prospective study (Kokolus et al.) and the MELA-BRADY trial are investigating propranolol in melanoma. Particularly interesting for its access — cheap, widely available, and well-tolerated. Also being studied in other cancers (ovarian, breast, angiosarcoma)."
      },
      {
        name: "Itraconazole",
        category: "Off label",
        mechanism: "Beyond antifungal activity, itraconazole inhibits VEGFR2 angiogenesis, Hedgehog signaling, mTOR, and mitochondrial respiration in cancer cells through mechanisms unrelated to its antifungal target.",
        whyUsed: "Repurposed off-label in multiple solid tumors — Phase 2 data suggest anti-tumor activity as monotherapy or in combination; particularly appealing as it targets angiogenesis without the toxicity of approved anti-VEGF agents.",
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
        risks: ["Oxaliplatin: cumulative peripheral neuropathy (often dose-limiting)", "Irinotecan: severe diarrhea and neutropenia", "Bevacizumab: hypertension, wound healing impairment, rare GI perforation", "Cetuximab: acneiform rash (predicts response)"],
        notes: "RAS and BRAF testing is mandatory before adding anti-EGFR therapy. BRAF V600E mutated CRC is a poor prognostic group — requires BRAF inhibitor combinations (encorafenib + cetuximab)."
      },
      {
        name: "Checkpoint Inhibitors (Pembrolizumab) for MSI-H / dMMR",
        category: "First line",
        mechanism: "MSI-High tumors have defective mismatch repair, producing thousands of neoantigens recognized by T cells — making them exquisitely sensitive to PD-1 checkpoint blockade.",
        whyUsed: "Pembrolizumab is first-line for MSI-H/dMMR metastatic CRC (KEYNOTE-177 trial) — produces response rates >45% with 2× longer PFS than chemotherapy in this biomarker-selected population.",
        risks: ["Immune-related adverse events (as with all checkpoint inhibitors)", "Only effective in ~15% of CRC (MSI-H tumors)", "Hyperprogression in some patients", "Expensive"],
        notes: "MSI/MMR testing is now standard of care for all colorectal cancers at diagnosis — not just metastatic. Lynch syndrome (hereditary MMR deficiency) underlies many dMMR tumors and has implications for genetic counseling and family screening."
      },
      {
        name: "Regorafenib / TAS-102",
        category: "Second line",
        mechanism: "Regorafenib is a multi-kinase inhibitor (VEGFR, RAF, RET, Kit) blocking tumor angiogenesis and stroma; TAS-102 (trifluridine + tipiracil) is a thymidine analogue that incorporates into DNA causing strand breaks resistant to repair.",
        whyUsed: "Used after failure of first- and second-line therapies — each produces modest but significant overall survival benefits (CORRECT and RECOURSE trials).",
        risks: ["Regorafenib: hand-foot skin reaction (dose-limiting), fatigue, hepatotoxicity, hypertension", "TAS-102: neutropenia, nausea", "Both: generally palliative intent", "Modest response rates"],
        notes: "Fruquintinib (Fruzaqla) recently FDA-approved as a third targeted agent in this space with cleaner tolerability. Regorafenib dose optimization (starting lower and escalating) significantly improves tolerability."
      },
      {
        name: "Aspirin",
        category: "Off label",
        mechanism: "Inhibits COX-2 (overexpressed in CRC), reducing prostaglandin E2 that promotes tumor cell proliferation, angiogenesis, and immune evasion; also activates apoptotic pathways in colorectal epithelium.",
        whyUsed: "Adjuvant low-dose aspirin significantly reduces CRC recurrence and mortality in patients with PIK3CA-mutated tumors (ASCOLT, ASPIRIN trials); also reduces colorectal adenoma recurrence.",
        risks: ["GI bleeding and ulcers", "Hemorrhagic stroke risk", "Contraindicated with anticoagulants", "Benefit varies significantly by molecular subtype"],
        notes: "PIK3CA mutation testing may identify patients most likely to benefit (activated PI3K signaling is suppressed by aspirin via prostaglandin inhibition). Daily low-dose aspirin (81 mg) is the studied dose. The US Preventive Services Task Force recommends aspirin for CRC prevention in specific age groups."
      },
      {
        name: "Cimetidine",
        category: "Off label",
        mechanism: "Beyond H2 receptor blockade, cimetidine inhibits ICAM-1 on blood vessel endothelium, blocking circulating tumor cell adhesion and metastatic seeding; also stimulates immune cell activity against tumor cells.",
        whyUsed: "Multiple randomized trials show improved CRC survival in patients taking perioperative cimetidine — a strikingly consistent finding for a drug whose primary use is treating acid reflux.",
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
        risks: ["Bortezomib: peripheral neuropathy (use subcutaneous route to minimize)", "Lenalidomide: bone marrow suppression, DVT/PE risk (requires aspirin or anticoagulation prophylaxis)", "Dexamethasone: hyperglycemia, infections, mood changes", "VZV reactivation — routine antiviral prophylaxis with acyclovir required"],
        notes: "Autologous stem cell transplant following VRd induction remains standard for transplant-eligible patients. Herpes zoster prophylaxis is mandatory with bortezomib. Subcutaneous bortezomib dramatically reduces neuropathy rates."
      },
      {
        name: "Daratumumab-Based Regimens (DaraVRd, DaraRd)",
        category: "First line",
        mechanism: "Daratumumab (anti-CD38 monoclonal antibody) kills myeloma cells via ADCC, CDC, and ADCP mechanisms, and uniquely depletes CD38+ regulatory immune cells, potentially enhancing anti-myeloma immunity.",
        whyUsed: "CASSIOPEIA and GRIFFIN trials established DaraVRd superiority over VRd; daratumumab quadruplet therapy is becoming the new standard for fit transplant-eligible patients.",
        risks: ["Infusion-related reactions (first infusion — requires pre-medication)", "Interferes with blood bank cross-matching (Coombs test — requires notification of blood bank)", "Infections (particularly URTIs)", "Neutropenia"],
        notes: "Daratumumab coating on red blood cells causes false panagglutination in blood banking — patients must carry a daratumumab wallet card and blood bank must be alerted before any transfusion."
      },
      {
        name: "CAR-T Cell Therapy (Ciltacabtagene Autoleucel, Idecabtagene Vicleucel)",
        category: "Second line",
        mechanism: "Patient T cells are extracted, engineered ex vivo to express a chimeric antigen receptor targeting BCMA (B-cell maturation antigen) on myeloma cells, then reinfused to provide a living, self-amplifying anti-tumor drug.",
        whyUsed: "CARTITUDE-1 and KarMMa trials showed ~98% response rates in heavily pretreated myeloma — unprecedented in a disease where patients typically cycle through multiple lines of therapy.",
        risks: ["Cytokine release syndrome (CRS) — fever, hypotension, hypoxia; requires ICU monitoring in first weeks", "Immune effector cell-associated neurotoxicity (ICANS)", "Prolonged cytopenias", "Manufacturing failure and 4–6 week manufacturing delay"],
        notes: "Cilta-cel (Carvykti) showed longest duration of responses. The field is rapidly moving CAR-T earlier in the treatment sequence. Manufacturing delays and limited manufacturing capacity remain practical challenges."
      },
      {
        name: "Thalidomide",
        category: "Off label",
        mechanism: "The original IMiD — binds cereblon to degrade IKZF1/3, inhibits NF-κB, reduces TNF-α production, and has anti-angiogenic effects — producing direct anti-myeloma and immunomodulatory effects.",
        whyUsed: "Largely replaced by lenalidomide and pomalidomide in high-income settings, but still used off-label in combination regimens in resource-limited settings due to its lower cost.",
        risks: ["Peripheral neuropathy (dose-limiting and potentially permanent — the key reason it was superseded)", "Severe teratogenicity (mandatory STEPS REMS program)", "DVT/PE risk", "Somnolence and constipation"],
        notes: "Thalidomide's anti-myeloma activity (discovered in 1999 by Barlogie et al.) launched the entire IMiD drug class. Despite being superseded by safer analogs in resource-replete settings, it remains listed on the WHO Essential Medicines List for myeloma."
      },
      {
        name: "Panobinostat (Farydak) + Bortezomib + Dexamethasone",
        category: "Off label",
        mechanism: "HDAC inhibitor that induces histone acetylation, reversing epigenetic silencing of tumor suppressor genes; synergizes with proteasome inhibitors by overwhelming the aggresome pathway that myeloma cells use as a proteasome bypass mechanism.",
        whyUsed: "FDA-approved for myeloma after ≥2 prior lines, but rarely used due to toxicity; the aggresome-proteasome dual blockade is mechanistically compelling and may be revisited with better-tolerated next-generation HDAC inhibitors.",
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
        risks: ["Myelosuppression (neutropenia — infection risk, dose-limiting)", "Paclitaxel neuropathy (often cumulative and long-lasting)", "Carboplatin hypersensitivity (increases with each cycle)", "Alopecia"],
        notes: "IP (intraperitoneal) chemotherapy — delivering carboplatin/paclitaxel directly into the peritoneal cavity — showed superiority in GOG-172, but toxicity has limited uptake vs. IV administration."
      },
      {
        name: "PARP Inhibitors (Olaparib, Niraparib, Rucaparib) — Maintenance",
        category: "First line",
        mechanism: "Exploit defective homologous recombination in BRCA-mutated and HRD+ tumors — in the absence of functional HRR, PARP inhibition leads to replication fork collapse and tumor cell death through synthetic lethality.",
        whyUsed: "SOLO1 trial: olaparib maintenance after platinum response in BRCA-mutated ovarian cancer — 5-year PFS 48% vs. 21% placebo. PRIMA trial: niraparib benefits HRD+ and all-comers.",
        risks: ["Anemia and thrombocytopenia (niraparib has highest hematologic toxicity)", "Nausea and fatigue", "MDS/AML with long-term use (2–3%)", "Requires BRCA/HRD testing"],
        notes: "Germline and somatic BRCA1/2 testing is now standard for all ovarian cancer patients at diagnosis — not just metastatic. HRD testing (Myriad myChoice or Foundation One) identifies the broader BRCA-like population beyond BRCA mutation carriers."
      },
      {
        name: "Bevacizumab (Avastin) — Maintenance",
        category: "Second line",
        mechanism: "Anti-VEGF monoclonal antibody that blocks tumor angiogenesis, depriving rapidly dividing ovarian cancer cells of new blood vessel growth required for progression.",
        whyUsed: "Added to first-line carboplatin/paclitaxel and continued as maintenance in high-risk Stage III/IV disease — GOG-0218 and ICON7 trials showed improved PFS.",
        risks: ["Hypertension (often requires antihypertensive initiation)", "Proteinuria", "GI perforation (ovarian cancer patients at higher baseline risk due to carcinomatosis)", "Impaired wound healing"],
        notes: "Bevacizumab and PARP inhibitors can be combined (PAOLA-1 trial) — olaparib + bevacizumab maintenance shows improved PFS particularly in BRCA-mutated and HRD+ tumors."
      },
      {
        name: "Metformin",
        category: "Off label",
        mechanism: "Inhibits mTOR/PI3K signaling via AMPK activation, reducing platinum resistance mechanisms; also reduces hyperinsulinemia that can promote ovarian cancer cell proliferation via IGF-1R.",
        whyUsed: "Multiple observational studies show improved ovarian cancer survival in diabetic patients on metformin; Phase 2 trials are testing it in combination with platinum-based chemotherapy.",
        risks: ["GI side effects", "Hold perioperatively and with IV contrast", "Lactic acidosis risk in renally impaired", "Prospective trial data in non-diabetic ovarian cancer patients still pending"],
        notes: "Ovarian cancer cells in ascites frequently exhibit activated PI3K/mTOR and insulin resistance pathways — mechanistically supporting metformin's relevance. The MITO 24 trial is prospectively studying metformin in ovarian cancer."
      },
      {
        name: "Low-Dose Naltrexone (LDN)",
        category: "Off label",
        mechanism: "At low doses, blocks opioid growth factor receptors (OGFr) on tumor cells, reducing OGF-mediated autocrine proliferative signaling; additionally reduces microglial/myeloid-derived immune suppression in the tumor microenvironment.",
        whyUsed: "Preclinical ovarian cancer studies show 35–50% tumor growth inhibition; used off-label for symptom management (fatigue, pain) and as a potential anti-tumor adjunct in patients receiving standard treatment.",
        risks: ["Vivid dreams and insomnia (morning dosing preferred)", "Cannot be combined with opioids", "Limited ovarian cancer-specific clinical trial data", "Compounded formulation required"],
        notes: "Penn State's Zagon lab established the OGF-OGFr axis in ovarian cancer biology. LDN is being studied in a Phase 2 trial in advanced ovarian cancer in combination with standard maintenance. The safety profile makes it an attractive candidate for long-term co-administration."
      }
    ]
  }
]
