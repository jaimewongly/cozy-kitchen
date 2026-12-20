// Cozy Kitchen art: flat retro chibi house style, all drawn in code.
// One warm-brown outline (#7a4e32), flat fills, dot eyes, pink cheeks. Original characters.
window.ART = (() => {
  const O = "#7a4e32", CH = "#ffb0c0";
  const P = {
    panda: "#ec8f55", pandaCream: "#fff3e3", pandaDark: "#a8573a", scarf: "#e5534b", hat: "#fffdf8",
    frog: "#9ad69a", apron: "#fff6e6", apronStripe: "#8ecbe8",
    wall: "#fff4e4", tile: "#cfeadb", wood: "#e7b57e", woodLight: "#f9dfb0", woodDark: "#c99560", stove: "#fbe9d2",
    floorA: "#f6dcc0", floorB: "#fbe9d6",
    pot: "#7fc4c9", potDark: "#62aab0", sauce: "#e0603f", flame: "#ffb24d",
    steel: "#e3e8ef", steelDark: "#c3ccd8", sky: "#cdebf5", leaf: "#7cc46a", leafLight: "#9bd583",
    gold: "#ffd45e", mint: "#8fd18a", hot: "#f47a6b", cool: "#9fd3f0",
    egg: "#fffaf0", yolk: "#ffc94a", bowl: "#a9d8ef", bowlDark: "#86c3e0", milk: "#fffdf8",
    sponge: "#f6d29a", cherry: "#e5484d", meat: "#c97a5a", noodle: "#f6d27a", plate: "#fffdf8"
  };
  const FROSTING = [
    { id: "pink", name: "Strawberry", c: "#ffb3c8", l: "#ffd5e1" },
    { id: "mint", name: "Mint", c: "#bfe8c8", l: "#e0f6e5" },
    { id: "lemon", name: "Lemon", c: "#ffe38a", l: "#fff2c4" },
    { id: "lav", name: "Lavender", c: "#d6c4f0", l: "#ece2fa" },
    { id: "choc", name: "Chocolate", c: "#b07a5c", l: "#c9987c" }
  ];
  const SPRINKLE = ["#ff7fa5", "#8ecbe8", "#ffd45e", "#8fd18a", "#c7a6f0", "#fffdf8"];
  const s = (w) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let uid = 0;
  const id = (p) => p + (uid++);
  const inner = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");

  // ---------- chefs ----------
  // One body silhouette: arms and legs grow out of it.
  const BODY = "M70 128 C62 134 54 140 48 152 C44 160 48 168 56 166 C60 165 62 162 64 158 C62 176 60 192 64 206 C62 214 62 224 72 226 C82 228 88 224 92 218 C96 214 104 214 108 218 C112 224 118 228 128 226 C138 224 138 214 136 206 C140 192 138 176 136 158 C138 162 140 165 144 166 C152 168 156 160 152 152 C146 140 138 134 130 128 Z";
  const TAIL = "M128 206 C150 214 176 206 184 184 C190 166 184 148 172 144 C166 156 164 170 156 180 C148 190 138 192 128 190 Z";
  const VB = `viewBox="-12 -18 224 256" xmlns="http://www.w3.org/2000/svg"`;

  function pandaFace(mood) {
    let eyes;
    if (mood === "happy") eyes = `<path d="M72 97 Q78 90 84 97 M116 97 Q122 90 128 97" fill="none" ${s(3.6)}/>`;
    else eyes = `<circle cx="78" cy="96" r="4.8" fill="${O}"/><circle cx="122" cy="96" r="4.8" fill="${O}"/>`;
    const brows = mood === "worried" ? `<path d="M68 86 L82 82 M132 86 L118 82" fill="none" ${s(3)}/>` : "";
    const mouth = mood === "worried"
      ? `<ellipse cx="100" cy="117" rx="3.4" ry="4" fill="${O}"/>`
      : `<path d="M92 114 Q96 118.5 100 114 Q104 118.5 108 114" fill="none" ${s(3)}/>`;
    return eyes + brows + `<ellipse cx="62" cy="111" rx="9" ry="5.5" fill="${CH}"/><ellipse cx="138" cy="111" rx="9" ry="5.5" fill="${CH}"/>` +
      `<path d="M94 103 L106 103 L100 109 Z" fill="${O}" ${s(2.4)}/>` + mouth;
  }

  function pepper(mood = "idle") {
    const c = id("tl");
    return `<svg ${VB} class="chef pepper">
  <ellipse cx="100" cy="230" rx="62" ry="8" fill="rgba(0,0,0,.08)"/>
  <g class="tail"><clipPath id="${c}"><path d="${TAIL}"/></clipPath>
  <path d="${TAIL}" fill="${P.panda}"/>
  <g clip-path="url(#${c})" fill="none" stroke="${P.pandaCream}" stroke-width="10">
    <path d="M144 176 Q153 194 149 216"/><path d="M158 164 Q169 182 190 190"/><path d="M162 150 Q176 160 196 152"/></g>
  <path d="${TAIL}" fill="none" ${s(4.6)}/></g>
  <path d="${BODY}" fill="${P.panda}" ${s(5)}/>
  <path d="M64 206 C62 214 62 224 72 226 C82 228 88 224 92 218 C88 210 78 205 64 206 Z M136 206 C138 214 138 224 128 226 C118 228 112 224 108 218 C112 210 122 205 136 206 Z" fill="${P.pandaDark}"/>
  <path d="M48 152 C44 160 48 168 56 166 C60 165 62 162 64 158 C60 154 54 151 48 152 Z M152 152 C156 160 152 168 144 166 C140 165 138 162 136 158 C140 154 146 151 152 152 Z" fill="${P.pandaDark}"/>
  <path d="M84 150 C88 172 112 172 116 150 C112 146 88 146 84 150 Z" fill="${P.pandaCream}"/>
  <path d="M74 130 L126 130 L100 152 Z" fill="${P.scarf}" ${s(3.6)}/>
  <g class="ears"><path d="M44 72 C36 48 42 28 56 24 C68 26 76 36 80 48 Z M156 72 C164 48 158 28 144 24 C132 26 124 36 120 48 Z" fill="${P.panda}" ${s(5)}/>
  <path d="M52 56 C50 44 52 36 58 34 C64 38 68 44 70 50 Z M148 56 C150 44 148 36 142 34 C136 38 132 44 130 50 Z" fill="${P.pandaCream}"/></g>
  <path d="M100 38 C140 38 166 58 166 90 C166 118 138 136 100 136 C62 136 34 118 34 90 C34 58 60 38 100 38 Z" fill="${P.panda}" ${s(5)}/>
  <path d="M78 110 C80 98 90 94 100 94 C110 94 120 98 122 110 C120 122 110 128 100 128 C90 128 80 122 78 110 Z" fill="${P.pandaCream}"/>
  <ellipse cx="74" cy="80" rx="7" ry="4.4" fill="${P.pandaCream}"/><ellipse cx="126" cy="80" rx="7" ry="4.4" fill="${P.pandaCream}"/>
  ${pandaFace(mood)}
  <path d="M74 46 L76 30 C64 28 60 12 72 6 C76 -6 96 -8 101 1 C110 -8 128 -4 127 9 C139 14 136 29 124 30 L126 46 C108 42 92 42 74 46 Z" fill="${P.hat}" ${s(4.6)}/>
  <path d="M77 33 C92 30 108 30 123 33" fill="none" ${s(3)}/>
</svg>`;
  }

  function gordon(mood = "idle") {
    const c = id("ap");
    const apron = "M74 150 L126 150 L132 212 C114 220 86 220 68 212 Z";
    const strap = (d) => `<path d="${d}" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${P.apronStripe}" stroke-width="3.6" stroke-linecap="round"/>`;
    let eyes;
    if (mood === "happy") eyes = `<path d="M72 50 Q78 43 84 50 M116 50 Q122 43 128 50" fill="none" ${s(3.6)}/>`;
    else eyes = `<circle cx="78" cy="48" r="5" fill="${O}"/><circle cx="122" cy="48" r="5" fill="${O}"/>`;
    const brows = mood === "worried" ? `<path d="M68 38 L82 34 M132 38 L118 34" fill="none" ${s(3)}/>` : "";
    const mouth = mood === "worried"
      ? `<ellipse cx="100" cy="110" rx="4" ry="4.6" fill="${O}"/>`
      : mood === "happy" ? `<path d="M82 102 Q100 122 118 102 Z" fill="#e8737f" ${s(3.2)}/>` : `<path d="M84 104 Q100 116 116 104" fill="none" ${s(3.4)}/>`;
    return `<svg ${VB} class="chef gordon">
  <ellipse cx="100" cy="230" rx="62" ry="8" fill="rgba(0,0,0,.08)"/>
  <path d="${BODY}" fill="${P.frog}" ${s(5)}/>
  ${strap("M72 171 L62 169")}${strap("M128 171 L138 169")}
  <path d="M138 169 C146 158 154 162 148 170 C154 176 148 182 138 169 Z" fill="${P.apronStripe}" ${s(2.6)}/>
  <clipPath id="${c}"><path d="${apron}"/></clipPath>
  <path d="${apron}" fill="${P.apron}"/>
  <g clip-path="url(#${c})" fill="${P.apronStripe}"><path d="M80 140 h8 v90 h-8 Z M98 140 h8 v90 h-8 Z M116 140 h8 v90 h-8 Z"/></g>
  <path d="${apron}" fill="none" ${s(3.6)}/>
  <path d="M88 176 L112 176 L112 190 L88 190 Z" fill="${P.apron}" ${s(3)}/>
  ${strap("M79 151 L88 128")}${strap("M121 151 L112 128")}
  <path d="M40 100 C34 80 42 62 58 58 C56 42 64 30 78 30 C92 30 98 42 96 52 L104 52 C102 42 108 30 122 30 C136 30 144 42 142 58 C158 62 166 80 160 100 C156 124 132 138 100 138 C68 138 44 124 40 100 Z" fill="${P.frog}" ${s(5)}/>
  ${eyes}${brows}
  <ellipse cx="60" cy="100" rx="10" ry="6" fill="${CH}"/><ellipse cx="140" cy="100" rx="10" ry="6" fill="${CH}"/>
  ${mouth}
  <circle cx="94" cy="82" r="1.8" fill="${O}"/><circle cx="106" cy="82" r="1.8" fill="${O}"/>
</svg>`;
  }

  // ---------- utensils ----------
  const ladle = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M-4 0 C-4 -4 4 -4 4 0 L8 82 L0 82 Z" fill="${P.steel}" ${s(3)}/>
    <path d="M-22 80 L26 80 C26 98 14 108 2 108 C-10 108 -22 98 -22 80 Z" fill="${P.steel}" ${s(3.4)}/>
    <path d="M-16 86 C-10 98 12 98 20 86" fill="none" stroke="${P.steelDark}" stroke-width="3" stroke-linecap="round"/></g>`;
  const whisk = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M-6 0 C-6 -4 6 -4 6 0 L6 40 L-6 40 Z" fill="${P.wood}" ${s(3)}/>
    <path d="M0 40 C-26 62 -24 98 0 104 C24 98 26 62 0 40 Z" fill="${P.steel}" ${s(3)}/>
    <path d="M0 40 C-12 62 -12 92 0 104 C12 92 12 62 0 40 M0 42 V104" fill="none" stroke="${O}" stroke-width="2.2"/></g>`;
  const spatula = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M-6 0 C-6 -4 6 -4 6 0 L6 50 L-6 50 Z" fill="${P.wood}" ${s(3)}/>
    <path d="M-3 50 H3 V60 H-3 Z" fill="${P.steel}" ${s(2.4)}/>
    <path d="M-18 60 H18 C21 60 22 62 22 65 V98 C22 102 20 104 16 104 H-16 C-20 104 -22 102 -22 98 V65 C-22 62 -21 60 -18 60 Z" fill="${P.steel}" ${s(3.2)}/>
    <path d="M-10 70 V94 M0 70 V94 M10 70 V94" stroke="${O}" stroke-width="3" stroke-linecap="round"/></g>`;
  const rack = (x, y, w) => `<path d="M${x} ${y} H${x + w}" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M${x} ${y} H${x + w}" stroke="${P.woodDark}" stroke-width="6" stroke-linecap="round"/>
    ${[0.18, 0.5, 0.82].map(f => `<path d="M${x + w * f} ${y + 4} v8 c0 6 -8 6 -8 0" fill="none" ${s(2.6)}/>`).join("")}`;

  const knife = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">
    <path d="M0 0 L74 0 L74 22 C44 22 16 18 0 8 Z" fill="${P.steel}" ${s(3)}/>
    <path d="M74 4 L118 4 C122 4 124 7 124 11 C124 15 122 18 118 18 L74 18 Z" fill="${P.wood}" ${s(3)}/></g>`;
  const board = (x, y, w, h) => `<path d="M${x + 14} ${y} H${x + w - 14} C${x + w - 4} ${y} ${x + w} ${y + 6} ${x + w} ${y + 14} V${y + h - 14} C${x + w} ${y + h - 6} ${x + w - 4} ${y + h} ${x + w - 14} ${y + h} H${x + 14} C${x + 4} ${y + h} ${x} ${y + h - 6} ${x} ${y + h - 14} V${y + 14} C${x} ${y + 6} ${x + 4} ${y} ${x + 14} ${y} Z" fill="${P.woodLight}" ${s(3.4)}/>`;
  const steam = (x, y) => `<path class="steam" d="M${x} ${y} c-8 -10 8 -16 0 -26 c-8 -10 8 -16 0 -26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
  const potFront = (x, y, w, h, fill = P.sauce) => `<g>
    <path d="M${x - 14} ${y + 14} h14 M${x + w} ${y + 14} h14" ${s(8)} fill="none"/>
    <path d="M${x} ${y} H${x + w} V${y + h - 16} C${x + w} ${y + h - 6} ${x + w - 8} ${y + h} ${x + w - 18} ${y + h} H${x + 18} C${x + 8} ${y + h} ${x} ${y + h - 6} ${x} ${y + h - 16} Z" fill="${P.pot}" ${s(4)}/>
    <path d="M${x - 6} ${y - 6} H${x + w + 6} C${x + w + 10} ${y - 6} ${x + w + 10} ${y + 6} ${x + w + 6} ${y + 6} H${x - 6} C${x - 10} ${y - 6} ${x - 10} ${y - 6 + 12} ${x - 6} ${y + 6} Z" fill="${fill}" ${s(4)}/>
    <path d="M${x + 8} ${y + 20} H${x + w - 8}" stroke="${P.potDark}" stroke-width="5" stroke-linecap="round"/></g>`;
  const bubble = (x, y, r, c = "#ec7a58") => `<path d="M${x - r} ${y} a${r} ${r} 0 0 1 ${2 * r} 0 Z" fill="${c}" ${s(2.2)}/>`;
  const jar = (x, y, c, lid) => `<path d="M${x} ${y + 10} C${x} ${y + 4} ${x + 4} ${y} ${x + 10} ${y} H${x + 30} C${x + 36} ${y} ${x + 40} ${y + 4} ${x + 40} ${y + 10} V${y + 48} C${x + 40} ${y + 52} ${x + 37} ${y + 54} ${x + 34} ${y + 54} H${x + 6} C${x + 3} ${y + 54} ${x} ${y + 52} ${x} ${y + 48} Z" fill="${c}" ${s(3)}/><path d="M${x + 4} ${y - 10} H${x + 36} V${y + 2} H${x + 4} Z" fill="${lid}" ${s(3)}/><path d="M${x + 8} ${y + 20} H${x + 32} V${y + 36} H${x + 8} Z" fill="#fffdf8"/>`;
  const flame = (cx, y, w = 80) => { const h = w / 2; return `<path class="flame" d="M${cx - h} ${y} C${cx - h - 4} ${y - 12} ${cx - h + 10} ${y - 18} ${cx - h + 12} ${y - 28} C${cx - h + 18} ${y - 18} ${cx - h + 26} ${y - 18} ${cx - h + 30} ${y - 28} C${cx - 4} ${y - 18} ${cx + 4} ${y - 18} ${cx + 10} ${y - 28} C${cx + 14} ${y - 18} ${cx + h - 18} ${y - 18} ${cx + h - 12} ${y - 28} C${cx + h - 10} ${y - 18} ${cx + h + 4} ${y - 12} ${cx + h} ${y} Z" fill="${P.flame}" ${s(3)}/>`; };

  // ---------- food & props ----------
  const egg = (x, y, sc = 1, crack = 0) => `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M0 -40 C20 -40 32 -14 32 6 C32 26 18 38 0 38 C-18 38 -32 26 -32 6 C-32 -14 -20 -40 0 -40 Z" fill="${P.egg}" ${s(3.6)}/>
    ${crack >= 1 ? `<path d="M-30 10 L-18 2 L-10 12 L0 2 L8 12" fill="none" ${s(2.6)}/>` : ""}
    ${crack >= 2 ? `<path d="M8 12 L18 2 L30 10" fill="none" ${s(2.6)}/>` : ""}</g>`;
  const bowlSide = (cx, y, w, fill) => { const h = w / 2; return `<g>
    ${fill ? `<path d="M${cx - h + 6} ${y + 4} H${cx + h - 6} V${y + 12} H${cx - h + 6} Z" fill="${fill}"/>` : ""}
    <path d="M${cx - h} ${y} H${cx + h} C${cx + h} ${y + w * 0.42} ${cx + h * 0.55} ${y + w * 0.56} ${cx} ${y + w * 0.56} C${cx - h * 0.55} ${y + w * 0.56} ${cx - h} ${y + w * 0.42} ${cx - h} ${y} Z" fill="${P.bowl}" ${s(4)}/>
    <path d="M${cx - h - 6} ${y - 6} H${cx + h + 6} C${cx + h + 10} ${y - 6} ${cx + h + 10} ${y + 6} ${cx + h + 6} ${y + 6} H${cx - h - 6} C${cx - h - 10} ${y + 6} ${cx - h - 10} ${y - 6} ${cx - h - 6} ${y - 6} Z" fill="${P.bowlDark}" ${s(4)}/>
    <path d="M${cx - h * 0.5} ${y + w * 0.3} C${cx - h * 0.2} ${y + w * 0.4} ${cx + h * 0.2} ${y + w * 0.4} ${cx + h * 0.5} ${y + w * 0.3}" fill="none" stroke="#c7e8f7" stroke-width="5" stroke-linecap="round"/>
    <path d="M${cx - 30} ${y + w * 0.56} H${cx + 30} V${y + w * 0.56 + 8} H${cx - 30} Z" fill="${P.bowlDark}" ${s(3.4)}/></g>`; };
  const cherry = (x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M2 -12 C4 -24 10 -32 18 -36" fill="none" ${s(3)}/><path d="M12 -32 C18 -40 28 -38 30 -32 C22 -28 16 -28 12 -32 Z" fill="${P.leaf}" ${s(2.4)}/><circle cx="0" cy="0" r="12" fill="${P.cherry}" ${s(3.2)}/><path d="M-6 -4 C-6 -7 -4 -8 -2 -8" fill="none" stroke="#ff9a9e" stroke-width="3" stroke-linecap="round"/></g>`;
  const sprinkle = (x, y, r, c) => `<rect x="${x - 4.5}" y="${y - 1.8}" width="9" height="3.6" rx="1.8" fill="${c}" stroke="${O}" stroke-width="1" transform="rotate(${r} ${x} ${y})"/>`;

  // Cake tiers: bottom first. Each tier {w,h,x,y} is centred on cx and stacked from baseY.
  function tierBoxes(n, cx, baseY, sc = 1) {
    const W = [240, 178, 120], H = [72, 60, 50], out = [];
    let y = baseY;
    for (let i = 0; i < n; i++) { const w = W[i] * sc, h = H[i] * sc; y -= h; out.push({ x: cx - w / 2, y, w, h }); }
    return out;
  }
  const rr = (b, r = 12) => `M${b.x + r} ${b.y} H${b.x + b.w - r} Q${b.x + b.w} ${b.y} ${b.x + b.w} ${b.y + r} V${b.y + b.h - 6} Q${b.x + b.w} ${b.y + b.h} ${b.x + b.w - 6} ${b.y + b.h} H${b.x + 6} Q${b.x} ${b.y + b.h} ${b.x} ${b.y + b.h - 6} V${b.y + r} Q${b.x} ${b.y} ${b.x + r} ${b.y} Z`;
  const drip = (b, c) => { // wavy lighter band across the top of a frosted tier
    const n = Math.max(3, Math.round(b.w / 34)), step = b.w / n; let d = `M${b.x} ${b.y + 10} V${b.y + 18}`;
    for (let i = 0; i < n; i++) { const x0 = b.x + i * step; d += ` Q${x0 + step / 2} ${b.y + 34} ${x0 + step} ${b.y + 18}`; }
    return `<path d="M${b.x + 12} ${b.y} H${b.x + b.w - 12} Q${b.x + b.w} ${b.y} ${b.x + b.w} ${b.y + 12} V${b.y + 18} ${d.replace(/^M[^V]*V[^ ]*/, "")} V${b.y + 12} Q${b.x} ${b.y} ${b.x + 12} ${b.y} Z" fill="${c}"/>`;
  };
  function cakeStand(cx, y, w) {
    return `<path d="M${cx - w / 2} ${y} H${cx + w / 2} C${cx + w / 2 + 8} ${y} ${cx + w / 2 + 8} ${y + 12} ${cx + w / 2} ${y + 12} H${cx - w / 2} C${cx - w / 2 - 8} ${y + 12} ${cx - w / 2 - 8} ${y} ${cx - w / 2} ${y} Z" fill="${P.plate}" ${s(3.6)}/>
      <path d="M${cx - 14} ${y + 12} L${cx - 10} ${y + 40} H${cx + 10} L${cx + 14} ${y + 12} Z" fill="${P.plate}" ${s(3.4)}/>
      <path d="M${cx - 44} ${y + 40} H${cx + 44} C${cx + 48} ${y + 40} ${cx + 48} ${y + 50} ${cx + 44} ${y + 50} H${cx - 44} C${cx - 48} ${y + 50} ${cx - 48} ${y + 40} ${cx - 44} ${y + 40} Z" fill="${P.plate}" ${s(3.4)}/>`;
  }
  // opts: {tiers, frost (FROSTING item or null), sprinkles:[{x,y,r,c}], cherry:{x,y}|null, sc, tilt}
  function cake(cx, baseY, o = {}) {
    const n = o.tiers || 2, sc = o.sc || 1, f = o.frost, boxes = tierBoxes(n, cx, baseY, sc);
    let g = cakeStand(cx, baseY, 260 * sc);
    boxes.forEach((b) => {
      g += `<path d="${rr(b)}" fill="${f ? f.c : P.sponge}" ${s(3.6)}/>`;
      if (f) g += drip(b, f.l) + `<path d="${rr(b)}" fill="none" ${s(3.6)}/>`;
      else g += `<path d="M${b.x + 6} ${b.y + b.h * 0.5} H${b.x + b.w - 6}" stroke="#fff3e3" stroke-width="${6 * sc}" stroke-linecap="round"/>`;
    });
    (o.sprinkles || []).forEach(p => g += sprinkle(p.x, p.y, p.r, p.c));
    if (o.cherry) g += cherry(o.cherry.x, o.cherry.y, sc);
    return o.tilt ? `<g transform="rotate(${o.tilt} ${cx} ${baseY})">${g}</g>` : g;
  }

  // Ingredient icons in a 100-unit box, drawn centred at (cx,cy) with size `size`.
  const ICONS = {
    tomato: `<path d="M50 30 C74 30 88 44 88 62 C88 80 72 90 50 90 C28 90 12 80 12 62 C12 44 26 30 50 30 Z" fill="#f2685a" ${s(3.6)}/><path d="M50 36 L38 26 L47 29 L50 18 L53 29 L62 26 Z" fill="${P.leaf}" ${s(2.6)}/><path d="M26 54 C28 46 34 42 40 40" fill="none" stroke="#ff9a8e" stroke-width="5" stroke-linecap="round"/>`,
    garlic: `<path d="M50 12 C54 26 62 32 72 40 C88 52 86 74 72 84 C64 90 36 90 28 84 C14 74 12 52 28 40 C38 32 46 26 50 12 Z" fill="#fbf3e4" ${s(3.6)}/><path d="M50 40 C40 52 40 72 46 86 M50 40 C60 52 60 72 54 86" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/><path d="M40 88 L44 94 M50 89 V95 M60 88 L56 94" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`,
    basil: `<path d="M48 90 C18 82 12 46 34 18 C56 38 62 66 48 90 Z" fill="${P.leaf}" ${s(3.4)}/><path d="M54 90 C72 72 88 54 88 26 C64 30 52 56 54 90 Z" fill="${P.leafLight}" ${s(3.4)}/><path d="M46 84 C42 64 38 44 34 26 M56 84 C62 64 70 46 84 32" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`,
    onion: `<path d="M50 26 C76 26 88 46 88 62 C88 80 72 92 50 92 C28 92 12 80 12 62 C12 46 24 26 50 26 Z" fill="#e6b8e8" ${s(3.6)}/><path d="M42 28 C46 20 48 14 50 6 C52 14 54 20 58 28 Z" fill="#d49ad8" ${s(3)}/><path d="M50 30 C36 44 34 74 46 90 M50 30 C64 44 66 74 54 90" fill="none" stroke="#c98bcd" stroke-width="3" stroke-linecap="round"/>`,
    carrot: `<path d="M26 22 C36 16 48 18 54 26 L86 86 C88 90 84 92 80 90 L22 40 C18 34 20 26 26 22 Z" fill="#ff9a4d" ${s(3.6)}/><path d="M28 22 C22 12 20 6 24 2 C30 6 34 12 34 20 Z M24 28 C14 26 8 26 4 30 C10 36 18 36 24 32 Z" fill="${P.leaf}" ${s(2.6)}/><path d="M44 40 L52 36 M56 56 L64 52 M66 72 L72 68" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`,
    mushroom: `<path d="M38 52 L62 52 L64 84 C56 90 44 90 36 84 Z" fill="#fbf3e4" ${s(3.4)}/><path d="M12 56 C12 30 30 14 50 14 C70 14 88 30 88 56 Z" fill="#e98b6a" ${s(3.6)}/><ellipse cx="34" cy="38" rx="6" ry="4.4" fill="#fff3e3"/><ellipse cx="58" cy="28" rx="7" ry="4.6" fill="#fff3e3"/><ellipse cx="70" cy="44" rx="5" ry="3.6" fill="#fff3e3"/>`,
    cheese: `<path d="M10 60 L80 26 L90 62 L90 84 L10 84 Z" fill="${P.gold}" ${s(3.6)}/><path d="M10 60 H90" stroke="${O}" stroke-width="3" stroke-linecap="round"/><ellipse cx="30" cy="72" rx="6" ry="5" fill="#f2bf3a"/><ellipse cx="62" cy="74" rx="8" ry="5.4" fill="#f2bf3a"/><ellipse cx="66" cy="46" rx="5" ry="3.6" fill="#f2bf3a"/>`,
    salt: `<path d="M34 34 C34 26 40 24 50 24 C60 24 66 26 66 34 L70 84 C70 88 66 92 62 92 L38 92 C34 92 30 88 30 84 Z" fill="#fffdf8" ${s(3.6)}/><path d="M36 24 C36 10 64 10 64 24 Z" fill="#b9c2cf" ${s(3.2)}/><circle cx="44" cy="17" r="2" fill="${O}"/><circle cx="50" cy="14" r="2" fill="${O}"/><circle cx="56" cy="17" r="2" fill="${O}"/><path d="M38 56 H62 V72 H38 Z" fill="${P.cool}"/>`,
    peas: `<path d="M8 58 C22 36 78 36 92 58 C78 78 22 78 8 58 Z" fill="${P.leafLight}" ${s(3.6)}/><circle cx="30" cy="57" r="8" fill="${P.leaf}" ${s(2.6)}/><circle cx="50" cy="56" r="8.5" fill="${P.leaf}" ${s(2.6)}/><circle cx="70" cy="57" r="8" fill="${P.leaf}" ${s(2.6)}/><path d="M86 52 C90 44 94 40 98 40" fill="none" ${s(3)}/>`,
    potato: `<path d="M16 52 C16 30 40 22 60 26 C80 30 90 44 88 62 C86 80 64 88 44 86 C24 84 16 70 16 52 Z" fill="#e0b47c" ${s(3.6)}/><path d="M36 46 l4 2 M60 40 l4 -2 M66 66 l3 3 M40 70 l-3 2" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`,
    celery: `<path d="M30 92 L42 34 C44 28 56 28 58 34 L70 92 C58 96 42 96 30 92 Z" fill="#c4e7a6" ${s(3.6)}/><path d="M44 40 L42 88 M56 40 L58 88" stroke="#8ec46e" stroke-width="3" stroke-linecap="round"/><path d="M42 34 C30 24 30 10 40 6 C46 14 48 22 50 30 C52 20 56 10 64 8 C70 16 66 28 58 34 Z" fill="${P.leaf}" ${s(3)}/>`,
    meat: `<path d="M16 54 C14 34 34 20 54 22 C76 24 90 38 86 58 C82 78 62 88 42 84 C24 80 18 70 16 54 Z" fill="#e98f8a" ${s(3.6)}/><path d="M28 40 C36 34 46 38 52 30 M36 64 C48 60 56 68 70 56" fill="none" stroke="#fff1ec" stroke-width="4" stroke-linecap="round"/>`
  };
  const icon = (name, cx, cy, size) => `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${size / 100})">${ICONS[name]}</g>`;

  // Lumpy-to-round blob (meatballs). lump 0 = round.
  function blob(cx, cy, R, lump, seed = 1, fill = P.meat) {
    const n = 14; let pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = R * (1 + lump * (0.22 * Math.sin(a * 3 + seed) + 0.14 * Math.sin(a * 5 + seed * 2.3)));
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    let d = "";
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (i === 0) d += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return `<path d="${d} Z" fill="${fill}" ${s(3.4)}/>`;
  }

  // Doneness colour: 0 raw, 1 golden, 1.3 burnt.
  const STOPS = [[0, [255, 240, 200]], [0.55, [250, 216, 140]], [1, [238, 172, 82]], [1.15, [184, 116, 63]], [1.3, [110, 74, 54]]];
  function done(t) {
    t = Math.max(0, Math.min(1.3, t));
    for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
      const [t0, a] = STOPS[i - 1], [t1, b] = STOPS[i], f = (t - t0) / (t1 - t0);
      return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
    }
    return "rgb(110,74,54)";
  }

  const plate = (cx, cy, w) => `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${w * 0.2}" fill="${P.plate}" ${s(3.6)}/><ellipse cx="${cx}" cy="${cy - 2}" rx="${w * 0.36}" ry="${w * 0.13}" fill="none" stroke="#efe3d2" stroke-width="3"/>`;
  function spaghetti(cx, cy, o = {}) {
    let g = plate(cx, cy + 20, 280);
    const noodles = "M-90 10 C-60 -30 -20 30 10 -10 C40 -40 70 10 90 0 M-80 24 C-40 -10 -10 40 30 4 C60 -20 80 30 70 30 M-60 -6 C-30 -40 20 -20 40 -30 C60 -36 70 -10 60 10 M-70 30 C-30 40 30 40 70 20";
    g += `<g transform="translate(${cx} ${cy})"><path d="${noodles}" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="${noodles}" fill="none" stroke="${P.noodle}" stroke-width="7" stroke-linecap="round"/>
      <path d="M-50 -14 C-40 -34 30 -38 46 -16 C54 -2 30 10 0 8 C-30 6 -58 2 -50 -14 Z" fill="${P.sauce}" ${s(3.4)}/></g>`;
    const r = o.round == null ? 1 : o.round;
    [[-30, -22], [0, -30], [28, -20]].forEach(([dx, dy], i) => g += blob(cx + dx, cy + dy, 17, 1 - r, i + 1, "#a65a3d"));
    g += `<g transform="translate(${cx + 34} ${cy - 46}) rotate(20) scale(.36)">${ICONS.basil}</g>`;
    return g;
  }
  function pancakes(cx, cy, o = {}) {
    const cols = o.cols || [1, 1, 1]; let g = plate(cx, cy + 8, 260);
    cols.forEach((t, i) => { const y = cy - i * 26; g += `<path d="M${cx - 96} ${y - 10} C${cx - 96} ${y - 26} ${cx + 96} ${y - 26} ${cx + 96} ${y - 10} V${y - 2} C${cx + 96} ${y + 12} ${cx - 96} ${y + 12} ${cx - 96} ${y - 2} Z" fill="${done(t)}" ${s(3.4)}/><path d="M${cx - 90} ${y - 12} C${cx - 60} ${y - 24} ${cx + 60} ${y - 24} ${cx + 90} ${y - 12}" fill="none" stroke="#fff3d6" stroke-width="3" opacity=".7"/>`; });
    const top = cy - (cols.length - 1) * 26 - 14;
    if (o.syrup !== false) g += `<path d="M${cx - 60} ${top - 4} C${cx - 40} ${top - 14} ${cx + 40} ${top - 14} ${cx + 64} ${top - 4} C${cx + 70} ${top + 6} ${cx + 66} ${top + 30} ${cx + 60} ${top + 34} C${cx + 54} ${top + 30} ${cx + 56} ${top + 10} ${cx + 40} ${top + 8} C${cx + 10} ${top + 12} ${cx - 20} ${top + 10} ${cx - 44} ${top + 8} C${cx - 52} ${top + 22} ${cx - 58} ${top + 26} ${cx - 62} ${top + 16} Z" fill="#d98a32" ${s(3)}/>`;
    g += `<path d="M${cx - 14} ${top - 18} H${cx + 14} V${top - 2} H${cx - 14} Z" fill="#fff2a8" ${s(3)}/>`;
    return g;
  }
  function soup(cx, cy) {
    let g = `<path d="M${cx - 120} ${cy - 20} H${cx + 120} C${cx + 116} ${cy + 50} ${cx + 70} ${cy + 80} ${cx} ${cy + 80} C${cx - 70} ${cy + 80} ${cx - 116} ${cy + 50} ${cx - 120} ${cy - 20} Z" fill="#ffd0a8" ${s(4)}/>`;
    g += `<path d="M${cx - 112} ${cy - 22} C${cx - 112} ${cy - 44} ${cx + 112} ${cy - 44} ${cx + 112} ${cy - 22} C${cx + 112} ${cy - 2} ${cx - 112} ${cy - 2} ${cx - 112} ${cy - 22} Z" fill="#f6a25a" ${s(3.6)}/>`;
    [["carrot", -60, -26], ["peas", -10, -30], ["mushroom", 44, -26], ["potato", 10, -18], ["celery", -40, -14]].forEach(([n, dx, dy]) => g += icon(n, cx + dx, cy + dy, 30));
    g += `<path d="M${cx - 30} ${cy + 80} H${cx + 30} V${cy + 90} H${cx - 30} Z" fill="#ffc08e" ${s(3.4)}/>`;
    return g + steam(cx - 40, cy - 50) + steam(cx + 30, cy - 56);
  }

  function kitchen() {
    const tiles = [], floor = [];
    for (let i = 0; i < 30; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) tiles.push(`<path d="M${i * 30} ${222 + j * 26} h30 v26 h-30 Z"/>`);
    for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) floor.push(`<path d="M${i * 46} ${470 + j * 45} h46 v45 h-46 Z"/>`);
    return `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg" class="kitchen">
  <rect width="900" height="560" fill="${P.wall}"/>
  <g fill="${P.tile}">${tiles.join("")}</g>
  <path d="M70 30 H300 C306 30 310 34 310 40 V196 H60 V40 C60 34 64 30 70 30 Z" fill="${P.woodLight}" ${s(4)}/>
  <path d="M76 44 H294 V184 H76 Z" fill="${P.sky}"/>
  <path d="M110 80 C130 70 150 74 170 80 M200 110 C226 100 252 104 270 112 M96 140 C114 134 130 136 146 140" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path d="M76 184 V44 H294 V184 M185 44 V184 M76 114 H294" fill="none" ${s(4)}/>
  <path d="M50 192 H320 V206 H50 Z" fill="${P.wood}" ${s(4)}/>
  <path d="M230 192 L234 166 H262 L266 192 Z" fill="${P.hot}" ${s(3)}/>
  <path d="M248 166 C240 150 226 146 222 136 C236 136 246 146 248 160 C250 144 260 134 274 134 C270 146 258 152 248 166 Z" fill="${P.leaf}" ${s(3)}/>
  ${rack(350, 40, 190)}${ladle(384, 56)}${whisk(445, 56)}${spatula(506, 56)}
  <path d="M560 100 H850 V114 H560 Z" fill="${P.wood}" ${s(4)}/>
  ${jar(580, 46, "#ffe1a8", P.scarf)}${jar(636, 46, "#ffc9c0", P.apronStripe)}${jar(692, 46, "#d8efc4", P.flame)}
  <path d="M752 100 L756 48 H776 L780 100 Z M780 100 L786 56 H806 L800 100 Z" fill="#ffb3c8" ${s(3)}/><path d="M806 100 L818 62 L836 68 L826 100 Z" fill="${P.apronStripe}" ${s(3)}/>
  <path d="M0 320 H900 V470 H0 Z" fill="${P.wood}"/>
  <path d="M0 298 H900 V320 H0 Z" fill="${P.woodLight}" ${s(4)}/>
  <path d="M40 340 H260 V450 H40 Z M290 340 H510 V450 H290 Z" fill="none" stroke="${P.woodDark}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M140 362 h20 M390 362 h20" ${s(5)}/>
  <path d="M560 236 H850 V298 H560 Z" fill="${P.stove}" ${s(4)}/>
  <path d="M590 336 H820 V452 H590 Z" fill="${P.stove}" ${s(4)}/><path d="M612 358 H798 V430 H612 Z" fill="#f3d8b8" ${s(3)}/><path d="M680 346 h50" ${s(5)}/>
  ${[600, 640, 770, 810].map(x => `<circle cx="${x}" cy="268" r="10" fill="${P.woodLight}" ${s(3)}/><path d="M${x} 260 V268" ${s(3)}/>`).join("")}
  ${potFront(650, 170, 80, 66)}${bubble(676, 164, 7)}${bubble(702, 164, 5)}${steam(668, 144)}${steam(712, 140)}
  ${bowlSide(470, 252, 110, "#fff3d6")}
  ${cake(360, 252, { tiers: 3, sc: 0.36, frost: FROSTING[0], cherry: { x: 360, y: 186 } })}
  <path d="M0 468 H900 V560 H0 Z" fill="${P.floorB}"/><g fill="${P.floorA}">${floor.join("")}</g>
  <path d="M0 468 H900" ${s(5)}/>
  <g transform="translate(40 300) scale(1.04)">${inner(pepper("idle"))}</g>
  <g transform="translate(232 318) scale(.96)">${inner(gordon("happy"))}</g>
</svg>`;
  }

  return { O, P, CH, FROSTING, SPRINKLE, s, inner, pepper, gordon, kitchen, ladle, whisk, spatula, rack, knife, board, steam, potFront, bubble, flame, egg, bowlSide, cherry, sprinkle, tierBoxes, rr, cake, cakeStand, ICONS, icon, blob, done, plate, spaghetti, pancakes, soup };
})();
