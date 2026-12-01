// Checks every case file for mistakes before the APK is built.
// Run locally with: node tools/validate.js
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "www", "cases");

global.window = {};
require(path.join(dir, "_list.js"));
const files = window.CASE_FILES || [];
let errors = 0, warnings = 0;
const ids = new Set();
const err = (f, m) => { errors++; console.log(`ERROR   ${f}: ${m}`); };
const warn = (f, m) => { warnings++; console.log(`warning ${f}: ${m}`); };

for (const f of fs.readdirSync(dir)) {
  if (f.endsWith(".js") && !f.startsWith("_") && !files.includes(f)) warn(f, "not listed in _list.js, so it won't appear in the app");
}

for (const f of files) {
  const p = path.join(dir, f);
  if (!fs.existsSync(p)) { err(f, "listed in _list.js but the file doesn't exist"); continue; }
  let c = null;
  global.registerCase = x => { c = x; };
  try { delete require.cache[require.resolve(p)]; require(p); }
  catch (e) { err(f, "syntax error: " + e.message.split("\n")[0]); continue; }
  if (!c) { err(f, "no registerCase({...}) found"); continue; }
  for (const k of ["id", "title", "system", "station", "patient", "stem", "task"]) if (!c[k]) err(f, `missing "${k}"`);
  if (ids.has(c.id)) err(f, `duplicate id "${c.id}"`); ids.add(c.id);
  if (c.patient && !c.patient.avatar) err(f, "patient.avatar missing");
  if (c.type === "counselling" && !(c.dialogue && c.dialogue.length)) err(f, "counselling case needs a dialogue");
  if (c.type !== "counselling" && !(c.history || c.exam || c.discussion)) err(f, "clinical case needs history, exam or discussion");
  (c.history || []).forEach((h, i) => { if (!h.q || !h.a) err(f, `history #${i + 1} needs q and a`); });
  (c.exam || []).forEach((h, i) => { if (!h.item || !h.finding) err(f, `exam #${i + 1} needs item and finding`); });
  (c.investigations || []).forEach((h, i) => { if (!h.name || !h.result) err(f, `investigation #${i + 1} needs name and result`); });
  (c.discussion || []).forEach((q, i) => {
    if (!Array.isArray(q.options) || q.options.length < 2) return err(f, `discussion #${i + 1} needs options`);
    if (!(q.answer >= 0 && q.answer < q.options.length)) err(f, `discussion #${i + 1}: answer index out of range`);
    const L = q.options.map(o => o.length);
    if (L[q.answer] === Math.max(...L) && L.filter(x => x === L[q.answer]).length === 1) warn(f, `discussion #${i + 1}: correct option is the longest`);
  });
  (c.dialogue || []).forEach((s, i) => {
    if (!Array.isArray(s.options) || !s.options.length) err(f, `dialogue #${i + 1} needs options`);
    else if (s.options.some(o => typeof o.score !== "number")) err(f, `dialogue #${i + 1}: every option needs a score`);
  });
}
console.log(`\n${files.length} cases checked: ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
