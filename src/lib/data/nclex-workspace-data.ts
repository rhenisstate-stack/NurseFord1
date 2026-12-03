import { SAMPLE_QUESTIONS, type SampleQuestion } from "./sample-questions";

export interface QBankQuestion extends SampleQuestion {
  clientNeed: string;
  peerCorrectPct: number;
}

const CLIENT_NEED_MAP: Record<string, string> = {
  "Med-Surg / Adult Health": "Physiological Adaptation",
  "Med-Surg / Endocrine": "Physiological Adaptation",
  "Med-Surg / Respiratory": "Physiological Adaptation",
  "Med-Surg / Neuro": "Physiological Adaptation",
  "Med-Surg / GI": "Physiological Adaptation",
  "Med-Surg / Hematology": "Reduction of Risk Potential",
  "Critical Care": "Physiological Adaptation",
  Pharmacology: "Pharmacological & Parenteral Therapies",
  "Dosage Calculation": "Pharmacological & Parenteral Therapies",
  "Maternal-Newborn": "Health Promotion & Maintenance",
  "Maternal & Newborn": "Health Promotion & Maintenance",
  Pediatrics: "Health Promotion & Maintenance",
  "Mental Health": "Psychosocial Integrity",
  "Fundamentals of Nursing": "Safe & Effective Care Environment",
  "Fundamentals & Safety": "Safe & Effective Care Environment",
  "Prioritization & Delegation": "Management of Care",
  "Scope & Delegation": "Management of Care",
  "Leadership & Management": "Management of Care",
};

export const LOCAL_QBANK_QUESTIONS: QBankQuestion[] = SAMPLE_QUESTIONS.map(
  (q, idx) => ({
    ...q,
    clientNeed:
      CLIENT_NEED_MAP[q.subject] ?? "Physiological Adaptation",
    peerCorrectPct: q.difficulty === "Hard" ? 54 : q.difficulty === "Medium" ? 66 : 76 + (idx % 9),
  })
);

export const QBANK_SUBJECTS = Array.from(
  new Set(LOCAL_QBANK_QUESTIONS.map((q) => q.subject))
);

export const LAB_REFERENCE_VALUES: Array<{
  panel: string;
  items: Array<{ name: string; range: string }>;
}> = [
  {
    panel: "Basic Metabolic Panel (BMP)",
    items: [
      { name: "Sodium (Na+)", range: "135 – 145 mEq/L" },
      { name: "Potassium (K+)", range: "3.5 – 5.0 mEq/L" },
      { name: "Chloride (Cl-)", range: "98 – 106 mEq/L" },
      { name: "Bicarbonate (HCO3-)", range: "22 – 28 mEq/L" },
      { name: "BUN", range: "10 – 20 mg/dL" },
      { name: "Creatinine", range: "0.6 – 1.2 mg/dL" },
      { name: "Glucose (Fasting)", range: "70 – 100 mg/dL" },
    ],
  },
  {
    panel: "Hematology & Coagulation",
    items: [
      { name: "Hemoglobin (Hgb)", range: "12 – 18 g/dL" },
      { name: "Platelets", range: "150,000 – 400,000/mm³" },
      { name: "WBC", range: "4,500 – 11,000/mm³" },
      { name: "INR (Therapeutic Warfarin)", range: "2.0 – 3.0" },
      { name: "aPTT (Control)", range: "30 – 40 sec" },
    ],
  },
  {
    panel: "Therapeutic Drug Levels",
    items: [
      { name: "Digoxin", range: "0.5 – 2.0 ng/mL" },
      { name: "Lithium", range: "0.6 – 1.2 mEq/L" },
      { name: "Vancomycin (Trough)", range: "10 – 20 mcg/mL" },
      { name: "Magnesium Sulfate (OB)", range: "4.0 – 7.0 mEq/L" },
    ],
  },
];

export interface FlashcardDeck {
  id: string;
  title: string;
  category: string;
  cards: Array<{ front: string; back: string }>;
}

