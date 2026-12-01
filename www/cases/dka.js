registerCase({
  id: "endo-dka-01",
  title: "Vomiting, thirsty and breathing fast",
  system: "Endocrinology",
  station: "History, Examination & Discussion",
  type: "clinical",
  minutes: 10,
  patient: {
    name: "Malaz", age: "10 years",
    avatar: { age: "teen", sex: "f", skin: "brown", hair: "braids", mood: "sleepy", extras: ["thin", "drip"] }
  },
  companion: {
    name: "Mrs. Nafisa", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#1f6f5c", mood: "worried" }
  },
  vitals: { hr: 128, rr: 32, spo2: 99, temp: 37.1, bp: "108/68", weight: "30 kg (34 kg two months ago)" },
  stem: "Malaz, 10 years old, is brought to the emergency department in Khartoum by her mother with vomiting and abdominal pain since yesterday. She looks drowsy and is breathing deeply and quickly.",
  task: "Take a focused history from the mother, examine Malaz, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "What is the main problem today?", a: "She has been vomiting since yesterday, maybe six times, and has tummy pain. Today she is very sleepy and breathing strangely.", key: true },
    { cat: "Presenting complaint", q: "Has she been drinking more than usual?", a: "Yes, for about three weeks she is always thirsty. She drinks bottle after bottle of water, even at night.", key: true },
    { cat: "Presenting complaint", q: "Is she passing more urine? Any bedwetting?", a: "She goes to the toilet all the time, and she has started wetting the bed again, which she stopped years ago.", key: true },
    { cat: "Presenting complaint", q: "Has she lost weight?", a: "Yes, her clothes are loose. She has become thin even though she eats a lot.", key: true },
    { cat: "Presenting complaint", q: "Is she tired? Any change in her school work?", a: "Very tired. Her teacher said she cannot concentrate.", key: false },
    { cat: "Red flags", q: "Is she complaining of headache? Is she confused?", a: "She had a mild headache this morning. She answers us but is very sleepy.", key: true },
    { cat: "Red flags", q: "When did she last pass urine?", a: "About two hours ago.", key: true },
    { cat: "Red flags", q: "Is there any blood or green colour in the vomit?", a: "No, just food and water.", key: false },
    { cat: "Infection", q: "Any fever, cough, burning urine or diarrhoea?", a: "No fever and no diarrhoea. No cough.", key: true },
    { cat: "Differentials", q: "Has anyone thought it could be malaria or gastroenteritis?", a: "Yesterday the pharmacy gave her an injection for vomiting and said it was a stomach infection.", key: false },
    { cat: "Past history", q: "Any previous illnesses or admissions?", a: "No, she was healthy.", key: false },
    { cat: "Past history", q: "Any thyroid problems, coeliac disease or other autoimmune illness?", a: "No, nothing known.", key: false },
    { cat: "Medications", q: "Is she taking any medicines, such as steroids?", a: "No regular medicines.", key: true },
    { cat: "Family history", q: "Does anyone in the family have diabetes?", a: "Her grandmother has sugar disease and takes tablets. Her uncle has thyroid disease.", key: true },
    { cat: "Systems", q: "Any vaginal itching or thrush?", a: "She complained of itching last week.", key: false },
    { cat: "Social", q: "Who lives at home? How will you manage at home?", a: "Me, her father and three brothers. We are worried about injections.", key: false },
    { cat: "Immunisation", q: "Are her vaccinations complete?", a: "Yes, all done.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Thin, drowsy girl. Opens eyes to voice and answers slowly. Deep, sighing respiration (Kussmaul). Ketotic (fruity) smell on breath.", key: true },
    { region: "neuro", item: "Conscious level (GCS)", finding: "GCS 14/15 (E3 V5 M6). Pupils equal and reactive.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 128/min, RR 32/min, BP 108/68, SpO2 99%, Temp 37.1 °C.", key: true },
    { region: "growth", item: "Weight and height", finding: "Weight 30 kg (34 kg two months ago, about 12% loss). Height 138 cm (50th centile).", key: true },
    { region: "other", item: "Hydration", finding: "Dry mucous membranes, sunken eyes, reduced skin turgor. Clinically dehydrated.", key: true },
    { region: "limbs", item: "Peripheral perfusion", finding: "CRT 2 seconds, warm peripheries, good-volume pulses. Not shocked.", key: true },
    { region: "chest", item: "Chest", finding: "Clear, good air entry, no crackles. Deep breaths only.", key: false },
    { region: "heart", item: "Heart", finding: "Tachycardic, normal heart sounds, no murmur.", key: false },
    { region: "abdomen", item: "Abdomen", finding: "Mild diffuse tenderness, no guarding, no organomegaly. Bowel sounds present.", key: true },
    { region: "skin", item: "Skin and injection sites", finding: "No rash. No acanthosis nigricans.", key: false },
    { region: "neuro", item: "Fundi", finding: "No papilloedema.", key: false }
  ],

  investigations: [
    { name: "Capillary blood glucose", result: "28 mmol/L.", key: true },
    { name: "Blood ketones (beta-hydroxybutyrate)", result: "5.8 mmol/L.", key: true },
    { name: "Venous blood gas", result: "pH 7.06, pCO2 2.2 kPa, bicarbonate 5 mmol/L, base excess -24.", key: true },
    { name: "U&E (sodium, potassium, urea, creatinine)", result: "Na 132, K 5.0, urea 9.1, creatinine 72 µmol/L. Corrected Na about 136.", key: true },
    { name: "ECG / cardiac monitor", result: "Sinus tachycardia, normal T waves.", key: false },
    { name: "HbA1c and islet autoantibodies", result: "HbA1c 112 mmol/mol; GAD and IA-2 antibodies positive.", key: false },
    { name: "CT head", result: "Normal.", key: false, avoid: true, why: "Not routine. Cerebral oedema is a clinical diagnosis; if suspected, treat immediately and never delay treatment for imaging." },
    { name: "Blood culture and urine culture", result: "No growth.", key: false, avoid: true, why: "No clinical sign of infection. Mild leucocytosis is common in DKA from stress; only culture if infection is suspected." }
  ],

  discussion: [
    {
      q: "Which set of criteria confirms DKA?",
      options: ["Glucose >7, pH <7.35 and a trace of urine ketones", "Glucose >11 and HbA1c above 48 mmol/mol", "Glucose >11, pH <7.3 or HCO3 <18, ketones ≥3", "pH <7.3 with lactate above 4 and glucose >8"],
      answer: 2,
      explain: "DKA (ISPAD/BSPED): hyperglycaemia over 11 mmol/L, venous pH below 7.3 or bicarbonate below 18 mmol/L, and blood ketones of 3 mmol/L or more (or significant ketonuria). Severity by pH: mild 7.2–7.29, moderate 7.1–7.19, severe below 7.1. Malaz has severe DKA."
    },
    {
      q: "Malaz is dehydrated but not shocked. What initial fluid is appropriate?",
      options: ["10 ml/kg 0.9% saline over 60 minutes", "20 ml/kg 5% dextrose as a fast bolus", "60 ml/kg 0.9% saline over the first hour", "Oral rehydration solution only"],
      answer: 0,
      explain: "BSPED: in a non-shocked child give a 10 ml/kg 0.9% sodium chloride bolus over 60 minutes. Only give 20 ml/kg boluses if shocked. Then replace the deficit (5% if pH 7.1 or above, 10% if below 7.1) evenly over 48 hours plus maintenance. Over-rapid fluids may increase cerebral oedema risk."
    },
    {
      q: "When and how should insulin be started?",
      options: ["IV bolus of 0.1 units/kg on arrival in ED", "Subcutaneous long-acting insulin now", "1 unit/kg/h to correct glucose fast", "0.05–0.1 units/kg/h, 1–2 h after fluids"],
      answer: 3,
      explain: "Start a soluble insulin infusion at 0.05–0.1 units/kg/hour, 1–2 hours after IV fluids have begun. Never give an insulin bolus. Aim for a slow fall in glucose. Continue the infusion until ketones are below 0.6 mmol/L and the acidosis has resolved."
    },
    {
      q: "Her potassium is 5.0 mmol/L and she is passing urine. What should you do?",
      options: ["Withhold potassium until K is below 3", "Add 40 mmol/L KCl to the IV fluids", "Give IV calcium gluconate for safety", "Give salbutamol to lower potassium"],
      answer: 1,
      explain: "Total body potassium is low in DKA even if serum K is normal or high, and insulin drives K into cells. Add 40 mmol/L potassium chloride to all fluids after the initial bolus, unless anuric or K is above 5.5. Monitor K and the ECG closely."
    },
    {
      q: "Six hours later, which finding most suggests cerebral oedema?",
      options: ["Glucose falling by 4 mmol/L/hour", "Ketones falling to 3 mmol/L", "Headache, slowing HR, rising BP", "Passing more urine than before"],
      answer: 2,
      explain: "Warning signs: headache, irritability, falling GCS, inappropriate slowing of heart rate, rising blood pressure, abnormal posturing, incontinence, cranial nerve palsies. Treat immediately with mannitol 20% 0.5–1 g/kg or hypertonic saline (2.7% or 3%) 2.5–5 ml/kg over 10–15 minutes, reduce fluids, elevate the head and call senior/PICU help."
    },
    {
      q: "Her glucose falls to 13 mmol/L but pH is still 7.18. What next?",
      options: ["Add glucose to fluids, keep insulin", "Stop the insulin until glucose rises", "Switch to subcutaneous insulin today", "Give IV sodium bicarbonate over 1 hour"],
      answer: 0,
      explain: "Ketosis and acidosis take longer to clear than hyperglycaemia. When glucose falls below 14 mmol/L, add glucose (e.g. 5%) to the 0.9% saline with potassium and continue insulin to switch off ketogenesis. Bicarbonate is avoided as it may worsen cerebral oedema and hypokalaemia."
    }
  ],

  summary: {
    diagnosis: "New-onset type 1 diabetes presenting with severe diabetic ketoacidosis",
    points: [
      "Classic history: polyuria, polydipsia, secondary enuresis and weight loss, then vomiting, abdominal pain, drowsiness and Kussmaul breathing. Easily misdiagnosed as gastroenteritis.",
      "Criteria: glucose over 11 mmol/L, pH below 7.3 or HCO3 below 18, ketones 3 mmol/L or more. Grade severity by pH.",
      "Fluids: 10 ml/kg 0.9% saline over 60 min if not shocked (20 ml/kg only if shocked); deficit over 48 hours plus maintenance, with 40 mmol/L KCl.",
      "Insulin infusion 0.05–0.1 units/kg/h, started 1–2 h after fluids. No bolus, no bicarbonate. Add glucose when below 14 mmol/L.",
      "Watch for cerebral oedema: headache, falling GCS, slow HR, rising BP. Treat with mannitol or hypertonic saline without waiting for a CT."
    ]
  }
});
