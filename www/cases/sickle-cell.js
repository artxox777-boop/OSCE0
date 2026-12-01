registerCase({
  id: "haem-sickle-voc-01",
  title: "7-year-old with severe leg and back pain",
  system: "Haematology",
  station: "History & Discussion",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Adam", age: "7 years",
    avatar: { age: "child", sex: "m", skin: "dark", hair: "short", mood: "crying", extras: ["pale", "cannula"] }
  },
  companion: {
    name: "Mrs. Hawa", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "dark", hair: "hijab", hijabColor: "#c0392b", mood: "worried" }
  },
  vitals: { hr: 118, rr: 22, spo2: 97, temp: 37.8, bp: "104/66", weight: "21 kg" },
  stem: "Adam, 7 years old, from El Obeid, is known to have sickle cell disease. He is brought to the emergency department by his mother with severe pain in both legs and his lower back since this morning.",
  task: "Take a focused history from the mother, examine Adam, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "Where is the pain and when did it start?", a: "In both thighs and his lower back. It started early this morning and is getting worse. He is crying and cannot walk.", key: true },
    { cat: "Presenting complaint", q: "How severe is the pain? Is it like his usual crises?", a: "He says it is 8 out of 10. It is like his usual crises but stronger.", key: true },
    { cat: "Presenting complaint", q: "Was there any trigger? Cold, dehydration, infection, exertion?", a: "He played football in the sun all afternoon yesterday and did not drink much. Last night was cold and he slept without a blanket.", key: true },
    { cat: "Presenting complaint", q: "What have you given for the pain?", a: "Paracetamol at home two hours ago. It did not help.", key: true },
    { cat: "Red flags", q: "Any fever?", a: "He feels a little warm, but not very hot.", key: true },
    { cat: "Red flags", q: "Any chest pain, cough or difficulty breathing?", a: "No chest pain, no cough. His breathing is normal.", key: true },
    { cat: "Red flags", q: "Is he more pale or drowsy than usual? Any tummy swelling or pain?", a: "No tummy pain. He is pale as usual, not drowsy.", key: true },
    { cat: "Red flags", q: "Any weakness of the arms or legs, problems talking or a severe headache?", a: "No, nothing like that.", key: true },
    { cat: "Red flags", q: "Is he passing urine normally? (Boys: any painful prolonged erection?)", a: "Yes, he is passing urine. No problem with that.", key: true },
    { cat: "Past episodes", q: "When was he diagnosed and how?", a: "When he was 10 months old his hands and feet became swollen and painful. The blood test showed sickle cell.", key: true },
    { cat: "Past episodes", q: "How often does he have crises? Any admissions or blood transfusions?", a: "About three crises a year needing hospital. When he was 2, his spleen suddenly became big and he needed blood urgently.", key: true },
    { cat: "Past episodes", q: "Has he ever had a chest crisis or needed ICU?", a: "Once last year he had chest pain and fever and needed oxygen and antibiotics. Not ICU.", key: true },
    { cat: "Medications", q: "What regular medicines does he take?", a: "Folic acid every day. He used to take penicillin, but we stopped it when he turned five. He is not on hydroxyurea.", key: true },
    { cat: "Medications", q: "Does he take malaria prophylaxis or use a bed net?", a: "We have a net, but he does not always sleep under it. No malaria tablets.", key: false },
    { cat: "Immunisation", q: "Are his vaccines up to date? Any extra pneumococcal vaccine?", a: "He had all the routine vaccines. I don't think he had any extra ones.", key: true },
    { cat: "Family history", q: "Does anyone else in the family have sickle cell?", a: "His younger sister also has it. My husband and I both have the trait. We are cousins.", key: true },
    { cat: "Social", q: "How is school? How does the illness affect the family?", a: "He misses many school days. His father works far away, so I manage alone.", key: false },
    { cat: "Growth", q: "Is he growing and eating well?", a: "He eats well but he is smaller than his friends.", key: false }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Distressed, crying boy lying still. Pale. Mild scleral icterus. Not cyanosed.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 118/min, RR 22/min, SpO2 97% in air, Temp 37.8 °C, BP 104/66.", key: true },
    { region: "growth", item: "Weight and height", finding: "Weight 21 kg and height on the 9th centile.", key: false },
    { region: "other", item: "Hydration", finding: "Dry lips, CRT 2 seconds. Mildly dehydrated.", key: true },
    { region: "head", item: "Conjunctivae and sclerae", finding: "Pale conjunctivae, mild jaundice.", key: true },
    { region: "chest", item: "Chest auscultation", finding: "Good air entry bilaterally, no crackles, no bronchial breathing.", key: true },
    { region: "heart", item: "Heart", finding: "Soft ejection systolic flow murmur at the left sternal edge. No gallop.", key: false },
    { region: "abdomen", item: "Abdomen and spleen", finding: "Soft, non-tender. Spleen not palpable. Liver edge 1 cm.", key: true },
    { region: "limbs", item: "Limbs", finding: "Tenderness over both thighs and lumbar spine. No joint swelling, redness or warmth. Full passive movement.", key: true },
    { region: "neuro", item: "Neurological screen", finding: "Alert, normal speech, power 5/5 in all limbs, no facial asymmetry.", key: true },
    { region: "skin", item: "Skin", finding: "No leg ulcers. No rash.", key: false }
  ],

  investigations: [
    { name: "FBC and reticulocyte count", result: "Hb 75 g/L (baseline 78), reticulocytes 9%, WBC 14 x10⁹/L, platelets 380.", key: true },
    { name: "Malaria blood film / RDT", result: "Negative.", key: true },
    { name: "U&E, LFT and bilirubin", result: "Normal renal function. Bilirubin 48 µmol/L (mostly unconjugated).", key: true },
    { name: "Group and save", result: "Sample sent, group O positive.", key: false },
    { name: "Chest X-ray", result: "Clear lung fields.", key: false, avoid: true, why: "Not routine in an uncomplicated painful crisis. Do it if there is chest pain, cough, tachypnoea, hypoxia, fever or new chest signs (suspected acute chest syndrome)." },
    { name: "Haemoglobin electrophoresis", result: "HbS 88%, HbF 9%, HbA2 3%.", key: false, avoid: true, why: "The diagnosis is already known. Electrophoresis does not help acute management." }
  ],

  discussion: [
    {
      q: "What is the first priority in managing Adam's painful crisis?",
      options: ["Transfuse blood to raise his haemoglobin", "Effective analgesia within 30 minutes", "Start hydroxyurea at full dose today", "Wait for the FBC and reticulocytes first"],
      answer: 1,
      explain: "NICE: assess pain and give analgesia within 30 minutes of arrival, then reassess every 30 minutes. Paracetamol and ibuprofen for moderate pain, and a strong opioid (oral or IV morphine, or intranasal diamorphine) for severe pain. Add fluids, warmth, and incentive spirometry. Avoid pethidine."
    },
    {
      q: "Which feature would most suggest acute chest syndrome?",
      options: ["Bone pain in both thighs and the back", "Mild jaundice with worsening pallor", "New infiltrate with fever and hypoxia", "Reticulocyte count rising to 9 percent"],
      answer: 2,
      explain: "Acute chest syndrome = new infiltrate on chest X-ray plus fever, chest pain, cough, tachypnoea or hypoxia. It is a leading cause of death in SCD. Treat with oxygen, antibiotics (including a macrolide), analgesia, incentive spirometry and transfusion if severe."
    },
    {
      q: "At age 2, Adam had a sudden big spleen and needed blood. What was this?",
      options: ["Splenic sequestration crisis", "Aplastic crisis from parvovirus", "Hyperhaemolytic crisis", "Splenic abscess from Salmonella"],
      answer: 0,
      explain: "Acute splenic sequestration: blood pools in the spleen, causing rapid splenic enlargement, a sharp fall in Hb and hypovolaemic shock. It is mostly seen in young children before the spleen autoinfarcts. Treat with urgent fluid and transfusion, and teach parents to palpate the spleen."
    },
    {
      q: "Which lifelong preventive plan is most appropriate?",
      options: ["Iron supplements with daily vitamin C", "Monthly transfusion for all children", "Penicillin V, folic acid and vaccines", "Antibiotics only during painful crises"],
      answer: 2,
      explain: "Functional asplenia makes children vulnerable to pneumococcus. Give penicillin V prophylaxis from about 3 months (at least until 5, often lifelong in UK practice), folic acid, routine vaccines plus PPV23 from age 2, meningococcal and yearly influenza vaccines, and malaria prevention in endemic areas. Iron is not given unless deficient."
    },
    {
      q: "Which statement about hydroxyurea (hydroxycarbamide) is correct?",
      options: ["It is only for adults with SCD", "It is a curative treatment for SCD", "It is stopped during every infection", "It raises HbF and reduces crises"],
      answer: 3,
      explain: "Hydroxyurea increases fetal haemoglobin, reducing sickling. It lowers painful crises, acute chest syndrome, transfusions and admissions. It is offered to children from 9 months of age. Monitor FBC for neutropenia. Bone marrow transplant is the only established cure."
    },
    {
      q: "Adam develops a temperature of 38.9 °C. What should you do?",
      options: ["Blood cultures and prompt IV antibiotics", "Give paracetamol and observe him for 24 hours", "Oral amoxicillin and discharge him home", "Repeat the temperature in the morning"],
      answer: 0,
      explain: "Fever of 38.5 °C or more in SCD is an emergency because of the risk of overwhelming pneumococcal sepsis. Take blood cultures, FBC and a malaria film, and start broad-spectrum IV antibiotics (e.g. ceftriaxone) promptly. Look for chest, bone (osteomyelitis) and CNS sources."
    }
  ],

  summary: {
    diagnosis: "Vaso-occlusive (painful) crisis in a child with sickle cell disease (HbSS), triggered by dehydration and cold",
    points: [
      "Give analgesia within 30 minutes and reassess every 30 minutes; use strong opioids for severe pain. Add fluids, warmth and incentive spirometry.",
      "Always screen for red flags: acute chest syndrome, splenic sequestration, stroke, priapism, fever over 38.5 °C and aplastic crisis.",
      "Dactylitis (hand-foot syndrome) is often the first presentation in infancy.",
      "Prevention: penicillin V, folic acid, pneumococcal (PPV23), meningococcal and flu vaccines, and malaria prevention in Sudan.",
      "Offer hydroxyurea from 9 months: raises HbF and reduces crises, ACS and admissions. Restart Adam's penicillin."
    ]
  }
});