export const FLASHCARD_DECKS: FlashcardDeck[] = [
  {
    id: "antidotes",
    title: "High-Yield Reversal Agents & Antidotes",
    category: "Pharmacology",
    cards: [
      { front: "Heparin Overdose (elevated aPTT / bleeding)", back: "Protamine sulfate" },
      { front: "Warfarin Overdose (elevated INR > 5 / active bleed)", back: "Vitamin K (Phytonadione) +/- FFP" },
      { front: "Magnesium Sulfate Toxicity (absent DTRs, RR < 12)", back: "Calcium gluconate IV + stop magnesium infusion" },
      { front: "Opioid Toxicity (pinpoint pupils, respiratory depression)", back: "Naloxone (Narcan)" },
      { front: "Digoxin Toxicity (visual halos, bradycardia)", back: "Digoxin Immune Fab (Digibind) + check K+" },
      { front: "Acetaminophen Overdose", back: "N-acetylcysteine (Mucomyst)" },
    ],
  },
  {
    id: "isolation",
    title: "Infection Control & Transmission Precautions",
    category: "Fundamentals & Safety",
    cards: [
      { front: "Airborne Precautions (MTV)", back: "Measles, Tuberculosis (TB), Varicella (Chickenpox) — Negative-pressure room + N95" },
      { front: "Droplet Precautions (SPIDERMAN)", back: "Sepsis, Scarlet fever, Pertussis, Influenza, Diphtheria, Epiglottitis, Rubella, Mumps, Meningitis, RSV" },
      { front: "C. difficile Hand Hygiene Rule", back: "Soap and water ONLY (alcohol hand rub does NOT kill C. diff spores)" },
      { front: "Neutropenic / Protective Isolation", back: "Private room, strict handwashing, NO fresh flowers/raw produce, mask out of room" },
    ],
  },
  {
    id: "delegation",
    title: "RN / LPN / UAP Delegation Rules",
    category: "Leadership & Management",
    cards: [
      { front: "What tasks belong strictly to the RN (Never Delegate)?", back: "EAT: Initial Assessment/Evaluation, Teaching (initial), and clinical Judgment/blood transfusions/IV push meds" },
      { front: "Appropriate tasks for LPN / LVN", back: "Stable chronic clients, oral/IM/SubQ meds, wound care, ostomy care, reinforcement of teaching, Trach suctioning" },
      { front: "Appropriate tasks for UAP / CNA", back: "Routine vital signs on stable clients, ADLs, intake & output, ambulation, feeding non-dysphagic clients" },
    ],
  },
];

export interface LibraryVideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  slideTag: string;
  slideHeading: string;
  slideBullets: string[];
  summary: string;
  keyTakeaways: string[];
}

export interface LibraryPodcastItem {
  id: string;
  episode: string;
  title: string;
  duration: string;
  category: string;
  locked?: boolean;
  summary: string;
  keyTakeaways: string[];
}

export interface LibraryDocumentItem {
  id: string;
  title: string;
  clientNeed: string;
  pages: string;
  locked?: boolean;
  summary: string;
  keyTakeaways: string[];
}

