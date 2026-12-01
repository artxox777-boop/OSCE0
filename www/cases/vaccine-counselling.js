registerCase({
  id: "couns-vaccine-01",
  title: "Father refusing the measles vaccine",
  system: "Counselling",
  station: "Counselling – Immunisation",
  type: "counselling",
  minutes: 8,
  patient: {
    name: "Yousif", age: "9 months",
    avatar: { age: "infant", sex: "m", skin: "brown", hair: "tuft", mood: "happy" }
  },
  companion: {
    name: "Mr. Osman", role: "Father",
    avatar: { age: "adult", sex: "m", skin: "dark", hair: "cap", mood: "worried" }
  },
  vitals: { hr: 124, rr: 32, spo2: 99, temp: 36.7, bp: "88/54", weight: "8.6 kg" },
  stem: "Yousif, 9 months old, is brought to the vaccination clinic of a health centre in Khartoum North by his father for his routine 9-month vaccines. He is well and his vaccination card is up to date until now. When the nurse prepares the measles-rubella (MR) vaccine, the father refuses. He says he heard on WhatsApp that it causes autism and high fever.",
  task: "Counsel the father about the measles-rubella vaccine. Address his concerns in a non-judgemental way. Then answer the examiner's questions.",

  dialogue: [
    {
      step: "Opening",
      scene: "The father is standing near the door holding Yousif, looking defensive. The nurse looks frustrated.",
      line: "I already told the nurse. I don't want this injection for my son.",
      options: [
        { text: "This vaccine is compulsory. Every child in Sudan must take it, so please sit down and let us give it.", score: 0, feedback: "Coercive and confrontational. This increases resistance and damages trust. Vaccination in Sudan is strongly recommended, but consent must be informed and voluntary." },
        { text: "OK, no problem. I will write that you refused it on the card, and you can go home now.", score: 1, feedback: "This respects his choice, but accepts refusal without exploring his concerns or giving information. Refusal should follow an informed discussion." },
        { text: "Thanks for telling us. Can we sit for a few minutes so I can understand your worries?", score: 2, feedback: "Correct. Introduce yourself, build rapport, thank him for raising concerns, and invite discussion. A calm, respectful start makes him more likely to listen." }
      ]
    },
    {
      step: "Exploring concerns",
      scene: "The father sits down, still holding Yousif tightly.",
      line: "I just want what's best for my son. People are saying bad things about this vaccine.",
      options: [
        { text: "People say many wrong things. You shouldn't believe what you read on WhatsApp groups.", score: 0, feedback: "Dismissive and judgemental. It makes the father feel foolish and closes the conversation." },
        { text: "Of course, you clearly care about him. What exactly have you heard, and what worries you most?", score: 2, feedback: "Correct. Acknowledge his good intention (shared goal: the child's health), then use open questions to explore his ideas, concerns and expectations before giving information." },
        { text: "Do you know that measles kills thousands of children every year? It is much worse than the vaccine.", score: 1, feedback: "True, but jumping to fear-based facts before understanding his concerns feels like a lecture and can backfire." },
        { text: "Have his other vaccines caused him any problems before, like a high fever or a reaction?", score: 1, feedback: "A useful safety question, but closed. It does not yet explore what he heard or why he is worried." }
      ]
    },
    {
      step: "Addressing the autism myth",
      scene: "The father says a relative abroad told him that a child became autistic after the measles vaccine.",
      line: "My cousin's son stopped talking after this vaccine. Now he is autistic. I am scared.",
      options: [
        { text: "That's a real fear. Studies of millions of children show this vaccine does not cause autism.", score: 2, feedback: "Correct. Acknowledge the fear, then give clear evidence. The 1998 study that claimed a link was found to be fraudulent and retracted; studies of millions of children show no association. Autism signs often appear around the same age as vaccines, which explains the coincidence." },
        { text: "That is nonsense. Autism is genetic and it has nothing to do with vaccines. Your cousin is wrong.", score: 0, feedback: "Insulting his family and dismissing the story will make him defensive. Correct misinformation respectfully." },
        { text: "We don't really know what causes autism, so it's hard to say for sure whether it was the vaccine.", score: 0, feedback: "This creates false doubt. The evidence that MMR/MR vaccines do not cause autism is strong and consistent." },
        { text: "I'm sorry about your cousin. Autism is often noticed at this age, so it may just be a coincidence.", score: 1, feedback: "Empathic, and the timing point is valid, but it misses the key message: strong evidence shows no link at all." }
      ]
    },
    {
      step: "Side effects – fever",
      scene: "The father seems to be listening more now.",
      line: "But what about the fever? My neighbour's baby got a very high fever after it.",
      options: [
        { text: "Your neighbour must have been mistaken. This vaccine does not cause fever or any other side effects at all.", score: 0, feedback: "Dishonest. Fever is a real, common side effect. Denying it destroys trust when it happens." },
        { text: "Yes, fever can occur 7–12 days later for a day or two. Paracetamol helps; serious reactions are rare.", score: 2, feedback: "Correct. Be honest: mild fever and sometimes a mild rash occur 1–2 weeks after the vaccine (live virus). Febrile seizures are rare and recover fully. Severe allergy is very rare. Honesty builds trust." },
        { text: "Fever is common after any injection, but it's mild. It's nothing to worry about at all.", score: 1, feedback: "Partly correct, but vague and slightly dismissive. Explain the timing, duration and what to do, and be honest about rare reactions." }
      ]
    },
    {
      step: "Risks of measles",
      scene: "The father asks whether measles is really that dangerous.",
      line: "Measles is just a rash. All of us had it as children and we are fine.",
      options: [
        { text: "It can be mild, but measles can cause pneumonia, blindness, brain swelling, malnutrition and death.", score: 2, feedback: "Correct. Explain the real risks clearly. Measles causes pneumonia (the commonest cause of death), diarrhoea and malnutrition, encephalitis, corneal damage and blindness (worse with vitamin A deficiency), and it weakens immunity for months. Outbreaks still happen in Sudan." },
        { text: "Measles is very dangerous. If he catches it, he will most likely die or go blind from it.", score: 0, feedback: "Exaggeration and scare tactics are inaccurate and manipulative. Give honest, balanced risks." },
        { text: "You were lucky. Measles is not always mild, and many children in Sudan still catch it and fall ill every year.", score: 1, feedback: "True, but it does not explain what the complications are. Specific, honest information is more persuasive." }
      ]
    },
    {
      step: "Natural immunity",
      scene: "The father thinks for a moment.",
      line: "My mother says it's better for him to catch measles naturally, so his body becomes strong.",
      options: [
        { text: "Your mother is from an older generation; things have changed a lot. Doctors know better now.", score: 0, feedback: "Disrespectful to an elder whose opinion matters in the family. This can create conflict and push the family away." },
        { text: "Natural infection does give immunity, but he may get ill first. Delaying a little while is also fine.", score: 0, feedback: "Inaccurate advice. Delay leaves him unprotected at the age when measles is most dangerous; the vaccine is due at 9 months." },
        { text: "I respect her experience. The vaccine gives similar protection without the dangers of the disease.", score: 2, feedback: "Correct. Respect the grandmother's view, then explain that the vaccine trains the immune system using a weakened virus, giving strong protection without the dangers of the illness. Two doses give about 97% protection." },
        { text: "Infection makes immunity, yes. But measles also weakens the body's defences for a long time.", score: 1, feedback: "Accurate (immune amnesia), but it does not explain that the vaccine offers the same benefit safely, which is the key message." }
      ]
    },
    {
      step: "Respecting autonomy",
      scene: "The father says he understands more now, but he wants to discuss it with his wife before deciding.",
      line: "I need to talk to his mother first. Can I come back next week?",
      options: [
        { text: "That's reasonable. Here's a leaflet for her. The sooner he has it the better; come back any day.", score: 2, feedback: "Correct. Respect the decision and shared family decision-making, give written information, keep the door open, and encourage vaccination soon. Document the discussion." },
        { text: "No, he needs it today. If you leave now without it, you are putting his life at risk.", score: 0, feedback: "Pressure and guilt undermine trust and may make the family avoid the clinic altogether." },
        { text: "Fine, but if he gets measles before then, that will be your responsibility as his father.", score: 0, feedback: "Blaming and threatening. This damages the relationship and is unprofessional." },
        { text: "Alright, that's your choice. You can come back whenever you decide; just bring the card with you.", score: 1, feedback: "Respects autonomy, but misses offering information for the mother and explaining why vaccinating soon matters." }
      ]
    },
    {
      step: "Safety-net & close",
      scene: "The father stands up to leave.",
      line: "Thank you, doctor. Anything else I should know?",
      options: [
        { text: "No, that's all for today. Just think about it carefully at home and decide what you want.", score: 1, feedback: "Polite, but without safety-netting. Tell him the signs of measles and when to seek care while Yousif is unprotected." },
        { text: "If he gets fever with rash, red eyes or cough, keep him away from others and bring him here.", score: 2, feedback: "Correct. Safety-net: the signs of measles, isolation from other children and pregnant women, and seeking care early (vitamin A treatment, monitoring for complications). Arrange follow-up and check understanding." },
        { text: "Make sure you tell your cousin and your neighbour the truth about vaccines when you see them.", score: 0, feedback: "Not the priority. The closing should focus on his child's safety and follow-up." }
      ]
    }
  ],

  discussion: [
    {
      q: "When is the first dose of measles-containing vaccine given in Sudan's routine schedule?",
      options: ["At birth", "6 weeks", "9 months", "4–5 years"],
      answer: 2,
      explain: "In Sudan (and most countries with ongoing measles transmission) the first dose of MR is given at 9 months and the second at 18 months. Maternal antibodies interfere with the response before 9 months. In outbreaks an extra dose can be given from 6 months."
    },
    {
      q: "Which of these is a true contraindication to the MR vaccine?",
      options: ["Mild cold without fever", "Severe immunodeficiency", "Family history of autism", "Recent antibiotic course"],
      answer: 1,
      explain: "MR is a live attenuated vaccine, so it is contraindicated in severe immunosuppression (e.g. high-dose steroids, chemotherapy, severe untreated HIV) and pregnancy, and after anaphylaxis to a previous dose. Minor illness, antibiotics and family history of autism are not contraindications."
    },
    {
      q: "When does fever typically occur after the MR vaccine?",
      options: ["Within 6 hours", "On the same night", "After 6 weeks", "7–12 days later"],
      answer: 3,
      explain: "Because it is a live virus that replicates, fever and sometimes a mild non-infectious rash appear about 7–12 days after vaccination and last 1–2 days. Febrile seizures are rare."
    },
    {
      q: "What is the most common cause of death in children with measles?",
      options: ["Pneumonia", "Encephalitis", "Myocarditis", "Liver failure"],
      answer: 0,
      explain: "Pneumonia (viral or secondary bacterial) is the commonest cause of measles death. Other complications: diarrhoea, malnutrition, otitis media, croup, corneal ulceration and blindness, encephalitis and, years later, SSPE."
    },
    {
      q: "Which treatment does WHO recommend for every child diagnosed with measles?",
      options: ["Oral acyclovir", "IV immunoglobulin", "Oral vitamin A", "Routine antibiotics"],
      answer: 2,
      explain: "WHO recommends vitamin A on two consecutive days (50,000 IU under 6 months, 100,000 IU at 6–11 months, 200,000 IU from 12 months), with a third dose 2–6 weeks later if there are eye signs of deficiency. It reduces blindness and death."
    }
  ],

  summary: {
    diagnosis: "Vaccine hesitancy: father declining the measles-rubella vaccine for his 9-month-old over autism and fever concerns",
    points: [
      "Start with rapport and open questions; explore his ideas, concerns and expectations before giving information.",
      "Correct myths respectfully: the autism claim came from a fraudulent, retracted study; large studies show no link.",
      "Be honest about side effects: fever or mild rash 7–12 days later, rare febrile seizures, very rare anaphylaxis.",
      "Explain measles risks: pneumonia, diarrhoea, malnutrition, blindness, encephalitis and death; two doses protect about 97%.",
      "Respect autonomy, give written information, keep the door open, safety-net for signs of measles, and document."
    ]
  }
});
