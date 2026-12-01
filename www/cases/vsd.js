registerCase({
  id: "cardio-vsd-01",
  title: "Breathless baby who sweats on feeds",
  system: "Cardiology",
  station: "Examination & Discussion",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Yousif", age: "3 months",
    avatar: { age: "infant", sex: "m", skin: "brown", hair: "tuft", mood: "distressed", extras: ["thin", "sweaty"] }
  },
  companion: {
    name: "Mrs. Hawa", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "dark", hair: "hijab", hijabColor: "#2e7d6b", mood: "worried" }
  },
  vitals: { hr: 168, rr: 64, spo2: 95, temp: 36.8, bp: "78/45", weight: "4.1 kg" },
  stem: "Yousif, 3 months old, is brought to the paediatric clinic in Khartoum by his mother because he breathes fast, tires during feeds and is not gaining weight. A murmur was heard at his 6-week vaccination visit.",
  task: "Ask the mother the relevant questions, examine Yousif (focus on the cardiovascular system), request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "How is he feeding?", a: "He takes the breast for a few minutes, then stops, breathes fast and rests, then wants more. One feed takes nearly 40 minutes and he is hungry again soon.", key: true },
    { cat: "Presenting complaint", q: "Does he sweat while feeding?", a: "Yes, his head and forehead become wet with sweat every time he feeds.", key: true },
    { cat: "Presenting complaint", q: "When did the fast breathing start?", a: "About four or five weeks ago, when he was around 6 weeks old. It is worse when he feeds or cries.", key: true },
    { cat: "Presenting complaint", q: "Is he gaining weight?", a: "He was 3.2 kg at birth. The clinic nurse says he is not gaining well and his card is going down.", key: true },
    { cat: "Presenting complaint", q: "Does he ever turn blue, especially when crying or feeding?", a: "No, never blue. Just pale and sweaty sometimes.", key: true },
    { cat: "Presenting complaint", q: "Has he had chest infections?", a: "He had a chest infection at 6 weeks. The health centre gave him antibiotics and it took a long time to get better.", key: true },
    { cat: "Presenting complaint", q: "Any cough, fever or noisy breathing now?", a: "No fever. A little cough sometimes, mostly when he feeds.", key: false },
    { cat: "Presenting complaint", q: "Any vomiting or diarrhoea?", a: "He brings up small amounts of milk after feeds, but no real vomiting and no diarrhoea.", key: false },
    { cat: "Presenting complaint", q: "Is he passing urine normally?", a: "Yes, his nappies are wet normally.", key: false },
    { cat: "Past history", q: "Has a doctor told you about his heart before?", a: "At the 6-week vaccination the doctor heard a sound in his heart and referred us to a heart doctor, but we could not travel then.", key: true },
    { cat: "Birth & antenatal", q: "Was he born at term? Any problems after birth?", a: "Born on time, normal delivery. He cried straight away and we went home the next day. Nobody heard a murmur then.", key: true },
    { cat: "Birth & antenatal", q: "Any illness, rash, diabetes or medicines in pregnancy?", a: "No, I was well. I only took iron and folic acid.", key: false },
    { cat: "Family history", q: "Does anyone in the family have heart disease? Are you and his father related?", a: "His father is my cousin. Our elder daughter had a small hole in the heart that closed by itself.", key: true },
    { cat: "Diet", q: "What does he take apart from breast milk?", a: "Only breast milk. Sometimes my mother tells me to give him sugar water.", key: false },
    { cat: "Development", q: "What can he do now?", a: "He smiles and follows my face. His head is still a bit wobbly.", key: false },
    { cat: "Immunisation", q: "Are his vaccinations up to date?", a: "Yes, the 6-week and 10-week vaccines are done.", key: false },
    { cat: "Social", q: "Where do you live? Can you come to Khartoum easily?", a: "We live in a village in White Nile State. Travel is expensive, so we came only now.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Small, thin infant. Tachypnoeic with a sweaty forehead. Pink, not cyanosed. Alert. No obvious dysmorphic features.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 168/min, RR 64/min, SpO2 95% in air, Temp 36.8 °C, CRT 2 seconds.", key: true },
    { region: "growth", item: "Weight, length and head circumference on chart", finding: "Weight 4.1 kg, below the 2nd centile (birth weight 3.2 kg was on the 50th, so he has crossed centiles). Length on the 9th centile, head circumference on the 25th. Weight is affected most.", key: true },
    { region: "chest", item: "Inspection of chest", finding: "Tachypnoea with subcostal and intercostal recession. Active precordium. No chest deformity.", key: true },
    { region: "heart", item: "Palpation: apex, heaves and thrills", finding: "Apex beat displaced to the 5th intercostal space, anterior axillary line. Left parasternal heave. Systolic thrill at the left lower sternal edge.", key: true },
    { region: "heart", item: "Auscultation of the heart", finding: "Grade 4/6 harsh pansystolic murmur at the left lower sternal edge, heard all over the precordium. Loud P2. Soft mid-diastolic rumble at the apex (increased mitral flow).", key: true },
    { region: "chest", item: "Auscultation of the lungs", finding: "Fine crepitations at both bases. No wheeze.", key: true },
    { region: "limbs", item: "Brachial and femoral pulses", finding: "Brachial and femoral pulses normal volume and equal. No radio-femoral delay.", key: true },
    { region: "abdomen", item: "Liver and spleen", finding: "Liver palpable 4 cm below the right costal margin, smooth soft edge. Spleen not palpable.", key: true },
    { region: "skin", item: "Cyanosis and clubbing", finding: "No central cyanosis. No clubbing.", key: false },
    { region: "limbs", item: "Oedema", finding: "No peripheral or sacral oedema. Peripheries slightly cool.", key: false },
    { region: "head", item: "Anterior fontanelle", finding: "Soft and flat.", key: false }
  ],

  investigations: [
    { name: "Echocardiography", result: "Large (7 mm) perimembranous VSD with left-to-right shunt. Dilated left atrium and left ventricle. Estimated pulmonary artery pressure raised (about two-thirds systemic). No other lesion.", key: true },
    { name: "Chest X-ray", result: "Cardiomegaly (CTR 0.65) with increased pulmonary vascular markings (plethoric lung fields). No consolidation.", key: true },
    { name: "ECG", result: "Sinus tachycardia. Biventricular hypertrophy with large biphasic QRS complexes in the mid-precordial leads. Left atrial enlargement.", key: false },
    { name: "Full blood count", result: "Hb 9.4 g/dL, MCV low. WBC and platelets normal.", key: false },
    { name: "Cardiac catheterisation", result: "Confirms large VSD with high pulmonary blood flow.", key: false, avoid: true, why: "Not needed for diagnosis. Echo is diagnostic. Catheterisation is reserved for measuring pulmonary vascular resistance when irreversible pulmonary vascular disease is suspected." },
    { name: "Hyperoxia (nitrogen washout) test", result: "PaO2 rises well above 20 kPa in 100% oxygen.", key: false, avoid: true, why: "Used to separate cyanotic heart disease from lung disease in a cyanosed newborn. Yousif is not cyanosed, and high oxygen can worsen a left-to-right shunt." }
  ],

  discussion: [
    {
      q: "Why did his symptoms start at around 6 weeks rather than at birth?",
      options: ["The defect enlarged after birth", "Lung vascular resistance fell", "The ductus arteriosus closed", "Maternal antibodies wore off"],
      answer: 1,
      explain: "Pulmonary vascular resistance is high at birth and falls over the first 4–8 weeks. As it falls, the left-to-right shunt through the VSD increases, causing pulmonary overcirculation and heart failure. This is also why the murmur is often not heard in the first days of life."
    },
    {
      q: "Which of these is the most reliable sign of heart failure in an infant?",
      options: ["Hepatomegaly", "Peripheral oedema", "Raised JVP", "Bradycardia"],
      answer: 0,
      explain: "In infants, heart failure shows as tachypnoea, tachycardia, sweating and breathlessness on feeds, poor weight gain, hepatomegaly and sometimes a gallop rhythm. The JVP is hard to see in a short infant neck, and peripheral oedema is uncommon."
    },
    {
      q: "Which initial medical treatment is most appropriate?",
      options: ["Oral indomethacin course", "Digoxin with an IV fluid bolus", "Furosemide with spironolactone", "Propranolol and high-flow oxygen"],
      answer: 2,
      explain: "Start diuretics: furosemide (about 1 mg/kg/dose, once to twice daily) with spironolactone (1–3 mg/kg/day) to reduce potassium loss. An ACE inhibitor such as captopril may be added to reduce afterload. Fluid boluses worsen failure. Oxygen is a pulmonary vasodilator and can increase the shunt, so give it only if hypoxic. Indomethacin is for PDA in preterm babies."
    },
    {
      q: "How should his feeding be managed?",
      options: ["Stop breast milk, use cow's milk", "Energy-dense feeds, NG top-ups", "Space feeds to every 6 hours", "Add sugar water between feeds"],
      answer: 1,
      explain: "Infants in heart failure need up to 150 kcal/kg/day or more. Continue breast milk with fortifier or use energy-dense formula, give small frequent feeds, and use NG tube feeding when he tires. Sugar water displaces nutrition. Treat anaemia (iron), as it worsens heart failure."
    },
    {
      q: "What is the definitive management and its timing?",
      options: ["Wait for spontaneous closure by age 5", "Heart transplant in late childhood", "Closure only after Eisenmenger develops", "Surgical closure at around 3–6 months"],
      answer: 3,
      explain: "A large VSD causing heart failure, faltering growth or pulmonary hypertension needs surgical patch closure on bypass, usually at 3–6 months, and earlier if failure is not controlled. Surgery must happen before irreversible pulmonary vascular disease develops. Small muscular VSDs often close spontaneously; large ones with failure rarely do."
    },
    {
      q: "What happens if a large VSD is left untreated for years?",
      options: ["The murmur gets louder over time", "The left ventricle shrinks in size", "Shunt reverses, causing cyanosis", "Leg blood pressure falls sharply"],
      answer: 2,
      explain: "Eisenmenger syndrome: chronic high pulmonary flow and pressure cause irreversible pulmonary vascular disease. When pulmonary resistance exceeds systemic, the shunt reverses (right-to-left), causing cyanosis, clubbing and polycythaemia. The murmur becomes softer, P2 is loud, and the defect is then inoperable."
    }
  ],

  summary: {
    diagnosis: "Large perimembranous ventricular septal defect with congestive heart failure and faltering growth",
    points: [
      "Large VSD presents at 1–3 months as pulmonary vascular resistance falls: tachypnoea, sweating and tiring on feeds, poor weight gain, recurrent chest infections.",
      "Signs: pansystolic murmur at the left lower sternal edge, thrill, displaced apex, loud P2, apical mid-diastolic rumble, hepatomegaly. Always check femoral pulses.",
      "Echo is diagnostic. Chest X-ray shows cardiomegaly and plethora; ECG shows biventricular hypertrophy.",
      "Treat with diuretics (furosemide plus spironolactone, ± captopril), energy-dense or NG feeds, and treat anaemia.",
      "Surgical closure at around 3–6 months, before irreversible pulmonary hypertension and Eisenmenger syndrome."
    ]
  }
});