export const CONTENT_VIDEOS: LibraryVideoItem[] = [
  {
    id: "vid-1-1-testing-strategies",
    title: "1.1 Testing Strategies",
    category: "Foundations",
    duration: "41 min",
    slideTag: "FOUNDATIONS",
    slideHeading: "Clinical Decision Priority",
    slideBullets: ["ABCs & Maslow Hierarchy", "Acute vs. Chronic Triage", "Least Invasive First"],
    summary:
      "Master systematic NCLEX question dissection using ABCs, Maslow, acute vs. chronic instability, and therapeutic communication principles.",
    keyTakeaways: [
      "Assess unstable, acute, or systemic findings before chronic stable complaints",
      "Never pick 'notify the provider' if an immediate bedside nursing assessment or safety action is missing",
      "Watch for absolute qualifiers ('always', 'never', 'all') that signal trap distractors",
    ],
  },
  {
    id: "vid-1-2-all-about-ngn",
    title: "1.2 All about NGN",
    category: "On-Demand Courses",
    duration: "51 min",
    slideTag: "NGN 2026",
    slideHeading: "CJMM 6-Step Case Studies",
    slideBullets: ["Recognize & Analyze Cues", "Bow-Tie & Matrix Scoring", "Partial Credit Rules"],
    summary:
      "Complete walkthrough of Next Generation NCLEX (NGN) item types, NCSBN Clinical Judgment Measurement Model (CJMM), and (+/-) partial-credit scoring.",
    keyTakeaways: [
      "For (+/-) SATA items, only select options you are confident are correct to avoid losing earned points",
      "In Bow-Tie questions, identify the central condition first before pairing interventions and parameters to monitor",
      "Always review updated Vital Signs and Nurse's Notes tabs across unfolding case frames",
    ],
  },
  {
    id: "vid-1-2-ngn-strategies",
    title: "1.2 Next Gen NCLEX Testing Strategies",
    category: "Foundations",
    duration: "41 min",
    slideTag: "STRATEGY",
    slideHeading: "Matrix & Highlighting Cues",
    slideBullets: ["Separate Expected vs Urgent", "Eliminate Distractor Therapies", "Confirm Safety First"],
    summary:
      "Step-by-step framework for solving Highlight Text, Matrix Grid, and Cloze Drop-Down questions under realistic NCLEX pacing.",
    keyTakeaways: [
      "Re-read EHR exhibits looking specifically for abnormal trends rather than isolated baseline values",
      "Compare indicated vs. contraindicated rows independently across each client diagnosis",
      "Pace unfolding cases at ~6–8 minutes total for all 6 sub-items",
    ],
  },
  {
    id: "vid-1-3-updates",
    title: "1.3 2026 NCLEX® Updates",
    category: "Foundations",
    duration: "30 min",
    slideTag: "BLUEPRINT",
    slideHeading: "Updated Test Plan Breakdown",
    slideBullets: ["85–150 Adaptive CAT Items", "Client Needs Weighting", "Safety & Med Calculation"],
    summary:
      "Overview of current NCSBN NCLEX-RN & NCLEX-PN test plan distributions, adaptive passing threshold rules, and high-yield blueprint shifts.",
    keyTakeaways: [
      "Computer Adaptive Testing adjusts difficulty dynamically around the 95% confidence passing standard",
      "Management of Care and Pharmacological Therapies carry the heaviest clinical decision weighting",
      "Minimum test stops at 85 questions; maximum length is 150 questions including unscored pretest items",
    ],
  },
  {
    id: "vid-2-1-cardiac",
    title: "2.1 Acute Coronary Syndrome & Shock",
    category: "Adult Health",
    duration: "44 min",
    slideTag: "ADULT HEALTH",
    slideHeading: "STEMI & Hemodynamics",
    slideBullets: ["MONA Sequence Limits", "Cardiogenic vs Hypovolemic", "Vasoactive Titration"],
    summary:
      "Distinguish angina, NSTEMI, and STEMI interventions alongside rapid titration targets for dopamine, norepinephrine, and nitroglycerin.",
    keyTakeaways: [
      "Check troponin I/T trends, ST elevation leads, and 12-lead ECG within 10 minutes of chest pain",
      "Withhold nitroglycerin if SBP < 90 mmHg or recent PDE-5 inhibitor use (sildenafil)",
      "Monitor urine output >= 30 mL/hr as the bedside window into renal perfusion",
    ],
  },
  {
    id: "vid-2-2-pharmacology",
    title: "2.2 High-Alert Cardiac & Anticoagulants",
    category: "Pharmacology",
    duration: "38 min",
    slideTag: "PHARMACOLOGY",
    slideHeading: "Antidotes & Lab Targets",
    slideBullets: ["Heparin -> aPTT / Protamine", "Warfarin -> INR / Vit K", "Digoxin -> K+ & Halos"],
    summary:
      "High-yield pharmacology lecture covering narrow-therapeutic-index cardiovascular medications, electrolyte interactions, and reversal protocols.",
    keyTakeaways: [
      "Warfarin therapeutic INR for DVT/AFib: 2.0 – 3.0; prosthetic valve up to 3.5",
      "Heparin IV infusion targets aPTT 1.5–2.5x control (~46–70 sec); monitor platelets for HIT",
      "Always check apical pulse for 60 full seconds and serum potassium before giving digoxin",
    ],
  },
];

