/* Original flat-illustration character + scene art, drawn as SVG.
   drawPerson(avatar, role) -> SVG markup (viewBox 0 0 200 240, bust portrait)
   drawScene(caseData)      -> SVG markup (viewBox 0 0 400 250, hospital room) */
(function () {
  const SKIN = { light: "#f2c9a6", tan: "#d9a273", brown: "#a8714a", dark: "#6e452b" };
  let uid = 0;

  function hex(c) { c = c.replace("#", ""); if (c.length === 3) c = c.split("").map(x => x + x).join(""); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
  function toHex(a) { return "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join(""); }
  function mix(a, b, t) { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); }
  function shade(a, t) { return t < 0 ? mix(a, "#000000", -t) : mix(a, "#ffffff", t); }

  const AGE = {
    infant:  { r: 47, cy: 104, w: 50, eye: 1.25 },
    toddler: { r: 44, cy: 98,  w: 56, eye: 1.18 },
    child:   { r: 40, cy: 92,  w: 64, eye: 1.08 },
    teen:    { r: 37, cy: 88,  w: 70, eye: 1.0 },
    adult:   { r: 35, cy: 86,  w: 80, eye: 0.95 }
  };

  function drawPerson(av, role) {
    av = av || {};
    const id = "p" + (uid++);
    const ext = new Set(av.extras || []);
    const A = AGE[av.age] || AGE.child;
    const kid = av.age !== "adult";
    const r = A.r, cx = 100, cy = A.cy, rx = r * 0.92;
    let skin = SKIN[av.skin] || (av.skin && av.skin[0] === "#" ? av.skin : SKIN.brown);
    if (ext.has("jaundice")) skin = mix(skin, "#e8c23a", 0.42);
    if (ext.has("pale")) skin = mix(skin, "#eadccd", 0.32);
    const skinD = shade(skin, -0.18), skinL = shade(skin, 0.12);
    const hairC = av.hairColor || "#1d1a19";
    const mood = av.mood || "neutral";
    const thin = ext.has("thin");
    const w = A.w * (thin ? 0.82 : 1);
    const neckY = cy + r * 0.82;
    let s = "";

    s += `<defs>
      <pattern id="${id}dots" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#a9cdec"/><circle cx="3" cy="3" r="1.4" fill="#6f9fcf"/><circle cx="9" cy="9" r="1.4" fill="#6f9fcf"/></pattern>
      <radialGradient id="${id}face" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="${skinL}"/><stop offset="1" stop-color="${skin}"/></radialGradient>
    </defs>`;

    /* ---------- hijab back / long hair back ---------- */
    if (av.hair === "hijab") {
      const hc = av.hijabColor || "#5b6fa8";
      s += `<path d="M${cx - w - 6},240 C${cx - w},${neckY + 10} ${cx - rx * 1.5},${cy + r * 0.2} ${cx - rx * 1.3},${cy - r * 0.2}
            A${rx * 1.32},${r * 1.3} 0 0 1 ${cx + rx * 1.3},${cy - r * 0.2}
            C${cx + rx * 1.5},${cy + r * 0.2} ${cx + w},${neckY + 10} ${cx + w + 6},240 Z" fill="${hc}"/>`;
    } else if (av.hair === "long") {
      s += `<path d="M${cx - rx * 1.12},${cy - r * 0.2} Q${cx - rx * 1.25},${cy + r * 1.3} ${cx - rx * 0.9},${cy + r * 1.55} L${cx + rx * 0.9},${cy + r * 1.55} Q${cx + rx * 1.25},${cy + r * 1.3} ${cx + rx * 1.12},${cy - r * 0.2} Z" fill="${hairC}"/>`;
    }

    /* ---------- body ---------- */
    const neckW = r * (kid ? 0.36 : 0.4);
    s += `<rect x="${cx - neckW}" y="${cy + r * 0.6}" width="${neckW * 2}" height="${r * 0.7}" rx="${neckW * 0.6}" fill="${skinD}"/>`;
    const body = `M${cx - w},240 C${cx - w},${neckY + 28} ${cx - w * 0.75},${neckY + 8} ${cx - neckW * 1.4},${neckY + 4} L${cx + neckW * 1.4},${neckY + 4} C${cx + w * 0.75},${neckY + 8} ${cx + w},${neckY + 28} ${cx + w},240 Z`;
    if (role === "doctor") {
      s += `<path d="${body}" fill="#f7f9fb" stroke="#d5dde5" stroke-width="1.5"/>`;
      s += `<path d="M${cx - neckW * 1.3},${neckY + 4} L${cx},${neckY + 40} L${cx + neckW * 1.3},${neckY + 4} Z" fill="#2f8f8a"/>`;
      s += `<path d="M${cx - neckW * 1.4},${neckY + 4} L${cx - 6},${neckY + 52} L${cx - 22},240 M${cx + neckW * 1.4},${neckY + 4} L${cx + 6},${neckY + 52} L${cx + 22},240" fill="none" stroke="#d5dde5" stroke-width="2"/>`;
      s += `<path d="M${cx - neckW * 1.2},${neckY + 6} C${cx - 30},${neckY + 60} ${cx + 8},${neckY + 70} ${cx + 20},${neckY + 40}" fill="none" stroke="#3b4a5a" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx + 21}" cy="${neckY + 38}" r="6" fill="#9aa8b6" stroke="#3b4a5a" stroke-width="2"/>`;
      s += `<rect x="${cx + w * 0.35}" y="${neckY + 40}" width="20" height="8" rx="2" fill="#4a90d9"/>`;
    } else if (kid) {
      const fill = av.age === "infant" ? (av.sex === "f" ? "#f6c6d8" : "#bfe0f2") : `url(#${id}dots)`;
      s += `<path d="${body}" fill="${fill}"/>`;
      s += `<path d="M${cx - neckW * 1.4},${neckY + 4} Q${cx},${neckY + 22} ${cx + neckW * 1.4},${neckY + 4}" fill="none" stroke="${av.age === "infant" ? "#ffffff" : "#6f9fcf"}" stroke-width="3"/>`;
      if (thin) s += `<path d="M${cx - neckW * 2.6},${neckY + 12} q${neckW},4 ${neckW * 1.6},0 M${cx + neckW * 2.6},${neckY + 12} q-${neckW},4 -${neckW * 1.6},0" stroke="${skinD}" stroke-width="2" fill="none" opacity=".6"/>`;
    } else {
      let cloth = av.sex === "f" ? shade(av.hijabColor || "#5b6fa8", -0.25) : "#f3f1ea";
      s += `<path d="${body}" fill="${cloth}" stroke="${shade(cloth, -0.12)}" stroke-width="1.5"/>`;
      if (av.sex !== "f") s += `<path d="M${cx},${neckY + 6} L${cx},${neckY + 46}" stroke="#d9d4c6" stroke-width="2"/><circle cx="${cx}" cy="${neckY + 20}" r="1.8" fill="#bdb6a3"/><circle cx="${cx}" cy="${neckY + 32}" r="1.8" fill="#bdb6a3"/>`;
    }

    /* ---------- ears + head ---------- */
    if (av.hair !== "hijab") {
      s += `<ellipse cx="${cx - rx}" cy="${cy + r * 0.08}" rx="${r * 0.16}" ry="${r * 0.22}" fill="${skinD}"/><ellipse cx="${cx + rx}" cy="${cy + r * 0.08}" rx="${r * 0.16}" ry="${r * 0.22}" fill="${skinD}"/>`;
    }
    const puffy = ext.has("puffy");
    const faceRx = rx * (puffy ? 1.05 : 1) * (thin && !puffy ? 0.94 : 1);
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${faceRx}" ry="${r}" fill="url(#${id}face)"/>`;

    /* ---------- hair front ---------- */
    const capPath = `M${cx - rx * 1.02},${cy - r * 0.05} C${cx - rx * 1.08},${cy - r * 1.3} ${cx + rx * 1.08},${cy - r * 1.3} ${cx + rx * 1.02},${cy - r * 0.05} Q${cx + rx * 0.75},${cy - r * 0.6} ${cx + rx * 0.15},${cy - r * 0.55} Q${cx - rx * 0.35},${cy - r * 0.68} ${cx - rx * 1.02},${cy - r * 0.05} Z`;
    switch (av.hair) {
      case "short": case "cap":
        s += `<path d="${capPath}" fill="${hairC}"/>`;
        if (av.hair === "cap") s += `<path d="M${cx - rx * 0.86},${cy - r * 0.62} C${cx - rx * 0.8},${cy - r * 1.32} ${cx + rx * 0.8},${cy - r * 1.32} ${cx + rx * 0.86},${cy - r * 0.62} Z" fill="#f7f6f0" stroke="#d8d3c4" stroke-width="1.5"/><path d="M${cx - rx * 0.8},${cy - r * 0.8} H${cx + rx * 0.8}" stroke="#e2ddcf" stroke-width="1.5"/>`;
        break;
      case "long":
        s += `<path d="${capPath}" fill="${hairC}"/>`;
        break;
      case "braids":
        s += `<path d="${capPath}" fill="${hairC}"/>`;
        for (const side of [-1, 1]) for (let i = 0; i < 5; i++) s += `<circle cx="${cx + side * rx * 1.02}" cy="${cy + r * 0.05 + i * r * 0.2}" r="${r * 0.12}" fill="${hairC}"/>`;
        s += `<circle cx="${cx - rx * 1.02}" cy="${cy + r * 1.05}" r="${r * 0.09}" fill="#e85d75"/><circle cx="${cx + rx * 1.02}" cy="${cy + r * 1.05}" r="${r * 0.09}" fill="#e85d75"/>`;
        break;
      case "curly": {
        const n = 11;
        for (let i = 0; i < n; i++) {
          const t = Math.PI * (1.05 + 0.9 * i / (n - 1));
          s += `<circle cx="${cx + Math.cos(t) * rx * 0.92}" cy="${cy - r * 0.15 + Math.sin(t) * r * 0.9}" r="${r * 0.24}" fill="${hairC}"/>`;
        }
        s += `<ellipse cx="${cx}" cy="${cy - r * 0.78}" rx="${rx * 0.7}" ry="${r * 0.3}" fill="${hairC}"/>`;
        break;
      }
      case "tuft":
        s += `<path d="M${cx - 8},${cy - r * 0.95} q6,-14 14,-6 q-8,-2 -6,8" fill="none" stroke="${hairC}" stroke-width="4" stroke-linecap="round"/><path d="M${cx - rx * 0.6},${cy - r * 0.72} Q${cx},${cy - r * 1.05} ${cx + rx * 0.6},${cy - r * 0.72}" fill="none" stroke="${hairC}" stroke-width="3" opacity=".35"/>`;
        break;
      case "hijab": {
        const hc = av.hijabColor || "#5b6fa8";
        s += `<path d="M${cx - rx * 1.06},${cy + r * 0.25} C${cx - rx * 1.15},${cy - r * 1.32} ${cx + rx * 1.15},${cy - r * 1.32} ${cx + rx * 1.06},${cy + r * 0.25} C${cx + rx * 0.95},${cy - r * 0.4} ${cx + rx * 0.5},${cy - r * 0.62} ${cx},${cy - r * 0.62} C${cx - rx * 0.5},${cy - r * 0.62} ${cx - rx * 0.95},${cy - r * 0.4} ${cx - rx * 1.06},${cy + r * 0.25} Z" fill="${shade(hc, 0.08)}"/>`;
        s += `<path d="M${cx - rx * 1.06},${cy + r * 0.2} Q${cx - rx * 1.05},${cy + r * 1.25} ${cx},${cy + r * 1.22} Q${cx + rx * 1.05},${cy + r * 1.25} ${cx + rx * 1.06},${cy + r * 0.2} Q${cx + rx * 0.98},${cy + r * 1.02} ${cx},${cy + r * 1.03} Q${cx - rx * 0.98},${cy + r * 1.02} ${cx - rx * 1.06},${cy + r * 0.2} Z" fill="${hc}"/>`;
        break;
      }
    }

    /* ---------- face ---------- */
    const ey = cy + r * 0.06, ex = rx * 0.38, es = r * 0.13 * A.eye;
    const sclera = ext.has("jaundice") ? "#f4e6a2" : "#ffffff";
    const ink = "#2a1d17";
    const closed = mood === "sleepy" || mood === "crying";
    for (const side of [-1, 1]) {
      const x = cx + side * ex;
      if (closed) {
        s += mood === "crying"
          ? `<path d="M${x - es},${ey} q${es},${-es * 0.8} ${es * 2},0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`
          : `<path d="M${x - es},${ey - 1} q${es},${es * 0.9} ${es * 2},0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
      } else {
        s += `<ellipse cx="${x}" cy="${ey}" rx="${es}" ry="${es * 1.12}" fill="${sclera}"/>`;
        s += `<circle cx="${x + side * 0.6}" cy="${ey + 1}" r="${es * 0.66}" fill="#3b2418"/><circle cx="${x + side * 0.6}" cy="${ey + 1}" r="${es * 0.34}" fill="#0f0a08"/>`;
        s += `<circle cx="${x + side * 0.6 - es * 0.25}" cy="${ey - es * 0.25}" r="${es * 0.2}" fill="#fff"/>`;
        if (av.age !== "adult" || av.sex === "f") s += `<path d="M${x - es * 1.05},${ey - es * 0.5} q${es},${-es * 1.0} ${es * 2.1},0" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
      }
      if (puffy) s += `<path d="M${x - es * 1.2},${ey + es * 1.1} q${es * 1.2},${es * 1.1} ${es * 2.4},0" fill="${skinD}" opacity=".55"/><path d="M${x - es * 1.2},${ey - es * 1.0} q${es * 1.2},${-es * 0.9} ${es * 2.4},0" fill="none" stroke="${skinD}" stroke-width="2" opacity=".6"/>`;
      // brows
      const by = ey - es * 2.0;
      let brow;
      if (mood === "worried" || mood === "sad" || mood === "crying") brow = side < 0 ? `M${x - es},${by + 2} L${x + es},${by - 3}` : `M${x - es},${by - 3} L${x + es},${by + 2}`;
      else if (mood === "distressed") brow = side < 0 ? `M${x - es},${by - 2} Q${x},${by - 1} ${x + es},${by + 1}` : `M${x - es},${by + 1} Q${x},${by - 1} ${x + es},${by - 2}`;
      else brow = `M${x - es},${by} Q${x},${by - 4} ${x + es},${by}`;
      s += `<path d="${brow}" fill="none" stroke="${shade(hairC, 0.05)}" stroke-width="${kid ? 2.4 : 3}" stroke-linecap="round"/>`;
    }
    if (kid) s += `<ellipse cx="${cx - rx * 0.58}" cy="${cy + r * 0.38}" rx="${r * 0.16}" ry="${r * 0.1}" fill="#ff7a8a" opacity=".28"/><ellipse cx="${cx + rx * 0.58}" cy="${cy + r * 0.38}" rx="${r * 0.16}" ry="${r * 0.1}" fill="#ff7a8a" opacity=".28"/>`;
    if (thin && !puffy) s += `<path d="M${cx - rx * 0.7},${cy + r * 0.3} q4,14 10,20 M${cx + rx * 0.7},${cy + r * 0.3} q-4,14 -10,20" stroke="${skinD}" stroke-width="2" fill="none" opacity=".5"/>`;
    // nose
    s += `<path d="M${cx - 4},${cy + r * 0.36} q4,${r * 0.08} 8,0" fill="none" stroke="${skinD}" stroke-width="2.4" stroke-linecap="round"/>`;
    // mouth
    const my = cy + r * 0.58, mw = r * 0.22;
    const mouths = {
      happy: `<path d="M${cx - mw},${my - 2} Q${cx},${my + mw * 1.1} ${cx + mw},${my - 2} Z" fill="#7a2b2b"/><path d="M${cx - mw * 0.6},${my + mw * 0.45} Q${cx},${my + mw * 0.9} ${cx + mw * 0.6},${my + mw * 0.45}" fill="#e9737a"/>`,
      neutral: `<path d="M${cx - mw * 0.7},${my} Q${cx},${my + 3} ${cx + mw * 0.7},${my}" fill="none" stroke="#7a3b35" stroke-width="2.4" stroke-linecap="round"/>`,
      worried: `<path d="M${cx - mw * 0.8},${my + 2} q${mw * 0.4},-4 ${mw * 0.8},0 t${mw * 0.8},0" fill="none" stroke="#7a3b35" stroke-width="2.4" stroke-linecap="round"/>`,
      sad: `<path d="M${cx - mw * 0.75},${my + 4} Q${cx},${my - 4} ${cx + mw * 0.75},${my + 4}" fill="none" stroke="#7a3b35" stroke-width="2.4" stroke-linecap="round"/>`,
      distressed: `<ellipse cx="${cx}" cy="${my + 2}" rx="${mw * 0.45}" ry="${mw * 0.55}" fill="#6b2626"/>`,
      sleepy: `<path d="M${cx - mw * 0.4},${my + 1} Q${cx},${my + 3} ${cx + mw * 0.4},${my + 1}" fill="none" stroke="#7a3b35" stroke-width="2.2" stroke-linecap="round"/>`,
      crying: `<path d="M${cx - mw * 0.9},${my + 6} Q${cx},${my - 8} ${cx + mw * 0.9},${my + 6} Q${cx},${my + 2} ${cx - mw * 0.9},${my + 6} Z" fill="#6b2626"/>`
    };
    s += mouths[mood] || mouths.neutral;
    if (mood === "crying") s += `<path d="M${cx - ex},${ey + es} q-4,10 0,14 q4,-4 0,-14" fill="#7cc4f2"/><path d="M${cx + ex},${ey + es} q-4,10 0,14 q4,-4 0,-14" fill="#7cc4f2"/>`;

    /* ---------- extras ---------- */
    if (ext.has("rash")) for (let i = 0; i < 14; i++) { const a = i * 2.4; s += `<circle cx="${cx + Math.cos(a) * rx * (0.3 + (i % 3) * 0.2)}" cy="${cy + r * 0.25 + Math.sin(a) * r * 0.35}" r="1.8" fill="#d0464e" opacity=".7"/>`; }
    if (ext.has("sweaty")) s += `<path d="M${cx - rx * 0.55},${cy - r * 0.42} q-3,7 0,9 q3,-2 0,-9" fill="#8fd0f5"/><path d="M${cx + rx * 0.62},${cy - r * 0.3} q-3,7 0,9 q3,-2 0,-9" fill="#8fd0f5"/>`;
    if (ext.has("cannula")) s += `<path d="M${cx - rx * 1.0},${cy + r * 0.15} Q${cx - rx * 0.5},${cy + r * 0.52} ${cx - 5},${cy + r * 0.45} M${cx + rx * 1.0},${cy + r * 0.15} Q${cx + rx * 0.5},${cy + r * 0.52} ${cx + 5},${cy + r * 0.45} M${cx - rx},${cy + r * 0.15} Q${cx - rx * 1.1},${cy + r * 1.2} ${cx - rx * 0.4},240" fill="none" stroke="#bfe6f0" stroke-width="2.6" opacity=".95"/><circle cx="${cx - 4}" cy="${cy + r * 0.45}" r="2" fill="#bfe6f0"/><circle cx="${cx + 4}" cy="${cy + r * 0.45}" r="2" fill="#bfe6f0"/>`;
    if (ext.has("mask")) s += `<path d="M${cx - rx},${cy + r * 0.1} L${cx + rx},${cy + r * 0.1}" stroke="#7fb3c8" stroke-width="2" opacity=".7"/><path d="M${cx - r * 0.42},${cy + r * 0.55} Q${cx},${cy + r * 0.08} ${cx + r * 0.42},${cy + r * 0.55} Q${cx + r * 0.36},${cy + r * 0.95} ${cx},${cy + r * 0.98} Q${cx - r * 0.36},${cy + r * 0.95} ${cx - r * 0.42},${cy + r * 0.55} Z" fill="#dff3fa" opacity=".72" stroke="#9fd0e2" stroke-width="2"/><path d="M${cx},${cy + r * 0.98} Q${cx + 10},${cy + r * 1.6} ${cx + 30},240" stroke="#bfe6f0" stroke-width="5" fill="none"/>`;
    if (ext.has("drip")) s += `<rect x="${cx - w * 0.78}" y="214" width="20" height="10" rx="2" fill="#f4f1e8" stroke="#d6cfbd" transform="rotate(-18 ${cx - w * 0.7} 219)"/><path d="M${cx - w * 0.72},214 C${cx - w * 0.9},170 ${cx - w - 10},120 ${cx - w - 20},40" stroke="#cfe8f2" stroke-width="2.5" fill="none"/>`;

    return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" class="person">${s}</svg>`;
  }

  function examinerAvatar() {
    return drawPerson({ age: "adult", sex: "f", skin: "tan", hair: "hijab", hijabColor: "#284b63", mood: "neutral" }, "doctor");
  }

  /* ---------- hospital room scene ---------- */
  function drawScene(c, opts) {
    opts = opts || {};
    const v = c.vitals || {};
    const ext = new Set((c.patient.avatar || {}).extras || []);
    const infant = (c.patient.avatar || {}).age === "infant";
    const pat = drawPerson(c.patient.avatar, "patient").replace('<svg ', '<svg x="128" y="' + (infant ? 92 : 70) + '" width="' + (infant ? 120 : 136) + '" height="' + (infant ? 144 : 163) + '" ');
    const comp = c.companion ? drawPerson(c.companion.avatar, "companion").replace('<svg ', '<svg x="252" y="52" width="164" height="198" ') : "";
    const num = (x, y, label, val, col, size) => `<text x="${x}" y="${y}" font-size="6" fill="${col}" opacity=".8" font-family="sans-serif">${label}</text><text x="${x}" y="${y + (size || 13)}" font-size="${size || 13}" font-weight="700" fill="${col}" font-family="sans-serif">${val}</text>`;
    const ecg = "M0,20 h12 l3,-3 l3,3 h4 l2,4 l4,-22 l4,26 l3,-8 h6 q4,-7 8,0 h11";
    return `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" class="scene" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f6"/><stop offset="1" stop-color="#dfe8ee"/></linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c7d0"/><stop offset="1" stop-color="#a3b3bd"/></linearGradient>
        <linearGradient id="sheet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3ebf1"/></linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#wall)"/>
      <rect y="150" width="400" height="18" fill="#3d7f8c" opacity=".85"/>
      <rect y="205" width="400" height="45" fill="url(#floor)"/>
      <rect x="18" y="22" width="70" height="80" rx="4" fill="#cfe7f3" stroke="#fff" stroke-width="5"/>
      <path d="M53,22 V102 M18,62 H88" stroke="#fff" stroke-width="3"/>
      <path d="M24,96 q14,-22 28,-8 q12,-16 30,4 V100 H24Z" fill="#a9d3a0" opacity=".6"/>
      <g transform="translate(118,10)">
        <rect width="128" height="70" rx="6" fill="#2b3640"/>
        <rect x="5" y="5" width="118" height="60" rx="3" fill="#0b1217"/>
        <clipPath id="ecgclip"><rect x="7" y="6" width="74" height="28"/></clipPath><g clip-path="url(#ecgclip)"><g transform="translate(8,8)"><path d="${ecg} ${ecg.replace("M0,20", "")} ${ecg.replace("M0,20", "")}" class="ecg" fill="none" stroke="#3ee07a" stroke-width="1.6"/></g></g><path d="M84,8 V60" stroke="#24313a" stroke-width="1"/>
        ${num(9, 44, "HR", v.hr ?? "--", "#3ee07a", 12)}
        ${num(32, 44, "SpO₂", (v.spo2 ?? "--") + "%", "#3fd0e8", 12)}
        ${num(66, 44, "RR", v.rr ?? "--", "#f5d547", 12)}
        ${num(88, 14, "T °C", v.temp ?? "--", "#f0f0f0", 10)}
        ${num(88, 40, "BP", v.bp ?? "--", "#ff6b6b", 8)}
      </g>
      <rect x="252" y="20" width="10" height="14" rx="2" fill="#9aa8b4"/><path d="M257,34 V48" stroke="#9aa8b4" stroke-width="2"/>
      ${ext.has("drip") ? `<g><path d="M110,60 V215" stroke="#8a98a4" stroke-width="3"/><path d="M100,215 h20" stroke="#8a98a4" stroke-width="4"/><rect x="100" y="58" width="20" height="30" rx="5" fill="#e5f4fb" stroke="#a9cfe0"/><rect x="102" y="70" width="16" height="16" rx="4" fill="#bfe3f3"/></g>` : ""}
      <g>
        <rect x="104" y="150" width="182" height="62" rx="10" fill="#f8fafc" stroke="#c3ced6" stroke-width="2"/>
        <rect x="112" y="96" width="14" height="116" rx="5" fill="#d7e0e6"/>
        <rect x="270" y="130" width="12" height="82" rx="5" fill="#d7e0e6"/>
        <rect x="114" y="212" width="8" height="18" fill="#7d8b96"/><rect x="270" y="212" width="8" height="18" fill="#7d8b96"/>
        <circle cx="118" cy="232" r="5" fill="#4b5862"/><circle cx="274" cy="232" r="5" fill="#4b5862"/>
        <rect x="126" y="110" width="130" height="58" rx="18" fill="#ffffff" stroke="#dfe7ec"/>
      </g>
      <clipPath id="bedclip"><rect x="0" y="0" width="400" height="200"/></clipPath><g clip-path="url(#bedclip)">${pat}</g>
      <path d="M118,190 Q190,${infant ? 176 : 182} 278,190 L280,214 H116 Z" fill="url(#sheet)" stroke="#d3dde4"/>
      <path d="M118,190 Q190,${infant ? 176 : 182} 278,190 L278,198 Q190,${infant ? 184 : 190} 118,198 Z" fill="#9cc3e6"/>
      ${comp}
      ${opts.bubble ? "" : ""}
    </svg>`;
  }

  window.Art = { drawPerson, drawScene, examinerAvatar, mix, shade };
})();
