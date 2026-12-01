# How to add a case

Each case is one file in `www/cases/`. To add one:

1. Copy `www/cases/_template.js` and rename it (for example `my-case.js`).
2. Fill it in (see the fields below).
3. Open `www/cases/_list.js` and add the file name to the list.
4. Upload both files to GitHub. The APK rebuilds automatically.

There are two kinds of case:

- `type: "clinical"`: History, Examination, Investigations, Discussion
- `type: "counselling"`: a dialogue with choices (e.g. breaking bad news), then Discussion

You can leave out any section you don't need (e.g. a pure history station can skip `exam`).

---

## Fields

```js
registerCase({
  id: "resp-asthma-01",            // unique, no spaces
  title: "Wheezy 6-year-old",      // shown on the case card
  system: "Respiratory",           // groups cases on the home screen
  station: "History & Examination",// station label
  type: "clinical",                // "clinical" or "counselling"
  minutes: 8,                      // station time (countdown, not enforced)

  patient: {
    name: "Omar", age: "6 years",
    avatar: {
      age: "child",        // "infant" | "toddler" | "child" | "teen"
      sex: "m",            // "m" | "f"
      skin: "brown",       // "light" | "tan" | "brown" | "dark"  (or any hex colour)
      hair: "short",       // "short" | "curly" | "long" | "braids" | "tuft" | "none"
      mood: "distressed",  // "neutral" | "happy" | "sad" | "distressed" | "sleepy" | "crying"
      extras: ["mask"]     // any of: "mask", "cannula", "puffy", "jaundice", "thin", "pale", "drip", "rash", "sweaty"
    }
  },
  companion: {             // the person you talk to (parent or the patient themself)
    name: "Mrs. Amna", role: "Mother",
    avatar: { age: "adult", sex: "f", skin: "brown", hair: "hijab", hijabColor: "#6b4c9a", mood: "worried" }
    // adult hair: "short" | "long" | "curly" | "hijab" | "bald" | "cap"; mood adds "worried"
  },

  vitals: { hr: 132, rr: 36, spo2: 91, temp: 37.2, bp: "100/60", weight: "20 kg" },

  stem:  "Scenario shown at the start.",
  task:  "What the candidate must do.",

  // ---- clinical cases ----
  history: [
    { cat: "Presenting complaint", q: "Question the student can ask", a: "Parent's answer", key: true },
    { cat: "Social", q: "...", a: "...", key: false }    // key:false = allowed but not scored
  ],
  exam: [
    { region: "general", item: "General appearance", finding: "...", key: true }
    // region: "general" | "vitals" | "growth" | "head" | "chest" | "heart" | "abdomen" | "limbs" | "skin" | "neuro" | "other"
  ],
  investigations: [
    { name: "Peak expiratory flow", result: "...", key: true },
    { name: "Chest X-ray", result: "...", key: false, avoid: true, why: "Not routinely needed in acute asthma" }
    // avoid:true = ordering it loses a point and shows "why"
  ],

  // ---- counselling cases ----
  dialogue: [
    {
      step: "Setting",                         // e.g. a SPIKES step
      scene: "What is happening now.",
      line: "What the parent says (optional).",
      options: [
        { text: "Candidate response", score: 2, feedback: "Why this is best" },
        { text: "...", score: 1, feedback: "..." },
        { text: "...", score: 0, feedback: "..." }
      ]
    }
  ],

  // ---- both ----
  discussion: [
    {
      q: "Examiner question",
      options: ["A", "B", "C", "D"],
      answer: 2,                 // index of the correct option (0 = first)
      explain: "Explanation of the right answer"
    }
  ],
  summary: {
    diagnosis: "Final diagnosis",
    points: ["Key learning point", "..."]
  }
});
```

Tip: keep answer options about the same length, so the right one isn't obvious.