export const CONTENT_PODCASTS: LibraryPodcastItem[] = [
  {
    id: "pod-ep-93",
    episode: "EP 93",
    title: "EP 93 - Blood Transfusion Reactions",
    duration: "22 min",
    category: "Podcasts",
    locked: true,
    summary:
      "Rapid recognition and immediate nursing sequence for acute hemolytic, febrile non-hemolytic, allergic/anaphylactic, and TACO transfusion reactions.",
    keyTakeaways: [
      "First step for ANY suspected reaction: STOP the transfusion immediately, keep IV patent with 0.9% NS using NEW tubing",
      "Acute hemolytic reaction: flank/back pain, hemoglobinuria, fever, chills, hypotension",
      "Infuse PRBCs slowly during the first 15 minutes while staying at the bedside",
    ],
  },
  {
    id: "pod-ep-92",
    episode: "EP 92",
    title: "EP 92 - Pheochromocytoma",
    duration: "18 min",
    category: "Podcasts",
    locked: true,
    summary:
      "Catecholamine-secreting adrenal tumor pathophysiology, severe paroxysmal hypertension, and the strict no-abdomen-palpation NCLEX safety rule.",
    keyTakeaways: [
      "NEVER palpate the abdomen of a client with suspected pheochromocytoma (can trigger hypertensive crisis)",
      "Classic triad: severe pounding headache, diaphoresis, tachycardia/palpitations",
      "Administer alpha-blockers (phenoxybenzamine) BEFORE beta-blockers pre-op",
    ],
  },
  {
    id: "pod-ep-91",
    episode: "EP 91",
    title: "EP 91 - What to Do to Get Ready for Clinicals",
    duration: "11 min",
    category: "Podcasts",
    locked: true,
    summary:
      "Practical nurse educator tips on shift handoff organization, SBAR communication, med-pass safety checks, and building NCLEX thinking during rotations.",
    keyTakeaways: [
      "Compare today's morning labs against baseline admission values before preparing medications",
      "Use SBAR concisely when calling providers: Situation, Background, Assessment, Recommendation",
      "Group care around focused bedside safety checks on every room entry",
    ],
  },
  {
    id: "pod-ep-90",
    episode: "EP 90",
    title: "EP 90 - Meningitis",
    duration: "14 min",
    category: "Podcasts",
    locked: true,
    summary:
      "Bacterial vs. viral meningitis cues, Droplet Precautions timeline, Kernig/Brudzinski signs, and ICP management during lumbar puncture.",
    keyTakeaways: [
      "Initiate Droplet Precautions immediately until 24 hours of effective antibiotic therapy",
      "Dim lights, quiet room, elevate HOB 30 degrees, maintain seizure precautions",
      "Give dexamethasone alongside/just before first dose of antibiotics when ordered",
    ],
  },
  {
    id: "pod-ep-89",
    episode: "EP 89",
    title: "EP 89 - Sepsis-3 Early Recognition",
    duration: "19 min",
    category: "Podcasts",
    locked: true,
    summary:
      "1-hour Surviving Sepsis bundle walkthrough: cultures first, broad-spectrum antibiotics, 30 mL/kg crystalloids, and norepinephrine for fluid-refractory shock.",
    keyTakeaways: [
      "Obtain 2 sets of blood cultures before antibiotics, without delaying antibiotics > 45 minutes",
      "Track serum lactate clearance and urine output >= 0.5 mL/kg/hr",
    ],
  },
  {
    id: "pod-ep-88",
    episode: "EP 88",
    title: "EP 88 - Fetal Heart Rate & VEAL CHOP",
    duration: "16 min",
    category: "Podcasts",
    locked: true,
    summary:
      "Audio drill on Variable, Early, Accelerations, and Late decelerations with LION intrauterine resuscitation cues.",
    keyTakeaways: [
      "Late decelerations: turn off oxytocin (Pitocin), turn left lateral, increase IV lactated Ringer's, O2 via non-rebreather",
      "Variable decelerations: reposition mother (Trendelenburg / knee-chest) to relieve cord compression",
    ],
  },
];

