registerCase({
  id: "couns-bbn-down-01",
  title: "Newborn with features of Down syndrome",
  system: "Counselling",
  station: "Counselling – Breaking Bad News",
  type: "counselling",
  minutes: 10,
  patient: {
    name: "Baby girl of Mrs. Hiba", age: "1 day",
    avatar: { age: "infant", sex: "f", skin: "brown", hair: "tuft", mood: "sleepy" }
  },
  companion: {
    name: "Mrs. Hiba", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#2e7d6b", mood: "worried" }
  },
  vitals: { hr: 138, rr: 44, spo2: 97, temp: 36.8, bp: "64/40", weight: "2.9 kg" },
  stem: "Mrs. Hiba, 38 years old, delivered a baby girl by normal vaginal delivery yesterday at Omdurman Maternity Hospital. On the newborn examination you noted upslanting palpebral fissures, epicanthic folds, a flat facial profile, single palmar creases, a sandal gap and generalised hypotonia. A blood sample for karyotype has been sent. Her husband is travelling and will arrive tomorrow.",
  task: "Explain to the mother that her baby has features suggestive of Down syndrome, using an appropriate structured approach (SPIKES). Then answer the examiner's questions.",

  dialogue: [
    {
      step: "Setting",
      scene: "Mrs. Hiba is on a busy postnatal ward, breastfeeding her baby, with other mothers and visitors close by. A nurse tells you she is free to talk now.",
      line: "Doctor, is everything alright? The nurse said you wanted to see me.",
      options: [
        { text: "Yes, I'll be quick. I need to tell you something about your baby's examination right here.", score: 0, feedback: "Breaking bad news on an open ward, in a hurry, gives no privacy and signals that the news is not worth your time. Never start without the right setting." },
        { text: "Shall we move to the quiet room with the nurse? Would you like a relative to join us?", score: 2, feedback: "Correct. Arrange a private room, sit down, have a nurse present, switch off your phone, and offer a support person. Introduce yourself and keep the baby with the mother if she wishes." },
        { text: "Could we talk later today when your husband arrives? It is better that he hears it first.", score: 1, feedback: "Offering to include her partner is good, but he arrives tomorrow and the mother has a right to information about her own baby. Ask her who she wants present instead of deciding for her." }
      ]
    },
    {
      step: "Perception",
      scene: "You are now seated in a quiet room with the mother and a nurse. Her sister Sara has joined her. You have introduced yourself.",
      line: "Please tell me, what is wrong with my daughter?",
      options: [
        { text: "Before I explain, can you tell me what you have noticed about her, or what you've been told?", score: 2, feedback: "Correct. Find out what she already knows or suspects before you give information. This lets you start from her understanding and correct any misconceptions." },
        { text: "Your baby has Down syndrome. The test has been sent, but I am fairly sure of the diagnosis already.", score: 0, feedback: "Delivering the diagnosis immediately with no warning or exploration is abrupt and can be traumatic. It also overstates certainty before the karyotype result." },
        { text: "Nothing serious, don't worry. We only found a few small things on her check that we need to look at.", score: 0, feedback: "False reassurance damages trust when the truth comes out. Be honest and gentle, not misleading." },
        { text: "How has the feeding been going? Is she sucking well and waking up for her feeds on her own?", score: 1, feedback: "Feeding is relevant (hypotonia can cause poor feeding), but this question avoids exploring her perception of the problem. Ask open questions about what she has noticed." }
      ]
    },
    {
      step: "Invitation",
      scene: "The mother says her baby seems very floppy and her eyes look 'different' from her other children. She looks anxious.",
      line: "My mother said her eyes look a little different. Is that a problem?",
      options: [
        { text: "Eyes differ a lot between babies. It is probably just how she looks, so you should not worry.", score: 0, feedback: "This dismisses her concern and gives false reassurance. She has opened the door to the conversation; do not close it." },
        { text: "Let me first list all the features we found on her examination, then we can discuss the cause.", score: 1, feedback: "Moving on to information is reasonable, but you have not checked how much detail she wants or whether she is ready to hear it now." },
        { text: "You've noticed important things. How much detail would you like me to give about her check?", score: 2, feedback: "Correct. Acknowledge her observation and ask permission and how much information she wants. Some parents want everything at once; others want the main message first." }
      ]
    },
    {
      step: "Knowledge – warning shot",
      scene: "The mother nods and says she wants to know everything. Her sister holds her hand.",
      line: "Please, tell me the truth. I want to know.",
      options: [
        { text: "She has trisomy 21 with dysmorphic facies, hypotonia and single palmar creases on exam.", score: 0, feedback: "Medical jargon with no warning shot. The mother will not understand this and it gives her no time to prepare." },
        { text: "I'm afraid I have some news that may be difficult to hear. Some of her features worry us.", score: 2, feedback: "Correct. A warning shot prepares her emotionally. Pause after it and let her respond before continuing." },
        { text: "Well, there are a number of things, but please try to stay calm and don't cry, it will be fine.", score: 0, feedback: "Telling a parent not to cry suppresses natural emotion, and 'it will be fine' is false reassurance before she has even heard the news." },
        { text: "We think she may have a genetic condition, but we will know for sure only after the test result.", score: 1, feedback: "Honest about uncertainty, but there is no warning shot or pause, and 'genetic condition' is vague. Give the warning first, then name the condition in plain words." }
      ]
    },
    {
      step: "Knowledge – explaining",
      scene: "You pause. The mother looks at you and quietly asks you to continue.",
      line: "What do you mean? What condition?",
      options: [
        { text: "Her features suggest Down syndrome, an extra copy of chromosome 21. A blood test will confirm it.", score: 2, feedback: "Correct. Name the condition clearly in simple words, explain briefly what it means, be honest that it is not yet confirmed, then stop and check her understanding. Small chunks only." },
        { text: "It is Down syndrome. These children have low IQ, heart disease, leukaemia, thyroid and hearing problems.", score: 0, feedback: "A list of complications at this stage is overwhelming and frightening, and presents her baby as a list of problems. Many children with Down syndrome are healthy; details come later." },
        { text: "It's a chromosome problem. Her cells may have an abnormality, and the karyotype will tell us more.", score: 1, feedback: "Honest, but vague and uses jargon (karyotype). Name the condition in words she knows; most Sudanese families will have heard of Down syndrome ('mongolism' is an outdated term to avoid)." }
      ]
    },
    {
      step: "Emotions",
      scene: "The mother starts crying and turns away. Her sister is silent. A long moment passes.",
      line: "(crying) Why my baby? What did I do wrong?",
      options: [
        { text: "Please don't cry. Many families have this problem, and crying will only make it harder for you.", score: 0, feedback: "This dismisses her grief. Crying is a normal response; let her express it." },
        { text: "(Sit quietly, offer a tissue) I can see this is a shock. It is not caused by anything you did.", score: 2, feedback: "Correct. Allow silence, acknowledge the emotion (empathic response), and address guilt directly. Down syndrome usually results from a random error in cell division; nothing she did in pregnancy caused it." },
        { text: "It's linked to the mother's age. At 38 the risk is higher, so that is probably why it happened.", score: 0, feedback: "Factually partly true, but said now it sounds like blame and increases her guilt. Address emotion first; explain risk factors later, sensitively, if asked." },
        { text: "I understand. Let's talk about the next steps and the tests we will do so you feel more in control.", score: 1, feedback: "Moving to a plan can help, but doing it immediately skips over her emotion. Acknowledge feelings and give time before strategy." }
      ]
    },
    {
      step: "Questions",
      scene: "After a while the mother wipes her eyes and looks at her baby.",
      line: "Will she be able to live a normal life? Will she go to school?",
      options: [
        { text: "Every child is different. Most have some learning difficulty, but many go to school and work.", score: 2, feedback: "Correct. Give a balanced, honest, hopeful picture. Life expectancy is now often over 60 years. Early intervention, physiotherapy and speech therapy help children reach their potential." },
        { text: "Honestly, she will always depend on you. These children usually cannot learn much or go to school.", score: 0, feedback: "Inaccurate and unduly pessimistic. Most children with Down syndrome learn, and many attend mainstream or special schools and become semi-independent adults." },
        { text: "It's hard to say. Some do well and some don't. We will see how she develops over the next years.", score: 1, feedback: "Honest about uncertainty, but gives her nothing concrete or hopeful. Explain the usual range of outcomes and the support available." }
      ]
    },
    {
      step: "Strategy",
      scene: "The mother is calmer now and asks what will happen next.",
      line: "So what do we do now? Does she need any treatment?",
      options: [
        { text: "Nothing now. Take her home and come back if you notice a problem, there is no treatment anyway.", score: 0, feedback: "Wrong. Babies with Down syndrome need early checks and follow-up. About 40–50% have congenital heart disease, which may be silent in the newborn period." },
        { text: "We will wait for the karyotype first. Once we have the result in two weeks, we'll plan everything.", score: 1, feedback: "Waiting for confirmation is fine for genetic counselling, but the echocardiogram, feeding support and thyroid/hearing checks should not be delayed." },
        { text: "We'll arrange a heart scan, help with feeding, check hearing and thyroid, and review the result.", score: 2, feedback: "Correct. Plan an echocardiogram, feeding support (hypotonia), thyroid (newborn screen), hearing and eye checks, FBC, and follow-up with results. Offer genetic counselling and parent support groups." },
        { text: "I'll refer you to the cardiologist and geneticist, and they will explain everything else to you.", score: 1, feedback: "Referrals are appropriate, but handing over the whole conversation leaves the mother without a clear plan or a named doctor to return to." }
      ]
    },
    {
      step: "Summary & close",
      scene: "You are near the end of the consultation.",
      line: "My husband arrives tomorrow. I don't know how to tell him.",
      options: [
        { text: "Let me summarise, then meet you both tomorrow. Here's a leaflet and how to contact me.", score: 2, feedback: "Correct. Summarise the key points, check understanding, offer to meet both parents together, give written information and contact details, and arrange follow-up. Document the conversation." },
        { text: "You can explain it to him. Just tell him what I told you; it's not too difficult to understand.", score: 0, feedback: "This puts the burden of breaking the news on a distressed mother. Offer to speak to both parents together." },
        { text: "Do you have any questions? If not, the nurse will give you the discharge papers and follow-up date.", score: 1, feedback: "Inviting questions is good, but there is no summary, no check of understanding and no offer of support for telling the father." }
      ]
    }
  ],

  discussion: [
    {
      q: "In the SPIKES framework, what does the letter 'P' stand for?",
      options: ["Planning the follow-up", "Parent's perception", "Permission to examine", "Prognosis discussion"],
      answer: 1,
      explain: "SPIKES: Setting, Perception (the parent's understanding: what they already know or suspects), Invitation (how much they want to know), Knowledge (warning shot, then information in small chunks), Emotions (empathic response), Strategy and Summary."
    },
    {
      q: "What is the most common genetic mechanism of Down syndrome?",
      options: ["Robertsonian translocation", "Mosaicism", "Meiotic non-disjunction", "Microdeletion of 21q"],
      answer: 2,
      explain: "About 95% are free trisomy 21 from meiotic non-disjunction, mostly maternal and linked to maternal age. About 3–4% are translocations (often Robertsonian 14;21) and 1–2% are mosaic."
    },
    {
      q: "Which investigation should be arranged early for every newborn with Down syndrome?",
      options: ["Echocardiogram", "Brain MRI", "Skeletal survey", "Renal ultrasound"],
      answer: 0,
      explain: "About 40–50% have congenital heart disease, most commonly atrioventricular septal defect (AVSD), then VSD, ASD and tetralogy of Fallot. AVSD can be silent at birth, so all need an echo in the first weeks."
    },
    {
      q: "When is a parental karyotype most important?",
      options: ["Free trisomy 21 in a young mother", "Mosaic trisomy 21 in the baby", "Any baby with a heart defect", "Translocation in the baby"],
      answer: 3,
      explain: "If the baby has a translocation, one parent may be a balanced carrier, which greatly increases the recurrence risk (up to 10–15% if the mother carries a 14;21 translocation, nearly 100% for a 21;21 translocation). Free trisomy recurrence is about 1% or the age-related risk."
    },
    {
      q: "Which condition requires lifelong regular screening in Down syndrome?",
      options: ["Hypoglycaemia", "Hypothyroidism", "Hyperkalaemia", "Hypoparathyroidism"],
      answer: 1,
      explain: "Hypothyroidism (congenital and acquired) is common, so thyroid function is checked at birth and then regularly (e.g. yearly). Also screen hearing, vision, growth on Down syndrome charts and watch for leukaemia, coeliac disease and atlantoaxial instability."
    }
  ],

  summary: {
    diagnosis: "Breaking bad news: suspected Down syndrome (trisomy 21) in a newborn, karyotype pending",
    points: [
      "Use SPIKES: Setting, Perception, Invitation, Knowledge, Emotions, Strategy and Summary.",
      "Private room, sit down, nurse present, offer a support person; give a warning shot, then plain words in small chunks.",
      "Allow silence and crying; acknowledge emotion and remove guilt, as it is not caused by anything the mother did.",
      "Be honest that the diagnosis needs karyotype confirmation, and give a balanced, hopeful picture of the future.",
      "Plan: echo, feeding support, thyroid, hearing and eye checks, genetic counselling; meet both parents, give written information and follow-up."
    ]
  }
});
