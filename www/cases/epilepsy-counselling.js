registerCase({
  id: "couns-epilepsy-01",
  title: "Newly diagnosed epilepsy in an 8-year-old",
  system: "Counselling",
  station: "Counselling – Chronic Illness",
  type: "counselling",
  minutes: 10,
  patient: {
    name: "Rawan", age: "8 years",
    avatar: { age: "child", sex: "f", skin: "dark", hair: "braids", mood: "neutral" }
  },
  companion: {
    name: "Mrs. Nafisa", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "dark", hair: "hijab", hijabColor: "#8a3b5c", mood: "worried" }
  },
  vitals: { hr: 92, rr: 20, spo2: 99, temp: 36.9, bp: "100/64", weight: "25 kg" },
  stem: "Rawan, 8 years old, has had three generalised tonic-clonic seizures over the past 4 months, each lasting about 2 minutes. Neurological examination is normal and the EEG shows generalised epileptiform discharges. The paediatric neurologist has diagnosed epilepsy and started levetiracetam twice daily. Her mother, Mrs. Nafisa, has come to the clinic in Wad Madani to learn more.",
  task: "Counsel the mother about her daughter's epilepsy: what it is, the medication, seizure first aid, safety and daily life. Then answer the examiner's questions.",

  dialogue: [
    {
      step: "Opening & understanding",
      scene: "You have introduced yourself and confirmed the mother's and Rawan's names. The mother looks tired and anxious.",
      line: "The doctor said Rawan has epilepsy. I don't really understand what that means.",
      options: [
        { text: "Epilepsy is a disorder of recurrent unprovoked seizures due to abnormal neuronal discharges.", score: 0, feedback: "Accurate but full of jargon, and you have not explored what she knows or fears. She will not understand this." },
        { text: "What do you already know about epilepsy, and what are you most worried about for Rawan?", score: 2, feedback: "Correct. Explore her understanding, beliefs and main concerns first, so you can tailor the explanation and address fears (e.g. death, brain damage, stigma)." },
        { text: "Don't worry, it's very common and easy to treat. She will be completely fine with the tablets.", score: 0, feedback: "False reassurance. Most children are well controlled, but not all, and dismissing her concerns closes the conversation." },
        { text: "It's a brain condition. Let me explain it to you first, and you can ask questions at the end.", score: 1, feedback: "Plain language is good, but you are lecturing without first finding out what she knows and worries about." }
      ]
    },
    {
      step: "Explaining epilepsy",
      scene: "The mother says some relatives think it is caused by the evil eye or jinn, and she is not sure what to believe.",
      line: "My mother-in-law wants to take her to a sheikh. Is it something spiritual?",
      options: [
        { text: "That's just superstition. Please don't listen to her; a sheikh can't do anything for a medical illness.", score: 0, feedback: "Dismissive of the family's beliefs and likely to cause conflict. Be respectful while giving clear medical information." },
        { text: "Many families think that. Epilepsy is a brain condition: brief electrical bursts cause the seizures.", score: 2, feedback: "Correct. Acknowledge beliefs respectfully, then explain simply: the brain works with electrical signals, and in epilepsy sudden bursts cause seizures. It is not contagious, not a curse, and not her fault. Prayer can continue alongside medicine, but treatment must not be stopped." },
        { text: "You can take her to the sheikh if you want. It won't harm her, and she can start the tablets later.", score: 0, feedback: "Delaying treatment risks more seizures and injury. Supporting faith is fine, but medicine must be started and continued." },
        { text: "It's a medical illness in the brain, not spiritual. The tablets will control it if she takes them.", score: 1, feedback: "Correct facts, but it skips acknowledging the family's beliefs and does not explain what a seizure actually is." }
      ]
    },
    {
      step: "Medication & adherence",
      scene: "The mother takes out the levetiracetam box.",
      line: "How long does she need to take this? Can we stop when the fits stop?",
      options: [
        { text: "Give it twice daily at the same times. Never stop it suddenly, even if she's fit-free.", score: 2, feedback: "Correct. Regular dosing keeps steady levels; stopping suddenly can trigger prolonged seizures. Treatment usually continues until at least 2 years seizure-free, then a slow withdrawal is considered by the specialist. A missed dose: give it when remembered unless the next dose is close; never double." },
        { text: "Yes, once the fits stop for a month you can stop it. She won't need it after that at all.", score: 0, feedback: "Wrong and dangerous. Stopping early or abruptly risks seizure recurrence and status epilepticus." },
        { text: "She will need it for life. Epilepsy never goes away, so she must take tablets forever.", score: 0, feedback: "Inaccurate. Many children with epilepsy become seizure-free and can come off medication under supervision." },
        { text: "Give it regularly as written on the box. We will tell you when it's time to stop it.", score: 1, feedback: "Right idea, but it misses key points: same times daily, what to do with a missed dose, and never stopping suddenly." }
      ]
    },
    {
      step: "Side effects",
      scene: "The mother looks concerned.",
      line: "Will this medicine harm her brain or make her slow at school?",
      options: [
        { text: "No, this medicine has no side effects at all. It is very safe, so you don't need to watch for anything.", score: 0, feedback: "Dishonest. All antiseizure medicines have possible side effects; parents need to know what to look for." },
        { text: "It can cause tiredness or irritability. Tell us about any mood or behaviour change; we can adjust it.", score: 2, feedback: "Correct. Levetiracetam is generally well tolerated; common effects are drowsiness, irritability and behaviour or mood change. Report rash, low mood or worrying behaviour. It does not damage the brain. Do not stop it without advice." },
        { text: "Some children get side effects, but you must keep giving it regardless of what happens.", score: 1, feedback: "Adherence matters, but parents should know which side effects to report so the doctor can change treatment if needed." }
      ]
    },
    {
      step: "Seizure first aid",
      scene: "The mother says that during the last seizure her husband put a spoon in Rawan's mouth to stop her biting her tongue.",
      line: "What should we do if she has another fit at home?",
      options: [
        { text: "Hold her arms and legs firmly to stop the jerking, and put something in her mouth to protect her tongue.", score: 0, feedback: "Dangerous. Restraining can cause injury, and objects in the mouth can break teeth or block the airway. She cannot swallow her tongue." },
        { text: "Pour water on her face and call her name loudly to wake her up, then give her water to drink.", score: 0, feedback: "Harmful. Water and drinks risk aspiration. Nothing by mouth until fully awake." },
        { text: "Keep calm, move hard things away, cushion her head, time it, and put nothing in her mouth.", score: 2, feedback: "Correct. Stay with her, protect from injury, cushion the head, loosen tight clothing, note the time, and never put anything in the mouth. When jerking stops, turn her into the recovery position and stay until she is fully recovered." },
        { text: "Lay her on her side straight away and wait until it stops. Call the doctor the next morning.", score: 1, feedback: "Side positioning is helpful, but it misses protecting from injury, timing the seizure, and knowing when to call for emergency help." }
      ]
    },
    {
      step: "When to call for help",
      scene: "You have given the mother a prescription for buccal midazolam as rescue medication.",
      line: "When should I use this medicine or take her to the hospital?",
      options: [
        { text: "Use it only if the seizure lasts more than 30 minutes, because shorter ones are not dangerous.", score: 0, feedback: "Too late. Seizures over 5 minutes are unlikely to stop on their own; waiting increases the risk of status epilepticus and brain injury." },
        { text: "Over 5 minutes, give the midazolam. If it hasn't stopped 5 minutes later, go to hospital.", score: 2, feedback: "Correct. Give buccal midazolam at 5 minutes. Call an ambulance or go to hospital if the seizure continues 5–10 minutes after the rescue dose, seizures repeat without recovery, she is injured, has breathing difficulty, or it happened in water." },
        { text: "Bring her to the hospital for every seizure, even short ones that stop on their own quickly.", score: 1, feedback: "Safe but not practical. A short typical seizure with full recovery can be managed at home; teach clear criteria for emergencies." }
      ]
    },
    {
      step: "Safety & daily life",
      scene: "The mother says Rawan loves swimming in the Nile with her cousins and climbing trees.",
      line: "Should I stop her from playing and doing activities now?",
      options: [
        { text: "Keep her active, with care: showers not baths, and swimming only with an adult watching closely.", score: 2, feedback: "Correct. Encourage normal activity. Showers rather than baths (with the door unlocked), supervised swimming with a dedicated adult (never swimming in the river alone), avoid unprotected heights, and wear a helmet when cycling." },
        { text: "Yes, stop all sports and swimming. It is safer for her to stay indoors and rest as much as possible.", score: 0, feedback: "Over-restriction harms her development, fitness and self-esteem. Most activities are safe with sensible precautions." },
        { text: "She can do everything as before. Epilepsy doesn't change anything once she is on medication.", score: 0, feedback: "Unsafe. Water and heights carry a real risk of drowning or injury if a seizure occurs." },
        { text: "She can play, but avoid swimming and climbing. Other activities are fine for her to continue.", score: 1, feedback: "Reasonable, but too restrictive about swimming, which is possible with close supervision, and it misses bathing safety." }
      ]
    },
    {
      step: "School",
      scene: "The mother hesitates.",
      line: "Should I tell her school? I don't want people to treat her differently.",
      options: [
        { text: "It's your private matter. There is no need to tell the school, as it might cause stigma for her.", score: 0, feedback: "Unsafe. Teachers need to know what to do if she has a seizure at school." },
        { text: "Yes, tell the teachers; I'll write a care plan with first aid steps. She can attend normally.", score: 2, feedback: "Correct. Inform the school with a written seizure care plan (first aid, rescue medicine, who to call). She should attend school and join activities. Watch for learning difficulties and support her emotionally; discuss stigma openly." },
        { text: "Yes, but maybe keep her at home for a few months until the seizures are fully under control.", score: 1, feedback: "Informing the school is right, but keeping her home is unnecessary and harms her education and social life." }
      ]
    },
    {
      step: "Prognosis & close",
      scene: "You are near the end of the consultation.",
      line: "Will she be normal when she grows up? Will she have a normal life?",
      options: [
        { text: "Most children do well on medicine and many outgrow it. Let me summarise and give you a leaflet.", score: 2, feedback: "Correct. About 70% of people become seizure-free on medication, and many children outgrow epilepsy. Summarise, check understanding (teach-back), give written information and an epilepsy nurse contact, and arrange follow-up." },
        { text: "I can't say. Epilepsy is unpredictable, and nobody knows what will happen in the future.", score: 0, feedback: "Unhelpful and increases anxiety. Give honest but hopeful information based on the evidence." },
        { text: "Yes, she will be completely normal. Don't think about it anymore; just keep giving the medicine.", score: 1, feedback: "Hopeful, but overly certain and closes the discussion without a summary, check of understanding or follow-up plan." }
      ]
    }
  ],

  discussion: [
    {
      q: "At what seizure duration should rescue medication (e.g. buccal midazolam) be given?",
      options: ["1 minute", "5 minutes", "15 minutes", "30 minutes"],
      answer: 1,
      explain: "NICE: give rescue medication for a convulsive seizure lasting 5 minutes or more, or repeated seizures (three or more in an hour). Convulsive status epilepticus is a seizure lasting 5 minutes or longer, or recurrent seizures without recovery in between."
    },
    {
      q: "Which antiseizure drug should generally be avoided in girls who may later become pregnant?",
      options: ["Levetiracetam", "Lamotrigine", "Valproate", "Ethosuximide"],
      answer: 2,
      explain: "Valproate carries a high risk of birth defects (about 10%) and neurodevelopmental problems (up to 30–40%) after exposure in pregnancy. NICE/MHRA advise not to start it in females under 55 unless other options are unsuitable. Lamotrigine or levetiracetam are preferred for generalised seizures in girls."
    },
    {
      q: "Which piece of first-aid advice is correct during a tonic-clonic seizure?",
      options: ["Put a spoon between the teeth", "Restrain the limbs firmly", "Give sips of water", "Time it and cushion the head"],
      answer: 3,
      explain: "Protect from injury, cushion the head, time the seizure, put nothing in the mouth, do not restrain, and turn into the recovery position once the jerking stops. Nothing by mouth until fully awake."
    },
    {
      q: "After how long seizure-free can stopping medication usually be considered in children?",
      options: ["2 years", "3 months", "6 months", "10 years"],
      answer: 0,
      explain: "Withdrawal is usually discussed after at least 2 years seizure-free, done slowly over weeks to months by a specialist. Abrupt withdrawal risks rebound seizures and status epilepticus."
    },
    {
      q: "What is the safest advice about bathing for a child with epilepsy?",
      options: ["Bath daily with door locked", "Avoid washing during treatment", "Shower with the door unlocked", "Bath in deep warm water"],
      answer: 2,
      explain: "Drowning is a leading cause of preventable death in epilepsy. Showers are safer than baths; keep the door unlocked, and if a bath is used, keep the water shallow and have an adult present."
    }
  ],

  summary: {
    diagnosis: "Counselling the parent of a child with newly diagnosed generalised epilepsy started on levetiracetam",
    points: [
      "Explore understanding and beliefs first; explain epilepsy simply and respectfully, and address stigma and myths.",
      "Adherence: same times daily, never stop suddenly; withdrawal is considered only after at least 2 years seizure-free.",
      "First aid: stay calm, protect from injury, cushion the head, time it, nothing in the mouth, recovery position after.",
      "Rescue medication at 5 minutes; emergency help if it continues after rescue, repeated seizures, injury or breathing problems.",
      "Safety: showers not baths, supervised swimming, avoid heights; inform school with a care plan; prognosis is usually good."
    ]
  }
});