export const CONTENT_DOCUMENTS: LibraryDocumentItem[] = [
  {
    id: "doc-1-1-testing",
    title: "1.1 Testing Strategies",
    clientNeed: "Physiological Adaptation",
    pages: "8-page study sheet",
    locked: true,
    summary:
      "Printable NCLEX clinical judgment cheat sheet covering ABC prioritization, Maslow's hierarchy, delegation boundaries, and NGN distractor elimination.",
    keyTakeaways: [
      "Airway -> Breathing -> Circulation always supersedes chronic comfort or teaching requests",
      "RN keeps Initial Assessment, Initial Teaching, Evaluation, Blood Transfusions, and IV Push medications",
    ],
  },
  {
    id: "doc-1-3-updates",
    title: "1.3 2026 NCLEX® Updates",
    clientNeed: "Physiological Adaptation",
    pages: "6-page study sheet",
    locked: true,
    summary:
      "Quick-reference blueprint guide summarizing NCLEX-RN & NCLEX-PN Client Needs distributions and NGN scoring rules.",
    keyTakeaways: [
      "Understand Polytomous (+/-), 0/1, and Rationale scoring mechanics across NGN items",
      "Review minimum (85) vs maximum (150) CAT exam length and 5-hour total limit",
    ],
  },
  {
    id: "doc-1-4-exam-week",
    title: "1.4 Tips for the Week of Your NCLEX",
    clientNeed: "Physiological Adaptation",
    pages: "5-page checklist",
    locked: true,
    summary:
      "Final-week study taper schedule, Pearson VUE check-in rules, anxiety grounding techniques, and normal lab value quick scan.",
    keyTakeaways: [
      "Stop cramming full CAT exams 48 hours prior; focus on light flashcards and normal lab ranges",
      "Bring an unexpired government-issued ID matching your ATT registration name exactly",
    ],
  },
  {
    id: "doc-2-1-heme-labs",
    title: "2.1 Hematology & Coagulation Labs",
    clientNeed: "Reduction of Risk Potential",
    pages: "10-page study sheet",
    locked: true,
    summary:
      "Comprehensive reference table for CBC, Hgb/Hct, Platelets, WBC, ANC neutropenia thresholds, PT/INR, aPTT, and D-dimer monitoring.",
    keyTakeaways: [
      "Platelets < 50,000/mm³ = bleeding precautions; < 20,000/mm³ = spontaneous hemorrhage risk",
      "ANC < 1,000/mm³ = neutropenic precautions (private room, no raw produce or fresh flowers)",
    ],
  },
  {
    id: "doc-2-2-electrolytes",
    title: "2.2 Serum Electrolytes & ABG Interpretation",
    clientNeed: "Physiological Adaptation",
    pages: "9-page study sheet",
    locked: true,
    summary:
      "ROME mnemonic guide for ABGs alongside emergency ECG signatures and nursing interventions for Na+, K+, Ca2+, and Mg2+ imbalances.",
    keyTakeaways: [
      "Hyperkalemia (> 5.0): peaked T waves -> Calcium gluconate first, then Regular insulin + D50",
      "ROME: Respiratory Opposite (pH up, PaCO2 down), Metabolic Equal (pH & HCO3 move together)",
    ],
  },
  {
    id: "doc-3-1-pharmacology",
    title: "3.1 Black Box Warnings & High-Alert Meds",
    clientNeed: "Pharmacological & Parenteral Therapies",
    pages: "12-page study sheet",
    locked: true,
    summary:
      "Consolidated drug-safety outline covering aminoglycosides, vancomycin (Red Man vs nephrotoxicity), lithium, warfarin, MAOIs, and magnesium sulfate.",
    keyTakeaways: [
      "Vancomycin trough goal: 10–20 mcg/mL; slow infusion rate over >= 60 min if flushing occurs",
      "Stop Magnesium Sulfate immediately if DTRs disappear, RR < 12/min, or UO < 30 mL/hr",
    ],
  },
];

export interface ContentModule {
  id: string;
  subject: string;
  duration: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
}

