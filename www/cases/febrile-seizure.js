registerCase({
  id: "neuro-febrile-seizure-01",
  title: "Fit with fever in an 18-month-old",
  system: "Neurology",
  station: "History & Discussion",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Mohammed", age: "18 months",
    avatar: { age: "toddler", sex: "m", skin: "dark", hair: "short", mood: "sad", extras: ["sweaty"] }
  },
  companion: {
    name: "Mr. Osman", role: "Father",
    avatar: { age: "adult", sex: "m", skin: "dark", hair: "cap", mood: "worried" }
  },
  vitals: { hr: 150, rr: 32, spo2: 98, temp: 39.3, bp: "92/56", weight: "11 kg" },
  stem: "Mohammed, 18 months old, is brought to the emergency department by his father about one hour after he had a fit at home. He has had fever since this morning. He is now awake and grumpy in his father's arms.",
  task: "Take a focused history from the father, examine Mohammed briefly, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "The event", q: "Can you describe exactly what happened?", a: "He suddenly went stiff, his eyes rolled up, then both his arms and legs were jerking. He did not respond to me.", key: true },
    { cat: "The event", q: "How long did the fit last?", a: "About two or three minutes. It felt like forever. It stopped by itself.", key: true },
    { cat: "The event", q: "Did it affect one side only, or did his head or eyes turn to one side?", a: "No, both sides were jerking the same. His eyes were rolled up, not to one side.", key: true },
    { cat: "The event", q: "How was he after the fit?", a: "Sleepy for about 20 minutes, then he woke up and knew me. Now he is back to himself, just grumpy.", key: true },
    { cat: "The event", q: "Has he had more than one fit today?", a: "Only one. Nothing since.", key: true },
    { cat: "The event", q: "Did he wet himself, or bite his tongue?", a: "He wet his nappy and had some froth at his mouth.", key: false },
    { cat: "Fever & focus", q: "When did the fever start?", a: "This morning, a few hours before the fit. He was very hot, but we have no thermometer.", key: true },
    { cat: "Fever & focus", q: "Any cough, runny nose, ear pulling, vomiting or diarrhoea?", a: "A runny nose since yesterday, and he keeps pulling at his right ear. No vomiting or diarrhoea.", key: true },
    { cat: "Red flags", q: "Any rash, neck stiffness, unusual drowsiness, or a high-pitched cry?", a: "No rash. He moves his neck normally. He was only sleepy right after the fit.", key: true },
    { cat: "Medications", q: "Has he had any antibiotics in the last few days?", a: "No, only paracetamol syrup after the fit.", key: true },
    { cat: "Past history", q: "Has he ever had a fit before?", a: "Never.", key: true },
    { cat: "Development", q: "What can he do now? Any concerns with his development?", a: "He walks by himself, says 'mama', 'baba' and a few other words, and feeds himself with his hands.", key: true },
    { cat: "Immunisation", q: "Are his vaccinations complete, including pentavalent and pneumococcal?", a: "Yes, all of them on the card, including the second measles dose this month.", key: true },
    { cat: "Family history", q: "Does anyone in the family have fits with fever or epilepsy?", a: "I had fits with fever when I was small, my mother told me. Nobody has epilepsy.", key: true },
    { cat: "Travel & contacts", q: "Any recent travel, mosquito bites, or anyone with malaria?", a: "We were in Gezira last week for a wedding. There were many mosquitoes, and his cousin had malaria.", key: true },
    { cat: "Other causes", q: "Any head injury, or could he have swallowed any medicine or chemical?", a: "No fall. Our medicines are kept up high.", key: false },
    { cat: "Birth", q: "Was he born at term? Any problems after birth?", a: "Born on time, normal delivery, no admission.", key: false },
    { cat: "Concerns", q: "What worries you most about what happened?", a: "I thought he was dying. Will it happen again? Will he get epilepsy or brain damage?", key: true }
  ],

  exam: [
    { region: "general", item: "General appearance", finding: "Awake and alert, grumpy but consolable. Interacting and reaching for his father's phone. Flushed and warm.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 150/min, RR 32/min, SpO2 98% in air, Temp 39.3 °C.", key: true },
    { region: "neuro", item: "Signs of meningism", finding: "No neck stiffness. Anterior fontanelle closed. (Kernig and Brudzinski signs are unreliable at this age.)", key: true },
    { region: "skin", item: "Skin and perfusion", finding: "No petechial or purpuric rash. Capillary refill under 2 seconds.", key: true },
    { region: "head", item: "Ears (otoscopy)", finding: "Right tympanic membrane red and bulging with loss of light reflex. Left normal.", key: true },
    { region: "neuro", item: "Focal neurological examination", finding: "Moves all four limbs equally. Normal tone, reflexes symmetrical. Pupils equal and reactive. No focal deficit.", key: true },
    { region: "head", item: "Throat", finding: "Mildly inflamed, no exudate.", key: false },
    { region: "head", item: "Signs of head injury", finding: "None.", key: false },
    { region: "chest", item: "Chest", finding: "Clear, no recession.", key: false },
    { region: "abdomen", item: "Abdomen (including spleen)", finding: "Soft, non-tender. Spleen and liver not palpable.", key: false },
    { region: "growth", item: "Weight on chart", finding: "11 kg, on the 50th centile.", key: false }
  ],

  investigations: [
    { name: "Capillary blood glucose", result: "5.6 mmol/L.", key: true },
    { name: "Malaria rapid diagnostic test / blood film", result: "Negative.", key: true },
    { name: "Urine dipstick", result: "Negative for nitrites and leukocytes.", key: false },
    { name: "Lumbar puncture", result: "CSF clear, WBC 2/mm³, protein and glucose normal.", key: false, avoid: true, why: "Not indicated: he has fully recovered, has no meningeal signs, is fully immunised, has no antibiotic pretreatment, and has a clear focus (otitis media). Consider LP with signs of meningitis, a complex seizure, incomplete recovery, antibiotic pretreatment, or age 6–12 months with Hib/pneumococcal vaccines missing or unknown." },
    { name: "EEG", result: "Normal background.", key: false, avoid: true, why: "Not indicated after a simple febrile seizure. It does not predict recurrence or later epilepsy." },
    { name: "CT head", result: "Normal.", key: false, avoid: true, why: "No head injury, no focal signs and full recovery. Neuroimaging is not needed after a simple febrile seizure and adds radiation and sedation risk." }
  ],

  discussion: [
    {
      q: "How would you classify this seizure?",
      options: ["Simple febrile seizure", "Complex febrile seizure", "Febrile status epilepticus", "Unprovoked epileptic seizure"],
      answer: 0,
      explain: "Simple febrile seizure: age 6 months to 5 years, fever without CNS infection, generalised, lasting under 15 minutes, not recurring within 24 hours (or the same illness), and full recovery within 1 hour. Mohammed meets all of these."
    },
    {
      q: "Which feature would make it a complex febrile seizure?",
      options: ["Fever above 40 °C at the time", "Drowsy for 20 minutes afterwards", "A father with febrile seizures", "Jerking of one side of the body"],
      answer: 3,
      explain: "Complex febrile seizure: focal features, duration 15 minutes or more, recurrence within 24 hours or the same illness, or incomplete recovery within 1 hour. The height of fever, brief post-ictal drowsiness and family history do not make a seizure complex."
    },
    {
      q: "Does Mohammed need a lumbar puncture?",
      options: ["Yes, all first febrile seizures need one", "No, he is well with no meningeal signs", "Yes, because he is under 2 years old", "Only if the seizure recurs within a week"],
      answer: 1,
      explain: "LP is indicated if there are signs of meningitis (neck stiffness, bulging fontanelle, petechiae, reduced consciousness), and should be considered after a complex seizure, with incomplete recovery, after antibiotic pretreatment (which can mask meningitis), or at 6–12 months if Hib/pneumococcal immunisation is missing or unknown. Meningeal signs can be absent in infants, so keep a low threshold in the young. In Sudan, also exclude malaria in any febrile seizure."
    },
    {
      q: "The father asks whether giving paracetamol will prevent another fit. What do you tell him?",
      options: ["Yes, give it every 4 hours regularly", "Yes, if started before fever begins", "No, but it can make him comfortable", "Only if combined with ibuprofen"],
      answer: 2,
      explain: "Antipyretics do not prevent febrile seizures or reduce recurrence. Use paracetamol or ibuprofen only if the child is distressed, not to keep the temperature normal. Do not alternate them routinely, and avoid tepid sponging."
    },
    {
      q: "What is the approximate risk of another febrile seizure?",
      options: ["Almost none (under 1%)", "About 1 in 3 (30%)", "About 2 in 3 (65%)", "About 9 in 10 (90%)"],
      answer: 1,
      explain: "About 30% of children have a recurrence, mostly within the next year. Risk is higher with first seizure under 18 months, a first-degree relative with febrile seizures, seizure at a lower temperature, and short duration of fever before the seizure. Risk of later epilepsy after a simple febrile seizure is only slightly above the general population (about 1–2%). There is no brain damage."
    },
    {
      q: "What should the father do if a future seizure at home lasts more than 5 minutes?",
      options: ["Give buccal midazolam and call an ambulance", "Put a spoon in his mouth to protect the tongue", "Hold his limbs firmly to stop the jerking", "Put him in cold water to cool him quickly"],
      answer: 0,
      explain: "First aid: lay him on his side on a safe surface, put nothing in his mouth, don't restrain him, and time the seizure. If it lasts over 5 minutes, call for emergency help or go to the nearest hospital. If rescue medication has been prescribed (usually only after a prolonged seizure), give buccal midazolam (5 mg for age 1–4 years, about 0.3 mg/kg) or rectal diazepam (about 0.5 mg/kg)."
    }
  ],

  summary: {
    diagnosis: "Simple febrile seizure secondary to right acute otitis media",
    points: [
      "Simple: 6 months–5 years, generalised, under 15 minutes, single in 24 hours, full recovery within 1 hour. Complex: focal, 15 minutes or more, recurrent, or incomplete recovery.",
      "Key history: eyewitness description, duration, focal features, recovery, number of seizures, focus of fever, meningitis red flags, antibiotics, immunisation, development, family history.",
      "LP only with meningeal signs, complex seizure, incomplete recovery, antibiotic pretreatment, or an unimmunised infant. EEG and imaging are not needed for simple febrile seizures.",
      "Find and treat the cause of fever. In Sudan, always check blood glucose and test for malaria.",
      "Counsel: about 30% recurrence, antipyretics don't prevent seizures, epilepsy risk only slightly raised, first aid and when to call for help."
    ]
  }
});
