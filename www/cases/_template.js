// TEMPLATE: copy this file, rename it, fill it in, and add the new name to _list.js.
// Full field reference: CASE_GUIDE.md
registerCase({
  id: "change-me-01",
  title: "Short case title",
  system: "Respiratory",
  station: "History & Examination",
  type: "clinical",            // or "counselling"
  minutes: 8,
  patient: {
    name: "Name", age: "5 years",
    avatar: { age: "child", sex: "m", skin: "brown", hair: "short", mood: "neutral", extras: [] }
  },
  companion: {
    name: "Mrs. Name", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#2e7d6b", mood: "worried" }
  },
  vitals: { hr: 100, rr: 24, spo2: 98, temp: 37.0, bp: "100/60", weight: "18 kg" },
  stem: "Scenario shown to the student.",
  task: "What the student must do.",

  history: [
    { cat: "Presenting complaint", q: "What brought you in today?", a: "Answer from the parent.", key: true }
  ],
  exam: [
    { region: "general", item: "General appearance", finding: "Finding.", key: true }
  ],
  investigations: [
    { name: "Test name", result: "Result.", key: true },
    { name: "Unneeded test", result: "Result.", key: false, avoid: true, why: "Why it isn't needed." }
  ],
  // For counselling cases, replace history/exam/investigations with:
  // dialogue: [ { step: "Setting", scene: "...", line: "...", options: [ { text: "...", score: 2, feedback: "..." } ] } ],

  discussion: [
    { q: "Examiner question?", options: ["A", "B", "C", "D"], answer: 0, explain: "Why A is right." }
  ],
  summary: {
    diagnosis: "Final diagnosis",
    points: ["Learning point 1", "Learning point 2"]
  }
});