export const CONTENT_MODULES: ContentModule[] = [
  {
    id: "mod-shock-sepsis",
    subject: "Physiological Adaptation",
    duration: "24 min lesson",
    title: "Sepsis-3 Recognition, Lactate & Vasopressor Priorities",
    summary:
      "Distinguish compensated SIRS from septic shock: obtain blood cultures before broad-spectrum antibiotics, infuse 30 mL/kg crystalloids, and escalate to norepinephrine if MAP < 65 mmHg.",
    keyTakeaways: [
      "Target MAP >= 65 mmHg and urine output >= 0.5 mL/kg/hr",
      "Draw two sets of blood cultures BEFORE starting broad-spectrum IV antibiotics",
      "Watch lactate trends every 2–4 hours to confirm perfusion recovery",
    ],
  },
  {
    id: "mod-cardiac-hf",
    subject: "Pharmacology",
    duration: "28 min lesson",
    title: "Heart Failure Diuretics, Digoxin & ACE/ARNI Monitoring",
    summary:
      "Recognize electrolyte traps with loop diuretics, digoxin toxicity precipitates, and angioedema warnings on ACE inhibitors.",
    keyTakeaways: [
      "Hold digoxin and notify provider for apical HR < 60 bpm, hypokalemia (<3.5), or yellow-green halos",
      "Monitor serum creatinine, potassium, and persistent dry cough / lip swelling on lisinopril",
      "Daily weight gain >= 2 lb (0.9 kg) in 24 hr signals acute fluid retention",
    ],
  },
  {
    id: "mod-ob-veal",
    subject: "Maternal & Newborn",
    duration: "22 min lesson",
    title: "Fetal Heart Rate Decelerations (VEAL CHOP) & Oxytocin Safety",
    summary:
      "Master rapid bedside triage during intrapartum monitoring using VEAL CHOP and immediate intrauterine resuscitation steps.",
    keyTakeaways: [
      "Variable -> Cord compression -> Reposition mother left-lateral",
      "Early -> Head compression -> Normal finding, continue monitoring",
      "Accelerations -> Okay -> Reassuring oxygenation",
      "Late -> Placental insufficiency -> Stop oxytocin, give O2, left side-lying, IV fluid bolus",
    ],
  },
  {
    id: "mod-electrolytes",
    subject: "Med-Surg / Adult Health",
    duration: "20 min lesson",
    title: "Potassium, Sodium & Calcium Crisis ECG Changes",
    summary:
      "Spot peaked T waves vs U waves instantly and learn strict IV potassium administration rules (never IV push).",
    keyTakeaways: [
      "Hyperkalemia: Peaked T waves, widened QRS -> Calcium gluconate protects myocardium first, then insulin + D50",
      "Hypokalemia: U waves, ST depression, risk of digoxin toxicity",
      "Never administer KCl IV push; infuse via pump <= 10 mEq/hr peripherally",
    ],
  },
  {
    id: "mod-mental-lithium",
    subject: "Mental Health",
    duration: "19 min lesson",
    title: "Lithium Toxicity, Serotonin Syndrome & Suicide Safety",
    summary:
      "Differentiate SSRI + MAOI serotonin syndrome from neuroleptic malignant syndrome and recognize lithium salt/hydration interactions.",
    keyTakeaways: [
      "Lithium therapeutic index: 0.6 – 1.2 mEq/L; low sodium or dehydration spikes toxicity",
      "Serotonin syndrome: hyperreflexia, clonus, diaphoresis, agitation — stop offending agents immediately",
      "Direct, clear questioning about suicide intent does NOT increase risk",
    ],
  },
  {
    id: "mod-peds-airway",
    subject: "Pediatrics",
    duration: "21 min lesson",
    title: "Pediatric Airway Emergencies: Epiglottitis vs Croup",
    summary:
      "Protect the airway in acute epiglottitis (never inspect throat with tongue blade) versus barking cough stridor management in laryngotracheobronchitis.",
    keyTakeaways: [
      "Epiglottitis: 4 Ds (Drooling, Dysphagia, Dysphonia, Distress) + tripod posture — keep calm & intubation ready",
      "Croup (barking cough): Cool mist + racemic epinephrine + oral/IM dexamethasone",
      "Pyloric stenosis: Olive-shaped RUQ mass + projectile non-bilious vomiting",
    ],
  },
];

export interface LiveEventItem {
  id: string;
  title: string;
  cadence: string;
  instructor: string;
  description: string;
  badge: string;
}

export const LIVE_EVENTS_SCHEDULE: LiveEventItem[] = [
  {
    id: "evt-mwf-pharm",
    title: "M/W/F Live Q-Bank & Pharmacology Breakdown",
    cadence: "Mon, Wed, Fri • 7:00 PM EST",
    instructor: "NurseFord RN Clinical Educators",
    description:
      "Over 50 hours/month of live Q-Bank rationale walkthroughs covering high-alert medications, prioritization, and SATA traps.",
    badge: "Live Coaching",
  },
  {
    id: "evt-3day-review",
    title: "3-Day Live Comprehensive NCLEX Review Bootcamp",
    cadence: "Fri – Sun • Full-Day Intensive",
    instructor: "DNP & MSN Nurse Faculty",
    description:
      "End-to-end systems review paired with our printable e-workbook, Readiness Predictor check-ins, and live Q&A.",
    badge: "Bootcamp",
  },
  {
    id: "evt-ngn-cases",
    title: "Unfolding NGN Case Studies & Bow-Tie Workshop",
    cadence: "Thursdays • 6:30 PM EST",
    instructor: "NGN Curriculum Lead",
    description:
      "Step-by-step practice solving 6-part NCSBN clinical judgment cases, matrix grids, and partial-credit scoring strategy.",
    badge: "NGN 2026",
  },
];

export interface BreakdownChild {
  name: string;
  filter: (q: QBankQuestion) => boolean;
}

export interface BreakdownGroup {
  name: string;
  expandable: boolean;
  filter: (q: QBankQuestion) => boolean;
  children: BreakdownChild[];
}

