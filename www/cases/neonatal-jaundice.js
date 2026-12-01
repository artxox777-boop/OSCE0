registerCase({
  id: "neo-jaundice-01",
  title: "Yellow 3-day-old baby",
  system: "Neonatology",
  station: "History & Discussion",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Baby of Hiba", age: "3 days (72 hours)",
    avatar: { age: "infant", sex: "m", skin: "brown", hair: "tuft", mood: "sleepy", extras: ["jaundice"] }
  },
  companion: {
    name: "Mrs. Hiba", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#1f7a7a", mood: "worried" }
  },
  vitals: { hr: 148, rr: 46, spo2: 98, temp: 37.1, bp: "64/40", weight: "2.85 kg" },
  stem: "Mrs. Hiba brings her 3-day-old son to the emergency department at Omdurman Maternity Hospital because his skin and eyes have become yellow. He is exclusively breastfed. He was born at 38 weeks, birth weight 3.15 kg.",
  task: "Take a focused history from the mother, review the examination findings and investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "When did you first notice the yellow colour?", a: "Yesterday morning, on the second day. It was only in his face and eyes.", key: true },
    { cat: "Presenting complaint", q: "Was he yellow in the first 24 hours after birth?", a: "No, he was pink when we left the hospital the morning after delivery.", key: true },
    { cat: "Presenting complaint", q: "Has the yellow colour spread or got deeper?", a: "Yes, today it has spread to his chest and tummy, and now his legs too. It is much darker than yesterday.", key: true },
    { cat: "Feeding", q: "How is he feeding? How often and for how long?", a: "He is very sleepy. He feeds maybe five or six times a day and falls asleep after a few minutes. I am not sure my milk has come in properly.", key: true },
    { cat: "Feeding", q: "How many wet nappies does he have per day?", a: "Only two or three wet nappies since yesterday.", key: true },
    { cat: "Feeding", q: "Have you given him anything other than breast milk?", a: "My mother-in-law told me to give him sugar water to wash the yellow out, so I gave him a little.", key: false },
    { cat: "Stools and urine", q: "What colour are his stools and urine?", a: "The stools have changed from black to greenish-yellow. The urine is light, not dark.", key: true },
    { cat: "Red flags", q: "Is he unusually floppy, or does he cry in a high-pitched way or arch his back?", a: "He is sleepy but wakes when I touch him. His cry sounds normal. He doesn't arch.", key: true },
    { cat: "Red flags", q: "Has he had fever, vomiting or breathing problems?", a: "No fever, no vomiting. His breathing seems normal.", key: true },
    { cat: "Birth history", q: "How was he delivered? Any instruments or bruising?", a: "Normal vaginal delivery after a long labour. They used the suction cup at the end, and he had a swelling on the back of his head.", key: true },
    { cat: "Pregnancy", q: "What is your blood group? Any infections or prolonged rupture of membranes?", a: "I am O positive. No fever or infections. My waters broke only a few hours before delivery.", key: true },
    { cat: "Family history", q: "Did any of your other children have jaundice as babies?", a: "Yes, my first son needed the blue light for three days after birth.", key: true },
    { cat: "Family history", q: "Has anyone in the family had anaemia or dark urine after eating ful (fava beans) or taking medicines?", a: "My brother turned yellow and passed dark urine once after eating ful. The doctor said it was a problem with his blood enzyme.", key: true },
    { cat: "Family history", q: "Are you and your husband related?", a: "Yes, he is my cousin.", key: false },
    { cat: "Medications", q: "Has he been given any medicines, or have you used anything on his skin or clothes?", a: "No medicines. My mother put some naphthalene balls in the cupboard with his clothes to keep insects away.", key: true },
    { cat: "Immunisation", q: "Has he had his vaccines at birth?", a: "Yes, BCG, polio drops and the hepatitis B injection before we went home.", key: false },
    { cat: "Social", q: "Who is helping you at home?", a: "My mother and mother-in-law are staying with me. My husband works in the market.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Sleepy but rousable term baby, deeply jaundiced. Cries normally when disturbed. Not pale, not dysmorphic.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 148/min, RR 46/min, SpO2 98%, temp 37.1 °C, capillary refill under 2 seconds.", key: true },
    { region: "growth", item: "Weight change", finding: "Weight 2.85 kg, birth weight 3.15 kg: 9.5% weight loss at 72 hours (above the expected 7-8%).", key: true },
    { region: "skin", item: "Extent of jaundice (blanch skin in good light)", finding: "Yellow skin from head to legs, below the umbilicus. Palms and soles spared. No petechiae or bruising.", key: true },
    { region: "head", item: "Eyes and scalp", finding: "Yellow sclerae. Resolving boggy swelling over the occiput not crossing suture lines (cephalohaematoma).", key: true },
    { region: "other", item: "Hydration", finding: "Slightly dry mucous membranes, anterior fontanelle soft and flat.", key: true },
    { region: "neuro", item: "Tone, reflexes and suck", finding: "Normal tone, no retrocollis or opisthotonus. Moro present and symmetrical. Suck present but weak and tires quickly.", key: true },
    { region: "abdomen", item: "Abdomen", finding: "Soft. Liver 1 cm below the costal margin, spleen not palpable. Umbilical stump clean and dry.", key: true },
    { region: "other", item: "Stool and urine in the nappy", finding: "Yellow-green transitional stool. Pale, almost colourless urine.", key: true },
    { region: "heart", item: "Heart", finding: "S1 and S2 normal, no murmur. Femoral pulses palpable.", key: false },
    { region: "chest", item: "Chest", finding: "Clear, no recession.", key: false }
  ],

  investigations: [
    { name: "Total serum bilirubin (plotted on NICE chart for 38+ weeks)", result: "330 µmol/L at 72 hours: above the phototherapy line, well below the exchange transfusion line.", key: true },
    { name: "Blood group and direct antiglobulin test (DAT)", result: "Baby A positive, DAT negative (mother O positive).", key: true },
    { name: "FBC, reticulocytes and blood film", result: "Hb 14.8 g/dL, reticulocytes 6% (raised). Film: some bite cells and fragmented cells.", key: true },
    { name: "G6PD quantitative assay", result: "Low G6PD activity: G6PD deficiency.", key: true },
    { name: "TORCH screen", result: "Pending.", key: false, avoid: true, why: "Not indicated for unconjugated jaundice starting after 24 hours in a well baby. Reserve for conjugated jaundice or other features of congenital infection." },
    { name: "Abdominal ultrasound", result: "Normal liver, gallbladder seen.", key: false, avoid: true, why: "Imaging is for conjugated or prolonged jaundice with pale stools (e.g. suspected biliary atresia), not early unconjugated jaundice." }
  ],

  discussion: [
    {
      q: "Which feature would make neonatal jaundice pathological rather than physiological?",
      options: ["Appearing on day 2 or 3", "Starting in the face, then chest", "Resolving by day 10", "Seen in the first 24 hours"],
      answer: 3,
      explain: "Jaundice in the first 24 hours is always pathological (usually haemolysis: Rh or ABO incompatibility, G6PD deficiency, or sepsis) and needs a serum bilirubin within 2 hours. Other pathological features: rapid rise, very high levels, conjugated bilirubin above 25 µmol/L, an unwell baby, or jaundice beyond 14 days (term) or 21 days (preterm)."
    },
    {
      q: "What is the best way to decide whether this baby needs treatment?",
      options: ["Judge depth of yellow by eye", "Plot serum level on a chart", "Repeat transcutaneous daily", "Wait for day 7 to recheck"],
      answer: 1,
      explain: "Visual inspection is unreliable, especially in darker skin. Measure bilirubin (transcutaneous in babies over 35 weeks and over 24 hours old, but confirm with serum if above 250 µmol/L) and plot it against age in hours on a gestation-specific treatment threshold chart (NICE)."
    },
    {
      q: "His bilirubin is 330 µmol/L at 72 hours. What is the most appropriate management?",
      options: ["Phototherapy, keep breastfeeding", "Stop breastfeeding for 48 hours", "Exchange transfusion right now", "Give sugar water, recheck at 24 h"],
      answer: 0,
      explain: "He is above the phototherapy line but below the exchange line: start single phototherapy, eyes covered, skin exposed. Continue breastfeeding with support (do not give water or dextrose). Recheck bilirubin 4-6 hours after starting, then every 6-12 hours once stable. Stop when 50 µmol/L below the threshold and check for rebound 12-18 hours later."
    },
    {
      q: "Which sign suggests acute bilirubin encephalopathy (early kernicterus)?",
      options: ["Pale stools and dark urine", "Jaundice spreading to the legs", "High-pitched cry and arching", "Weight loss of 9% by day 3"],
      answer: 2,
      explain: "Acute bilirubin encephalopathy: lethargy and poor feeding, then hypertonia, opisthotonus or retrocollis, a high-pitched cry, fever, seizures and apnoea. Long-term kernicterus: athetoid cerebral palsy, sensorineural deafness, upward gaze palsy and dental enamel dysplasia. Any of these signs needs an urgent exchange transfusion."
    },
    {
      q: "When is a double-volume exchange transfusion indicated?",
      options: ["Bilirubin above phototherapy line", "At exchange line or neuro signs", "Any baby with G6PD deficiency", "Jaundice lasting beyond 14 days"],
      answer: 1,
      explain: "Exchange transfusion (about 160 ml/kg in a term baby) is indicated when bilirubin reaches the exchange line for age and gestation, or with clinical signs of bilirubin encephalopathy, or if bilirubin keeps rising despite intensive phototherapy. Use multiple phototherapy while preparing. IVIG may be added in rising haemolytic (Rh/ABO) disease."
    },
    {
      q: "If a term baby is still jaundiced at 3 weeks with pale stools and dark urine, what must be excluded urgently?",
      options: ["Breast milk jaundice", "Congenital hypothyroidism", "Biliary atresia", "Gilbert syndrome"],
      answer: 2,
      explain: "Pale stools, dark urine and conjugated bilirubin above 25 µmol/L suggest biliary atresia. Prolonged jaundice workup: conjugated and total bilirubin, stool and urine colour, LFTs, thyroid function, FBC, blood group/DAT, urine culture and G6PD. Refer urgently to a liver unit: the Kasai portoenterostomy works best before 60 days of age."
    }
  ],

  summary: {
    diagnosis: "Unconjugated neonatal hyperbilirubinaemia needing phototherapy, due to G6PD deficiency (possible naphthalene trigger) worsened by suboptimal breastfeeding, dehydration and cephalohaematoma",
    points: [
      "Pathological jaundice: onset under 24 hours, rapid rise, very high level, unwell baby, conjugated above 25 µmol/L, or prolonged (over 14 days term, 21 days preterm).",
      "Risk factors: haemolysis (ABO/Rh, G6PD deficiency), prematurity, bruising or cephalohaematoma, poor feeding, sibling who needed phototherapy.",
      "Measure serum bilirubin and plot on a gestation-specific NICE chart; do not rely on visual inspection.",
      "Phototherapy above the treatment line with continued breastfeeding; exchange transfusion above the exchange line or with signs of encephalopathy.",
      "G6PD deficiency: avoid fava beans, naphthalene and oxidant drugs. Pale stools and dark urine in prolonged jaundice mean biliary atresia until proven otherwise."
    ]
  }
});
