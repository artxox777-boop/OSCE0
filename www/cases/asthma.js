registerCase({
  id: "resp-asthma-01",
  title: "Wheezy and breathless 6-year-old",
  system: "Respiratory",
  station: "History & Examination",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Omar", age: "6 years",
    avatar: { age: "child", sex: "m", skin: "brown", hair: "short", mood: "distressed", extras: ["cannula", "sweaty"] }
  },
  companion: {
    name: "Mrs. Amna", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#6b4c9a", mood: "worried" }
  },
  vitals: { hr: 138, rr: 38, spo2: 91, temp: 37.4, bp: "102/64", weight: "20 kg" },
  stem: "Omar, 6 years old, is brought to the emergency department by his mother with cough and difficulty breathing since last night. He is sitting upright on the bed.",
  task: "Take a focused history from the mother, examine Omar, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "What is the main problem today?", a: "He has been coughing and struggling to breathe since last night. I can hear a whistling sound from his chest.", key: true },
    { cat: "Presenting complaint", q: "How did it start? Any trigger?", a: "He had a runny nose for two days, then the cough got worse last night. It was also very dusty outside yesterday.", key: true },
    { cat: "Presenting complaint", q: "Can he talk and eat normally now?", a: "He can only say a few words at a time, and he refused his breakfast.", key: true },
    { cat: "Presenting complaint", q: "Has he had fever?", a: "Only a little warm, nothing high.", key: true },
    { cat: "Presenting complaint", q: "Any choking episode or something stuck in his throat?", a: "No, nothing like that. He was just playing normally.", key: true },
    { cat: "Past episodes", q: "Has this happened before?", a: "Yes, many times. Usually at night and when the weather changes. He wakes up coughing about twice a week.", key: true },
    { cat: "Past episodes", q: "Has he ever been admitted or needed ICU?", a: "He was admitted once last year for two days and got oxygen. Never ICU.", key: true },
    { cat: "Medications", q: "Does he use any inhalers?", a: "He has a blue inhaler. We used it three times this morning but it only helped for a short while.", key: true },
    { cat: "Medications", q: "Does he use a preventer inhaler daily?", a: "The doctor gave a brown one, but we stopped it because he seemed fine.", key: true },
    { cat: "Medications", q: "How does he take the inhaler? With a spacer?", a: "He just sprays it into his mouth. We don't have a spacer.", key: true },
    { cat: "Past history", q: "Any eczema, allergies or hay fever?", a: "He had eczema when he was a baby, and he sneezes a lot in the dusty season.", key: true },
    { cat: "Family history", q: "Does anyone in the family have asthma or allergies?", a: "His father has asthma.", key: true },
    { cat: "Social", q: "Does anyone smoke at home?", a: "His father smokes, but outside the house.", key: true },
    { cat: "Social", q: "Any pets at home? How is the house?", a: "We have a cat. The house gets dusty.", key: false },
    { cat: "Social", q: "Is he missing school?", a: "He missed about five days this term because of cough.", key: false },
    { cat: "Birth & development", q: "Was he born at term? Any problems after birth?", a: "He was born on time, normal delivery, no problems.", key: false },
    { cat: "Immunisation", q: "Are his vaccinations up to date?", a: "Yes, all of them according to the card.", key: false },
    { cat: "Diet", q: "What does he usually eat?", a: "Normal family food, he eats well usually.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Anxious child sitting upright, leaning forward. Speaks in short phrases only. Not cyanosed. Alert.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 138/min, RR 38/min, SpO2 91% in air, Temp 37.4 °C.", key: true },
    { region: "growth", item: "Weight and height on chart", finding: "Weight 20 kg (50th centile), height on 50th centile. Growing well.", key: false },
    { region: "chest", item: "Inspection for recession", finding: "Subcostal and intercostal recession. Using accessory muscles (sternocleidomastoid).", key: true },
    { region: "chest", item: "Chest shape", finding: "Mild hyperinflation. No Harrison sulci.", key: false },
    { region: "chest", item: "Auscultation", finding: "Widespread polyphonic expiratory wheeze bilaterally, prolonged expiration. Air entry reduced but equal. No silent chest.", key: true },
    { region: "chest", item: "Percussion", finding: "Resonant bilaterally.", key: false },
    { region: "heart", item: "Heart sounds", finding: "S1 and S2 normal, tachycardic. No murmur.", key: false },
    { region: "head", item: "Nose and throat", finding: "Clear nasal discharge. Throat mildly red.", key: false },
    { region: "skin", item: "Skin", finding: "Dry patches in the antecubital fossae (eczema).", key: true },
    { region: "limbs", item: "Fingers", finding: "No clubbing.", key: true },
    { region: "abdomen", item: "Abdomen", finding: "Soft, non-tender. No organomegaly.", key: false }
  ],

  investigations: [
    { name: "Pulse oximetry", result: "SpO2 91% in room air.", key: true },
    { name: "Peak expiratory flow (if able)", result: "45% of predicted.", key: true },
    { name: "Chest X-ray", result: "Hyperinflation, no consolidation or pneumothorax.", key: false, avoid: true, why: "Not routine in acute asthma. Only if suspecting pneumothorax, consolidation or a life-threatening attack not responding to treatment." },
    { name: "Arterial/capillary blood gas", result: "pH 7.40, pCO2 4.6 kPa.", key: false, avoid: true, why: "Not needed in a moderate–severe attack responding to treatment. Reserve for life-threatening features." },
    { name: "Full blood count", result: "WBC 9.5, eosinophils mildly raised.", key: false, avoid: true, why: "Does not change acute management." },
    { name: "Blood culture", result: "No growth.", key: false, avoid: true, why: "No sign of sepsis; asthma attacks are usually viral-triggered." }
  ],

  discussion: [
    {
      q: "How would you classify the severity of this attack?",
      options: ["Mild to moderate", "Acute severe", "Life-threatening", "Near-fatal"],
      answer: 1,
      explain: "Acute severe in a child over 5: SpO2 below 92%, PEF 33–50% of best or predicted, can't complete sentences, HR over 125, RR over 30. Omar has all of these. Life-threatening needs SpO2 below 92% PLUS e.g. silent chest, cyanosis, poor effort, exhaustion, confusion or PEF below 33%."
    },
    {
      q: "What is the first step in managing Omar?",
      options: ["Start an IV aminophylline infusion", "Oxygen plus salbutamol via spacer", "Give oral montelukast immediately", "Begin chest physiotherapy at once"],
      answer: 1,
      explain: "Give controlled oxygen to keep SpO2 94–98%, and a short-acting beta-2 agonist: salbutamol 10 puffs via spacer, or nebulised salbutamol 2.5–5 mg (oxygen-driven) in severe attacks. Repeat every 20–30 minutes as needed. Add ipratropium if poor response."
    },
    {
      q: "Which drug should also be started early in this attack?",
      options: ["Oral prednisolone", "Oral amoxicillin", "Inhaled budesonide only", "Oral cetirizine"],
      answer: 0,
      explain: "Give oral prednisolone early (e.g. 1–2 mg/kg, max 40 mg in this age) for 3 days. Antibiotics are not routine, as most attacks are viral-triggered."
    },
    {
      q: "Which of these would make you call for intensive care urgently?",
      options: ["Wheeze heard on both sides", "HR falling as he improves", "Silent chest, drowsiness", "Speaking in full sentences"],
      answer: 2,
      explain: "A silent chest means almost no air movement, and drowsiness or confusion suggests exhaustion and rising CO2. These are life-threatening features needing senior and ICU help."
    },
    {
      q: "What is the most likely reason his asthma is poorly controlled?",
      options: ["He has outgrown his inhaler dose", "Stopped preventer, no spacer", "His father smokes outside the house", "He has a viral infection right now"],
      answer: 1,
      explain: "Stopping the inhaled corticosteroid and using an MDI without a spacer are the main problems. Before stepping up treatment, always check adherence, inhaler technique and triggers. Smoke exposure matters too, but the missing preventer is the biggest factor."
    },
    {
      q: "Before discharge, which plan is most appropriate?",
      options: ["Stop all inhalers once he is well", "Spacer, technique, action plan", "Salbutamol tablets for one month", "Admit until all wheeze disappears"],
      answer: 1,
      explain: "Discharge when stable on salbutamol every 3–4 hours. Check inhaler technique with a spacer, restart the preventer, give a written asthma action plan, finish the prednisolone, advise avoiding smoke, and arrange GP/asthma nurse review within 2 working days."
    }
  ],

  summary: {
    diagnosis: "Acute severe asthma exacerbation, triggered by a viral URTI, on a background of poorly controlled atopic asthma",
    points: [
      "Severity features (child over 5): SpO2 below 92%, can't complete sentences, HR over 125, RR over 30, PEF 33–50%.",
      "Life-threatening: silent chest, cyanosis, poor effort, exhaustion, confusion, hypotension, PEF below 33%.",
      "Treat: oxygen to 94–98%, salbutamol via spacer or nebuliser, add ipratropium, oral prednisolone early.",
      "Always ask about previous admissions/ICU, preventer adherence, inhaler technique, atopy and smoke exposure.",
      "Chest X-ray and blood gas are not routine."
    ]
  }
});