export const CLIENT_NEEDS_GROUPS: BreakdownGroup[] = [
  {
    name: "Safe and Effective Care Environment",
    expandable: true,
    filter: (q) =>
      ["Safe & Effective Care Environment", "Management of Care"].includes(
        q.clientNeed
      ),
    children: [
      {
        name: "Management of Care",
        filter: (q) => q.clientNeed === "Management of Care",
      },
      {
        name: "Safety and Infection Control",
        filter: (q) => q.clientNeed === "Safe & Effective Care Environment",
      },
    ],
  },
  {
    name: "Physiological Integrity",
    expandable: true,
    filter: (q) =>
      [
        "Physiological Adaptation",
        "Pharmacological & Parenteral Therapies",
        "Reduction of Risk Potential",
      ].includes(q.clientNeed),
    children: [
      {
        name: "Pharmacological & Parenteral Therapies",
        filter: (q) => q.clientNeed === "Pharmacological & Parenteral Therapies",
      },
      {
        name: "Reduction of Risk Potential",
        filter: (q) => q.clientNeed === "Reduction of Risk Potential",
      },
      {
        name: "Physiological Adaptation",
        filter: (q) => q.clientNeed === "Physiological Adaptation",
      },
    ],
  },
  {
    name: "Health Promotion and Maintenance",
    expandable: false,
    filter: (q) => q.clientNeed === "Health Promotion & Maintenance",
    children: [],
  },
  {
    name: "Psychosocial Integrity",
    expandable: false,
    filter: (q) => q.clientNeed === "Psychosocial Integrity",
    children: [],
  },
];

export const SUBJECT_LESSON_GROUPS: BreakdownGroup[] = [
  {
    name: "Adult Health",
    expandable: true,
    filter: (q) => q.subject.startsWith("Med-Surg /"),
    children: [
      {
        name: "Cardiovascular & Hematology",
        filter: (q) =>
          q.subject === "Med-Surg / Adult Health" ||
          q.subject === "Med-Surg / Hematology",
      },
      {
        name: "Respiratory Disorders",
        filter: (q) => q.subject === "Med-Surg / Respiratory",
      },
      {
        name: "Endocrine & GI Systems",
        filter: (q) =>
          q.subject === "Med-Surg / Endocrine" || q.subject === "Med-Surg / GI",
      },
      {
        name: "Neurological & Musculoskeletal",
        filter: (q) => q.subject === "Med-Surg / Neuro",
      },
    ],
  },
  {
    name: "Child Health",
    expandable: true,
    filter: (q) => q.subject === "Pediatrics",
    children: [
      {
        name: "Pediatric Acute & Congenital Care",
        filter: (q) => q.subject === "Pediatrics",
      },
      {
        name: "Growth, Development & Immunizations",
        filter: (q) =>
          q.subject === "Pediatrics" || q.subject === "Maternal-Newborn",
      },
    ],
  },
  {
    name: "Critical Care",
    expandable: true,
    filter: (q) => q.subject === "Critical Care",
    children: [
      {
        name: "Shock, Sepsis & Hemodynamics",
        filter: (q) => q.subject === "Critical Care",
      },
      {
        name: "ABGs & Mechanical Ventilation",
        filter: (q) =>
          q.subject === "Critical Care" ||
          q.subject === "Med-Surg / Respiratory",
      },
    ],
  },
  {
    name: "Fundamentals",
    expandable: true,
    filter: (q) => q.subject === "Fundamentals of Nursing",
    children: [
      {
        name: "Safety, Mobility & Infection Control",
        filter: (q) => q.subject === "Fundamentals of Nursing",
      },
      {
        name: "Basic Care, Tubes & Oxygenation",
        filter: (q) =>
          q.subject === "Fundamentals of Nursing" ||
          q.subject === "Med-Surg / Respiratory",
      },
    ],
  },
  {
    name: "Leadership & Management",
    expandable: true,
    filter: (q) =>
      q.subject === "Prioritization & Delegation" ||
      q.subject === "Scope & Delegation",
    children: [
      {
        name: "Prioritization & Triage",
        filter: (q) => q.subject === "Prioritization & Delegation",
      },
      {
        name: "Delegation & Scope of Practice",
        filter: (q) => q.subject === "Scope & Delegation",
      },
    ],
  },
  {
    name: "Maternal & Newborn Health",
    expandable: true,
    filter: (q) => q.subject === "Maternal-Newborn",
    children: [
      {
        name: "Antepartum & High-Risk Pregnancy",
        filter: (q) => q.subject === "Maternal-Newborn",
      },
      {
        name: "Intrapartum, Postpartum & Newborn",
        filter: (q) => q.subject === "Maternal-Newborn",
      },
    ],
  },
  {
    name: "Mental Health",
    expandable: true,
    filter: (q) => q.subject === "Mental Health",
    children: [
      {
        name: "Mood, Anxiety & Thought Disorders",
        filter: (q) => q.subject === "Mental Health",
      },
      {
        name: "Therapeutic Communication & Pharmacology",
        filter: (q) =>
          q.subject === "Mental Health" || q.subject === "Pharmacology",
      },
    ],
  },
  {
    name: "Pharmacology",
    expandable: true,
    filter: (q) =>
      q.subject === "Pharmacology" || q.subject === "Dosage Calculation",
    children: [
      {
        name: "High-Alert & Toxicity Monitoring",
        filter: (q) => q.subject === "Pharmacology",
      },
      {
        name: "Dosage Calculations & IV Infusions",
        filter: (q) => q.subject === "Dosage Calculation",
      },
    ],
  },
  {
    name: "Nutrition",
    expandable: true,
    filter: (q) =>
      q.subject === "Med-Surg / GI" ||
      q.subject === "Med-Surg / Endocrine" ||
      /potassium|diet|glucose|insulin|pancreatitis|tpn/i.test(
        `${q.question} ${q.rationale}`
      ),
    children: [
      {
        name: "Therapeutic Diets & Fluids/Electrolytes",
        filter: (q) =>
          q.subject === "Med-Surg / GI" ||
          /potassium|diet|pancreatitis|electrolyte/i.test(
            `${q.question} ${q.rationale}`
          ),
      },
      {
        name: "Endocrine Nutrition & Metabolic Support",
        filter: (q) => q.subject === "Med-Surg / Endocrine",
      },
    ],
  },
];

