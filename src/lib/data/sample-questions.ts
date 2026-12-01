export interface SampleQuestion {
  id: string;
  track: "NCLEX-RN" | "NCLEX-PN";
  subject: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  rationale: string;
}

export const DAILY_SAMPLE_COUNT = 8;
export const SAMPLE_CYCLE_DAYS = 7;

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 1 (Questions 1–8)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day1-rn-medsurg-heart-failure",
    track: "NCLEX-RN",
    subject: "Med-Surg / Adult Health",
    difficulty: "Hard",
    question:
      "A 68-year-old client with chronic heart failure is prescribed furosemide 40 mg IV daily and digoxin 0.25 mg orally daily. Which laboratory finding requires the nurse's immediate priority intervention?",
    options: [
      "Serum sodium 136 mEq/L",
      "Serum potassium 2.9 mEq/L",
      "Serum digoxin level 1.1 ng/mL",
      "Blood urea nitrogen (BUN) 22 mg/dL",
    ],
    correctIndex: 1,
    rationale:
      "Hypokalemia (potassium < 3.5 mEq/L) dramatically potentiates myocardial sensitivity to digoxin toxicity, placing the client at high risk for ventricular dysrhythmias. Furosemide is a potassium-wasting loop diuretic, so potassium 2.9 mEq/L is critically low. Sodium 136 mEq/L and digoxin 1.1 ng/mL (therapeutic 0.5–2.0 ng/mL) are within normal ranges.",
  },
  {
    id: "day1-rn-pharm-heparin-protamine",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "A client receiving a continuous IV heparin infusion for acute deep vein thrombosis develops epistaxis and hematuria. The aPTT is 138 seconds (control: 30 seconds). Which medication should the nurse anticipate administering immediately?",
    options: [
      "Vitamin K (Phytonadione)",
      "Protamine sulfate",
      "Enoxaparin sodium",
      "Fresh frozen plasma (FFP)",
    ],
    correctIndex: 1,
    rationale:
      "Protamine sulfate is the specific antidote that binds and neutralizes unfractionated heparin. Therapeutic aPTT is typically 1.5–2.5 times control (45–75 seconds); 138 seconds with active bleeding indicates toxicity. Vitamin K reverses warfarin, while enoxaparin would worsen anticoagulation.",
  },
  {
    id: "day1-pn-fundamentals-ppe-removal",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "A licensed practical nurse (LPN) has finished caring for a client on both airborne and contact precautions. In which sequence should personal protective equipment (PPE) be removed?",
    options: [
      "Gloves, goggles/face shield, gown, mask/respirator",
      "Mask/respirator, gown, gloves, goggles/face shield",
      "Gown, gloves, mask/respirator, goggles/face shield",
      "Goggles/face shield, gloves, gown, mask/respirator",
    ],
    correctIndex: 0,
    rationale:
      "CDC doffing order removes the most contaminated items first: Gloves -> Goggles/face shield -> Gown -> Mask or N95 respirator (removed outside the room for airborne precautions).",
  },
  {
    id: "day1-pn-dosage-calc-iv-rate",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Medium",
    question:
      "The provider prescribes 1,000 mL of 0.9% Normal Saline to infuse over 8 hours. The gravity tubing drop factor is 15 gtt/mL. What is the correct flow rate in drops per minute (gtt/min)?",
    options: ["21 gtt/min", "31 gtt/min", "42 gtt/min", "125 gtt/min"],
    correctIndex: 1,
    rationale:
      "Flow rate = (Volume in mL × Drop factor) ÷ Time in minutes = (1,000 × 15) ÷ (8 × 60) = 15,000 ÷ 480 = 31.25 -> 31 gtt/min. (125 mL/hr is the pump rate, not gravity gtt/min).",
  },
  {
    id: "day1-rn-exit-triage-priority",
    track: "NCLEX-RN",
    subject: "Prioritization & Delegation",
    difficulty: "Hard",
    question:
      "After morning report, which assigned client should the medical-surgical registered nurse assess first?",
    options: [
      "A 52-year-old with acute pancreatitis requesting pain medication for epigastric pain 8/10",
      "A 64-year-old post-thyroidectomy client reporting tingling around the mouth and finger spasms",
      "A 70-year-old with COPD with an oxygen saturation of 90% on 2 L/min nasal cannula",
      "A 45-year-old 1 day post-laparotomy with 40 mL serosanguinous drainage in the bulb drain",
    ],
    correctIndex: 1,
    rationale:
      "Circumoral paresthesia and carpopedal spasm post-thyroidectomy indicate acute hypocalcemia from parathyroid injury, which can progress rapidly to laryngospasm and airway obstruction. Keep IV calcium gluconate ready.",
  },
  {
    id: "day1-rn-critical-care-sepsis",
    track: "NCLEX-RN",
    subject: "Critical Care",
    difficulty: "Hard",
    question:
      "A client with urosepsis has temperature 102.8°F (39.3°C), HR 124/min, RR 26/min, BP 84/48 mmHg, and serum lactate 4.2 mmol/L. What is the immediate priority resuscitation action?",
    options: [
      "Administer IV antibiotics within 3 hours",
      "Initiate rapid IV crystalloid fluid resuscitation at 30 mL/kg",
      "Start peripheral norepinephrine at 2 mcg/min immediately",
      "Transport the client to CT for abdominal imaging",
    ],
    correctIndex: 1,
    rationale:
      "In septic shock (hypotension + lactate > 4 mmol/L), the 1-hour Surviving Sepsis bundle prioritizes rapid 30 mL/kg IV crystalloid bolus alongside blood cultures and broad-spectrum antibiotics within 1 hour. Vasopressors follow if MAP remains < 65 mmHg after fluids.",
  },
  {
    id: "day1-pn-scope-assignment",
    track: "NCLEX-PN",
    subject: "Scope & Delegation",
    difficulty: "Medium",
    question:
      "Which client is most appropriate for the charge nurse to assign to an LPN/LVN?",
    options: [
      "A client admitted 2 hours ago with chest pain awaiting emergency cardiac catheterization",
      "A stable client 2 days post-cholecystectomy needing dressing change and established ostomy care",
      "A newly diagnosed Type 1 diabetic requiring initial insulin self-injection education",
      "A client transferred from the ICU 1 hour ago after acute respiratory distress stabilization",
    ],
    correctIndex: 1,
    rationale:
      "LPN/LVN scope covers stable clients with predictable outcomes requiring routine wound care, ostomy maintenance, and scheduled medications. Acute unstable admissions, recent ICU transfers, and initial teaching require RN assessment.",
  },
  {
    id: "day1-pn-hypoglycemia-rule15",
    track: "NCLEX-PN",
    subject: "Med-Surg / Endocrine",
    difficulty: "Medium",
    question:
      "An alert post-op client with diabetes becomes shaky and diaphoretic 2 hours after morning insulin. Capillary glucose is 54 mg/dL. What should the practical nurse do first?",
    options: [
      "Administer 1 mg glucagon IM into the deltoid",
      "Provide 4 oz (120 mL) of fruit juice or regular soda",
      "Call the provider and await a stat IV dextrose order",
      "Have the client eat their lunch tray when it arrives in 20 minutes",
    ],
    correctIndex: 1,
    rationale:
      "Per the Rule of 15, an alert client with glucose < 70 mg/dL who can swallow safely should immediately receive 15 g of fast-acting carbohydrate (4 oz fruit juice or regular soda) and be rechecked in 15 minutes.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 2 (Questions 9–16)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day2-rn-cardio-nitroglycerin",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "A client with stable angina asks about taking sublingual nitroglycerin at home. Which statement requires immediate correction by the nurse?",
    options: [
      "I will sit or lie down before placing the tablet under my tongue.",
      "I can take up to three tablets spaced 5 minutes apart before calling 911.",
      "I will store the tablets in a dark glass bottle away from heat and light.",
      "I should discard unused tablets 6 months after opening the bottle.",
    ],
    correctIndex: 1,
    rationale:
      "Current AHA guidelines advise calling 911 immediately if chest pain is not relieved—or worsens—5 minutes after the FIRST sublingual nitroglycerin dose (rather than waiting until 3 doses over 15 minutes). Sitting/lying down prevents orthostatic hypotension, and lightproof bottles preserve potency.",
  },
  {
    id: "day2-rn-ob-magnesium-toxicity",
    track: "NCLEX-RN",
    subject: "Maternal-Newborn",
    difficulty: "Hard",
    question:
      "A pregnant client at 35 weeks gestation receiving IV magnesium sulfate for severe preeclampsia has absent deep tendon reflexes, respiratory rate 10/min, and urine output 18 mL/hr. Which action should the nurse take first?",
    options: [
      "Reduce the magnesium sulfate infusion rate by half",
      "Stop the magnesium sulfate infusion immediately and prepare IV calcium gluconate",
      "Administer hydralazine 5 mg IV push",
      "Place the client in Trendelenburg position and start oxygen",
    ],
    correctIndex: 1,
    rationale:
      "Absent DTRs, respiratory depression (< 12/min), and oliguria (< 30 mL/hr) indicate acute magnesium toxicity. The priority is to discontinue the infusion immediately and prepare the antidote, calcium gluconate 10% IV.",
  },
  {
    id: "day2-rn-psych-lithium-toxicity",
    track: "NCLEX-RN",
    subject: "Mental Health",
    difficulty: "Medium",
    question:
      "A client taking lithium carbonate for bipolar I disorder reports nausea, coarse hand tremors, slurred speech, and diarrhea. Serum lithium level is 2.1 mEq/L. What instruction should the nurse reinforce once stabilized?",
    options: [
      "Restrict dietary sodium and limit daily fluids to 1 liter",
      "Maintain consistent daily sodium and fluid intake of 2–3 liters",
      "Double the evening lithium dose if a morning dose is skipped",
      "Take ibuprofen 800 mg daily to prevent lithium-induced headaches",
    ],
    correctIndex: 1,
    rationale:
      "Therapeutic lithium is 0.6–1.2 mEq/L; > 1.5–2.0 mEq/L causes toxicity. Low sodium intake or dehydration increases renal lithium reabsorption, driving toxicity. NSAIDs (like ibuprofen) also elevate lithium levels.",
  },
  {
    id: "day2-rn-peds-epiglottitis",
    track: "NCLEX-RN",
    subject: "Pediatrics",
    difficulty: "Hard",
    question:
      "A 4-year-old arrives in the emergency department sitting upright, leaning forward with chin thrust out, drooling, and exhibiting inspiratory stridor. What action is strictly contraindicated?",
    options: [
      "Keeping the child calm on the parent's lap",
      "Inspecting the posterior pharynx with a tongue depressor",
      "Notifying anesthesia and preparing emergency airway equipment",
      "Administering humidified blow-by oxygen as tolerated",
    ],
    correctIndex: 1,
    rationale:
      "Tripod positioning, drooling, dysphagia, and dysphonia are classic signs of acute epiglottitis. Never visualize the throat with a tongue blade or trigger crying/gagging, as this can provoke fatal laryngospasm and total airway obstruction.",
  },
  {
    id: "day2-pn-fundamentals-crutches",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "The practical nurse teaches a client how to walk down stairs using standard axillary crutches while non-weight-bearing on the right leg. Which sequence is correct?",
    options: [
      "Advance the left leg first, then both crutches together",
      "Advance both crutches and the affected right leg together, then step down with the left leg",
      "Step down with both feet first, then bring crutches down",
      "Advance the right leg alone before placing crutches down",
    ],
    correctIndex: 1,
    rationale:
      "Mnemonic: 'Up with the good, down with the bad.' Going DOWN stairs: move crutches (and affected weak/non-weight-bearing leg) down first, then bring the unaffected 'good' leg down.",
  },
  {
    id: "day2-pn-pharm-warfarin-diet",
    track: "NCLEX-PN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "A client prescribed warfarin sodium (Coumadin) asks about dietary habits. Which teaching statement by the LPN is most accurate?",
    options: [
      "Avoid all green vegetables completely while taking warfarin.",
      "Keep your daily intake of vitamin K-rich foods like spinach and kale consistent.",
      "Drink 2 glasses of cranberry juice daily to help clear the medication.",
      "Switch to over-the-counter aspirin if you notice minor bruising.",
    ],
    correctIndex: 1,
    rationale:
      "Vitamin K antagonizes warfarin. Clients do not need to eliminate green leafy vegetables, but must keep intake steady week-to-week so INR stays in therapeutic range (2.0–3.0). Aspirin raises bleeding risk and cranberry juice potentiates warfarin.",
  },
  {
    id: "day2-pn-dosage-calc-oral-med",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Easy",
    question:
      "A provider orders amoxicillin 750 mg PO every 8 hours. The pharmacy supplies amoxicillin oral suspension labeled 250 mg / 5 mL. How many milliliters should the nurse administer per dose?",
    options: ["7.5 mL", "10 mL", "15 mL", "20 mL"],
    correctIndex: 2,
    rationale:
      "Using Desired ÷ Have × Volume: (750 mg ÷ 250 mg) × 5 mL = 3 × 5 mL = 15 mL per dose.",
  },
  {
    id: "day2-pn-medsurg-stroke-dysphagia",
    track: "NCLEX-PN",
    subject: "Med-Surg / Neuro",
    difficulty: "Medium",
    question:
      "An LPN assists with feeding a client recovering from an ischemic stroke with mild left-sided facial weakness. Which nursing action best prevents aspiration?",
    options: [
      "Offer thin liquids through a straw to speed hydration",
      "Seat the client upright at 90 degrees with the chin tucked slightly during swallowing",
      "Place food on the weaker left side of the mouth",
      "Encourage the client to talk while chewing to monitor speech",
    ],
    correctIndex: 1,
    rationale:
      "High-Fowler's (90 degrees) plus chin-tuck posture narrows the airway entrance and protects against aspiration. Avoid straws (which propel thin liquids too fast) and place food on the unaffected strong side of the mouth.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 3 (Questions 17–24)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day3-rn-respiratory-chest-tube",
    track: "NCLEX-RN",
    subject: "Med-Surg / Respiratory",
    difficulty: "Hard",
    question:
      "A client with a right pneumothorax has a chest tube connected to a water-seal drainage system. The nurse observes continuous, vigorous bubbling in the water-seal chamber. What should the nurse suspect?",
    options: [
      "Normal lung re-expansion is occurring",
      "An air leak exists somewhere in the system or tubing connections",
      "The suction regulator pressure is set too low",
      "The chest tube is clotted and needs stripping",
    ],
    correctIndex: 1,
    rationale:
      "Intermittent bubbling in the water-seal chamber during exhalation/coughing is expected with a pneumothorax, whereas continuous vigorous bubbling indicates an air leak. Gently clamp briefly from patient outward or inspect connections to locate the leak. (Continuous gentle bubbling belongs in the suction control chamber, not the water-seal chamber.)",
  },
  {
    id: "day3-rn-endocrine-dka",
    track: "NCLEX-RN",
    subject: "Med-Surg / Endocrine",
    difficulty: "Hard",
    question:
      "A client admitted in diabetic ketoacidosis (DKA) has blood glucose 580 mg/dL, pH 7.18, and serum potassium 3.2 mEq/L. Which prescription should the nurse clarify before starting IV regular insulin?",
    options: [
      "0.9% Normal Saline infusion at 500 mL/hr",
      "Continuous regular insulin drip at 0.1 units/kg/hr",
      "Arterial blood gas monitoring every 2 hours",
      "Strict intake and output recording",
    ],
    correctIndex: 1,
    rationale:
      "Insulin drives potassium intracellularly, dropping serum potassium rapidly. In DKA, if serum K+ is < 3.3 mEq/L, IV insulin must be held until potassium replacement brings K+ >= 3.3 mEq/L to prevent fatal hypokalemic dysrhythmias.",
  },
  {
    id: "day3-rn-pharm-aminoglycoside",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "A client receiving IV gentamicin every 8 hours reports ringing in the ears and dizziness. Baseline creatinine was 0.9 mg/dL and is now 2.1 mg/dL. What is the nurse's priority action?",
    options: [
      "Administer the scheduled dose slowly over 90 minutes",
      "Hold the next dose and notify the provider immediately",
      "Collect a random blood level 1 hour after the next dose",
      "Reassure the client that mild tinnitus resolves after treatment",
    ],
    correctIndex: 1,
    rationale:
      "Gentamicin causes irreversible ototoxicity (tinnitus, vertigo, hearing loss) and nephrotoxicity (rising serum creatinine). Hold the medication immediately and alert the provider before additional toxicity occurs.",
  },
  {
    id: "day3-rn-ob-late-decelerations",
    track: "NCLEX-RN",
    subject: "Maternal-Newborn",
    difficulty: "Hard",
    question:
      "During active labor on an oxytocin (Pitocin) infusion, the electronic fetal monitor shows recurrent late decelerations dropping 20 bpm below baseline after each contraction. What should the nurse do first?",
    options: [
      "Prepare the client for immediate forceps delivery",
      "Turn the client to the left lateral position and stop the oxytocin infusion",
      "Perform a sterile vaginal exam to check cervical dilation",
      "Decrease the IV maintenance fluids to prevent overload",
    ],
    correctIndex: 1,
    rationale:
      "Late decelerations indicate uteroplacental insufficiency. Nursing priority (LION): Turn Left lateral, discontinue Pitocin, increase non-oxytocin IV fluids, and apply oxygen via nonrebreather mask.",
  },
  {
    id: "day3-pn-fundamentals-catheter",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "While caring for a client with an indwelling urinary catheter, which nursing intervention is essential to reduce catheter-associated urinary tract infection (CAUTI) risk?",
    options: [
      "Rest the drainage bag comfortably on the floor during ambulation",
      "Keep the drainage bag below bladder level and ensure tubing has no dependent loops",
      "Disconnect the catheter tubing twice daily for routine sterile saline irrigation",
      "Clean the perineal area only if visible stool is present",
    ],
    correctIndex: 1,
    rationale:
      "Keeping the collection bag below bladder level and free of dependent loops maintains downward gravity drainage and prevents urine reflux. Never break the closed drainage system unnecessarily.",
  },
  {
    id: "day3-pn-medsurg-potassium-foods",
    track: "NCLEX-PN",
    subject: "Nutrition",
    difficulty: "Easy",
    question:
      "A client with chronic kidney disease (CKD) must follow a low-potassium diet. Which meal selection demonstrates the client understands this dietary teaching?",
    options: [
      "Baked potato with skin, orange juice, and a banana",
      "Grilled chicken breast, white rice, and green beans",
      "Tomato soup, avocado salad, and cantaloupe",
      "Spinach omelet with dried apricots and whole milk",
    ],
    correctIndex: 1,
    rationale:
      "Chicken, white rice, and green beans are low in potassium. Potatoes, oranges/orange juice, bananas, tomatoes, avocados, spinach, and dried fruits are high-potassium foods restricted in CKD.",
  },
  {
    id: "day3-pn-dosage-calc-heparin",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Medium",
    question:
      "The order reads heparin 4,500 units subcutaneously every 12 hours. Available vial is labeled heparin 10,000 units/mL. How many mL should the nurse draw up?",
    options: ["0.25 mL", "0.45 mL", "0.9 mL", "2.2 mL"],
    correctIndex: 1,
    rationale:
      "4,500 units ÷ 10,000 units/mL = 0.45 mL. Use a tuberculin syringe for precision.",
  },
  {
    id: "day3-pn-peds-rsv-precautions",
    track: "NCLEX-PN",
    subject: "Pediatrics",
    difficulty: "Medium",
    question:
      "An infant hospitalized with respiratory syncytial virus (RSV) bronchiolitis is placed under isolation precautions. Which PPE must the practical nurse wear upon entering the room?",
    options: [
      "Fit-tested N95 respirator and sterile gloves",
      "Gown and gloves (Contact Precautions), adding mask/eye shield for close suctioning",
      "Shoe covers and hair bonnet only",
      "Standard precautions alone; RSV is not contagious via surfaces",
    ],
    correctIndex: 1,
    rationale:
      "RSV spreads primarily via direct contact with contaminated respiratory secretions and fomites, requiring Contact Precautions (gown + gloves), plus droplet/eye protection during aerosol/suction procedures.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 4 (Questions 25–32)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day4-rn-neuro-icp",
    track: "NCLEX-RN",
    subject: "Med-Surg / Neuro",
    difficulty: "Hard",
    question:
      "A client with severe traumatic brain injury has an intracranial pressure (ICP) monitor reading 24 mmHg. Which nursing intervention should be implemented?",
    options: [
      "Place the head of the bed flat and flex the client's hips",
      "Keep the head midline with head of bed elevated 30 degrees and avoid clustering stimulating care",
      "Suction the endotracheal tube aggressively for 25 seconds every hour",
      "Encourage the client to cough deeply and perform Valsalva maneuvers",
    ],
    correctIndex: 1,
    rationale:
      "Normal ICP is 5–15 mmHg; 24 mmHg is elevated. Neutral neck alignment + HOB 30 degrees promotes venous drainage without impairing cerebral perfusion. Hip flexion, prolonged suctioning (>10–15 s), and Valsalva increase ICP.",
  },
  {
    id: "day4-rn-pharm-vancomycin",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "Ten minutes after starting an IV vancomycin infusion, the client develops flushing over the face, neck, and upper chest along with pruritus. BP is 118/74 mmHg and airway is clear. What is the nurse's first action?",
    options: [
      "Administer epinephrine 0.3 mg IM for anaphylaxis",
      "Stop or slow the vancomycin infusion rate and notify the provider",
      "Discontinue vancomycin permanently and discard the bag",
      "Increase the IV infusion rate so the reaction passes sooner",
    ],
    correctIndex: 1,
    rationale:
      "Upper-body flushing and itching during rapid IV vancomycin infusion is Vancomycin Infusion Reaction ('Red Man Syndrome'), caused by histamine release—not true IgE anaphylaxis if normotensive without bronchospasm. Pause/slow the infusion (infuse over >= 60–120 min) and administer diphenhydramine as ordered.",
  },
  {
    id: "day4-rn-cardiac-afib-stroke",
    track: "NCLEX-RN",
    subject: "Med-Surg / Cardiac",
    difficulty: "Medium",
    question:
      "The telemetry monitor shows an irregularly irregular rhythm with absent P waves and a ventricular rate of 136 bpm in a client reporting palpitations. What major complication is this client at greatest long-term risk for if untreated?",
    options: [
      "Tension pneumothorax",
      "Ischemic thromboembolic stroke",
      "Pulmonary fibrosis",
      "Acute adrenal insufficiency",
    ],
    correctIndex: 1,
    rationale:
      "Irregularly irregular rhythm without distinct P waves is atrial fibrillation. Blood pools in the fibrillating atria, creating atrial mural thrombi that can embolize to the brain and cause ischemic stroke.",
  },
  {
    id: "day4-rn-psych-serotonin-syndrome",
    track: "NCLEX-RN",
    subject: "Mental Health",
    difficulty: "Hard",
    question:
      "A client taking fluoxetine (Prozac) starts linezolid for MRSA pneumonia and develops agitation, diaphoresis, hyperreflexia, ocular clonus, and fever 102.6°F (39.2°C). Which condition should the nurse suspect?",
    options: [
      "Extrapyramidal akathisia",
      "Serotonin syndrome",
      "Anticholinergic crisis",
      "Disulfiram reaction",
    ],
    correctIndex: 1,
    rationale:
      "Combining SSRIs (fluoxetine) with linezolid (which has weak MAOI activity) causes excessive serotonergic stimulation: autonomic instability (fever, diaphoresis), altered mental status (agitation), and neuromuscular hyperactivity (clonus, hyperreflexia).",
  },
  {
    id: "day4-pn-fundamentals-enema",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "In which position should the practical nurse place an adult client prior to administering a cleansing soap-suds enema?",
    options: [
      "Right Sims' lateral position",
      "Left Sims' lateral position with right knee flexed",
      "Prone position with pillow under abdomen",
      "High-Fowler's position",
    ],
    correctIndex: 1,
    rationale:
      "Left Sims' position follows the natural anatomic curve of the sigmoid and descending colon, facilitating comfortable, gravity-assisted flow of enema solution into the colon.",
  },
  {
    id: "day4-pn-ob-postpartum-fundus",
    track: "NCLEX-PN",
    subject: "Maternal-Newborn",
    difficulty: "Medium",
    question:
      "Two hours after vaginal delivery, a postpartum client's uterine fundus feels boggy and is deviated above and to the right of the umbilicus, with heavy lochia rubra. What should the LPN do first?",
    options: [
      "Document findings as normal postpartum involution",
      "Assist the client to void or empty the bladder, then massage the fundus",
      "Apply an ice pack directly over the fundus",
      "Withhold IV fluids to decrease lochia",
    ],
    correctIndex: 1,
    rationale:
      "A boggy fundus displaced upward and laterally to the right signals bladder distension preventing uterine contraction, increasing hemorrhage risk. Empty the bladder (void/catheterize) and massage the fundus firmly until contracted.",
  },
  {
    id: "day4-pn-dosage-calc-pump",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Easy",
    question:
      "An order prescribes cefazolin 1 g IVPB diluted in 50 mL NS to infuse over 30 minutes via an infusion pump. At what rate in mL/hr should the pump be programmed?",
    options: ["25 mL/hr", "50 mL/hr", "100 mL/hr", "150 mL/hr"],
    correctIndex: 2,
    rationale:
      "50 mL in 0.5 hours = 50 ÷ 0.5 = 100 mL/hr.",
  },
  {
    id: "day4-pn-medsurg-colostomy",
    track: "NCLEX-PN",
    subject: "Med-Surg / GI",
    difficulty: "Medium",
    question:
      "A practical nurse is assessing a new descending colostomy 24 hours postoperatively. Which stoma observation must be reported immediately to the RN and surgeon?",
    options: [
      "Moist, beefy-red stoma above skin level",
      "Minimal serosanguinous ooze when gently cleaned",
      "Pale, dusky, or dark purplish-black stoma",
      "Mild edema around the mucocutaneous junction",
    ],
    correctIndex: 2,
    rationale:
      "A healthy stoma is pink to beefy-red and moist. A pale, dusky, cyanotic, or black stoma indicates compromised blood supply (ischemia/necrosis) and requires immediate surgical notification.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 5 (Questions 33–40)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day5-rn-respiratory-abg",
    track: "NCLEX-RN",
    subject: "Med-Surg / Respiratory",
    difficulty: "Medium",
    question:
      "A client with severe opioid overdose has ABG results: pH 7.24, PaCO2 58 mmHg, HCO3- 24 mEq/L, PaO2 62 mmHg. How does the nurse interpret this acid-base imbalance?",
    options: [
      "Uncompensated respiratory acidosis",
      "Partially compensated metabolic acidosis",
      "Uncompensated respiratory alkalosis",
      "Fully compensated metabolic alkalosis",
    ],
    correctIndex: 0,
    rationale:
      "pH < 7.35 (acidosis), PaCO2 > 45 mmHg (respiratory hypoventilation cause), and normal HCO3- (22–26 mEq/L, showing no metabolic compensation yet) equals uncompensated respiratory acidosis.",
  },
  {
    id: "day5-rn-pharm-spironolactone",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "Which laboratory result would prompt the nurse to hold morning spironolactone and lisinopril doses and call the prescriber?",
    options: [
      "Serum sodium 138 mEq/L",
      "Serum potassium 5.9 mEq/L",
      "Serum calcium 9.4 mg/dL",
      "Serum magnesium 2.0 mEq/L",
    ],
    correctIndex: 1,
    rationale:
      "Both spironolactone (potassium-sparing diuretic) and lisinopril (ACE inhibitor) retain potassium. Potassium 5.9 mEq/L indicates dangerous hyperkalemia capable of causing lethal cardiac dysrhythmias.",
  },
  {
    id: "day5-rn-peds-pyloric-stenosis",
    track: "NCLEX-RN",
    subject: "Pediatrics",
    difficulty: "Medium",
    question:
      "A 5-week-old infant is brought to the clinic with worsening nonbilious projectile vomiting right after feedings, visible gastric peristaltic waves, and a small olive-shaped mass in the RUQ. What electrolyte imbalance is most likely?",
    options: [
      "Hyperkalemic metabolic acidosis",
      "Hypokalemic, hypochloremic metabolic alkalosis",
      "Hypernatremic respiratory acidosis",
      "Hypercalcemic metabolic alkalosis",
    ],
    correctIndex: 1,
    rationale:
      "Hypertrophic pyloric stenosis causes persistent vomiting of acidic gastric HCl and potassium-rich fluids, resulting in classic hypokalemic, hypochloremic metabolic alkalosis.",
  },
  {
    id: "day5-rn-delegation-uap",
    track: "NCLEX-RN",
    subject: "Prioritization & Delegation",
    difficulty: "Medium",
    question:
      "Which task can the registered nurse safely delegate to an experienced unlicensed assistive personnel (UAP / CNA)?",
    options: [
      "Evaluating lung sounds after nebulized albuterol administration",
      "Obtaining orthostatic vital signs and a bedside weight for a stable heart failure client",
      "Flushing a blocked peripherally inserted central catheter (PICC)",
      "Teaching a family how to measure nasogastric residual volumes",
    ],
    correctIndex: 1,
    rationale:
      "Routine vital signs and daily weights for stable clients fall within UAP scope. Assessments/evaluations, central line care, and patient teaching cannot be delegated to UAPs.",
  },
  {
    id: "day5-pn-fundamentals-restraints",
    track: "NCLEX-PN",
    subject: "Legal & Ethical Safety",
    difficulty: "Medium",
    question:
      "When caring for an adult client with bilateral wrist restraints applied per provider order, how should the practical nurse secure the restraint ties?",
    options: [
      "Tie tightly with a square knot to the upper movable side rails",
      "Use a quick-release slip knot attached to the stationary bed frame",
      "Secure both restraints together behind the client's back",
      "Leave restraints in place for 8 hours without neurovascular checks",
    ],
    correctIndex: 1,
    rationale:
      "Always tie restraints with a quick-release knot to the immovable bed frame (never side rails, which injure the client when lowered) and perform frequent circulation, skin, and comfort checks.",
  },
  {
    id: "day5-pn-medsurg-transfusion",
    track: "NCLEX-PN",
    subject: "Med-Surg / Hematology",
    difficulty: "Hard",
    question:
      "Ten minutes after an RN initiates a packed RBC transfusion, the LPN checks the client and notes fever, chills, low back pain, and flushing. What is the immediate priority action?",
    options: [
      "Slow the transfusion rate by 50% and give acetaminophen",
      "Stop the transfusion immediately, keep IV patent with new NS tubing, and alert the RN/provider",
      "Flush the existing blood tubing with dextrose 5% in water",
      "Check vital signs again in 30 minutes to see if symptoms resolve",
    ],
    correctIndex: 1,
    rationale:
      "Chills, fever, and flank/low back pain indicate an acute hemolytic transfusion reaction. Stop the blood immediately, disconnect the blood tubing, infuse 0.9% NS with fresh tubing at the hub to keep the vein open, and notify the RN/provider immediately.",
  },
  {
    id: "day5-pn-dosage-calc-weight",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Medium",
    question:
      "A child weighs 44 lb. The safe recommended daily dose of acetaminophen is 15 mg/kg/dose. What is the safe single dose in milligrams for this child?",
    options: ["150 mg", "300 mg", "450 mg", "660 mg"],
    correctIndex: 1,
    rationale:
      "Convert pounds to kg: 44 lb ÷ 2.2 = 20 kg. Multiply weight by dose: 20 kg × 15 mg/kg = 300 mg per dose.",
  },
  {
    id: "day5-pn-pharm-insulin-mixing",
    track: "NCLEX-PN",
    subject: "Pharmacology",
    difficulty: "Easy",
    question:
      "The practical nurse prepares regular insulin and NPH insulin in the same syringe. Which step is performed correctly?",
    options: [
      "Draw up cloudy NPH insulin first, then clear regular insulin",
      "Inject air into NPH vial, inject air into regular vial, draw up clear regular first, then cloudy NPH",
      "Shake the NPH vial vigorously for 30 seconds before drawing",
      "Mix both insulins inside the NPH vial before drawing",
    ],
    correctIndex: 1,
    rationale:
      "'Clear before Cloudy': inject air into NPH -> inject air into regular -> withdraw clear regular first -> withdraw cloudy NPH last (gently roll NPH vial between palms, never shake).",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 6 (Questions 41–48)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day6-rn-cardiac-acs-mona",
    track: "NCLEX-RN",
    subject: "Med-Surg / Cardiac",
    difficulty: "Hard",
    question:
      "A 59-year-old arrives with crushing substernal chest pain radiating to the left jaw, diaphoresis, and ST-segment elevation in leads V1–V4. Which medication should the nurse administer first after obtaining vital signs and oxygen saturation (97%)?",
    options: [
      "Chewable aspirin 325 mg",
      "Morphine sulfate 4 mg IV",
      "High-flow oxygen at 10 L/min",
      "Metoprolol 50 mg PO",
    ],
    correctIndex: 0,
    rationale:
      "Chewable non-enteric-coated aspirin 162–325 mg reduces platelet aggregation and mortality rapidly in STEMI. Because SpO2 is 97% (> 90–94%), routine high-flow oxygen is not indicated and can worsen coronary vasoconstriction.",
  },
  {
    id: "day6-rn-pharm-maoi-tyramine",
    track: "NCLEX-RN",
    subject: "Mental Health",
    difficulty: "Medium",
    question:
      "A client prescribed phenelzine (Nardil), an MAOI, chooses menu items for dinner. Which food selection requires immediate teaching by the nurse to prevent hypertensive crisis?",
    options: [
      "Fresh steamed cod, baked apples, and white rolls",
      "Aged cheddar cheese, pepperoni flatbread, and red wine",
      "Grilled turkey breast with steamed carrots and milk",
      "Cottage cheese with fresh pear slices and oatmeal",
    ],
    correctIndex: 1,
    rationale:
      "Aged cheeses, cured/fermented meats (pepperoni, salami), and red wine/tap beer are high in tyramine, triggering severe catecholamine release and hypertensive crisis in patients taking MAOIs.",
  },
  {
    id: "day6-rn-ob-cord-prolapse",
    track: "NCLEX-RN",
    subject: "Maternal-Newborn",
    difficulty: "Hard",
    question:
      "Immediately following spontaneous rupture of membranes, the nurse performs a sterile vaginal exam and feels a pulsating umbilical cord protruding into the vagina. What is the immediate priority action?",
    options: [
      "Gently push the cord completely back inside the uterus",
      "Keep sterile gloved fingers in the vagina lifting the presenting part off the cord while calling for emergency C-section",
      "Ambulate the client to speed fetal descent",
      "Place the client supine with legs extended",
    ],
    correctIndex: 1,
    rationale:
      "Umbilical cord prolapse is an obstetric emergency. Relieve pressure on the cord continuously with sterile gloved fingers elevating the fetal head (plus knee-chest or Trendelenburg positioning) until emergency cesarean delivery; never attempt to push the cord back into the uterus.",
  },
  {
    id: "day6-rn-renal-aki-fluid",
    track: "NCLEX-RN",
    subject: "Med-Surg / Renal",
    difficulty: "Medium",
    question:
      "A client with prerenal acute kidney injury secondary to severe dehydration receives isotonic fluid resuscitation. Which finding indicates the treatment is effective?",
    options: [
      "Urine specific gravity rises from 1.030 to 1.040",
      "Hourly urine output increases from 15 mL/hr to 45 mL/hr",
      "Serum creatinine climbs from 1.9 to 2.8 mg/dL",
      "Crackles develop in bilateral lung bases",
    ],
    correctIndex: 1,
    rationale:
      "Adequate renal perfusion restores glomerular filtration, raising urine output above the minimum threshold of 30 mL/hr.",
  },
  {
    id: "day6-pn-peds-kawasaki",
    track: "NCLEX-PN",
    subject: "Pediatrics",
    difficulty: "Medium",
    question:
      "A 3-year-old hospitalized with Kawasaki disease is prescribed high-dose IV immunoglobulin (IVIG) and aspirin therapy. Which clinical priority should the LPN monitor closely?",
    options: [
      "Blood glucose every 15 minutes for hypoglycemia",
      "Cardiac telemetry and fluid status during IVIG infusion, plus signs of bleeding",
      "Strictly withholding all oral hydration",
      "Administering live MMR vaccine immediately after IVIG completes",
    ],
    correctIndex: 1,
    rationale:
      "Kawasaki disease causes systemic vasculitis with risk of coronary artery aneurysms. Monitor cardiac function/fluid balance during IVIG and watch for bleeding on aspirin. Live vaccines (MMR, varicella) must be delayed 11 months after high-dose IVIG.",
  },
  {
    id: "day6-pn-fundamentals-pressure-ulcer",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "While repositioning an immobile bedbound client, the LPN notices an intact area of non-blanchable redness over the coccyx. How should this pressure injury be documented?",
    options: [
      "Stage 1 pressure injury",
      "Stage 2 pressure injury",
      "Stage 3 pressure injury",
      "Unstageable pressure injury",
    ],
    correctIndex: 0,
    rationale:
      "Stage 1 pressure injury presents as intact skin with localized non-blanchable erythema. Stage 2 involves partial-thickness skin loss (shallow open ulcer or intact/ruptured serum blister).",
  },
  {
    id: "day6-pn-dosage-calc-mg-kg",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Medium",
    question:
      "A client weighing 70 kg is ordered enoxaparin 1 mg/kg subcutaneously every 12 hours. Available prefilled syringes contain 100 mg/mL. How many mL should be administered per dose?",
    options: ["0.35 mL", "0.7 mL", "1.0 mL", "1.4 mL"],
    correctIndex: 1,
    rationale:
      "Total dose = 70 kg × 1 mg/kg = 70 mg. Volume = 70 mg ÷ 100 mg/mL = 0.7 mL.",
  },
  {
    id: "day6-pn-pharm-tb-rifampin",
    track: "NCLEX-PN",
    subject: "Pharmacology",
    difficulty: "Easy",
    question:
      "A client starting rifampin for active tuberculosis asks what side effect is harmless and expected. Which teaching point is correct?",
    options: [
      "Severe yellowing of the sclera is normal and harmless",
      "Urine, sweat, and tears may turn reddish-orange, which can stain soft contact lenses",
      "Complete loss of peripheral vision resolves automatically",
      "Numbness in toes and fingers happens to everyone and needs no reporting",
    ],
    correctIndex: 1,
    rationale:
      "Rifampin safely turns body secretions (urine, sweat, tears, saliva) harmless orange-red; clients should wear eyeglasses instead of soft contact lenses. Jaundice (hepatotoxicity) and peripheral neuropathy (from isoniazid) or optic neuritis (from ethambutol) require reporting.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // DAY 7 (Questions 49–56)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "day7-rn-cardiac-tamponade",
    track: "NCLEX-RN",
    subject: "Critical Care",
    difficulty: "Hard",
    question:
      "Following blunt chest trauma, a client develops muffled heart sounds, jugular venous distention (JVD), and hypotension (BP 78/52 mmHg). Which emergency condition does Beck's triad indicate?",
    options: [
      "Acute pulmonary embolism",
      "Cardiac tamponade",
      "Myocardial contusion",
      "Aortic dissection",
    ],
    correctIndex: 1,
    rationale:
      "Beck's triad (hypotension, jugular venous distention, and muffled/distant heart sounds) signals acute cardiac tamponade compressing the heart chambers; prepare immediately for pericardiocentesis.",
  },
  {
    id: "day7-rn-pharm-digoxin-apical",
    track: "NCLEX-RN",
    subject: "Pharmacology",
    difficulty: "Medium",
    question:
      "Before administering morning digoxin 0.125 mg to an adult client, the nurse auscultates an apical pulse of 52 bpm for one full minute. What is the nurse's correct action?",
    options: [
      "Give half the tablet and recheck in 2 hours",
      "Withhold the dose, check potassium and digoxin levels, and notify the provider",
      "Administer the full dose if radial pulse feels strong",
      "Have the client walk briefly to raise heart rate before giving",
    ],
    correctIndex: 1,
    rationale:
      "Withhold digoxin if an adult's apical pulse is below 60 bpm (below 70 in children / 90 in infants). Bradycardia is an early sign of digoxin toxicity.",
  },
  {
    id: "day7-rn-gi-varices",
    track: "NCLEX-RN",
    subject: "Med-Surg / GI",
    difficulty: "Hard",
    question:
      "A client with alcoholic cirrhosis vomits 500 mL of bright red blood and has BP 82/46 mmHg and HR 132 bpm. Which priority order should the nurse implement first?",
    options: [
      "Prepare lactulose 30 mL via oral cup",
      "Insert two large-bore IV catheters, start isotonic fluid/blood resuscitation, and prepare octreotide infusion",
      "Place the client flat on their back without suction",
      "Insert a large nasogastric tube without provider order",
    ],
    correctIndex: 1,
    rationale:
      "Ruptured esophageal varices cause life-threatening hemorrhagic shock. Establish two large-bore IVs immediately for volume/blood replacement, protect the airway, and anticipate IV octreotide and emergent endoscopic banding.",
  },
  {
    id: "day7-rn-peds-intussusception",
    track: "NCLEX-RN",
    subject: "Pediatrics",
    difficulty: "Medium",
    question:
      "A 9-month-old infant presents with intermittent episodes of inconsolable crying, drawing knees up to the chest, and stool resembling 'currant jelly.' What finding after a pneumatic enema signals successful treatment?",
    options: [
      "Passage of dark bloody mucus",
      "Passage of normal brown stool and abdominal comfort",
      "High-pitched absent bowel sounds",
      "Board-like abdominal rigidity",
    ],
    correctIndex: 1,
    rationale:
      "Air/hydrostatic contrast enema is first-line reduction for intussusception. Return of normal brown stool confirms telescoped bowel has reduced and patency is restored; notify provider immediately if normal stool occurs beforehand in case spontaneous reduction occurred.",
  },
  {
    id: "day7-pn-fundamentals-fall-safety",
    track: "NCLEX-PN",
    subject: "Fundamentals of Nursing",
    difficulty: "Easy",
    question:
      "Which intervention by the practical nurse best promotes safety for an older confused client at high risk for falls during the night shift?",
    options: [
      "Raise all four bed side rails completely",
      "Place the bed in lowest position, keep call light within reach, and activate bed alarm",
      "Turn off all bathroom and night lighting so the client sleeps deeply",
      "Instruct the client not to get up until morning rounds",
    ],
    correctIndex: 1,
    rationale:
      "Raising all four side rails acts as a physical restraint and increases severe climbing injury. Lowest bed position, clear pathway, nightlight, bed alarm, and reachable call light prevent falls safely.",
  },
  {
    id: "day7-pn-medsurg-hypothyroidism",
    track: "NCLEX-PN",
    subject: "Med-Surg / Endocrine",
    difficulty: "Easy",
    question:
      "A client newly prescribed levothyroxine (Synthroid) asks when to take the daily tablet. Which instruction should the LPN provide?",
    options: [
      "Take with a full breakfast including calcium-fortified milk",
      "Take in the morning on an empty stomach with plain water 30–60 minutes before breakfast",
      "Take right before bedtime alongside antacids",
      "Stop taking the medication once energy levels improve",
    ],
    correctIndex: 1,
    rationale:
      "Food, calcium, iron, and antacids impair levothyroxine absorption. Take once daily in the morning on an empty stomach 30–60 minutes before food; therapy is typically lifelong.",
  },
  {
    id: "day7-pn-dosage-calc-tablet",
    track: "NCLEX-PN",
    subject: "Dosage Calculation",
    difficulty: "Easy",
    question:
      "A prescriber orders furosemide 60 mg PO daily. Pharmacy supplies scored furosemide 40 mg tablets. How many tablets should the nurse administer?",
    options: ["0.5 tablet", "1 tablet", "1.5 tablets", "2 tablets"],
    correctIndex: 2,
    rationale:
      "60 mg ÷ 40 mg/tablet = 1.5 tablets (split along the score line cleanly).",
  },
  {
    id: "day7-pn-ob-rhoGam",
    track: "NCLEX-PN",
    subject: "Maternal-Newborn",
    difficulty: "Medium",
    question:
      "An Rh-negative mother gives birth to an Rh-positive newborn. Within what window after delivery must Rho(D) immune globulin (RhoGAM) be administered to prevent isoimmunization?",
    options: [
      "Within 2 hours",
      "Within 72 hours",
      "Within 2 weeks",
      "Only prior to the next pregnancy",
    ],
    correctIndex: 1,
    rationale:
      "RhoGAM must be administered intramuscularly to an unsensitized Rh-negative mother within 72 hours after delivering an Rh-positive infant (as well as at 28 weeks gestation).",
  },
];

export interface DailySampleSet {
  dayIndex: number; // 0..6
  dayNumber: number; // 1..7
  totalDays: number;
  totalPoolSize: number;
  questions: SampleQuestion[];
}

/**
 * Returns today's 8 daily sample questions rotating deterministically across a 7-day cycle
 * (56 total questions / 8 per day) so each consecutive day serves a completely fresh set.
 */
export function getDailySampleQuestions(date: Date = new Date()): DailySampleSet {
  const localDayEpoch = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const totalDays = Math.max(1, Math.min(SAMPLE_CYCLE_DAYS, Math.floor(SAMPLE_QUESTIONS.length / DAILY_SAMPLE_COUNT)));
  const dayIndex = ((localDayEpoch % totalDays) + totalDays) % totalDays;
  const start = dayIndex * DAILY_SAMPLE_COUNT;

  return {
    dayIndex,
    dayNumber: dayIndex + 1,
    totalDays,
    totalPoolSize: SAMPLE_QUESTIONS.length,
    questions: SAMPLE_QUESTIONS.slice(start, start + DAILY_SAMPLE_COUNT),
  };
}
