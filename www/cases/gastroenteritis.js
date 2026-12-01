registerCase({
  id: "gi-gastroenteritis-01",
  title: "Toddler with diarrhoea and vomiting",
  system: "Gastroenterology",
  station: "History & Examination",
  type: "clinical",
  minutes: 8,
  patient: {
    name: "Rayan", age: "14 months",
    avatar: { age: "toddler", sex: "f", skin: "dark", hair: "curly", mood: "crying", extras: [] }
  },
  companion: {
    name: "Mrs. Nafisa", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "dark", hair: "hijab", hijabColor: "#c0392b", mood: "worried" }
  },
  vitals: { hr: 148, rr: 34, spo2: 98, temp: 38.1, bp: "90/58", weight: "9.2 kg" },
  stem: "Rayan, 14 months old, is brought to the children's emergency department in Khartoum by her mother with watery diarrhoea and vomiting for 2 days. She is crying on her mother's lap.",
  task: "Take a focused history from the mother, examine Rayan and assess her hydration using the WHO classification, request appropriate investigations, then answer the examiner's questions.",

  history: [
    { cat: "Presenting complaint", q: "What is the main problem?", a: "She has had diarrhoea and vomiting for two days.", key: true },
    { cat: "Presenting complaint", q: "How often is the diarrhoea, and what does it look like?", a: "About 8 to 10 times a day. It is very watery, yellow, and a lot each time.", key: true },
    { cat: "Presenting complaint", q: "Any blood or mucus in the stool?", a: "No blood and no mucus.", key: true },
    { cat: "Presenting complaint", q: "Tell me about the vomiting. What colour is it?", a: "Three or four times a day, usually after she drinks. It is milky, never green.", key: true },
    { cat: "Presenting complaint", q: "Has she had fever?", a: "Yes, she has been hot since yesterday. I gave her paracetamol syrup.", key: true },
    { cat: "Presenting complaint", q: "Is she drinking? How?", a: "She is very thirsty. She grabs the cup and drinks quickly, but sometimes vomits after.", key: true },
    { cat: "Presenting complaint", q: "How often is she passing urine?", a: "Much less. Only two wet nappies since the morning, and the urine is dark.", key: true },
    { cat: "Presenting complaint", q: "How is she in herself? Sleepy or irritable?", a: "Very irritable, crying a lot and not playing. She is not sleepy, she is restless.", key: true },
    { cat: "Presenting complaint", q: "Any episodes of severe crying with drawing up her legs, or a swollen tummy?", a: "No, she cries a little when passing stool, but no screaming attacks.", key: true },
    { cat: "Treatment so far", q: "What have you given her so far?", a: "Rice water at home, and the pharmacy gave me a tablet to stop the diarrhoea. I crushed half of one yesterday.", key: true },
    { cat: "Diet", q: "What is she eating and drinking now?", a: "I still breastfeed her. I stopped her food since the diarrhoea started, to rest her stomach.", key: true },
    { cat: "Contacts & water", q: "Anyone else ill? Where does your drinking water come from?", a: "Her cousin had diarrhoea last week. We drink water from a tank and don't usually boil it.", key: true },
    { cat: "Systems review", q: "Any cough, runny nose or ear discharge?", a: "A slight runny nose only.", key: false },
    { cat: "Past history", q: "Has she had diarrhoea before or been admitted?", a: "Once at 8 months, mild, we treated it at home.", key: false },
    { cat: "Medications", q: "Has she had antibiotics recently?", a: "No.", key: false },
    { cat: "Immunisation", q: "Are her vaccinations complete, including rotavirus?", a: "Yes, the card is complete, including the mouth drops at 6 and 10 weeks and measles at 9 months.", key: false },
    { cat: "Growth", q: "Is she growing well?", a: "Yes, the clinic said her weight was 9.8 kg two weeks ago.", key: false },
    { cat: "Social", q: "Who looks after her? Do you have soap and a latrine?", a: "I look after her. We have a latrine. We use soap when we have it.", key: false }
  ],

  exam: [
    { region: "general", item: "General condition", finding: "Restless and irritable, crying, settles only briefly. Not lethargic, eyes open and follows you.", key: true },
    { region: "vitals", item: "Vital signs", finding: "HR 148/min, RR 34/min, SpO2 98% in air, Temp 38.1 °C.", key: true },
    { region: "head", item: "Eyes", finding: "Sunken eyes (mother agrees they look different). No tears when crying.", key: true },
    { region: "head", item: "Mouth and tongue", finding: "Dry lips and mucous membranes.", key: true },
    { region: "other", item: "Offer her ORS to drink", finding: "Drinks eagerly and thirstily from the cup.", key: true },
    { region: "skin", item: "Skin pinch (abdomen)", finding: "Skin pinch goes back slowly (about 1 second), not very slowly.", key: true },
    { region: "limbs", item: "Peripheral perfusion and pulses", finding: "Hands warm. Capillary refill 2 seconds. Radial pulse of normal volume.", key: true },
    { region: "growth", item: "Weight and nutritional status", finding: "Weight 9.2 kg (0.6 kg below her weight two weeks ago, about 6%). Weight-for-length above −2 SD. MUAC 13.8 cm. No oedema of the feet.", key: true },
    { region: "abdomen", item: "Abdomen", finding: "Soft, mildly distended, hyperactive bowel sounds. No mass, no tenderness, no organomegaly.", key: true },
    { region: "head", item: "Anterior fontanelle", finding: "Almost closed.", key: false },
    { region: "chest", item: "Chest and breathing pattern", finding: "Clear. No deep (acidotic) breathing.", key: false },
    { region: "neuro", item: "Neurological", finding: "Alert, normal tone, no neck stiffness.", key: false },
    { region: "skin", item: "Nappy area and skin", finding: "Mild perianal redness. No rash.", key: false }
  ],

  investigations: [
    { name: "Malaria rapid diagnostic test", result: "Negative.", key: true },
    { name: "Random blood glucose", result: "5.2 mmol/L.", key: false },
    { name: "Urea and electrolytes", result: "Na 138, K 3.6 mmol/L, urea 6.1 mmol/L, creatinine 35 µmol/L.", key: false, avoid: true, why: "Not needed for some dehydration treated with ORS. Check if IV fluids are needed, in severe dehydration or shock, or if hypernatraemia is suspected (jittery, increased tone, doughy skin, drowsy)." },
    { name: "Stool culture", result: "No pathogens isolated.", key: false, avoid: true, why: "Not routine in acute watery diarrhoea. Send if bloody or mucoid stool, suspected septicaemia, immunocompromise, diarrhoea over 7 days, or a suspected outbreak such as cholera." },
    { name: "Abdominal X-ray", result: "Non-specific gas pattern. No fluid levels.", key: false, avoid: true, why: "No signs of obstruction or intussusception (no bilious vomiting, no mass, no blood, no distension with pain)." }
  ],

  discussion: [
    {
      q: "Using the WHO (IMCI) classification, how would you classify her dehydration?",
      options: ["No dehydration", "Some dehydration", "Severe dehydration", "Hypovolaemic shock"],
      answer: 1,
      explain: "Some dehydration needs two or more of: restless or irritable, sunken eyes, drinks eagerly or thirsty, skin pinch goes back slowly. Rayan has all four. Severe dehydration needs two or more of: lethargic or unconscious, sunken eyes, not able to drink or drinks poorly, skin pinch goes back very slowly (over 2 seconds)."
    },
    {
      q: "How much ORS should she receive in the first 4 hours (Plan B)?",
      options: ["About 200 mL", "About 450 mL", "About 700 mL", "About 1400 mL"],
      answer: 2,
      explain: "Plan B: 75 mL/kg of ORS over 4 hours in the health facility (9.2 × 75 ≈ 690 mL). Give small frequent sips by cup or spoon; if she vomits, wait 10 minutes then continue more slowly. Continue breastfeeding. Reassess after 4 hours and choose Plan A, B or C."
    },
    {
      q: "What zinc regimen should she receive?",
      options: ["20 mg daily for 10–14 days", "10 mg daily for 3 days", "40 mg once as a single dose", "20 mg weekly for 2 months"],
      answer: 0,
      explain: "WHO: zinc 20 mg once daily for 10–14 days in children 6 months and older (10 mg daily under 6 months). It shortens the episode, reduces stool volume, and lowers the risk of diarrhoea over the next 2–3 months."
    },
    {
      q: "Why is low-osmolarity ORS preferred to the old WHO formula?",
      options: ["It tastes sweeter so children drink more", "It contains more sodium and glucose", "It treats the infection causing diarrhoea", "It reduces stool output and vomiting"],
      answer: 3,
      explain: "Low-osmolarity ORS (245 mOsm/L; sodium 75 and glucose 75 mmol/L) replaced the old 311 mOsm/L formula. It reduces stool output, vomiting and the need for unscheduled IV fluids. It works through sodium-glucose co-transport in the gut, which stays intact in gastroenteritis."
    },
    {
      q: "The mother gave a pharmacy tablet to stop the diarrhoea. What is your advice?",
      options: ["Continue it alongside the ORS", "Stop it; it can be harmful", "Double the dose for faster effect", "Switch to an antibiotic instead"],
      answer: 1,
      explain: "Antidiarrhoeal drugs such as loperamide must not be used in young children: they can cause ileus, drowsiness and even death, and do not treat dehydration. Antibiotics are not indicated for acute watery diarrhoea unless cholera is suspected; use them for bloody diarrhoea (dysentery). Advise her to keep feeding, as stopping food worsens nutrition."
    },
    {
      q: "If she worsens to severe dehydration, what is WHO Plan C for her age?",
      options: ["RL 100 mL/kg spread evenly over 24 hours", "5% dextrose 20 mL/kg bolus, then oral fluids only", "RL 30 mL/kg in 30 min, then 70 mL/kg in 2.5 h", "0.45% saline 10 mL/kg/h until passing urine"],
      answer: 2,
      explain: "Plan C: IV Ringer's lactate (or normal saline) 100 mL/kg. Age 12 months and over: 30 mL/kg in 30 minutes (repeat once if the radial pulse is still weak), then 70 mL/kg over 2.5 hours. Under 12 months: 30 mL/kg in 1 hour, then 70 mL/kg over 5 hours. Reassess every 15–30 minutes and start ORS (about 5 mL/kg/hour) as soon as she can drink. Severe acute malnutrition follows a different protocol."
    }
  ],

  summary: {
    diagnosis: "Acute watery diarrhoea (likely viral gastroenteritis) with some dehydration (WHO IMCI)",
    points: [
      "WHO signs: general condition, eyes, ability to drink, skin pinch. Some dehydration = 2 or more of restless/irritable, sunken eyes, thirsty, slow skin pinch.",
      "Plan A (no dehydration): extra fluid at home, 50–100 mL ORS after each loose stool under 2 years. Plan B (some): 75 mL/kg ORS over 4 hours. Plan C (severe): IV Ringer's lactate 100 mL/kg.",
      "Give low-osmolarity ORS plus zinc (20 mg daily for 10–14 days; 10 mg if under 6 months). Continue breastfeeding and food.",
      "No antidiarrhoeals or routine antibiotics. Antibiotics only for dysentery (bloody stool) or suspected cholera.",
      "Ask about blood in stool, bilious vomiting, urine output and water source. Bloods and stool culture are not routine."
    ]
  }
});