export type QuestionPoolOption =
  | "all"
  | "unused"
  | "bookmarked"
  | "incorrect"
  | "correct"
  | "skipped";

export type DifficultyOption = "Any" | "Easy" | "Medium" | "Hard";

export interface CustomQuizFilterOptions {
  clientNeeds?: string[];
  subjects?: string[];
  caseStudies?: "none" | "mixed" | "only";
  pool?: QuestionPoolOption;
  difficulty?: DifficultyOption;
  bookmarkedIds?: Record<string, boolean>;
}

export function filterCustomQuizQuestions(
  questions: QBankQuestion[],
  opts: CustomQuizFilterOptions
): QBankQuestion[] {
  const needGroups = opts.clientNeeds?.length
    ? CLIENT_NEEDS_GROUPS.filter((g) => opts.clientNeeds!.includes(g.name))
    : [];
  const subjGroups = opts.subjects?.length
    ? SUBJECT_LESSON_GROUPS.filter((g) => opts.subjects!.includes(g.name))
    : [];

  return questions.filter((q) => {
    if (needGroups.length > 0 && !needGroups.some((g) => g.filter(q))) {
      return false;
    }
    if (subjGroups.length > 0 && !subjGroups.some((g) => g.filter(q))) {
      return false;
    }
    if (opts.difficulty && opts.difficulty !== "Any" && q.difficulty !== opts.difficulty) {
      return false;
    }
    if (opts.caseStudies === "only") {
      const isCaseLike =
        q.difficulty === "Hard" ||
        q.question.length >= 165 ||
        /monitoring|provider|priority|assessment/i.test(q.question);
      if (!isCaseLike) return false;
    }
    if (opts.pool === "bookmarked" && opts.bookmarkedIds) {
      if (!opts.bookmarkedIds[q.id]) return false;
    }
    return true;
  });
}

export interface StoredTestRecord {
  id: string;
  mode: string;
  dateIso: string;
  total: number;
  correct: number;
  pct: number;
  bySubject: Record<string, { total: number; correct: number }>;
}

export function getStoredQBankHistory(panelSlug: string): StoredTestRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(`nurseford_qbank_history_${panelSlug}`);
    return raw ? (JSON.parse(raw) as StoredTestRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveQBankTestRecord(
  panelSlug: string,
  record: StoredTestRecord
) {
  if (typeof window === "undefined") return;
  try {
    const existing = getStoredQBankHistory(panelSlug);
    localStorage.setItem(
      `nurseford_qbank_history_${panelSlug}`,
      JSON.stringify([record, ...existing].slice(0, 30))
    );
  } catch {}
}
