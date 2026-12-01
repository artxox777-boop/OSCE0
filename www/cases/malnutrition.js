registerCase({
  id: "nutr-sam-kwash-01",
  title: "Swollen, miserable 18-month-old",
  system: "Nutrition",
  station: "History, Examination & Discussion",
  type: "clinical",
  minutes: 10,
  patient: {
    name: "Mohammed", age: "18 months",
    avatar: { age: "toddler", sex: "m", skin: "dark", hair: "tuft", mood: "sad", extras: ["thin", "puffy"] }
  },
  companion: {
    name: "Mrs. Fatima", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "dark", hair: "hijab", hijabColor: "#b5462f", mood: "worried" }
  },
  vitals: { hr: 128, rr: 34, spo2: 97, temp: 34.9, bp: "84/52", weight: "7.6 kg" },
  stem: "Mohammed, 18 months old, is brought to the paediatric clinic in Kassala by his mother. She says his feet and face have become swollen over the last two weeks, and he has stopped playing. The family moved from Al Jazirah state four months ago.",
  task: "Take a focused history from the mother, examine Mohammed, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "What is worrying you most about Mohammed?", a: "His feet started swelling two weeks ago. Now his legs, hands and face are swollen too. He just lies there and doesn't want to play.", key: true },
    { cat: "Presenting complaint", q: "Has his skin or hair changed?", a: "His hair has become thin and reddish, and it comes out easily when I comb it. His skin on the legs is peeling in dark patches.", key: true },
    { cat: "Presenting complaint", q: "How is his appetite? Is he eating?", a: "He eats very little now. He pushes the food away and cries.", key: true },
    { cat: "Presenting complaint", q: "Any diarrhoea or vomiting?", a: "Watery diarrhoea four or five times a day for the last week. No vomiting.", key: true },
    { cat: "Presenting complaint", q: "Any fever, cough or fast breathing?", a: "Sometimes he feels warm at night, and he has a small cough.", key: true },
    { cat: "Presenting complaint", q: "Is he passing urine normally? Is the urine frothy or red?", a: "He passes urine normally. I haven't noticed froth or blood.", key: true },
    { cat: "Dietary history", q: "How long was he breastfed? Was it exclusive?", a: "Only breast milk for the first four months, then I started him on thin porridge. I stopped breastfeeding suddenly at 12 months when I became pregnant again.", key: true },
    { cat: "Dietary history", q: "What does he eat on a normal day now?", a: "Thin aseeda made from dura flour with a little sugar, and tea with bread. Sometimes some lentils. Milk is too expensive now.", key: true },
    { cat: "Dietary history", q: "How often does he get meat, eggs, fish or milk?", a: "Almost never since we left our home. Maybe once a month.", key: true },
    { cat: "Past history", q: "Has he had measles or any serious illness recently?", a: "About six weeks ago he had fever with a rash and red eyes. Several children in the camp had the same thing.", key: true },
    { cat: "Immunisation", q: "Are his vaccinations up to date?", a: "He had the injections until nine months, but he missed the measles vaccine because we were travelling.", key: true },
    { cat: "Development", q: "What could he do before he became ill? What can he do now?", a: "He was walking holding the furniture and saying 'mama' and 'baba'. Now he doesn't stand and hardly makes sounds.", key: true },
    { cat: "Social", q: "Where are you living now? Who is at home?", a: "We are staying in a camp for displaced families. I have five children. My husband does daily labour when he can find it.", key: true },
    { cat: "Social", q: "Is there clean water and a toilet where you stay?", a: "We get water from a tank, but it is not always clean. We share a latrine with many families.", key: false },
    { cat: "Family history", q: "Are the other children well? Does anyone have TB or chronic cough?", a: "His older sister is thin too. No one has a long cough that I know of.", key: false },
    { cat: "Birth history", q: "Was he born at term? What was his birth weight?", a: "He was born at home on time. They said he was a good size, but I don't know the weight.", key: false },
    { cat: "Medications", q: "Has he been given any medicine or traditional treatment?", a: "The neighbour gave us some herbs to drink for the diarrhoea. No other medicine.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Apathetic, miserable child, irritable when handled. Moon-shaped puffy face. Not interested in surroundings.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 128/min, RR 34/min, SpO2 97%, axillary temperature 34.9 °C (cool peripheries), capillary refill 2 seconds.", key: true },
    { region: "limbs", item: "Pitting oedema test (press both feet for 3 seconds)", finding: "Bilateral pitting oedema of the feet, legs, hands and face: grade +++ (severe).", key: true },
    { region: "growth", item: "Mid-upper arm circumference (MUAC)", finding: "MUAC 110 mm (red zone, below 115 mm).", key: true },
    { region: "growth", item: "Weight, length and weight-for-length z-score", finding: "Weight 7.6 kg, length 76 cm. Weight-for-length between -2 and -3 SD, but falsely reassuring because oedema adds weight. Weight-for-age below -3 SD.", key: true },
    { region: "skin", item: "Skin", finding: "Dark, cracked, peeling patches on the legs and buttocks ('flaky paint' dermatosis), with raw areas underneath. Perineal excoriation.", key: true },
    { region: "head", item: "Hair", finding: "Sparse, thin, reddish-brown hair that is easily and painlessly plucked.", key: true },
    { region: "head", item: "Eyes and mouth", finding: "Conjunctival pallor. No Bitot spots or corneal clouding. Angular stomatitis and smooth tongue.", key: true },
    { region: "abdomen", item: "Abdomen", finding: "Distended, soft. Smooth, non-tender hepatomegaly 4 cm below the costal margin (fatty liver). No ascites.", key: true },
    { region: "chest", item: "Chest", finding: "Wasted upper chest and arms under the oedema. Mild crepitations at the right base. No recession.", key: false },
    { region: "heart", item: "Heart", finding: "S1 and S2 normal. No murmur, no gallop. JVP not raised.", key: false },
    { region: "other", item: "Hydration", finding: "Mouth moist, no sunken eyes (hard to assess with oedema). Passing urine.", key: false }
  ],

  investigations: [
    { name: "Bedside blood glucose", result: "2.8 mmol/L (50 mg/dL): hypoglycaemia.", key: true },
    { name: "Full blood count and malaria film", result: "Hb 7.8 g/dL, WBC 14.2 × 10⁹/L. Malaria film negative.", key: true },
    { name: "Serum electrolytes and phosphate", result: "Na 131 mmol/L, K 2.9 mmol/L, phosphate low-normal, Mg low.", key: true },
    { name: "HIV rapid test (with consent)", result: "Negative.", key: true },
    { name: "Echocardiogram", result: "Structurally normal heart, good function.", key: false, avoid: true, why: "No signs of heart failure. Oedema in kwashiorkor is nutritional, and an echo does not change initial management." },
    { name: "Abdominal ultrasound", result: "Bright, enlarged liver. No ascites or masses.", key: false, avoid: true, why: "The hepatomegaly is expected fatty infiltration in kwashiorkor. Imaging delays treatment and adds nothing." }
  ],

  discussion: [
    {
      q: "Which single finding is enough to classify Mohammed as severe acute malnutrition?",
      options: ["Weight-for-age below -2 SD", "Haemoglobin below 8 g/dL", "Bilateral pitting oedema", "Diarrhoea for one week"],
      answer: 2,
      explain: "WHO criteria for SAM (6-59 months): weight-for-height/length below -3 SD, OR MUAC below 115 mm, OR bilateral pitting oedema. Any one is enough. Mohammed has oedema and a MUAC of 110 mm. His weight-for-length looks better than it is because of oedema."
    },
    {
      q: "Should he be managed as an inpatient or in the community?",
      options: ["Inpatient: oedema +++", "Outpatient RUTF and review", "Outpatient: MUAC above 100", "Home with milk and sugar"],
      answer: 0,
      explain: "Complicated SAM needs inpatient care: oedema +++, poor appetite (failed appetite test), or any medical complication (hypoglycaemia, hypothermia, infection, lethargy). Mohammed has all of these. Uncomplicated SAM with good appetite can be treated at home with RUTF."
    },
    {
      q: "What are the first priorities on admission (WHO steps 1 and 2)?",
      options: ["Start F-100 and iron syrup", "IV fluids at maintenance rate", "Albumin and furosemide", "Treat low glucose, keep warm"],
      answer: 3,
      explain: "Step 1: treat hypoglycaemia (below 3 mmol/L) with 50 ml of 10% glucose orally/NG (or 5 ml/kg IV 10% glucose if unconscious), then feed F-75 every 2 hours day and night. Step 2: treat hypothermia (axillary below 35 °C) by kangaroo care, covering and warming, and feeding. Both usually mean infection."
    },
    {
      q: "If he becomes dehydrated from diarrhoea but is not in shock, how should he be rehydrated?",
      options: ["Standard ORS, 100 ml/kg in 4 h", "ReSoMal slowly, oral or NG", "IV normal saline 20 ml/kg", "Plain water and rice water"],
      answer: 1,
      explain: "Children with SAM have high body sodium and low potassium, and their hearts fail easily with fluid overload. Use ReSoMal (low sodium, high potassium) 5 ml/kg every 30 min for 2 hours, then 5-10 ml/kg/h, watching for overload. IV fluids only for shock. Dehydration is hard to judge in oedematous children, so be cautious."
    },
    {
      q: "Which statement about antibiotics and micronutrients in the first week is correct?",
      options: ["Antibiotics only if he is febrile", "Give iron from the first day", "Antibiotics for all, no iron", "Give zinc only after discharge"],
      answer: 2,
      explain: "All children with SAM get broad-spectrum antibiotics, as infection is often silent (complicated SAM: IV/IM ampicillin plus gentamicin). Give potassium, magnesium, zinc, copper and folic acid, but no iron in the stabilisation phase: it can worsen infection and oxidative stress. Start iron when gaining weight (rehabilitation). Measles vaccine if unvaccinated."
    },
    {
      q: "Which feeding plan is correct?",
      options: ["F-75 first, then F-100 or RUTF", "F-100 from day one to gain fast", "Family food only, three meals daily", "High-protein milk with added eggs"],
      answer: 0,
      explain: "Stabilisation: F-75 (75 kcal/100 ml, low protein), about 130 ml/kg/day (100 ml/kg/day in severe oedema), in small frequent feeds every 2-3 hours. Too much too soon risks refeeding syndrome and heart failure. When appetite returns and oedema reduces, transition to F-100 or RUTF for catch-up growth (aim above 10 g/kg/day), with play and stimulation, and plan follow-up."
    }
  ],

  summary: {
    diagnosis: "Complicated severe acute malnutrition, oedematous type (kwashiorkor), with hypoglycaemia, hypothermia, hypokalaemia and likely infection, after measles, abrupt weaning and a low-protein diet",
    points: [
      "SAM (6-59 months): WFH/WFL below -3 SD, MUAC below 115 mm, or bilateral pitting oedema. Oedema makes the weight look falsely good.",
      "Kwashiorkor signs: pitting oedema, flaky paint dermatosis, sparse depigmented hair, fatty hepatomegaly, apathy and irritability.",
      "WHO 10 steps: hypoglycaemia, hypothermia, dehydration, electrolytes, infection, micronutrients, cautious feeding, catch-up growth, stimulation, follow-up.",
      "Rehydrate with ReSoMal slowly; avoid IV fluids unless shocked. No diuretics for oedema. No iron until rehabilitation.",
      "Always take a dietary, weaning, measles/immunisation and social history; SAM is a family and community problem."
    ]
  }
});
