registerCase({
  id: "neph-nephrotic-01",
  title: "Puffy eyes and swollen 4-year-old",
  system: "Nephrology",
  station: "History & Examination",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Ahmed", age: "4 years",
    avatar: { age: "child", sex: "m", skin: "brown", hair: "curly", mood: "sad", extras: ["puffy"] }
  },
  companion: {
    name: "Mr. Osman", role: "Father",
    avatar: { age: "adult", sex: "m", skin: "brown", hair: "cap", mood: "worried" }
  },
  vitals: { hr: 104, rr: 24, spo2: 98, temp: 36.8, bp: "98/62", weight: "19 kg (16 kg one month ago)" },
  stem: "Ahmed, 4 years old, is brought to the paediatric clinic in Omdurman by his father because his eyes have been puffy for 10 days and now his whole body looks swollen.",
  task: "Take a focused history from the father, examine Ahmed, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "What is the main problem?", a: "His face has become swollen, especially around the eyes. Now his legs and tummy are swollen too.", key: true },
    { cat: "Presenting complaint", q: "Where did the swelling start and how has it progressed?", a: "It started around his eyes about 10 days ago, worse in the morning when he wakes up. We thought it was an allergy. Over the last week his legs, feet and tummy became swollen as well.", key: true },
    { cat: "Presenting complaint", q: "Have you noticed any change in his urine?", a: "Yes, the urine is very frothy, like soap bubbles in the toilet. He is passing less than usual.", key: true },
    { cat: "Presenting complaint", q: "What colour is the urine? Any blood?", a: "It is normal yellow. No red or dark colour.", key: true },
    { cat: "Presenting complaint", q: "Has his weight changed?", a: "Yes, his clothes are tight. He weighed 16 kg at the clinic last month.", key: false },
    { cat: "Red flags", q: "Any tummy pain, fever or vomiting?", a: "No fever. No tummy pain or vomiting.", key: true },
    { cat: "Red flags", q: "Is he dizzy, very tired, or does he have cold hands and feet?", a: "No, he is playing but less active than usual.", key: true },
    { cat: "Red flags", q: "Any breathing difficulty or cough?", a: "No, he breathes normally.", key: true },
    { cat: "Red flags", q: "Any pain or swelling in one leg, or headache?", a: "No, both legs are swollen the same.", key: true },
    { cat: "Differentials", q: "Any recent sore throat or skin infection?", a: "No, he has not been sick recently, only a mild cold about three weeks ago.", key: true },
    { cat: "Differentials", q: "Any rash, joint pain or yellow eyes?", a: "No rash, no joint pain, his eyes are not yellow.", key: true },
    { cat: "Differentials", q: "Any breathlessness when feeding or lying flat, or known heart problem?", a: "No, never.", key: false },
    { cat: "Past history", q: "Has he had any illnesses or admissions before?", a: "No, he has always been healthy.", key: false },
    { cat: "Past history", q: "Has he had chickenpox?", a: "Yes, he had chickenpox last year.", key: true },
    { cat: "Medications", q: "Is he taking any medicines or herbal remedies?", a: "Nothing. A neighbour told us to try herbal water but we did not give it.", key: false },
    { cat: "Family history", q: "Any kidney disease in the family?", a: "No, nobody that we know.", key: false },
    { cat: "Immunisation", q: "Are his vaccinations up to date?", a: "Yes, all of them according to the card, including the measles vaccine.", key: true },
    { cat: "Social", q: "Who lives at home? Is anyone sick?", a: "Me, his mother and his two sisters. His cousin had chickenpox last week when they visited.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Puffy-faced boy with marked periorbital oedema. Alert and comfortable. Not pale, not jaundiced, not cyanosed.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 104/min, RR 24/min, BP 98/62 mmHg (normal for age), Temp 36.8 °C, SpO2 98%.", key: true },
    { region: "growth", item: "Weight and height", finding: "Weight 19 kg (was 16 kg a month ago). Height 102 cm (50th centile). Weight gain is fluid.", key: true },
    { region: "limbs", item: "Peripheral perfusion", finding: "Warm hands and feet. Capillary refill under 2 seconds.", key: true },
    { region: "limbs", item: "Lower limbs", finding: "Bilateral pitting oedema up to the knees. Calves soft, not tender, equal in size.", key: true },
    { region: "other", item: "Sacrum and scrotum", finding: "Sacral oedema present. Scrotal swelling, skin intact.", key: true },
    { region: "abdomen", item: "Abdomen", finding: "Distended, non-tender. Shifting dullness present (ascites). No organomegaly palpable.", key: true },
    { region: "chest", item: "Chest", finding: "Good air entry bilaterally. No crackles. Mild dullness at the right base (small effusion).", key: false },
    { region: "heart", item: "Heart and JVP", finding: "Normal heart sounds, no murmur. JVP not raised. No hepatomegaly.", key: true },
    { region: "skin", item: "Skin", finding: "No rash, no purpura, no cellulitis. Skin stretched over the oedema.", key: false },
    { region: "head", item: "Eyes and throat", finding: "Periorbital swelling. Throat normal.", key: false }
  ],

  investigations: [
    { name: "Urine dipstick", result: "Protein 4+ (over 3 g/L). Blood negative. Glucose negative.", key: true },
    { name: "Urine protein:creatinine ratio (early morning)", result: "UPCR 850 mg/mmol (nephrotic range is over 200).", key: true },
    { name: "Serum albumin, U&E and creatinine", result: "Albumin 14 g/L. Sodium 133, potassium 4.2, urea 4.5, creatinine 30 µmol/L (normal for age).", key: true },
    { name: "Complement C3 and C4", result: "Both normal.", key: true },
    { name: "Varicella zoster IgG", result: "Positive (immune).", key: false },
    { name: "Lipid profile", result: "Total cholesterol 9.2 mmol/L (raised).", key: false },
    { name: "Renal biopsy", result: "Not performed.", key: false, avoid: true, why: "Not needed at first presentation of typical nephrotic syndrome (age 1–12, normal BP, no macroscopic haematuria, normal renal function and complement). Most are minimal change and respond to steroids." },
    { name: "CT abdomen", result: "Ascites, normal kidneys.", key: false, avoid: true, why: "Adds radiation and gives no useful information. Ascites is a clinical finding here." }
  ],

  discussion: [
    {
      q: "Which triad defines nephrotic syndrome?",
      options: ["Haematuria, hypertension, oliguria, high urea", "Heavy proteinuria, hypoalbuminaemia, oedema", "Oedema, hepatomegaly, raised JVP, breathlessness", "Proteinuria, high creatinine, anaemia"],
      answer: 1,
      explain: "Nephrotic syndrome is heavy proteinuria (UPCR over 200 mg/mmol or dipstick 3+), hypoalbuminaemia (below 25 g/L) and oedema. Hyperlipidaemia is common. Haematuria, hypertension and oliguria suggest a nephritic picture."
    },
    {
      q: "What is the most likely histology in Ahmed?",
      options: ["Focal segmental glomerulosclerosis", "Membranous nephropathy", "Minimal change disease", "Post-streptococcal nephritis"],
      answer: 2,
      explain: "Minimal change disease causes about 80–90% of nephrotic syndrome in children aged 1–10. It is usually steroid-sensitive. Normal BP, no haematuria, normal creatinine and normal complement all support it."
    },
    {
      q: "What is the standard initial steroid regimen?",
      options: ["Prednisolone 60 mg/m² daily 4 weeks, then alternate-day 4 weeks", "Prednisolone 1 mg/kg daily for 5 days, then stop the course", "IV methylprednisolone pulses for 3 days, then oral steroid taper", "Prednisolone 2 mg/kg alternate days for 1 week, then recheck urine"],
      answer: 0,
      explain: "Give oral prednisolone 60 mg/m²/day (max 60 mg) for 4 weeks, then 40 mg/m² (max 40 mg) on alternate days for 4 weeks, then stop. Most children go into remission (urine protein negative or trace for 3 days) within 7–10 days. Give it in the morning with food."
    },
    {
      q: "During admission Ahmed develops tummy pain, cold peripheries and CRT 4 seconds. What is the most likely cause?",
      options: ["Renal vein thrombosis", "Hypovolaemia", "Acute pancreatitis", "Steroid-induced gastritis"],
      answer: 1,
      explain: "Hypovolaemia is a common, dangerous complication: abdominal pain, cool peripheries, prolonged CRT, tachycardia, postural hypotension, rising haematocrit and urine sodium below 10 mmol/L. Treat with 20% human albumin (with senior input). Always also consider peritonitis."
    },
    {
      q: "Which statement about infection in nephrotic syndrome is correct?",
      options: ["Live vaccines are safe on high-dose steroids", "Antibiotics are only given if fever is high", "Gram-negative organisms are the usual cause", "Pneumococcal peritonitis is a key risk"],
      answer: 3,
      explain: "Loss of immunoglobulins and complement in the urine, plus steroids, raise infection risk. Spontaneous pneumococcal peritonitis and cellulitis are classic. Many units give penicillin V prophylaxis while oedematous. Avoid live vaccines on high-dose steroids, and check varicella immunity; give VZIG or aciclovir after exposure if not immune."
    },
    {
      q: "Which finding would be an indication for renal biopsy?",
      options: ["No remission after 4 weeks of steroids", "Presenting at 4 years of age with oedema", "Serum cholesterol of 9 mmol/L at diagnosis", "Weight gain of 3 kg over one month"],
      answer: 0,
      explain: "Biopsy if atypical: age under 1 or over 12, steroid resistance (no remission after 4 weeks of full-dose prednisolone), persistent hypertension, macroscopic haematuria, impaired renal function or low C3. Typical cases are treated with steroids without biopsy."
    }
  ],

  summary: {
    diagnosis: "First presentation of nephrotic syndrome, most likely steroid-sensitive minimal change disease",
    points: [
      "Triad: heavy proteinuria (UPCR over 200 mg/mmol), albumin below 25 g/L, oedema. Periorbital oedema often starts first and is mistaken for allergy.",
      "Check BP, urine for blood, creatinine, C3/C4 and varicella immunity to separate typical from atypical disease.",
      "Prednisolone 60 mg/m²/day for 4 weeks, then 40 mg/m² alternate days for 4 weeks. No-added-salt diet; monitor fluid balance and daily weight.",
      "Complications: hypovolaemia (abdominal pain, cool peripheries), infection (pneumococcal peritonitis, cellulitis), thrombosis, hyperlipidaemia.",
      "Biopsy only if atypical: age under 1 or over 12, steroid resistance, hypertension, macroscopic haematuria, low C3 or renal impairment."
    ]
  }
});
