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
