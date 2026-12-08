// Detailed 100x100 scenes for the pictures behind the doors. Each scene draws its own background.

const INK = "#1b1b2f";
const GOLD = "#ffd23f";
const RED = "#c8102e";
const loop = 'repeatCount="indefinite"';
const ol = (w = 1.1) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const rng = (seed: number) => {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
};
const f = (n: number) => n.toFixed(1);

function star(cx: number, cy: number, R: number, r: number, n = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rad = i % 2 ? r : R;
    pts.push(`${f(cx + rad * Math.cos(a))},${f(cy + rad * Math.sin(a))}`);
  }
  return pts.join(" ");
}

export const sceneDefsMarkup = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
  <radialGradient id="glowR"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a4a" stop-opacity="0"/></radialGradient>
  <radialGradient id="glowB"><stop offset="0" stop-color="#8fd0ff" stop-opacity=".8"/><stop offset="1" stop-color="#8fd0ff" stop-opacity="0"/></radialGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".6"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#c98a10"/></linearGradient>
  <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0516c"/><stop offset=".5" stop-color="#c8102e"/><stop offset="1" stop-color="#85091f"/></linearGradient>
  <linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc072"/><stop offset=".5" stop-color="#1f7a3d"/><stop offset="1" stop-color="#0e4724"/></linearGradient>
  <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14612f"/><stop offset=".5" stop-color="#2a9a52"/><stop offset="1" stop-color="#6bd48a"/></linearGradient>
  <linearGradient id="gSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9dcf3"/></linearGradient>
  <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98550"/><stop offset="1" stop-color="#6b4423"/></linearGradient>
  <linearGradient id="gSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3c8"/><stop offset="1" stop-color="#eab48a"/></linearGradient>
  <linearGradient id="gFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf955c"/><stop offset="1" stop-color="#7a4a22"/></linearGradient>
  <linearGradient id="gRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cdf2"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#d8cdf2"/></linearGradient>
  <linearGradient id="gWing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d4e0ff"/></linearGradient>
  <linearGradient id="gDune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c47a"/><stop offset="1" stop-color="#9a6a2c"/></linearGradient>
  <linearGradient id="gSlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a8ab0"/><stop offset="1" stop-color="#3b4a70"/></linearGradient>
  <linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dccbad"/><stop offset="1" stop-color="#a8957a"/></linearGradient>
  <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5fa8"/><stop offset=".6" stop-color="#e8a87c"/><stop offset="1" stop-color="#ffe2a8"/></linearGradient>
  <linearGradient id="gTartan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e03048"/><stop offset="1" stop-color="#8f0f24"/></linearGradient>
  <radialGradient id="gWool" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#fffdf6"/><stop offset=".65" stop-color="#ece6d6"/><stop offset="1" stop-color="#bdb5a0"/></radialGradient>
  <radialGradient id="gBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e4eefb"/><stop offset="1" stop-color="#a9c3e6"/></radialGradient>
  <radialGradient id="gBerry" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a86"/><stop offset=".5" stop-color="#d8102e"/><stop offset="1" stop-color="#7a0a1c"/></radialGradient>
  <radialGradient id="gMoon" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#fffdf0"/><stop offset="1" stop-color="#f0e2b0"/></radialGradient>
  <pattern id="lat" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7,0 L14,7 L7,14 L0,7 Z" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width=".7"/><circle cx="7" cy="7" r="1" fill="#fff" fill-opacity=".1"/></pattern>
  <pattern id="bricks" width="12" height="8" patternUnits="userSpaceOnUse"><rect width="12" height="8" fill="#7a3a2a"/><path d="M0,0H12M0,4H12M6,0V4M0,4V8M12,4V8" stroke="#4a2018" stroke-width=".7" fill="none"/><path d="M1,1H5M7,1H11M1,5H5M7,5H11" stroke="#a05a44" stroke-width=".5" opacity=".6"/></pattern>
  <pattern id="stone" width="10" height="6" patternUnits="userSpaceOnUse"><path d="M0,0H10M0,3H10M5,0V3M0,3V6M10,3V6" stroke="#7a6a52" stroke-width=".5" fill="none" opacity=".7"/></pattern>
  <pattern id="shingle" width="5" height="3.5" patternUnits="userSpaceOnUse"><path d="M0,0 Q2.5,3.5 5,0" fill="none" stroke="#2a3558" stroke-width=".6"/></pattern>
  <pattern id="thatch" width="4" height="5" patternUnits="userSpaceOnUse"><path d="M0,0V5M2,0V5" stroke="#6a4a20" stroke-width=".5" opacity=".7"/></pattern>
  <pattern id="plank" width="100" height="9" patternUnits="userSpaceOnUse"><path d="M0,0H100M0,4.5H100" stroke="#3a2210" stroke-width=".5" opacity=".6"/><path d="M12,1V4M60,1V4M30,5.5V8.5M82,5.5V8.5" stroke="#3a2210" stroke-width=".4" opacity=".5"/></pattern>
  <pattern id="gingham" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="4" height="8" fill="#c8102e" opacity=".4"/><rect width="8" height="4" fill="#c8102e" opacity=".4"/></pattern>
  <pattern id="tartan" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="8" height="8" fill="#c8102e"/><rect y="3" width="8" height="2" fill="#7a0a1c" opacity=".8"/><rect x="3" width="2" height="8" fill="#7a0a1c" opacity=".55"/><path d="M0,1 H8 M1,0 V8" stroke="#ffd23f" stroke-width=".4" opacity=".85"/><path d="M0,6.5 H8 M6.5,0 V8" stroke="#1f7a3d" stroke-width=".5"/></pattern>
  <pattern id="tartanG" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="8" height="8" fill="#1f7a3d"/><rect y="3" width="8" height="2" fill="#0e4724" opacity=".8"/><rect x="3" width="2" height="8" fill="#0e4724" opacity=".55"/><path d="M0,1 H8 M1,0 V8" stroke="#c8102e" stroke-width=".5"/><path d="M0,6.5 H8 M6.5,0 V8" stroke="#ffd23f" stroke-width=".35"/></pattern>
  <pattern id="caneStripe" width="7.5" height="7.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)"><rect width="7.5" height="7.5" fill="#fff"/><rect width="7.5" height="3.9" fill="#d0021b"/><rect y="5.2" width="7.5" height="1" fill="#d0021b"/><rect y="3.9" width="7.5" height=".5" fill="#8a0012" opacity=".5"/></pattern>
  <pattern id="caneStripeSm" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)"><rect width="2.2" height="2.2" fill="#fff"/><rect width="2.2" height="1.2" fill="#d0021b"/></pattern>
  <pattern id="wrapStripe" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#c8102e"/><rect width="7" height="2.2" fill="#fff"/><rect y="3.2" width="7" height=".5" fill="#ffd23f"/></pattern>
  <pattern id="wrapDots" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#1f7a3d"/><circle cx="1.5" cy="1.5" r="1" fill="#fff"/><circle cx="4.5" cy="4.5" r="1" fill="#fff"/><circle cx="4.5" cy="1.5" r=".4" fill="#ffd23f"/></pattern>
  <pattern id="wrapStars" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#1d3a7a"/><polygon points="${star(2.5, 2.5, 1.8, 0.75)}" fill="#ffd23f"/><polygon points="${star(7, 6.8, 1.3, 0.55)}" fill="#fff"/><circle cx="7" cy="2" r=".35" fill="#fff"/></pattern>
  <pattern id="wrapCheck" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#6a2a8a"/><rect width="3" height="6" fill="#8a4aaa" opacity=".7"/><rect width="6" height="3" fill="#8a4aaa" opacity=".5"/><path d="M0,1.5 H6 M1.5,0 V6" stroke="#ffd23f" stroke-width=".25"/></pattern>
  <linearGradient id="gCandle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8c498"/><stop offset=".4" stop-color="#fff8e6"/><stop offset="1" stop-color="#cdb888"/></linearGradient>
  <linearGradient id="gBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#d8a838"/><stop offset="1" stop-color="#7a5410"/></linearGradient>
  <linearGradient id="gSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c8d4e4"/><stop offset="1" stop-color="#8a9ab4"/></linearGradient>
  <linearGradient id="gFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a00"/><stop offset=".6" stop-color="#ff9d2e"/><stop offset="1" stop-color="#ffd23f"/></linearGradient>
  <linearGradient id="gVelvet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a0614"/><stop offset=".3" stop-color="#a50d25"/><stop offset=".6" stop-color="#6a0818"/><stop offset="1" stop-color="#b3142e"/></linearGradient>
  <radialGradient id="frost"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <clipPath id="clipWin"><rect x="14" y="8" width="72" height="58"/></clipPath>
  <pattern id="knit" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0,0 L1.5,3 L3,0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".5"/></pattern>
</defs></svg>`;

// ---------- shared pieces ----------

const stars = (seed: number, n: number, ymax = 70) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${f(r() * 100)}" cy="${f(r() * ymax)}" r="${(0.3 + r() * 0.7).toFixed(2)}" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="${(2 + r() * 3).toFixed(1)}s" begin="-${(r() * 4).toFixed(1)}s" ${loop}/></circle>`;
  }
  return s;
};
const snowfall = (seed: number, n: number, rMax = 1.1) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * 100;
    const dur = 6 + r() * 6;
    s += `<circle cx="${f(x)}" cy="-3" r="${(0.4 + r() * rMax).toFixed(2)}" fill="#fff" opacity=".85"><animate attributeName="cy" from="-3" to="104" dur="${dur.toFixed(1)}s" begin="-${(r() * dur).toFixed(1)}s" ${loop}/><animate attributeName="cx" values="${f(x)};${f(x + 4)};${f(x)}" dur="${(dur / 2).toFixed(1)}s" ${loop}/></circle>`;
  }
  return s;
};
const bokeh = (seed: number, n: number, cols: string[]) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${f(r() * 100)}" cy="${f(r() * 100)}" r="${f(2 + r() * 5)}" fill="${cols[i % cols.length]}" opacity=".18"><animate attributeName="opacity" values=".08;.3;.08" dur="${(3 + r() * 3).toFixed(1)}s" begin="-${(r() * 3).toFixed(1)}s" ${loop}/></circle>`;
  }
  return s;
};
const spark = (x: number, y: number, sc = 1) =>
  `<polygon points="${star(0, 0, 4 * sc, 0.8 * sc, 4)}" transform="translate(${x},${y})" fill="#fff"><animate attributeName="opacity" values="1;.15;1" dur="${(1.4 + ((x * y) % 7) / 5).toFixed(1)}s" ${loop}/></polygon>`;
const cloud = (x: number, y: number, sc: number, fill = "#fff", op = 0.9) =>
  `<g transform="translate(${x},${y}) scale(${sc})" fill="${fill}" opacity="${op}"><circle cx="0" cy="0" r="6"/><circle cx="7" cy="-3" r="7.5"/><circle cx="15" cy="0" r="6"/><circle cx="-6" cy="2" r="4.5"/><circle cx="20" cy="2" r="4"/><rect x="-8" y="1" width="30" height="6"/></g>`;
const nightBg = (seed: number, moon = false) =>
  `<rect width="100" height="100" fill="url(#sky)"/>${stars(seed, 34, 62)}` +
  (moon ? `<circle cx="80" cy="18" r="13" fill="#fff6c8" opacity=".14"/><circle cx="80" cy="18" r="8" fill="url(#gMoon)"/><circle cx="77" cy="16" r="1.4" fill="#e0d098"/><circle cx="82" cy="21" r="1.8" fill="#e0d098"/><circle cx="83" cy="15" r=".9" fill="#e0d098"/>` : "");
const warmBg = (seed: number, base = "#7a1424") =>
  `<rect width="100" height="100" fill="${base}"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(seed, 12, ["#ffd23f", "#ff9d5a", "#fff"])}`;
const vignette = `<rect width="100" height="100" fill="url(#vig)"/>`;
const pineBg = (x: number, y: number, s: number, tone = "#12402e") =>
  `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-22 L8,-8 L4,-8 L11,4 L-11,4 L-4,-8 L-8,-8 Z" fill="${tone}"/><path d="M0,-22 L3,-17 Q0,-15 -3,-17 Z M-8,-8 L-4,-5 L-1,-8Z M8,-8 L4,-5 L1,-8Z M-11,4 L-6,1 L-3,4Z M11,4 L6,1 L3,4Z" fill="#fff" opacity=".9"/><rect x="-1.5" y="4" width="3" height="5" fill="#3a2a1a"/></g>`;
const HOLLY = (() => {
  const L = 36;
  const ts = [0.13, 0.3, 0.47, 0.64, 0.8];
  const w = (t: number) => 10.5 * Math.pow(Math.sin(Math.PI * Math.min(0.97, t)), 0.75);
  const tips = ts.map((t, i) => [w(t) + 1.8, -L * t - 1.6 - i * 0.2] as [number, number]);
  const pts: [number, number][] = [[1.2, -1.5], ...tips, [0, -L - 2.5], ...[...tips].reverse().map(([x, y]) => [-x, y] as [number, number]), [-1.2, -1.5]];
  let d = "M0,0 L1.2,-1.5";
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    const cx = mx - Math.sign(mx) * Math.min(3.3, Math.abs(mx) * 0.85);
    d += ` Q${f(cx)},${f(my)} ${f(x1)},${f(y1)}`;
  }
  let veins = "M0,-1 L0,-37";
  for (const [x, y] of tips) veins += ` M0,${f(y + 5)} L${f(x * 0.72)},${f(y + 0.6)} M0,${f(y + 5)} L${f(-x * 0.72)},${f(y + 0.6)}`;
  return { d: d + " Z", veins };
})();
const leaf = (fill = "url(#gLeaf)") =>
  `<g><path d="${HOLLY.d}" fill="${fill}" ${ol(1)}/>` +
  `<path d="${HOLLY.veins}" fill="none" stroke="#0e4724" stroke-width=".6" opacity=".75"/>` +
  `<path d="M1.4,-4 Q5.4,-18 1.6,-33" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2.2" stroke-linecap="round"/></g>`;
const berry = (x: number, y: number, r = 3) =>
  `<g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gBerry)" ${ol(0.8)}/><circle cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.4)}" r="${f(r * 0.28)}" fill="#fff" opacity=".85"/><circle cx="${f(x + r * 0.25)}" cy="${f(y + r * 0.45)}" r="${f(r * 0.18)}" fill="#3a0510"/></g>`;

// ---------- 1: Star of Bethlehem ----------
const camel = (x: number, y: number, s: number, d: number) =>
  `<g transform="translate(${x},${y}) scale(${s})" fill="#070d1f"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -.5;0 0" dur="1.3s" begin="-${d}s" ${loop}/>` +
  `<ellipse rx="6" ry="2.8"/><circle cx="-1.5" cy="-3.2" r="2"/><ellipse cx="-4.5" cy="-2" rx="1.6" ry="1.2"/>` +
  `<path d="M5,-1 Q8,-4 8.5,-7.5" stroke="#070d1f" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="9.6" cy="-8" rx="2.1" ry="1.2"/>` +
  `<path d="M-4,2 V7.5M-2,2 V7.5M3,2 V7.5M5,2 V7.5M-6,-1 Q-8,0 -8,3" stroke="#070d1f" stroke-width="1" fill="none"/>` +
  `<path d="M-3.4,-4 L-2.2,-9.5 L2.2,-9.5 L3.4,-4Z" fill="#2a1f4a"/><circle cy="-11" r="1.5" fill="#35285e"/>` +
  `<path d="M-1.5,-12.2 L-1.1,-13.8 L0,-12.8 L1.1,-13.8 L1.5,-12.2Z" fill="${GOLD}"/></g>`;
const scene1 = () => {
  const r = rng(11);
  let town = "";
  [24, 30, 35, 41, 47, 53, 59, 65, 71, 77].forEach((x, i) => {
    const h = 4 + Math.floor(r() * 6);
    const w = 4.5 + r() * 2.5;
    town += `<rect x="${f(x - w / 2)}" y="${f(66 - h)}" width="${f(w)}" height="${f(h + 8)}" fill="#1b2c58"/>`;
    town += `<rect x="${f(x - 0.8)}" y="${f(66 - h + 2)}" width="1.6" height="2.2" fill="${GOLD}"><animate attributeName="opacity" values="1;.5;1" dur="${(2 + r() * 2).toFixed(1)}s" ${loop}/></rect>`;
    if (i % 3 === 1) town += `<path d="M${f(x - w / 2)},${f(66 - h)} a${f(w / 2)},${f(w / 2)} 0 0 1 ${f(w)},0Z" fill="#26407a"/>`;
    if (i % 4 === 0) town += `<rect x="${f(x + w / 2 - 1.2)}" y="${f(66 - h - 3)}" width="1.6" height="3" fill="#1b2c58"/>`;
  });
  return (
    nightBg(3) +
    `<polygon points="50,30 28,74 72,74" fill="url(#beam)"/>` +
    `<path d="M0,70 Q20,60 40,67 T80,63 T100,67 V100 H0Z" fill="#14254d"/>${town}` +
    `<path d="M0,84 Q30,74 60,82 T100,78 V100 H0Z" fill="#0b1631"/>` +
    `<path d="M0,92 Q40,86 100,92 V100 H0Z" fill="#070e24"/>` +
    `<g><animateTransform attributeName="transform" type="translate" values="0 0;7 -1;0 0" dur="16s" ${loop}/>${camel(14, 84, 0.8, 0)}${camel(33, 83, 0.8, 0.4)}${camel(52, 84, 0.8, 0.8)}</g>` +
    `<g transform="translate(50,24)"><circle r="20" fill="url(#glow)"><animate attributeName="r" values="16;24;16" dur="3s" ${loop}/></circle>` +
    `<polygon points="${star(0, 0, 26, 2.2, 4)}" fill="#fff6c8" ${ol(0.5)}/><polygon points="${star(0, 0, 15, 2.2, 4)}" transform="rotate(45)" fill="#ffe27a"/>` +
    `<polygon points="${star(0, 0, 7, 3, 8)}" fill="${GOLD}" ${ol(0.5)}/><circle r="2" fill="#fff"/></g>` +
    spark(12, 20, 1.2) + spark(88, 28, 1) + spark(24, 46, 0.8) + spark(80, 50, 0.9) + vignette
  );
};

// ---------- 2: Santa ----------
const fur = (d: string) => `<path d="${d}" fill="#fff" ${ol(1)}/>`;
const scene2 = () => {
  const r = rng(21);
  let tufts = "";
  for (let i = 0; i < 16; i++) {
    const x = 30 + i * 2.7;
    tufts += `<path d="M${f(x)},${f(77 + Math.sin(i) * 2)} q1,3 -.5,5" stroke="#b8c4dc" stroke-width=".6" fill="none"/>`;
  }
  let curls = "";
  for (let i = 0; i < 7; i++) curls += `<circle cx="${f(31 + i * 6.3)}" cy="${f(82 + (i % 2) * 4 + r() * 2)}" r="${f(4.2 + r())}" fill="url(#gSnow)" ${ol(0.9)}/>`;
  let brim = "";
  for (let i = 0; i < 8; i++) brim += `<circle cx="${f(30 + i * 5.7)}" cy="${f(44 + Math.abs(i - 3.5) * 0.6)}" r="3.4" fill="#fff" ${ol(0.8)}/>`;
  return (
    warmBg(5) + `<circle cx="14" cy="96" r="34" fill="url(#glow)" opacity=".45"/>` +
    `<path d="M4,100 Q6,78 30,72 Q50,80 70,72 Q94,78 96,100 Z" fill="url(#gRed)" ${ol(1.2)}/>` +
    `<path d="M26,82 Q30,92 26,100 M74,82 Q70,92 74,100 M16,88 Q18,95 14,100" stroke="#6a0818" fill="none" stroke-width=".9" opacity=".6"/>` +
    `<path d="M26,74 Q50,86 74,74 L77,81 Q50,94 23,81Z" fill="#fff" ${ol(1.1)}/>` + tufts +
    `<circle cx="50" cy="93" r="2" fill="#111"/><circle cx="50" cy="99" r="2" fill="#111"/>` +
    `<circle cx="30" cy="50" r="4" fill="#fff" ${ol(0.8)}/><circle cx="70" cy="50" r="4" fill="#fff" ${ol(0.8)}/>` +
    `<ellipse cx="50" cy="49" rx="16" ry="14.5" fill="url(#gSkin)" ${ol(1.1)}/>` +
    `<circle cx="40.5" cy="54" r="3.6" fill="#ff7a7a" opacity=".5"/><circle cx="59.5" cy="54" r="3.6" fill="#ff7a7a" opacity=".5"/>` +
    `<path d="M31,64 Q26,56 31,52 Q40,62 50,62 Q60,62 69,52 Q74,56 69,64 Q78,74 64,86 Q50,96 36,86 Q22,74 31,64Z" fill="url(#gSnow)" ${ol(1.1)}/>` + curls +
    `<path d="M38,68 Q42,74 39,82 M46,70 Q49,78 47,88 M54,70 Q51,78 53,88 M62,68 Q58,74 61,82" stroke="#b8c4dc" stroke-width=".8" fill="none"/>` +
    `<ellipse cx="50" cy="65" rx="3.4" ry="2" fill="#7a1a1a"/><path d="M47,66 Q50,69 53,66" fill="none" stroke="#e8808a" stroke-width=".8"/>` +
    `<path d="M50,58 Q44,53 37,57 Q32,62 38,64 Q44,62 50,60 Q56,62 62,64 Q68,62 63,57 Q56,53 50,58Z" fill="#fff" ${ol(1)}/>` +
    `<path d="M37,57 Q34,60 37,62 M63,57 Q66,60 63,62" stroke="#b8c4dc" stroke-width=".7" fill="none"/>` +
    `<circle cx="50" cy="54.5" r="4.2" fill="#f0a08a" ${ol(0.9)}/><circle cx="48.8" cy="53" r="1.3" fill="#fff" opacity=".7"/>` +
    `<g><ellipse cx="43" cy="48" rx="2.4" ry="1.9" fill="#fff" ${ol(0.5)}><animate attributeName="ry" values="1.9;1.9;.2;1.9;1.9" dur="5s" ${loop}/></ellipse><circle cx="43" cy="48.1" r="1.4" fill="#3a78c8"/><circle cx="43" cy="48.1" r=".6" fill="${INK}"/><circle cx="43.6" cy="47.4" r=".45" fill="#fff"/>` +
    `<ellipse cx="57" cy="48" rx="2.4" ry="1.9" fill="#fff" ${ol(0.5)}><animate attributeName="ry" values="1.9;1.9;.2;1.9;1.9" dur="5s" ${loop}/></ellipse><circle cx="57" cy="48.1" r="1.4" fill="#3a78c8"/><circle cx="57" cy="48.1" r=".6" fill="${INK}"/><circle cx="57.6" cy="47.4" r=".45" fill="#fff"/></g>` +
    `<path d="M37,44 Q43,40 47,44 M53,44 Q57,40 63,44" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M37,44 Q43,40 47,44 M53,44 Q57,40 63,44" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M28,45 Q26,20 50,15 Q66,13 77,22 Q85,28 83,38 Q76,32 69,34 Q71,42 72,45 Q50,38 28,45Z" fill="url(#gRed)" ${ol(1.2)}/>` +
    `<path d="M34,36 Q40,22 54,19 M60,18 Q70,18 76,24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.4"/>` +
    `<path d="M26,46 Q50,36 74,46 Q75,53 71,53 Q50,45 29,53 Q25,53 26,46Z" fill="#fff" ${ol(1.1)}/>` + brim +
    `<circle cx="83" cy="40" r="6" fill="url(#gSnow)" ${ol(1)}/><circle cx="81" cy="38" r="1.5" fill="#fff"/><circle cx="85" cy="42" r="1.2" fill="#dbe6f7"/>` +
    `<g transform="translate(60,24) rotate(40) scale(.16)">${leaf()}</g><g transform="translate(60,24) rotate(100) scale(.16)">${leaf("url(#gLeaf)")}</g>${berry(59, 25, 1.6)}${berry(62, 26.5, 1.6)}${berry(60.5, 22.6, 1.6)}` +
    spark(14, 18, 1.2) + spark(90, 14, 1) + spark(86, 70, 0.9) + vignette
  );
};

// ---------- 3: Holly ----------
const scene3 = () => {
  let back = "";
  [-100, -62, -24, 14, 52, 92].forEach((a, i) => (back += `<g transform="translate(50,56) rotate(${a}) scale(${1.0 + (i % 2) * 0.12})">${leaf("url(#gGreen)")}</g>`));
  let front = "";
  [-82, -42, -2, 38, 78].forEach((a, i) => (front += `<g transform="translate(50,56) rotate(${a}) scale(${0.85 + (i % 2) * 0.1})">${leaf()}</g>`));
  return (
    `<rect width="100" height="100" fill="#0f3d27"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(31, 10, ["#ffd23f", "#fff", "#ff7a7a"])}` +
    back + front +
    `<g>${berry(46, 53, 3.6)}${berry(54, 53, 3.6)}${berry(50, 47.5, 3.6)}${berry(50, 58, 3.6)}${berry(42, 59, 3)}${berry(58, 59, 3)}</g>` +
    `<path d="M26,74 C8,64 6,88 28,88 C40,88 46,82 50,80 C46,76 36,74 26,74Z" fill="url(#tartan)" ${ol(1.1)}/>` +
    `<path d="M74,74 C92,64 94,88 72,88 C60,88 54,82 50,80 C54,76 64,74 74,74Z" fill="url(#tartan)" ${ol(1.1)}/>` +
    `<path d="M46,82 L36,99 L44,96 L48,100 L50,84Z" fill="#a50d25" ${ol(1)}/><path d="M54,82 L64,99 L56,96 L52,100 L50,84Z" fill="#b30e29" ${ol(1)}/>` +
    `<ellipse cx="50" cy="80" rx="5.5" ry="5" fill="url(#gRed)" ${ol(1)}/><path d="M46,78 Q50,82 54,78" stroke="${GOLD}" stroke-width=".8" fill="none"/>` +
    snowfall(33, 22) + spark(12, 14, 1.2) + spark(88, 20, 1) + spark(92, 74, 0.8) + vignette
  );
};

// ---------- 4: Angel ----------
const featherPath = (L: number, w: number) => `M0,0 C${w},${f(-L * 0.25)} ${w},${f(-L * 0.8)} 0,${-L} C${-w},${f(-L * 0.8)} ${-w},${f(-L * 0.25)} 0,0Z`;
const wing = () => {
  let s = "";
  const rows = [
    { n: 6, len: 34, a0: 30, w: 4.6 },
    { n: 6, len: 26, a0: 24, w: 4.2 },
    { n: 5, len: 18, a0: 18, w: 3.8 },
    { n: 4, len: 11, a0: 12, w: 3.2 },
  ];
  rows.forEach((row) => {
    for (let i = 0; i < row.n; i++) {
      const a = row.a0 + i * 15;
      s += `<g transform="translate(57,50) rotate(${a})"><path d="${featherPath(row.len, row.w)}" fill="url(#gWing)" ${ol(0.6)}/><path d="M0,-1 L0,${-row.len + 3}" stroke="#aebde8" stroke-width=".5"/></g>`;
    }
  });
  return s;
};
const note = (x: number, y: number, d: number) =>
  `<g><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 6} ${y - 18}" dur="3s" begin="-${d}s" ${loop}/><animate attributeName="opacity" values="0;1;0" dur="3s" begin="-${d}s" ${loop}/>` +
  `<ellipse rx="1.7" ry="1.2" fill="${GOLD}" ${ol(0.4)}/><path d="M1.6,0 V-6 Q4.6,-5 4,-2.6" fill="none" stroke="${GOLD}" stroke-width="1"/></g>`;
const scene4 = () =>
  nightBg(41) + `<polygon points="50,0 20,100 80,100" fill="url(#beam)" opacity=".5"/>` + cloud(-4, 88, 1.2, "#cfe0ff", 0.55) + cloud(70, 84, 1.3, "#cfe0ff", 0.5) +
  `<g>${wing()}</g><g transform="translate(100,0) scale(-1,1)">${wing()}</g>` +
  `<path d="M40,54 Q50,50 60,54 L72,98 Q50,103 28,98 Z" fill="url(#gRobe)" ${ol(1.1)}/>` +
  `<path d="M44,58 Q42,78 35,96 M50,56 L50,100 M56,58 Q58,78 65,96 M46,70 Q46,84 42,98 M54,70 Q54,84 58,98" stroke="#b8a8e0" stroke-width=".7" fill="none" opacity=".8"/>` +
  `<path d="M41,64 Q50,68 59,64 L59,68 Q50,72 41,68Z" fill="url(#gGold)" ${ol(0.7)}/>` +
  `<path d="M41,56 Q34,62 38,72 Q42,66 44,60Z" fill="url(#gRobe)" ${ol(0.9)}/><path d="M59,56 Q66,62 64,72 Q58,66 56,60Z" fill="url(#gRobe)" ${ol(0.9)}/>` +
  `<circle cx="38.5" cy="73" r="2.3" fill="url(#gSkin)" ${ol(0.7)}/><circle cx="63.5" cy="73" r="2.3" fill="url(#gSkin)" ${ol(0.7)}/>` +
  `<path d="M63,72 L76,52 M63.6,73 L76.6,53" stroke="url(#gGold)" stroke-width="2.2" stroke-linecap="round"/><path d="M75,47 L85,44 L82,58 L73,55Z" fill="url(#gGold)" ${ol(0.8)}/><ellipse cx="83.5" cy="51" rx="1.6" ry="6.4" fill="#c98a10" transform="rotate(8 83.5 51)"/>` +
  note(84, 40, 0) + note(88, 44, 1.2) + note(80, 38, 2.2) +
  `<g fill="#e0a840" ${ol(0.8)}><circle cx="41.5" cy="39" r="4"/><circle cx="58.5" cy="39" r="4"/><circle cx="44" cy="33.5" r="4.4"/><circle cx="56" cy="33.5" r="4.4"/><circle cx="50" cy="32" r="4.6"/><circle cx="40.5" cy="45" r="3.2"/><circle cx="59.5" cy="45" r="3.2"/></g>` +
  `<circle cx="50" cy="41.5" r="8" fill="url(#gSkin)" ${ol(1)}/>` +
  `<path d="M42.5,38 Q46,34 50,36 Q54,34 57.5,38 Q52,36.5 50,38.5 Q48,36.5 42.5,38Z" fill="#e0a840" ${ol(0.6)}/>` +
  `<path d="M44,42.5 Q46,44.2 48,42.5 M52,42.5 Q54,44.2 56,42.5" fill="none" stroke="${INK}" stroke-width=".9" stroke-linecap="round"/>` +
  `<circle cx="44" cy="46" r="1.8" fill="#ff8a8a" opacity=".5"/><circle cx="56" cy="46" r="1.8" fill="#ff8a8a" opacity=".5"/><path d="M47.6,47.4 Q50,49.6 52.4,47.4" fill="none" stroke="#a8444a" stroke-width=".9" stroke-linecap="round"/>` +
  `<ellipse cx="50" cy="27.5" rx="11.5" ry="3.2" fill="none" stroke="${INK}" stroke-width="3.2"/><ellipse cx="50" cy="27.5" rx="11.5" ry="3.2" fill="none" stroke="url(#gGold)" stroke-width="2"><animate attributeName="opacity" values=".7;1;.7" dur="2s" ${loop}/></ellipse>` +
  `<circle cx="50" cy="27.5" r="16" fill="url(#glow)" opacity=".55"><animate attributeName="r" values="13;19;13" dur="2.4s" ${loop}/></circle>` +
  spark(12, 16, 1.2) + spark(90, 20, 1) + spark(18, 62, 0.8) + vignette;

// ---------- 5: Snowman ----------
const scene5 = (bg = true) =>
  (bg ? nightBg(51, true) + pineBg(12, 70, 1) + pineBg(88, 68, 1.1) + pineBg(74, 72, 0.7, "#0e3526") + pineBg(26, 73, 0.6, "#0e3526") +
  `<path d="M0,76 Q30,67 60,76 T100,72 V100H0Z" fill="url(#gSnow)"/><path d="M0,84 Q40,76 100,86 V100H0Z" fill="#dbe8f8"/>` +
  `<path d="M4,92 Q30,86 56,92" fill="none" stroke="#b8cce8" stroke-width="1"/>` +
  `<g fill="#b8cce8" opacity=".8"><ellipse cx="22" cy="90" rx="2.4" ry="1"/><ellipse cx="28" cy="93" rx="2.4" ry="1"/><ellipse cx="34" cy="90" rx="2.4" ry="1"/><ellipse cx="40" cy="93" rx="2.4" ry="1"/></g>` +
  `<ellipse cx="50" cy="94.5" rx="22" ry="2.6" fill="#a9bedc" opacity=".7"/>` : "") +
    `<path d="M38,52 L22,44 M28,47.5 L25,41 M30,48 L23,50 M62,52 L78,40 M72,44.5 L74,38 M70,46 L78,47" stroke="#4a3320" stroke-width="2" stroke-linecap="round" fill="none"/>` +
  `<circle cx="50" cy="78" r="17" fill="url(#gBall)" ${ol(1.1)}/><circle cx="50" cy="53" r="12.5" fill="url(#gBall)" ${ol(1.1)}/><circle cx="50" cy="34" r="9.5" fill="url(#gBall)" ${ol(1.1)}/>` +
  `<g fill="#fff"><circle cx="42" cy="72" r=".8"/><circle cx="58" cy="82" r=".7"/><circle cx="46" cy="86" r=".6"/><circle cx="55" cy="48" r=".6"/></g>` +
  `<g fill="#222"><circle cx="50" cy="52" r="1.4"/><circle cx="50" cy="57.5" r="1.4"/><circle cx="50" cy="63" r="1.4"/><circle cx="46" cy="32.4" r="1.3"/><circle cx="54" cy="32.4" r="1.3"/>` +
  `<circle cx="44.6" cy="37" r=".9"/><circle cx="47" cy="38.8" r=".9"/><circle cx="50" cy="39.4" r=".9"/><circle cx="53" cy="38.8" r=".9"/><circle cx="55.4" cy="37" r=".9"/></g>` +
  `<circle cx="46.4" cy="32" r=".4" fill="#fff"/><circle cx="54.4" cy="32" r=".4" fill="#fff"/>` +
  `<path d="M50,35 L64,37.4 L50,38.8Z" fill="#ff8a1f" ${ol(0.7)}/><path d="M54,36 L54.4,37.6 M58,36.6 L58.2,37.8" stroke="#c45a00" stroke-width=".4"/>` +
  `<ellipse cx="50" cy="26" rx="11.5" ry="2.8" fill="#2b2b3a" ${ol(0.9)}/><path d="M41.5,26 L42.6,12.5 Q50,10 57.4,12.5 L58.5,26Z" fill="#2b2b3a" ${ol(0.9)}/>` +
  `<path d="M41.9,22 Q50,24.4 58.1,22 L58.3,25.2 Q50,27.6 41.7,25.2Z" fill="url(#gRed)" ${ol(0.6)}/><path d="M44,13 Q46,12 48,12.4" stroke="#fff" stroke-opacity=".3" stroke-width=".8" fill="none"/>` +
  `<g transform="translate(57,23) rotate(30) scale(.14)">${leaf()}</g>${berry(56, 24.5, 1.2)}${berry(58.4, 23.4, 1.2)}` +
  `<path d="M39,43.5 Q50,49.5 61,43.5 L62,47.5 Q50,53.5 38,47.5Z" fill="url(#gRed)" ${ol(0.9)}/><path d="M44,45.8 L44.6,50 M50,47 L50,51 M56,45.8 L55.4,50" stroke="#1f7a3d" stroke-width="1.4"/>` +
  `<g><animateTransform attributeName="transform" type="rotate" values="-5 58 47;6 58 47;-5 58 47" dur="2.4s" ${loop}/><path d="M56,46.5 L64,60 L58.6,62.4 L54.6,49Z" fill="url(#gRed)" ${ol(0.9)}/><path d="M58,52 L59.6,56 M61,54 L62.6,58" stroke="#1f7a3d" stroke-width="1.2"/></g>` +
  `<g transform="translate(78,39)"><ellipse cx="0" cy="-1.5" rx="3.4" ry="3" fill="#8a5a3b" ${ol(0.6)}/><circle cx="1.6" cy="-4" r="2" fill="#8a5a3b" ${ol(0.6)}/><path d="M0,-2 Q3,0 1.6,2.6 Q-1.4,2 -1,-1Z" fill="#d8402d"/><circle cx="2.2" cy="-4.4" r=".5" fill="#111"/><path d="M3.4,-4.2 L5.2,-3.8 L3.4,-3.4Z" fill="#f0a030"/></g>` +
  (bg ? snowfall(53, 26) + spark(18, 16, 1) + vignette : "");

// ---------- 6: Christmas tree ----------
function tierPath(top: number, bot: number, hw: number, fill: string): string {
  const n = Math.max(4, Math.round(hw / 4));
  let d = `M50,${top} L${f(50 + hw)},${bot - 3}`;
  for (let i = 0; i < n; i++) {
    const x1 = 50 + hw - (2 * hw * (i + 0.5)) / n;
    const x2 = 50 + hw - (2 * hw * (i + 1)) / n;
    d += ` Q${f(x1)},${bot + 3.5} ${f(x2)},${bot - 3}`;
  }
  return `<path d="${d} Z" fill="${fill}" ${ol(1)}/>`;
}
const scene6 = (bg = true) => {
  const r = rng(61);
  const tiers = [
    { top: 8, bot: 30, hw: 13 },
    { top: 20, bot: 48, hw: 20 },
    { top: 34, bot: 66, hw: 28 },
    { top: 48, bot: 84, hw: 36 },
  ];
  let body = "";
  let lights = "";
  let swags = "";
  const lc = [RED, GOLD, "#4aa8ff", "#46d17a"];
  [...tiers].reverse().forEach((t, ti) => {
    body += tierPath(t.top, t.bot, t.hw, "url(#gGreen)");
    for (let i = 0; i < 30; i++) {
      const u = 0.12 + 0.8 * r();
      const y = t.top + (t.bot - t.top) * u;
      const half = (t.hw * (y - t.top)) / (t.bot - t.top);
      const x = 50 + (r() * 2 - 1) * half * 0.88;
      body += `<path d="M${f(x)},${f(y)} l${f((r() - 0.5) * 3)},2.6" stroke="${r() > 0.5 ? "#0b3d20" : "#6fe09a"}" stroke-width=".6" opacity=".6" fill="none"/>`;
    }
    const y0 = t.bot - 6;
    swags += `<path d="M${f(50 - t.hw * 0.9)},${y0} Q50,${t.bot + 6} ${f(50 + t.hw * 0.9)},${y0}" fill="none" stroke="${GOLD}" stroke-width="1.5" stroke-dasharray="0 2.6" stroke-linecap="round"/>`;
    for (let k = 0; k < 5; k++) {
      const u = (k + 0.5) / 5;
      const x = 50 - t.hw * 0.9 + u * t.hw * 1.8;
      const y = y0 + 2 * u * (1 - u) * (t.bot + 6 - y0) * 1.0;
      const c = lc[(k + ti) % 4];
      lights += `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${c}" opacity=".35"><animate attributeName="opacity" values=".15;.5;.15" dur="${(1.4 + (k % 3) * 0.5).toFixed(1)}s" begin="-${(k * 0.4).toFixed(1)}s" ${loop}/></circle><circle cx="${f(x)}" cy="${f(y)}" r="1.1" fill="${c}"><animate attributeName="opacity" values="1;.4;1" dur="${(1.4 + (k % 3) * 0.5).toFixed(1)}s" begin="-${(k * 0.4).toFixed(1)}s" ${loop}/></circle>`;
    }
  });
  const baubles = [[43, 33, 2.6, RED], [57, 40, 2.4, GOLD], [36, 58, 2.8, "#4aa8ff"], [63, 60, 2.6, RED], [50, 72, 3, GOLD], [28, 78, 2.6, "#c14df0"], [72, 78, 2.6, "#46d17a"], [49, 54, 2.5, "#fff"], [44, 22, 2, "#4aa8ff"], [52.4, 19, 1.8, RED]]
    .map(([x, y, rr, c]) => `<g><path d="M${x},${(y as number) - (rr as number) - 2} V${(y as number) - (rr as number)}" stroke="#ccc" stroke-width=".4"/><rect x="${(x as number) - 0.8}" y="${(y as number) - (rr as number) - 1.2}" width="1.6" height="1.2" fill="${GOLD}"/><circle cx="${x}" cy="${y}" r="${rr}" fill="${c}" ${ol(0.6)}/><circle cx="${(x as number) - (rr as number) * 0.35}" cy="${(y as number) - (rr as number) * 0.35}" r="${(rr as number) * 0.3}" fill="#fff" opacity=".8"/></g>`)
    .join("");
  const present = (x: number, y: number, w: number, h: number, c: string, rib: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${ol(0.9)}/><rect x="${x + w / 2 - 1}" y="${y}" width="2" height="${h}" fill="${rib}"/><rect x="${x}" y="${y + h / 2 - 1}" width="${w}" height="2" fill="${rib}"/><path d="M${x + w / 2},${y} q-4,-5 -5,-1 q2,2 5,1 q3,1 5,-1 q-1,-4 -5,1Z" fill="${rib}" ${ol(0.5)}/>`;
  return (
    (bg ? `<rect width="100" height="100" fill="#2a1420"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(62, 14, ["#ffd23f", "#ff9d5a", "#ff6a7a", "#8fd0ff"])}` +
    `<path d="M0,10 Q25,22 50,10 T100,10" fill="none" stroke="#1f7a3d" stroke-width="3"/><path d="M0,10 Q25,22 50,10 T100,10" fill="none" stroke="${GOLD}" stroke-width="1.4" stroke-dasharray="0 4" stroke-linecap="round"/>` +
    `<rect y="88" width="100" height="12" fill="#5a3320"/><rect y="88" width="100" height="12" fill="url(#plank)"/>` : "") +
    `<rect x="46" y="82" width="8" height="8" fill="url(#gWood)" ${ol(0.8)}/>` + body + swags + lights + baubles +
    `<g transform="translate(50,6)"><circle r="9" fill="url(#glow)"><animate attributeName="r" values="7;11;7" dur="2.4s" ${loop}/></circle><polygon points="${star(0, 0, 7, 2.8, 5)}" fill="url(#gGold)" ${ol(0.7)}><animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="4s" ${loop}/></polygon></g>` +
    `<ellipse cx="50" cy="90" rx="32" ry="5" fill="${RED}" ${ol(0.9)}/><path d="M18,90 Q50,98 82,90" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 2"/>` +
    present(14, 91, 13, 8, "#1d5fa8", "#fff") + present(73, 90, 14, 9, "#2a8a4a", GOLD) + present(34, 93, 10, 6, "#8a3aa8", GOLD) + present(58, 94, 9, 5, RED, "#fff") +
    (bg ? snowfall(63, 6) + vignette : "")
  );
};

// ---------- 9: Church ----------
const caroler = (x: number, y: number, c: string, hat: string, d: number) =>
  `<g transform="translate(${x},${y})"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -.6;0 0" dur="1.1s" begin="-${d}s" ${loop}/>` +
  `<path d="M-2.4,0 L-1.7,-5.2 L1.7,-5.2 L2.4,0Z" fill="${c}" ${ol(0.5)}/><circle cy="-6.8" r="1.7" fill="url(#gSkin)" ${ol(0.5)}/><ellipse cy="-6.2" rx=".5" ry=".6" fill="#7a1a1a"/>` +
  `<path d="M-1.9,-7.6 Q0,-10.2 1.9,-7.6Z" fill="${hat}" ${ol(0.4)}/><rect x="-1.2" y="-4.4" width="2.4" height="1.8" fill="#fff" ${ol(0.3)}/></g>`;
const scene9 = (bg = true) => {
  let louvres = "";
  for (let i = 0; i < 4; i++) louvres += `<path d="M46.5,${f(30 + i * 1.8)} H53.5" stroke="#8a6a20" stroke-width=".4"/>`;
  let rose = "";
  const cols = ["#e03048", "#ffd23f", "#4aa8ff", "#46d17a", "#e03048", "#ffd23f", "#4aa8ff", "#46d17a"];
  for (let k = 0; k < 8; k++) rose += `<path d="M0,0 L${f(4 * Math.cos((k * Math.PI) / 4))},${f(4 * Math.sin((k * Math.PI) / 4))} A4,4 0 0 1 ${f(4 * Math.cos(((k + 1) * Math.PI) / 4))},${f(4 * Math.sin(((k + 1) * Math.PI) / 4))}Z" fill="${cols[k]}" opacity=".9"/>`;
  const win = (x: number) =>
    `<path d="M${x - 3},78 V68 a3,3 0 0 1 6,0 V78Z" fill="${GOLD}" ${ol(0.7)}><animate attributeName="opacity" values="1;.75;1" dur="${(1.8 + (x % 3) * 0.3).toFixed(1)}s" ${loop}/></path>` +
    `<path d="M${x},65 V78 M${x - 3},72 H${x + 3}" stroke="#7a4a1a" stroke-width=".5"/><path d="M${x - 2.6},68.4 H${x - 0.4} V71.4 H${x - 2.6}Z" fill="#e03048" opacity=".7"/><path d="M${x + 0.4},68.4 H${x + 2.6} V71.4 H${x + 0.4}Z" fill="#4aa8ff" opacity=".7"/>`;
  const lamp = (x: number) =>
    `<rect x="${x - 0.5}" y="80" width="1" height="10" fill="#222"/><rect x="${x - 1.8}" y="76.5" width="3.6" height="4" rx=".8" fill="${GOLD}" ${ol(0.5)}/><circle cx="${x}" cy="78.5" r="7" fill="url(#glow)" opacity=".7"><animate attributeName="opacity" values=".5;.8;.5" dur="2.6s" ${loop}/></circle>`;
  return (
    (bg ? nightBg(91, true) + pineBg(8, 72, 1.3) + pineBg(93, 74, 1.2) + pineBg(19, 78, 0.8, "#0e3526") + pineBg(84, 78, 0.8, "#0e3526") +
    `<path d="M0,80 Q50,73 100,82 V100H0Z" fill="url(#gSnow)"/><path d="M43,100 Q47,90 50,82 Q53,90 57,100Z" fill="#e8f0fd"/><path d="M0,90 Q50,84 100,92" fill="none" stroke="#c0d2ee" stroke-width=".8"/>` : "") +
    `<ellipse cx="50" cy="85.5" rx="14" ry="3" fill="url(#glow)" opacity=".7"/>` +
    `<rect x="40" y="24" width="20" height="40" fill="url(#gStone)" ${ol(1)}/><rect x="40" y="24" width="20" height="40" fill="url(#stone)"/>` +
    `<polygon points="37,25 50,3 63,25" fill="url(#gSlate)" ${ol(1)}/><polygon points="37,25 50,3 63,25" fill="url(#shingle)"/><path d="M50,3 L50,-3 M47.4,-0.6 H52.6" stroke="${GOLD}" stroke-width="1.2" stroke-linecap="round"/>` +
    `<path d="M45.8,32 V30 a4.2,4.2 0 0 1 8.4,0 V37 H45.8Z" fill="${GOLD}" ${ol(0.7)}><animate attributeName="opacity" values="1;.7;1" dur="2.1s" ${loop}/></path>` + louvres +
    `<circle cx="50" cy="44" r="3.8" fill="#fff6d8" ${ol(0.8)}/><path d="M50,44 V41.6 M50,44 L52,45" stroke="${INK}" stroke-width=".6"/>` +
    `<rect x="24" y="58" width="52" height="26" fill="url(#gStone)" ${ol(1)}/><rect x="24" y="58" width="52" height="26" fill="url(#stone)"/>` +
    `<polygon points="19,60 50,48 81,60" fill="url(#gSlate)" ${ol(1)}/><polygon points="19,60 50,48 81,60" fill="url(#shingle)"/>` +
    `<path d="M19.6,59.6 L50,48.6 L80.4,59.6 Q70,56 62,56.4 Q50,53 38,56.4 Q30,56 19.6,59.6Z" fill="#fff"/>` +
    `<path d="M24,84 L24,66 L19,84Z M76,84 L76,66 L81,84Z" fill="url(#gStone)" ${ol(0.8)}/>` +
    `<g transform="translate(50,62.5)"><circle r="4.8" fill="#4a3a28" ${ol(0.7)}/>${rose}<circle r="4.4" fill="none" stroke="#4a3a28" stroke-width=".5"/><circle r="6.5" fill="url(#glow)" opacity=".5"><animate attributeName="opacity" values=".3;.6;.3" dur="3s" ${loop}/></circle></g>` +
    win(31) + win(69) +
    `<path d="M44,84 V75 a6,6 0 0 1 12,0 V84Z" fill="url(#gWood)" ${ol(0.9)}/><path d="M50,69 V84" stroke="#3a2210" stroke-width=".6"/><path d="M44.6,74 H49.6 M50.4,74 H55.4 M44.6,79 H49.6 M50.4,79 H55.4" stroke="#222" stroke-width=".7"/><g fill="#caa24a"><circle cx="47" cy="77" r=".5"/><circle cx="53" cy="77" r=".5"/><circle cx="47" cy="81" r=".5"/><circle cx="53" cy="81" r=".5"/></g>` +
    `<rect x="42" y="84" width="16" height="1.8" fill="url(#gStone)" ${ol(0.5)}/><rect x="40" y="85.8" width="20" height="1.8" fill="url(#gStone)" ${ol(0.5)}/>` +
    lamp(26) + lamp(74) +
    caroler(36, 94, "#c8102e", "#fff", 0) + caroler(42, 96, "#1d5fa8", "#c8102e", 0.4) + caroler(59, 96, "#2a8a4a", "#fff", 0.8) + caroler(65, 94, "#8a3aa8", "#ffd23f", 0.2) +
    (bg ? snowfall(92, 24) + vignette : "")
  );
};

// ---------- 10: Reindeer ----------
const antler = () =>
  `<g fill="none" stroke-linecap="round"><path d="M38,38 Q29,24 34,8 M33,26 Q26,25 21,16 M33.6,17 Q28,13 27,5 M36.4,30 Q41,23 46,21 M37.4,34 Q31,35 26,32" stroke="${INK}" stroke-width="3.8"/>` +
  `<path d="M38,38 Q29,24 34,8 M33,26 Q26,25 21,16 M33.6,17 Q28,13 27,5 M36.4,30 Q41,23 46,21 M37.4,34 Q31,35 26,32" stroke="#8a5a32" stroke-width="2.6"/>` +
  `<path d="M37,36 Q30,24 34.6,10 M32.6,25 Q26.4,24 22,17" stroke="#c49a68" stroke-width=".9"/></g><g fill="#fff"><circle cx="34" cy="7.6" r="1.4"/><circle cx="21" cy="15.6" r="1.2"/><circle cx="27" cy="4.6" r="1.2"/><circle cx="46" cy="20.6" r="1.2"/></g>`;
const scene10 = () =>
  nightBg(101) +
  `<path d="M0,26 Q25,8 50,24 T100,14 V44 Q75,56 50,40 T0,48Z" fill="#46d17a" opacity=".22"><animate attributeName="d" values="M0,26 Q25,8 50,24 T100,14 V44 Q75,56 50,40 T0,48Z;M0,20 Q25,34 50,16 T100,24 V50 Q75,38 50,52 T0,42Z;M0,26 Q25,8 50,24 T100,14 V44 Q75,56 50,40 T0,48Z" dur="9s" ${loop}/></path>` +
  `<path d="M0,38 Q30,22 60,36 T100,30 V52 Q70,60 40,50 T0,56Z" fill="#a46bff" opacity=".16"><animate attributeName="opacity" values=".1;.24;.1" dur="7s" ${loop}/></path>` +
  pineBg(10, 80, 1.5) + pineBg(92, 82, 1.6) + pineBg(24, 86, 0.9, "#0e3526") +
  `<path d="M0,88 Q50,80 100,90 V100H0Z" fill="url(#gSnow)"/>` +
  `<path d="M34,100 Q36,80 40,72 L60,72 Q64,80 66,100Z" fill="url(#gFur)" ${ol(1)}/><path d="M43,100 Q50,82 57,100Z" fill="#f4ece0" ${ol(0.7)}/>` +
  `<g fill="none" stroke="#7a4a22" stroke-width=".6" opacity=".7"><path d="M38,84 q1,4 -.4,8 M62,84 q-1,4 .4,8 M45,90 q1,4 0,8 M55,90 q-1,4 0,8"/></g>` +
  `<path d="M37,80 Q50,88 63,80 L63,85.4 Q50,93.4 37,85.4Z" fill="url(#gRed)" ${ol(0.9)}/>` +
  [42, 50, 58].map((x, i) => `<g><circle cx="${x}" cy="${88.4 + (i === 1 ? 2.6 : 0)}" r="2.3" fill="url(#gGold)" ${ol(0.6)}/><path d="M${x - 1.2},${89 + (i === 1 ? 2.6 : 0)} H${x + 1.2}" stroke="#7a4a00" stroke-width=".4"/><animateTransform attributeName="transform" type="rotate" values="-6 ${x} 86;6 ${x} 86;-6 ${x} 86" dur="${(1.6 + i * 0.3).toFixed(1)}s" ${loop}/></g>`).join("") +
  `<g fill="none" stroke="#7a4a22" stroke-width="1" stroke-linecap="round"><path d="M37,62 Q34,50 39,44 M63,62 Q66,50 61,44" opacity="0"/></g>` +
  `<g>${antler()}</g><g transform="translate(100,0) scale(-1,1)">${antler()}</g>` +
  `<path d="M33,42 Q22,38 18,49 Q25,54 34,50Z" fill="url(#gFur)" ${ol(0.9)}/><path d="M31.6,44 Q25,42 22.6,48 Q27,50.4 32,48Z" fill="#e8a0a0"/>` +
  `<path d="M67,42 Q78,38 82,49 Q75,54 66,50Z" fill="url(#gFur)" ${ol(0.9)}/><path d="M68.4,44 Q75,42 77.4,48 Q73,50.4 68,48Z" fill="#e8a0a0"/>` +
  `<path d="M35,38 Q50,32 65,38 Q71,54 59,72 Q50,78 41,72 Q29,54 35,38Z" fill="url(#gFur)" ${ol(1.1)}/>` +
  `<g stroke="#e8c090" stroke-width=".6" fill="none" opacity=".8"><path d="M46,36 q1,4 0,7 M50,35 q0,4 0,8 M54,36 q-1,4 0,7 M40,42 q2,3 2,6 M60,42 q-2,3 -2,6"/></g>` +
  `<ellipse cx="50" cy="67.5" rx="8.5" ry="7" fill="#f0e2cc" ${ol(0.8)}/>` +
  `<circle cx="50" cy="70" r="11" fill="url(#glowR)"><animate attributeName="r" values="8;13;8" dur="1.6s" ${loop}/></circle><circle cx="50" cy="70" r="4.2" fill="#e8202f" ${ol(0.8)}/><circle cx="48.6" cy="68.6" r="1.2" fill="#fff" opacity=".8"/>` +
  `<path d="M50,74.4 V76.4 M46.4,77.4 Q50,79.6 53.6,77.4" fill="none" stroke="#5a3a20" stroke-width=".8" stroke-linecap="round"/>` +
  `<g><ellipse cx="43" cy="52" rx="2.8" ry="2.3" fill="#2a1a10" ${ol(0.4)}/><circle cx="43.8" cy="51.2" r=".8" fill="#fff"/><ellipse cx="57" cy="52" rx="2.8" ry="2.3" fill="#2a1a10" ${ol(0.4)}/><circle cx="57.8" cy="51.2" r=".8" fill="#fff"/>` +
  `<path d="M39.6,50 Q43,47.4 46.4,50 M53.6,50 Q57,47.4 60.4,50" fill="none" stroke="${INK}" stroke-width=".7"/><path d="M39,46 Q43,43.6 46.6,46 M53.4,46 Q57,43.6 61,46" fill="none" stroke="#5a3a20" stroke-width="1.1" stroke-linecap="round"/></g>` +
  `<circle cx="46" cy="64" r=".5" fill="#8a6a44"/><circle cx="54" cy="64" r=".5" fill="#8a6a44"/><circle cx="44" cy="68" r=".4" fill="#8a6a44"/><circle cx="56" cy="68" r=".4" fill="#8a6a44"/>` +
  snowfall(103, 30) + spark(14, 16, 1.1) + spark(88, 40, 0.9) + vignette;

// ---------- 11: Candy canes ----------
const peppermint = (x: number, y: number, s: number) => {
  let w = "";
  for (let k = 0; k < 4; k++) w += `<path d="M0,0 L7,0 A7,7 0 0 1 4.95,4.95Z" fill="${RED}" transform="rotate(${k * 90})"/>`;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle r="7" fill="#fff" ${ol(0.8)}/>${w}<circle r="2" fill="#fff"/><path d="M-5,-3 Q-3,-6 0,-6.4" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/></g>`;
};
const caneShape = () => {
  const d = "M35,94 V40 A17,17 0 0 1 69,40";
  return (
    `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="15" transform="translate(1.6,2)" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="15.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#caneStripe)" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M38.8,92 V40 A13.2,13.2 0 0 1 52,26.8" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3.6"/>` +
    `<path d="M31.6,90 V40 A20.4,20.4 0 0 1 46,20.6" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>`
  );
};
const scene11 = () => {
  const r = rng(111);
  let sprinkle = "";
  const cs = ["#fff", GOLD, "#46d17a", "#4aa8ff"];
  for (let i = 0; i < 34; i++) sprinkle += `<rect x="${f(r() * 98)}" y="${f(r() * 98)}" width="2.2" height=".9" rx=".4" fill="${cs[i % 4]}" opacity=".75" transform="rotate(${f(r() * 180)} ${f(r() * 98)} ${f(r() * 98)})"/>`;
  return (
    `<rect width="100" height="100" fill="#8c1c2b"/><rect width="100" height="100" fill="url(#lat)"/>${sprinkle}` +
    peppermint(14, 16, 1.2) + peppermint(88, 20, 1) + peppermint(10, 86, 0.9) + peppermint(90, 84, 1.3) + peppermint(50, 8, 0.7) +
    `<g transform="rotate(-14 50 95)">${caneShape()}</g><g transform="translate(100,0) scale(-1,1) rotate(-14 50 95)">${caneShape()}</g>` +
    `<path d="M50,66 C30,52 26,76 44,78 C48,78 50,72 50,66Z" fill="url(#tartanG)" ${ol(1)}/><path d="M50,66 C70,52 74,76 56,78 C52,78 50,72 50,66Z" fill="url(#tartanG)" ${ol(1)}/>` +
    `<path d="M46,74 L38,94 L45,90 L48,95 L50,76Z" fill="#14612f" ${ol(0.9)}/><path d="M54,74 L62,94 L55,90 L52,95 L50,76Z" fill="#14612f" ${ol(0.9)}/>` +
    `<ellipse cx="50" cy="72" rx="5" ry="4.6" fill="url(#gRed)" ${ol(0.9)}/>` +
    `<g transform="translate(50,66) rotate(-30) scale(.2)">${leaf()}</g><g transform="translate(50,66) rotate(30) scale(.2)">${leaf()}</g>${berry(47, 68, 1.7)}${berry(52, 68.4, 1.7)}${berry(49.6, 64.6, 1.7)}` +
    snowfall(112, 14) + spark(24, 38, 1) + spark(78, 48, 1.1) + vignette
  );
};

// ---------- 12: Snowflake ----------
const flakeArm = (col: string, w = 1) => {
  let b = "";
  [10, 17, 24, 31].forEach((y, i) => {
    const L = [9, 8, 6.5, 4.5][i]!;
    const bx = L * 0.866;
    const by = L * 0.5;
    b += `<path d="M0,${-y} l${f(bx)},${f(-by)} M0,${-y} l${f(-bx)},${f(-by)}" stroke-width="${1.2 * w}"/><path d="M${f(bx * 0.55)},${f(-y - by * 0.55)} l0,-3 M${f(-bx * 0.55)},${f(-y - by * 0.55)} l0,-3" stroke-width="${0.8 * w}"/>`;
  });
  return `<g stroke="${col}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M0,0 V-38" stroke-width="${1.8 * w}"/>${b}<polygon points="0,-46 3.4,-41 0,-37 -3.4,-41" fill="${col}" stroke-width=".6"/><circle cy="-13" r="1.1" fill="${col}"/><circle cy="-27" r="1" fill="${col}"/></g>`;
};
const hexPts = (R: number) => Array.from({ length: 6 }, (_, i) => `${f(R * Math.cos((i * Math.PI) / 3))},${f(R * Math.sin((i * Math.PI) / 3))}`).join(" ");
const flakeFull = (col: string, w = 1) => {
  let s = "";
  for (let k = 0; k < 6; k++) s += `<g transform="rotate(${k * 60})">${flakeArm(col, w)}</g>`;
  return s + `<polygon points="${hexPts(7)}" fill="none" stroke="${col}" stroke-width="${1.2 * w}"/><polygon points="${hexPts(3.6)}" fill="${col}" opacity=".85"/>`;
};
const scene12 = () => {
  const r = rng(121);
  let mini = "";
  for (let i = 0; i < 7; i++) {
    const x = r() * 100;
    const y = r() * 100;
    mini += `<g transform="translate(${f(x)},${f(y)}) scale(${f(0.07 + r() * 0.07)})"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 ${f(40 + r() * 40)}" dur="${f(8 + r() * 6)}s" begin="-${f(r() * 8)}s" ${loop}/><g stroke="#cfe6ff">${flakeFull("#cfe6ff", 1.6)}</g></g>`;
  }
  return (
    `<rect width="100" height="100" fill="#0c2559"/><circle cx="50" cy="50" r="50" fill="url(#glowB)" opacity=".55"/>${bokeh(122, 12, ["#8fd0ff", "#fff", "#bfe3ff"])}${stars(123, 24, 100)}` +
    mini +
    `<g transform="translate(50,50) scale(.95)"><animateTransform attributeName="transform" type="rotate" additive="sum" from="0" to="360" dur="40s" ${loop}/>` +
    `<g opacity=".4" style="filter:none">${flakeFull("#7fb8ff", 3)}</g>${flakeFull("#f2f9ff")}` +
    `<g>${[0, 1, 2, 3, 4, 5].map((k) => `<polygon points="${hexPts(2.4)}" transform="rotate(${k * 60 + 30}) translate(14,0)" fill="#fff" opacity=".9"/>`).join("")}</g></g>` +
    spark(12, 14, 1.4) + spark(88, 18, 1.2) + spark(14, 86, 1) + spark(86, 84, 1.3) + vignette
  );
};

// ---------- 13: Bells ----------
const bellShape = () =>
  `<circle cy="-2.4" r="1.9" fill="none" stroke="${INK}" stroke-width=".9"/>` +
  `<path d="M-4,2 Q-5,10 -9,18 Q-13,22 -14,26 L14,26 Q13,22 9,18 Q5,10 4,2 Q0,0 -4,2Z" fill="url(#gGold)" ${ol(0.9)}/>` +
  `<path d="M-14.6,26 H14.6 Q15.6,28.2 14,29.2 H-14 Q-15.6,28.2 -14.6,26Z" fill="url(#gGold)" ${ol(0.8)}/>` +
  `<ellipse cy="29" rx="13" ry="1.4" fill="#6a3c00"/>` +
  `<path d="M-7.4,12 Q0,14.4 7.4,12 M-10.6,19 Q0,21.6 10.6,19" fill="none" stroke="#a56a00" stroke-width=".6"/>` +
  `<g fill="#a56a00"><polygon points="${star(-4.4, 16, 1.2, 0.5)}"/><polygon points="${star(0, 16.6, 1.2, 0.5)}"/><polygon points="${star(4.4, 16, 1.2, 0.5)}"/></g>` +
  `<path d="M-3.4,5 Q-4.6,11 -7.8,17" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".75"/><path d="M-11,23 Q-12,24.4 -12.4,25" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>` +
  `<path d="M0,29 V33" stroke="${INK}" stroke-width=".9"/><circle cy="34.4" r="2.5" fill="url(#gGold)" ${ol(0.7)}/>`;
const sprig = (x: number, y: number, a: number) => {
  let s = `<g transform="translate(${x},${y}) rotate(${a})">`;
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    s += `<path d="M0,${f(-t * 14)} l${f(-3 - t)},${f(-2.4 - t)} M0,${f(-t * 14)} l${f(3 + t)},${f(-2.4 - t)}" stroke="${i % 2 ? "#1f7a3d" : "#2a9a52"}" stroke-width=".9" stroke-linecap="round"/>`;
  }
  return s + `<path d="M0,0 V-16" stroke="#0e4724" stroke-width="1"/></g>`;
};
const scene13 = () =>
  warmBg(131, "#143f2c") + pineBg(10, 90, 1.5, "#0e3526") + pineBg(92, 92, 1.4, "#0e3526") +
  sprig(30, 20, -50) + sprig(70, 20, 50) + sprig(36, 22, -20) + sprig(64, 22, 20) +
  `<path d="M50,16 L34,24 M50,16 L66,30" stroke="#8a5a20" stroke-width=".9"/>` +
  `<g transform="translate(34,24) scale(1.3)"><g><animateTransform attributeName="transform" type="rotate" values="-14;14;-14" dur="2.2s" ${loop}/>${bellShape()}</g></g>` +
  `<g transform="translate(66,30) scale(1.1)"><g><animateTransform attributeName="transform" type="rotate" values="14;-14;14" dur="2.2s" ${loop}/>${bellShape()}</g></g>` +
  `<path d="M50,16 C34,2 28,22 46,22 C48,22 50,20 50,16Z" fill="url(#tartan)" ${ol(1)}/><path d="M50,16 C66,2 72,22 54,22 C52,22 50,20 50,16Z" fill="url(#tartan)" ${ol(1)}/>` +
  `<path d="M47,21 L41,38 L47,35 L50,39 L51,23Z" fill="#a50d25" ${ol(0.9)}/><path d="M53,21 L59,38 L53,35 L50,39 L49,23Z" fill="#b30e29" ${ol(0.9)}/>` +
  `<ellipse cx="50" cy="19" rx="4" ry="3.6" fill="url(#gRed)" ${ol(0.9)}/>` +
  `<g transform="translate(50,22) rotate(-50) scale(.2)">${leaf()}</g><g transform="translate(50,22) rotate(50) scale(.2)">${leaf()}</g>${berry(48, 24, 1.8)}${berry(52.4, 24.2, 1.8)}${berry(50.2, 21.2, 1.8)}` +
  snowfall(132, 24) + spark(14, 54, 1) + spark(86, 62, 1.1) + spark(50, 74, 0.9) + vignette;

// ---------- 14: Wise men ----------
const king = (x: number, y: number, s: number, robe: string, trim: string, beard: string, gift: number, hat: number) => {
  const giftSvg =
    gift === 0
      ? `<rect x="-5.4" y="13" width="10.8" height="6.4" rx=".8" fill="url(#gGold)" ${ol(0.6)}/><path d="M-5.4,13 Q0,8.4 5.4,13Z" fill="url(#gGold)" ${ol(0.6)}/><rect x="-1" y="13" width="2" height="2.6" fill="#7a4a00"/>`
      : gift === 1
        ? `<path d="M-4,13 H4 Q4,19 0,19.6 Q-4,19 -4,13Z" fill="url(#gGold)" ${ol(0.6)}/><path d="M-3,13 Q0,8 3,13" fill="none" stroke="#c98a10" stroke-width=".8"/><path d="M-3,13 L0,6.4 L3,13" stroke="#7a4a00" stroke-width=".4" fill="none"/><path d="M0,6 Q-3,2 0,-1 Q3,-4 0,-7" fill="none" stroke="#fff" stroke-width="1" opacity=".6"><animate attributeName="opacity" values=".7;.2;.7" dur="2s" ${loop}/></path>`
        : `<path d="M-2,9 H2 L2.6,11 Q6,13.6 4.6,17.6 Q2.6,20 0,20 Q-2.6,20 -4.6,17.6 Q-6,13.6 -2.6,11Z" fill="#c26a3a" ${ol(0.6)}/><rect x="-2.6" y="7.6" width="5.2" height="2" rx=".6" fill="url(#gGold)" ${ol(0.5)}/><path d="M-4.6,14 H4.6" stroke="${GOLD}" stroke-width=".7"/>`;
  const headgear =
    hat === 0
      ? `<path d="M-5.6,-11 L-5,-16.4 L-2.4,-13.4 L0,-17.6 L2.4,-13.4 L5,-16.4 L5.6,-11Z" fill="url(#gGold)" ${ol(0.6)}/><circle cx="0" cy="-15" r=".7" fill="#e03048"/>`
      : hat === 1
        ? `<path d="M-6,-10.4 Q-6.6,-17 0,-17.4 Q6.6,-17 6,-10.4 Q0,-12.6 -6,-10.4Z" fill="${trim}" ${ol(0.6)}/><path d="M-5,-12.6 Q0,-14.4 5,-12.6" stroke="#fff" stroke-width=".5" fill="none"/><circle cx="0" cy="-12.8" r="1" fill="#4aa8ff"/>`
        : `<path d="M-5,-10.6 L-3.6,-19.4 L0,-15.4 L3.6,-19.4 L5,-10.6Z" fill="url(#gGold)" ${ol(0.6)}/><circle cx="0" cy="-12.6" r=".8" fill="#46d17a"/>`;
  return (
    `<g transform="translate(${x},${y}) scale(${s})">` +
    `<ellipse cy="41" rx="14" ry="2.4" fill="#000" opacity=".3"/>` +
    `<path d="M-8,0 Q0,-4 8,0 L13,40 Q0,45 -13,40Z" fill="${robe}" ${ol(0.9)}/><path d="M-6,6 Q-9,22 -10,38 M6,6 Q9,22 10,38 M0,6 V42" stroke="#000" stroke-opacity=".22" stroke-width=".7" fill="none"/>` +
    `<path d="M-13,38.4 Q0,43.4 13,38.4 L13.4,41.6 Q0,46.6 -13.4,41.6Z" fill="${trim}" ${ol(0.5)}/><path d="M-8,0 Q0,3 8,0" stroke="${trim}" stroke-width="2" fill="none"/>` +
    `<path d="M-8,2 Q-12,14 -5.4,18 L-2.4,14 Q-6.6,10 -5.4,5Z" fill="${robe}" ${ol(0.7)}/><path d="M8,2 Q12,14 5.4,18 L2.4,14 Q6.6,10 5.4,5Z" fill="${robe}" ${ol(0.7)}/>` +
    giftSvg + `<circle cx="-4.4" cy="16.6" r="1.8" fill="url(#gSkin)" ${ol(0.5)}/><circle cx="4.4" cy="16.6" r="1.8" fill="url(#gSkin)" ${ol(0.5)}/>` +
    `<circle cy="-5.6" r="6" fill="url(#gSkin)" ${ol(0.8)}/><path d="M-5.8,-4 Q-6.4,4.6 0,6.4 Q6.4,4.6 5.8,-4 Q3,-1.4 0,-1.8 Q-3,-1.4 -5.8,-4Z" fill="${beard}" ${ol(0.6)}/>` +
    `<circle cx="-2.2" cy="-6.2" r=".6" fill="${INK}"/><circle cx="2.2" cy="-6.2" r=".6" fill="${INK}"/><path d="M0,-5.4 L-.6,-3.4 H.6" stroke="#c9906a" stroke-width=".5" fill="none"/>` + headgear + `</g>`
  );
};
const scene14 = () =>
  nightBg(141) + `<polygon points="50,18 28,92 72,92" fill="url(#beam)" opacity=".6"/>` +
  `<g transform="translate(50,14)"><circle r="14" fill="url(#glow)"><animate attributeName="r" values="11;17;11" dur="3s" ${loop}/></circle><polygon points="${star(0, 0, 18, 1.8, 4)}" fill="#fff6c8"/><polygon points="${star(0, 0, 8, 2, 4)}" transform="rotate(45)" fill="#ffe27a"/><circle r="1.6" fill="#fff"/></g>` +
  `<path d="M0,68 Q30,58 60,68 T100,62 V100H0Z" fill="#b88a4a"/>${camel(12, 66, 0.5, 0)}${camel(88, 62, 0.5, 0.6)}` +
  `<path d="M0,78 Q25,70 50,78 T100,74 V100H0Z" fill="url(#gDune)"/><path d="M0,90 Q30,84 60,90 T100,88 V100H0Z" fill="#8a5a24"/>` +
  `<path d="M6,80 Q20,76 34,80 M52,84 Q70,80 90,84 M10,94 Q30,90 50,94" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/>` +
  king(22, 44, 0.92, "#7a2a8a", GOLD, "#d8d8d8", 1, 0) + king(78, 44, 0.92, "#1f7a5a", GOLD, "#8a5a32", 2, 2) + king(50, 38, 1.05, "#1d4a9a", GOLD, "#3a2a20", 0, 1) +
  spark(12, 14, 1.1) + spark(90, 20, 1) + spark(30, 30, 0.8) + vignette;

// ---------- 15: Stocking ----------
const scene15 = () => {
  const nordic = [40, 46, 52, 58].map((x) => `<g transform="translate(${x},41.4)" stroke="#fff" stroke-width=".8" stroke-linecap="round"><path d="M0,-2.2 V2.2 M-2.2,0 H2.2 M-1.5,-1.5 L1.5,1.5 M-1.5,1.5 L1.5,-1.5"/></g>`).join("");
  let furDots = "";
  for (let i = 0; i < 9; i++) furDots += `<circle cx="${f(38.4 + i * 2.9)}" cy="${f(31 + (i % 2) * 2.4)}" r=".8" fill="#c0cce2"/>`;
  const stock = "M37,36 H63 V62 Q63,70 74,76 Q88,84 82,92 Q74,98 62,92 L56,88 Q40,80 37,64Z";
  const candle = (x: number) =>
    `<rect x="${x - 2}" y="2" width="4" height="10" fill="#fff3d6" ${ol(0.6)}/><circle cx="${x}" cy="-2" r="5" fill="url(#glow)" opacity=".8"><animate attributeName="r" values="4;6.4;4" dur="1.3s" ${loop}/></circle><path d="M${x},-1 Q${x + 1.8},2 ${x},4 Q${x - 1.8},2 ${x},-1Z" fill="#ff7b00"><animateTransform attributeName="transform" type="rotate" values="-5 ${x} 4;5 ${x} 4;-5 ${x} 4" dur=".9s" ${loop}/></path>`;
  return (
    `<rect width="100" height="100" fill="url(#bricks)"/><rect width="100" height="100" fill="#1a0a08" opacity=".38"/><circle cx="50" cy="104" r="62" fill="url(#glow)" opacity=".5"/>` +
    `<rect y="13" width="100" height="9" fill="url(#gWood)" ${ol(0.9)}/><rect y="22" width="100" height="3" fill="#4a2a12"/>` +
    `<path d="M0,12 Q25,22 50,12 T100,12" fill="none" stroke="#1f7a3d" stroke-width="3.4"/><path d="M0,12 Q25,22 50,12 T100,12" fill="none" stroke="#6fe09a" stroke-width=".8" stroke-dasharray="1.4 1.8"/>` +
    [12, 28, 72, 88].map((x, i) => berry(x, 14.6 + (i % 2) * 3, 1.8)).join("") +
    `<g transform="translate(0,6)">${candle(10)}${candle(90)}</g>` +
    `<circle cx="50" cy="24" r="2.4" fill="url(#gGold)" ${ol(0.6)}/><path d="M50,24 Q44,28 40,34 M50,24 Q56,28 60,34" stroke="${GOLD}" stroke-width=".9" fill="none"/>` +
    `<path d="M44,30 V20 a3,3 0 0 1 6,0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M44,30 V20 a3,3 0 0 1 6,0" fill="none" stroke="url(#caneStripeSm)" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="58" cy="25" r="4.4" fill="#ff8a1f" ${ol(0.7)}/><path d="M58,21 q2,-3 4,-1 q-2,3 -4,1Z" fill="#46d17a"/><circle cx="56.6" cy="23.6" r="1" fill="#fff" opacity=".5"/>` +
    `<path d="M52,28 V18" stroke="#c8a060" stroke-width="1.2"/><circle cx="52" cy="15.6" r="3.6" fill="#fff" ${ol(0.7)}/><path d="M52,15.6 m-2.4,0 a2.4,2.4 0 0 1 4.8,0 a1.2,1.2 0 0 1 -2.4,0 a1.2,1.2 0 0 0 -2.4,0Z" fill="${RED}"/>` +
    `<rect x="62" y="24" width="7" height="5" fill="#1d5fa8" ${ol(0.6)}/><rect x="64.8" y="24" width="1.4" height="5" fill="#fff"/><path d="M65.5,24 q-2.4,-3 -3,-1 q1,1.6 3,1Z M65.5,24 q2.4,-3 3,-1 q-1,1.6 -3,1Z" fill="#fff" ${ol(0.4)}/>` +
    `<path d="${stock}" fill="url(#gRed)" ${ol(1.2)}/><path d="${stock}" fill="url(#knit)"/>` +
    `<path d="M37,60 Q37,70 44,76 L52,72 Q42,68 41,60Z" fill="#1f7a3d" ${ol(0.7)}/><path d="M74,76 Q88,84 82,92 Q78,96 72,94 Q80,88 74,80Z" fill="#1f7a3d" ${ol(0.7)}/>` +
    `<path d="M37,38 H63 M37,45 H63" stroke="#fff" stroke-opacity=".6" stroke-width=".7"/>` + nordic +
    `<path d="M39,52 Q40,62 44,68 M44,52 Q45,64 49,70" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".6" stroke-dasharray="1 1.2"/>` +
    `<rect x="34" y="26" width="32" height="10" rx="4.4" fill="#fff" ${ol(1)}/>` + furDots +
    `<path d="M60,48 Q61,56 61,60" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" fill="none"/>` +
    snowfall(151, 0) + spark(16, 56, 1.1) + spark(84, 60, 1) + spark(22, 84, 0.8) + vignette
  );
};

// ---------- 16: Robin ----------
const robin = () => {
  const r = rng(161);
  let feathers = "";
  for (let i = 0; i < 34; i++) {
    const a = r() * Math.PI * 2;
    const rr = Math.sqrt(r()) * 11;
    feathers += `<path d="M${f(4 + rr * Math.cos(a))},${f(6 + rr * Math.sin(a))} q1.4,1.8 2.8,0" fill="none" stroke="#a82a18" stroke-width=".5" opacity=".7"/>`;
  }
  let wingF = "";
  for (let i = 0; i < 6; i++) wingF += `<path d="M${-12 + i * 3},${-3 + i * 0.4} q3,7 6,9" fill="none" stroke="#4a3220" stroke-width=".6"/>`;
  return (
    `<path d="M-12,8 L-34,24 L-30,28 L-26,24 L-24,29 L-10,16Z" fill="#6b4a32" ${ol(0.9)}/><path d="M-20,16 L-30,26 M-16,14 L-24,26" stroke="#4a3220" stroke-width=".5"/>` +
    `<path d="M0,16 V24 M6,16 V24" stroke="#7a5a4a" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M-2,24 q-2,2 -1,3.4 M0,24 q0,3 1.4,3.6 M6,24 q-2,2 -1,3.4 M8,24 q0,3 1.4,3.6" stroke="#7a5a4a" stroke-width="1" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="0" cy="4" rx="17" ry="14.4" fill="#8a5a3b" ${ol(1.1)}/>` +
    `<path d="M-2,-6 Q16,-12 18,6 Q16,22 2,20.6 Q-10,16 -8,4 Q-8,-2 -2,-6Z" fill="#e05a30"/><path d="M-2,-6 Q16,-12 18,6 Q16,22 2,20.6 Q-10,16 -8,4 Q-8,-2 -2,-6Z" fill="url(#glowR)" opacity=".25"/>` + feathers +
    `<path d="M-6,14 Q4,23 14,15 Q10,24 0,23 Q-6,21 -6,14Z" fill="#f4eee6"/>` +
    `<path d="M-2,-6 Q-8,-2 -8,4 Q-9,14 -6,16" fill="none" stroke="#9aa8b8" stroke-width="1.6" stroke-linecap="round"/><path d="M8,-21 Q2,-18 2,-14" fill="none" stroke="#9aa8b8" stroke-width="1.4" stroke-linecap="round"/>` +
    `<path d="M-14,-4 Q-6,-10 8,-2 Q0,8 -15,6Z" fill="#6b4a32" ${ol(0.8)}/>` + wingF +
    `<circle cx="8" cy="-12" r="9.4" fill="#8a5a3b" ${ol(1.1)}/><path d="M8,-21 Q19,-19 19.6,-9 Q16.6,-1.6 10,-2.6 Q2,-5.6 2,-14Z" fill="#e8502a"/>` +
    `<circle cx="12.4" cy="-13.4" r="2.1" fill="${INK}"/><circle cx="13" cy="-14" r=".7" fill="#fff"/>` +
    `<path d="M19,-12.4 L28,-10 L19,-8.6Z" fill="#3a2a1a" ${ol(0.6)}/><path d="M19,-10.4 L25,-10" stroke="#8a6a50" stroke-width=".4"/>` +
    `<path d="M4,-20 q3,-2 6,-1" fill="none" stroke="#6b4a32" stroke-width=".8"/>`
  );
};
const scene16 = () => {
  const lf = (x: number, y: number, a: number, s: number) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${leaf()}</g>`;
  return (
    `<rect width="100" height="100" fill="url(#sky)"/>${bokeh(165, 12, ["#8fd0ff", "#fff", "#ffd23f"])}${stars(166, 14, 40)}` +
    pineBg(10, 66, 1.3, "#0e3526") + pineBg(92, 64, 1.5, "#0e3526") +
    `<path d="M0,74 Q30,66 60,72 T100,66 V100H0Z" fill="url(#gSnow)"/>` +
    `<path d="M-2,90 Q30,80 60,84 T102,72" fill="none" stroke="#3a2412" stroke-width="5" stroke-linecap="round"/><path d="M-2,88 Q30,78 60,82 T102,70" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M20,86 q4,-8 10,-10 M70,80 q6,-8 14,-8" stroke="#3a2412" stroke-width="1.6" fill="none"/>` +
    lf(14, 88, -70, 0.5) + lf(24, 86, 20, 0.5) + lf(34, 84, -40, 0.45) + lf(70, 82, -60, 0.5) + lf(82, 78, 30, 0.5) + lf(92, 72, -20, 0.45) +
    berry(26, 82, 2.2) + berry(30, 84, 2.2) + berry(28, 79.6, 2.2) + berry(78, 78, 2.2) + berry(82, 74, 2.2) + berry(75, 74.6, 2.2) +
    `<g transform="translate(46,52) scale(1.3)">${robin()}</g>` +
    `<path d="M16,78 q3,-2 6,0 M64,74 q3,-2 6,0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
    snowfall(167, 30) + spark(14, 20, 1) + spark(84, 30, 0.9) + vignette
  );
};

// ---------- 17: Gingerbread ----------
const gumdrop = (x: number, y: number, r: number, c: string) =>
  `<g><path d="M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}Z" fill="${c}" ${ol(0.5)}/><circle cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.5)}" r="${f(r * 0.25)}" fill="#fff" opacity=".7"/></g>`;
const gingerMan = () => {
  const brown = "#c07a3e";
  const limb = (d: string) => `<path d="${d}" stroke="${INK}" stroke-width="8.4" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${brown}" stroke-width="6.4" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#d89a56" stroke-width="2" stroke-linecap="round" fill="none" transform="translate(-.6,-.6)" opacity=".7"/>`;
  const r = rng(171);
  let specks = "";
  for (let i = 0; i < 20; i++) specks += `<circle cx="${f(22 + r() * 16)}" cy="${f(42 + r() * 24)}" r=".4" fill="#8a4f22"/>`;
  return (
    limb("M26,66 L20,84") + limb("M34,66 L40,84") + limb("M23,44 L10,53") +
    `<g><animateTransform attributeName="transform" type="rotate" values="-8 37 44;10 37 44;-8 37 44" dur="1.6s" ${loop}/>${limb("M37,44 L52,34")}` +
    `<path d="M49,32 l3,2 l-1,3.6 M52.4,34 l3.2,0" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/></g>` +
    `<rect x="21" y="40" width="18" height="28" rx="7" fill="${brown}" ${ol(1.1)}/><rect x="23" y="42" width="14" height="24" rx="5" fill="none" stroke="#d89a56" stroke-width="1.4" opacity=".6"/>` + specks +
    `<circle cx="30" cy="32" r="10" fill="${brown}" ${ol(1.1)}/><circle cx="30" cy="32" r="8" fill="none" stroke="#d89a56" stroke-width="1.2" opacity=".6"/>` +
    `<path d="M8,55 q2,-1.6 3,0 q2,1.6 3,0 M17,86 q2,-1.6 4,0 M37,86 q2,-1.6 4,0 M52,36 l2,-1" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>` +
    `<path d="M10,54 q1.6,-1.8 3,0 q1.6,1.8 3,0 M18,81.6 q1.8,-2 3.6,0 q1.8,2 3.6,0 M36,81.6 q1.8,-2 3.6,0 q1.8,2 3.6,0" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
    `<circle cx="26.4" cy="30" r="1.5" fill="${INK}"/><circle cx="33.6" cy="30" r="1.5" fill="${INK}"/><circle cx="26.9" cy="29.5" r=".5" fill="#fff"/><circle cx="34.1" cy="29.5" r=".5" fill="#fff"/>` +
    `<circle cx="23.6" cy="34" r="1.8" fill="#ff8aa0" opacity=".8"/><circle cx="36.4" cy="34" r="1.8" fill="#ff8aa0" opacity=".8"/><path d="M26,35 Q30,39.4 34,35" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>` +
    `<path d="M25.4,27 Q26.6,25.8 28,26.4 M32,26.4 Q33.4,25.8 34.6,27" fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round"/>` +
    `<path d="M30,41 L24,38.6 L24,44 Z M30,41 L36,38.6 L36,44Z" fill="url(#gRed)" ${ol(0.7)}/><circle cx="30" cy="41" r="1.6" fill="#a50d25" ${ol(0.5)}/>` +
    gumdrop(30, 52, 2.6, "#e03048") + gumdrop(30, 58, 2.6, "#46d17a") + gumdrop(30, 64, 2.6, "#4aa8ff") +
    `<path d="M21,46 q2,2 4,0 q2,2 4,0 q2,2 4,0 q2,2 4,0" stroke="#fff" stroke-width="1" fill="none" opacity=".9"/>`
  );
};
const scene17 = () => {
  let tiles = "";
  const cs = ["#e03048", "#46d17a", "#fff", "#ffd23f"];
  for (let row = 0; row < 4; row++) for (let i = 0; i < 7 - row; i++) tiles += `<ellipse cx="${f(57 + row * 3 + i * 6 + (row % 2) * 1.6)}" cy="${f(57 - row * 4.4)}" rx="3.2" ry="2.3" fill="${cs[(i + row) % 4]}" ${ol(0.5)}/>`;
  const lolly = (x: number, y: number, c: string) =>
    `<rect x="${x - 0.6}" y="${y}" width="1.2" height="12" fill="#fff" ${ol(0.4)}/><circle cx="${x}" cy="${y - 1}" r="5" fill="#fff" ${ol(0.7)}/><path d="M${x},${y - 1} m0,-3.6 a3.6,3.6 0 1 1 -3.4,2.4 a2,2 0 1 1 2,-2" fill="none" stroke="${c}" stroke-width="1.3"/>`;
  return (
    nightBg(171, true) + pineBg(92, 74, 0.9) + pineBg(46, 78, 0.6, "#0e3526") +
    `<path d="M0,80 Q50,72 100,82 V100H0Z" fill="url(#gSnow)"/><path d="M0,90 Q50,84 100,92" fill="none" stroke="#c0d2ee" stroke-width=".8"/>` +
    lolly(10, 66, "#e03048") + lolly(16, 70, "#4aa8ff") +
    `<circle cx="75" cy="72" r="24" fill="url(#glow)" opacity=".4"/>` +
    `<rect x="58" y="56" width="34" height="28" fill="#b0703a" ${ol(1.1)}/><rect x="60" y="58" width="30" height="24" fill="none" stroke="#d89a56" stroke-width=".8" opacity=".6"/>` +
    `<polygon points="53,58 75,36 97,58" fill="#8a4b2a" ${ol(1.1)}/>` + tiles +
    `<path d="M53,58.6 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0 q2.2,3 4.4,0" fill="#fff" stroke="#fff" stroke-width="1.4"/>` +
    `<rect x="82" y="38" width="5" height="12" fill="#fff" ${ol(0.7)}/><path d="M82,41 H87 M82,45 H87" stroke="${RED}" stroke-width="1.6"/><path d="M82,38 h5" stroke="#fff" stroke-width="2.4"/>` +
    `<path d="M70,84 V72 a5,5 0 0 1 10,0 V84Z" fill="url(#gWood)" ${ol(0.9)}/><path d="M72,84 V72 a3,3 0 0 1 6,0 V84" fill="none" stroke="#3a2210" stroke-width=".5"/><circle cx="78" cy="78" r="1" fill="#e03048"/>` +
    `<rect x="61" y="62" width="7" height="7" fill="${GOLD}" ${ol(0.7)}><animate attributeName="opacity" values="1;.75;1" dur="2.4s" ${loop}/></rect><path d="M64.5,62 V69 M61,65.5 H68" stroke="#fff" stroke-width=".8"/>` +
    `<rect x="85" y="64" width="5" height="6" fill="${GOLD}" ${ol(0.6)}/>` +
    `<path d="M58,57 V84 M92,57 V84" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 1.6"/>` +
    [60, 65, 84, 89].map((x, i) => gumdrop(x, 86.6, 2.2, ["#e03048", "#46d17a", "#ffd23f", "#4aa8ff"][i]!)).join("") +
    `<g transform="translate(62,82)"><path d="M0,0 V-7 a2.2,2.2 0 0 1 4.4,0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M0,0 V-7 a2.2,2.2 0 0 1 4.4,0" fill="none" stroke="url(#caneStripeSm)" stroke-width="1.4" stroke-linecap="round"/></g>` +
    `<ellipse cx="30" cy="87" rx="14" ry="2.4" fill="#a9bedc" opacity=".7"/>` + gingerMan() +
    snowfall(172, 24) + spark(12, 16, 1) + vignette
  );
};

// ---------- 18: Sheep ----------
// A scalloped outline: bumps bulge outward around an ellipse.
const fleece = (cx: number, cy: number, rx: number, ry: number, n: number, bulge = 0.62) => {
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  let d = `M${f(pts[0]![0])},${f(pts[0]![1])}`;
  for (let i = 1; i <= n; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i % n]!;
    const rad = Math.hypot(x1 - x0, y1 - y0) * bulge;
    d += ` A${f(rad)},${f(rad)} 0 0 1 ${f(x1)},${f(y1)}`;
  }
  return d + "Z";
};
const curls = (seed: number, cx: number, cy: number, rx: number, ry: number, n: number) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const rr = Math.sqrt(r()) * 0.8;
    const x = cx + Math.cos(a) * rx * rr;
    const y = cy + Math.sin(a) * ry * rr;
    s += `<path d="M${f(x - 1.6)},${f(y + 0.4)} a1.7,1.7 0 1 1 ${f(2.4)},${f(1.2)}" fill="none" stroke="#a89e86" stroke-opacity=".6" stroke-width=".5" stroke-linecap="round"/>`;
  }
  return s;
};
const leg = (x: number, y: number, len: number, bend: number, far: boolean) => {
  const c = far ? "#141414" : "#262626";
  const d = `M${x},${y} L${f(x + bend)},${f(y + len * 0.55)} L${x},${y + len}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${f(x - 1.6)},${y + len + 0.4} h3.4 l-.6,-1.6 h-2.2Z" fill="#0a0a0a" ${ol(0.4)}/>`;
};
// Black-faced sheep in profile, facing right; origin at the middle of the body.
const sheepHead = (lift: number) =>
  `<g transform="translate(17,-6) rotate(${lift})">` +
  `<path d="M-2,-2 C2,-6 8,-5 11,0 C13.6,4 14,8.4 11.4,10.4 C9,12 5.6,11 3.6,8.4 C1.4,5.6 -2.6,2.6 -2,-2Z" fill="#2c2a2a" ${ol(0.9)}/>` +
  `<path d="M3,-2.4 C6,-3.6 9,-2 10.6,1" fill="none" stroke="#5a5656" stroke-width=".9" stroke-linecap="round"/>` +
  `<path d="M1.6,.6 C-2.4,1 -6.4,3.6 -7.2,6.4 C-4.4,6.4 -1.2,4.6 1.8,2.8Z" fill="#2c2a2a" ${ol(0.7)}/><path d="M.6,1.8 C-2.6,2.6 -4.8,4.2 -5.6,5.4" stroke="#8a6a6a" stroke-width=".7" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="5.4" cy="2" rx="1.5" ry="1.1" fill="#e8d08a"/><rect x="4.4" y="1.6" width="2" height=".8" rx=".3" fill="#111"/><circle cx="5" cy="1.5" r=".35" fill="#fff"/>` +
  `<path d="M11.6,6.6 q.6,.8 0,1.4" stroke="#111" stroke-width=".7" fill="none" stroke-linecap="round"/><path d="M9.4,9.8 q1.2,.6 2.2,0" stroke="#111" stroke-width=".55" fill="none" stroke-linecap="round"/>` +
  `<path d="${fleece(1.4, -2.6, 4, 2.6, 6, 0.7)}" fill="url(#gWool)" ${ol(0.6)}/></g>`;
const sheep = (seed: number, lift: number) =>
  leg(-11, 6, 16, -1.6, true) + leg(9, 6, 16, 1.4, true) +
  `<path d="${fleece(-21, -3, 3.2, 4.4, 6, 0.7)}" fill="url(#gWool)" ${ol(0.7)}/>` +
  `<path d="${fleece(0, 0, 21, 12.5, 15)}" fill="url(#gWool)" ${ol(1.1)}/>` +
  curls(seed, 0, 0, 20, 12, 22) +
  `<path d="M-14,8 Q0,13 14,8" fill="none" stroke="#a89e86" stroke-width="1.6" opacity=".5"/>` +
  leg(-14, 9, 13, -1.4, false) + leg(12, 9, 13, 1.6, false) +
  `<path d="${fleece(14, -5, 6.4, 7.4, 7, 0.7)}" fill="url(#gWool)" ${ol(0.9)}/>` +
  sheepHead(lift);
const scene18 = () =>
  nightBg(181) + `<polygon points="80,12 60,90 100,90" fill="url(#beam)" opacity=".5"/>` +
  `<g transform="translate(80,12)"><circle r="10" fill="url(#glow)"><animate attributeName="r" values="8;12;8" dur="3s" ${loop}/></circle><polygon points="${star(0, 0, 14, 1.6, 4)}" fill="#fff6c8"/><polygon points="${star(0, 0, 6, 1.8, 4)}" transform="rotate(45)" fill="#ffe27a"/><circle r="1.3" fill="#fff"/></g>` +
  `<path d="M0,64 Q25,54 50,62 T100,58 V100H0Z" fill="#14502e"/>` +
  `<g transform="translate(92,59.6) scale(.18)">${sheep(185, 36)}</g>` +
  `<path d="M0,78 Q30,70 60,78 T100,74 V100H0Z" fill="#1f7a3d"/><path d="M0,90 Q50,82 100,92 V100H0Z" fill="#2a9a52"/>` +
  `<g stroke="#0e4724" stroke-width=".7" fill="none"><path d="M8,92 l-1,-5 l2,4 l1,-5 l1,5 M90,90 l-1,-5 l2,4 l1,-5 l1,5 M52,97 l-1,-4 l2,3 l1,-4 l1,4"/></g>` +
  `<g fill="#fff"><circle cx="14" cy="90" r="1"/><circle cx="20" cy="95" r="1"/><circle cx="94" cy="95" r="1"/></g><g fill="#ffd23f"><circle cx="14" cy="90" r=".4"/><circle cx="20" cy="95" r=".4"/><circle cx="94" cy="95" r=".4"/></g>` +
  `<ellipse cx="44" cy="93" rx="22" ry="2.4" fill="#000" opacity=".25"/><ellipse cx="79" cy="94" rx="11" ry="1.6" fill="#000" opacity=".25"/>` +
  `<g transform="translate(42,70) scale(1.02)">${sheep(182, 22)}</g>` +
  `<g transform="translate(83,81.6) scale(-.58,.58)"><g><animateTransform attributeName="transform" type="rotate" values="0 17 -6;-4 17 -6;0 17 -6" dur="3s" ${loop}/>${sheep(183, -14)}</g></g>` +
  `<path d="M8,98 L10,58 Q10,50 18,52 Q22,54 20,58" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M8,98 L10,58 Q10,50 18,52 Q22,54 20,58" fill="none" stroke="#8a5a2a" stroke-width="2" stroke-linecap="round"/>` +
  `<g transform="translate(20,58)"><g><animateTransform attributeName="transform" type="rotate" values="-5;5;-5" dur="3.4s" ${loop}/><path d="M0,0 V4" stroke="${INK}" stroke-width=".6"/>` +
  `<circle cy="8" r="9" fill="url(#glow)" opacity=".8"><animate attributeName="opacity" values=".5;.9;.5" dur="2.2s" ${loop}/></circle><path d="M-2,5 Q0,2.6 2,5" fill="none" stroke="${INK}" stroke-width=".7"/><rect x="-2.2" y="5" width="4.4" height="5.6" rx=".6" fill="#555" ${ol(0.5)}/><rect x="-1.5" y="5.7" width="3" height="4.2" fill="${GOLD}"/><path d="M0,9.6 q-.8,-1.4 0,-2.6 q.8,1.2 0,2.6Z" fill="#ff7b00"/></g></g>` +
  spark(14, 18, 1) + spark(40, 30, 0.8) + vignette;

// ---------- 19: Wreath ----------
const scene19 = () => {
  const r = rng(191);
  let boughs = "";
  const gs = ["#14612f", "#1f7a3d", "#2a9a52", "#0e4724"];
  const N = 46;
  for (let i = 0; i < N; i++) {
    const a = (i * 2 * Math.PI) / N;
    const px = 50 + Math.cos(a) * (27 + (r() - 0.5) * 3);
    const py = 46 + Math.sin(a) * (27 + (r() - 0.5) * 3);
    const deg = (a * 180) / Math.PI + 90 + (i % 2 ? 24 : -24);
    let needles = "";
    for (let k = -3; k <= 3; k++) needles += `<path d="M0,0 L${f(k * 1.6)},-9.5" stroke="${gs[(i + k + 8) % 4]}" stroke-width="1.1" stroke-linecap="round"/>`;
    boughs += `<g transform="translate(${f(px)},${f(py)}) rotate(${f(deg)})">${needles}</g>`;
  }
  let snow = "";
  for (let i = 0; i < 16; i++) {
    const a = Math.PI + r() * Math.PI;
    snow += `<ellipse cx="${f(50 + Math.cos(a) * 27)}" cy="${f(46 + Math.sin(a) * 27 - 1)}" rx="${f(1.2 + r() * 1.6)}" ry=".9" fill="#fff" opacity=".95"/>`;
  }
  const cone = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    let sc = "";
    for (let i = 0; i < 3; i++) sc += `<path d="M${-5 + i * 3.4},-3 q1.6,4 3.2,0 M${-3.4 + i * 3.4},0.4 q1.6,4 3.2,0" fill="none" stroke="#3a2210" stroke-width=".6"/>`;
    return `<g transform="translate(${f(50 + Math.cos(a) * 27)},${f(46 + Math.sin(a) * 27)}) rotate(${deg + 90})"><ellipse rx="7" ry="3.8" fill="#8a5a32" ${ol(0.8)}/>${sc}<path d="M-5,-2 Q0,-3.6 5,-2" stroke="#c49a68" stroke-width=".6" fill="none"/></g>`;
  };
  const orn = (deg: number, c: string) => {
    const a = (deg * Math.PI) / 180;
    const x = 50 + Math.cos(a) * 27;
    const y = 46 + Math.sin(a) * 27;
    return `<g><rect x="${f(x - 0.8)}" y="${f(y - 4.4)}" width="1.6" height="1.4" fill="${GOLD}"/><circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="${c}" ${ol(0.6)}/><circle cx="${f(x - 0.9)}" cy="${f(y - 0.9)}" r=".8" fill="#fff" opacity=".85"/></g>`;
  };
  const lf = (deg: number, s: number) => {
    const a = (deg * Math.PI) / 180;
    return `<g transform="translate(${f(50 + Math.cos(a) * 27)},${f(46 + Math.sin(a) * 27)}) rotate(${deg + 90}) scale(${s})">${leaf()}</g>`;
  };
  const bc = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    const x = 50 + Math.cos(a) * 27;
    const y = 46 + Math.sin(a) * 27;
    return berry(x - 2, y, 1.8) + berry(x + 2, y, 1.8) + berry(x, y - 2.6, 1.8);
  };
  let lights = "";
  for (let i = 0; i < 20; i++) {
    const a = (i * 2 * Math.PI) / 20 + 0.1;
    const c = [RED, GOLD, "#4aa8ff", "#46d17a"][i % 4]!;
    lights += `<circle cx="${f(50 + Math.cos(a) * 20)}" cy="${f(46 + Math.sin(a) * 20)}" r="2.8" fill="${c}" opacity=".3"><animate attributeName="opacity" values=".1;.45;.1" dur="${(1.4 + (i % 3) * 0.4).toFixed(1)}s" begin="-${(i * 0.3).toFixed(1)}s" ${loop}/></circle><circle cx="${f(50 + Math.cos(a) * 20)}" cy="${f(46 + Math.sin(a) * 20)}" r=".9" fill="${c}"><animate attributeName="opacity" values="1;.4;1" dur="${(1.4 + (i % 3) * 0.4).toFixed(1)}s" begin="-${(i * 0.3).toFixed(1)}s" ${loop}/></circle>`;
  }
  return (
    `<rect width="100" height="100" fill="#4a2e1a"/><rect width="100" height="100" fill="url(#gWood)" opacity=".5"/>` +
    `<g stroke="#2a180a" stroke-width=".9" opacity=".8"><path d="M25,0 V100 M50,0 V100 M75,0 V100"/></g>` +
    `<g stroke="#2a180a" stroke-width=".4" fill="none" opacity=".6"><path d="M8,6 Q10,30 8,60 M36,10 Q34,40 37,80 M62,4 Q64,34 61,70 M88,12 Q90,50 87,90"/></g>` +
    `<rect x="8" y="6" width="84" height="88" rx="2" fill="none" stroke="#2a180a" stroke-width="1.2" opacity=".7"/>` +
    `<circle cx="50" cy="46" r="27" fill="none" stroke="#0a2a14" stroke-width="12"/>` + boughs +
    lights + lf(200, 0.3) + lf(-20, 0.3) + lf(120, 0.3) + lf(60, 0.3) + cone(30) + cone(120) + cone(210) + cone(300) +
    bc(250) + bc(340) + bc(160) + bc(75) + orn(0, RED) + orn(90, GOLD) + orn(180, "#4aa8ff") + orn(270, "#c14df0") + snow +
    `<path d="M50,76 C28,60 20,86 42,90 C48,91 50,82 50,76Z" fill="url(#tartan)" ${ol(1.1)}/><path d="M50,76 C72,60 80,86 58,90 C52,91 50,82 50,76Z" fill="url(#tartan)" ${ol(1.1)}/>` +
    `<path d="M46,86 L38,99 L45,96 L48,100 L50,88Z" fill="#a50d25" ${ol(0.9)}/><path d="M54,86 L62,99 L55,96 L52,100 L50,88Z" fill="#b30e29" ${ol(0.9)}/>` +
    `<ellipse cx="50" cy="83" rx="5" ry="4.6" fill="url(#gRed)" ${ol(0.9)}/>` +
    snowfall(192, 16) + spark(14, 20, 1) + spark(88, 14, 1.1) + spark(92, 80, 0.9) + vignette
  );
};

// ---------- 20: Christmas pudding ----------
const flame = (x: number, y: number, d: number, s = 1) =>
  `<g transform="translate(${x},${y}) scale(${s})"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -.8;0 0" dur="0.8s" begin="-${d}s" ${loop}/>` +
  `<path d="M0,0 Q-4,-7 0,-14 Q4,-7 0,0Z" fill="#4a7aff" opacity=".75"><animateTransform attributeName="transform" type="scale" values="1 1;.85 1.15;1 1" dur=".7s" begin="-${d}s" ${loop}/></path>` +
  `<path d="M0,0 Q-2.6,-5 0,-10 Q2.6,-5 0,0Z" fill="#9ac0ff" opacity=".85"/><path d="M0,-9 Q-1,-11.6 0,-13.4 Q1,-11.6 0,-9Z" fill="#ffc860" opacity=".9"/></g>`;
const scene20 = () => {
  const r = rng(201);
  let fruit = "";
  const fc = ["#8a4a2a", "#c8a060", "#5a1a2a", "#1a0804", "#a86a3a"];
  for (let i = 0; i < 46; i++) {
    const x = 22 + r() * 56;
    const y = 44 + r() * 32;
    const dx = (x - 50) / 30;
    const dy = (y - 76) / 36;
    if (dx * dx + dy * dy > 0.92 || y < 46) continue;
    fruit += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(0.8 + r() * 1.2)}" ry="${f(0.6 + r())}" fill="${fc[i % 5]}" opacity=".85"/>`;
  }
  const candle = (x: number) =>
    `<rect x="${x - 2.4}" y="30" width="4.8" height="22" fill="#fff3d6" ${ol(0.6)}/><circle cx="${x}" cy="24" r="8" fill="url(#glow)"><animate attributeName="r" values="6;9;6" dur="1.5s" ${loop}/></circle><path d="M${x},21 Q${x + 2.2},26 ${x},29 Q${x - 2.2},26 ${x},21Z" fill="#ff7b00"><animateTransform attributeName="transform" type="rotate" values="-5 ${x} 29;5 ${x} 29;-5 ${x} 29" dur=".9s" ${loop}/></path>`;
  return (
    `<rect width="100" height="100" fill="#4a1018"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(202, 12, ["#ffd23f", "#ff9d5a", "#fff"])}` +
    candle(10) + candle(90) + `<path d="M4,52 Q10,44 16,52 M84,52 Q90,44 96,52" stroke="#1f7a3d" stroke-width="2" fill="none"/>` +
    `<rect y="70" width="100" height="30" fill="url(#gingham)"/><rect y="70" width="100" height="30" fill="#000" opacity=".25"/>` +
    `<ellipse cx="50" cy="82" rx="44" ry="9" fill="#000" opacity=".3"/>` +
    `<ellipse cx="50" cy="78" rx="42" ry="9.4" fill="#fff" ${ol(1)}/><ellipse cx="50" cy="78" rx="42" ry="9.4" fill="none" stroke="url(#gGold)" stroke-width="1.6"/><ellipse cx="50" cy="77" rx="34" ry="6.6" fill="none" stroke="#dbe6f7" stroke-width=".8"/>` +
    `<path d="M20,76 Q20,40 50,40 Q80,40 80,76 Q50,82 20,76Z" fill="#4a2410" ${ol(1.2)}/><path d="M20,76 Q20,40 50,40 Q80,40 80,76 Q50,82 20,76Z" fill="url(#vig)" opacity=".7"/>` + fruit +
    `<path d="M26,66 Q24,52 34,46" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M26,58 Q30,44 50,42 Q70,44 74,58 Q70,60 68,54 Q66,66 62,56 Q58,70 54,57 Q50,66 46,57 Q42,72 38,56 Q34,64 32,55 Q28,62 26,58Z" fill="#fff" ${ol(1)}/>` +
    `<path d="M34,50 Q40,46 48,46" fill="none" stroke="#dbe6f7" stroke-width="1.2" stroke-linecap="round"/>` +
    flame(36, 50, 0, 0.9) + flame(43, 46, 0.3, 1.1) + flame(57, 46, 0.5, 1.1) + flame(64, 50, 0.2, 0.9) + flame(50, 44, 0.7, 1.2) +
    `<g transform="translate(50,45) rotate(-40) scale(.34)">${leaf()}</g><g transform="translate(50,45) rotate(40) scale(.34)">${leaf()}</g><g transform="translate(50,45) rotate(0) scale(.3)">${leaf("url(#gGreen)")}</g>${berry(47.4, 47, 2.3)}${berry(52.6, 47, 2.3)}${berry(50, 43.6, 2.3)}` +
    `<g transform="translate(90,84) rotate(-18)"><ellipse rx="5" ry="3.4" fill="url(#gGold)" ${ol(0.7)}/><path d="M4,0 L18,-.6" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M4,0 L18,-.6" stroke="#e0a800" stroke-width="1.4" stroke-linecap="round"/></g>` +
    `<polygon points="${star(10, 90, 3, 1.3, 8)}" fill="#c8a060" ${ol(0.4)}/><g fill="#8a5a32"><rect x="4" y="76" width="9" height="2" rx="1" transform="rotate(20 8 77)"/></g>` +
    spark(16, 16, 1) + spark(86, 22, 0.9) + vignette
  );
};

// ---------- 21: Mistletoe ----------
// Mistletoe leaf: smooth-edged, blunt and strap-shaped, with faint parallel veins.
const mleaf = (x: number, y: number, a: number, s = 1) =>
  `<g transform="translate(${f(x)},${f(y)}) rotate(${f(a)}) scale(${f(s)})"><path d="M0,0 C-2.2,-3 -4.4,-8 -4.2,-13.6 C-4,-17.8 -1.8,-19.6 0,-19.6 C1.8,-19.6 4,-17.8 4.2,-13.6 C4.4,-8 2.2,-3 0,0Z" fill="#a8c860" ${ol(0.8)}/>` +
  `<path d="M0,-1.6 V-17.6 M-1.4,-4 Q-2.6,-11 -1.6,-17 M1.4,-4 Q2.6,-11 1.6,-17" stroke="#6a8a32" stroke-width=".35" fill="none" opacity=".8"/><path d="M1.4,-3.4 C3,-7 3.2,-13 2,-17" stroke="#fff" stroke-opacity=".4" stroke-width="1" fill="none" stroke-linecap="round"/></g>`;
const pearl = (x: number, y: number) => `<g><circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#f6f8ee" ${ol(0.6)}/><circle cx="${f(x)}" cy="${f(y)}" r="1.3" fill="#e2ead0" opacity=".7"/><circle cx="${f(x - 0.6)}" cy="${f(y - 0.6)}" r=".55" fill="#fff"/><circle cx="${f(x + 0.5)}" cy="${f(y + 0.6)}" r=".3" fill="#5a5a3a"/></g>`;
const heart = (x: number, y: number, d: number) =>
  `<g><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 3} ${y - 14}" dur="4s" begin="-${d}s" ${loop}/><animate attributeName="opacity" values="0;.9;0" dur="4s" begin="-${d}s" ${loop}/><path d="M0,1.6 C-3,-1 -2,-3.6 0,-2 C2,-3.6 3,-1 0,1.6Z" fill="#ff7a9a"/></g>`;
const scene21 = () => {
  // Mistletoe forks again and again: each stem ends in a node with a pair of leaves,
  // two new stems spring from it, and the berries sit in the forks.
  let stems = "";
  let leaves = "";
  let berries = "";
  const grow = (x: number, y: number, ang: number, len: number, depth: number) => {
    const r = (ang * Math.PI) / 180;
    const x2 = x + Math.sin(r) * len;
    const y2 = y + Math.cos(r) * len;
    stems += `<path d="M${f(x)},${f(y)} L${f(x2)},${f(y2)}" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M${f(x)},${f(y)} L${f(x2)},${f(y2)}" stroke="#8aa848" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="${f(x2)}" cy="${f(y2)}" rx="1.4" ry="1.1" fill="#7a9a3a" ${ol(0.4)}/>`;
    if (depth === 0) {
      leaves += mleaf(x2, y2, 180 - ang - 24, 0.82) + mleaf(x2, y2, 180 - ang + 24, 0.82);
      return;
    }
    const spread = depth === 3 ? 38 : depth === 2 ? 26 : 22;
    leaves += mleaf(x2, y2, 180 - ang - 70, 0.6) + mleaf(x2, y2, 180 - ang + 70, 0.6);
    grow(x2, y2, ang - spread, len * 0.86, depth - 1);
    grow(x2, y2, ang + spread, len * 0.86, depth - 1);
    if (depth < 3) berries += pearl(x2 - 1.8, y2 + 1.6) + pearl(x2 + 1.8, y2 + 1.6) + pearl(x2, y2 + 3.2);
  };
  grow(50, 43, 0, 11.5, 3);
  const branches = stems + leaves;
  let lights = "";
  for (let i = 0; i < 12; i++) {
    const c = [RED, GOLD, "#4aa8ff", "#46d17a"][i % 4]!;
    lights += `<circle cx="${f(4 + i * 8.4)}" cy="${f(16 + Math.sin(i * 1.4) * 2)}" r="1.4" fill="${c}"><animate attributeName="opacity" values="1;.3;1" dur="${(1.4 + (i % 3) * 0.5).toFixed(1)}s" begin="-${(i * 0.3).toFixed(1)}s" ${loop}/></circle>`;
  }
  return (
    `<rect width="100" height="100" fill="#3a1620"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(211, 14, ["#ffd23f", "#ff9d5a", "#ff6a7a"])}` +
    `<rect width="100" height="12" fill="url(#gWood)" ${ol(0.9)}/><rect y="12" width="100" height="3" fill="#4a2a12"/><path d="M0,7 H100" stroke="#3a2210" stroke-width=".5"/>` +
    `<path d="M0,16 Q25,22 50,16 T100,16" fill="none" stroke="#1f7a3d" stroke-width="2.4"/>` + lights +
    `<path d="M47,15 V40 M53,15 V40" stroke="${INK}" stroke-width="1" opacity="0"/>` +
    branches +
    `<path d="M50,38 C30,24 24,44 44,44 C48,44 50,42 50,38Z" fill="url(#tartan)" ${ol(1)}/><path d="M50,38 C70,24 76,44 56,44 C52,44 50,42 50,38Z" fill="url(#tartan)" ${ol(1)}/>` +
    `<path d="M47,43 L36,51 L41.6,51.6 L41,56 L50.4,45Z" fill="#a50d25" ${ol(0.9)}/><path d="M53,43 L64,51 L58.4,51.6 L59,56 L49.6,45Z" fill="#b30e29" ${ol(0.9)}/>` +
    `<ellipse cx="50" cy="41" rx="4.2" ry="3.8" fill="url(#gRed)" ${ol(0.9)}/>` +
    berries + heart(20, 70, 0) + heart(80, 66, 1.4) + heart(72, 88, 2.6) + heart(26, 90, 3.2) +
    snowfall(212, 8) + spark(12, 36, 1) + spark(90, 40, 1.1) + vignette
  );
};

// ---------- 22: Santa's sleigh ----------
const flyDeer = (lead: boolean) =>
  `<g>` +
  `<path d="M8,6 L21,12 M11,7 L23,8 M-10,6 L-22,12 M-8,7 L-20,8" stroke="#4a2c14" stroke-width="2.8" stroke-linecap="round"/><path d="M8,6 L21,12 M11,7 L23,8 M-10,6 L-22,12 M-8,7 L-20,8" stroke="#8a5a32" stroke-width="1.4" stroke-linecap="round"/>` +
  `<path d="M-13,2 q-4,-2 -5,-6" stroke="#f4ece0" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
  `<ellipse cx="0" cy="1" rx="14" ry="6.4" fill="url(#gFur)" ${ol(0.9)}/><ellipse cx="1" cy="4" rx="9" ry="2.6" fill="#e8d0a8" opacity=".8"/>` +
  `<path d="M10,-2 L17,-8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M10,-2 L17,-8" stroke="#a0693a" stroke-width="5.4" stroke-linecap="round"/>` +
  `<ellipse cx="21" cy="-10" rx="5.6" ry="3.6" fill="#a0693a" ${ol(0.8)} transform="rotate(-20 21 -10)"/>` +
  (lead ? `<circle cx="26" cy="-9" r="5" fill="url(#glowR)"><animate attributeName="r" values="4;6.4;4" dur="1.2s" ${loop}/></circle><circle cx="26" cy="-9" r="1.9" fill="#ff3040" ${ol(0.5)}/>` : `<circle cx="26" cy="-9" r="1.4" fill="#2a1a10"/>`) +
  `<circle cx="21.6" cy="-11.4" r=".9" fill="${INK}"/><circle cx="21.9" cy="-11.7" r=".3" fill="#fff"/>` +
  `<path d="M17,-12 Q15,-18 18,-22 M15.8,-16.4 Q12,-17 10,-21 M17.6,-18 Q21,-18 22,-22" fill="none" stroke="#6b4423" stroke-width="1.3" stroke-linecap="round"/><path d="M15,-10 Q11,-13 12,-16" stroke="#a0693a" stroke-width="2.2" fill="none" stroke-linecap="round"/>` +
  `<path d="M-3,-5 Q-1,1 -3,7 M6,-4 Q8,1 6,6" stroke="${RED}" stroke-width="1.5" fill="none"/><circle cx="-1.6" cy="1" r="1.1" fill="${GOLD}"/><circle cx="7.4" cy="1" r="1.1" fill="${GOLD}"/>` +
  `</g>`;
const scene22 = (bg = true) => {
  let roofs = "";
  [[4, 10, 12], [18, 12, 10], [34, 9, 14], [48, 12, 11], [64, 10, 13], [78, 12, 10], [92, 10, 12]].forEach(([x, w, h], i) => {
    roofs += `<rect x="${x}" y="${100 - h!}" width="${w}" height="${h}" fill="#0a1230"/><polygon points="${x! - 1},${100 - h!} ${x! + w! / 2},${100 - h! - 5} ${x! + w! + 1},${100 - h!}" fill="#0f1a40"/><path d="M${x! - 1},${100 - h!} L${x! + w! / 2},${100 - h! - 5} L${x! + w! + 1},${100 - h!} Q${x! + w! / 2},${100 - h! - 2} ${x! - 1},${100 - h!}Z" fill="#fff" opacity=".9"/>` +
      `<rect x="${x! + 2}" y="${100 - h! + 3}" width="2.4" height="2.8" fill="${GOLD}"><animate attributeName="opacity" values="1;.6;1" dur="${(2 + (i % 3)).toFixed(1)}s" ${loop}/></rect>` + (i % 2 === 0 ? `<rect x="${x! + w! - 3}" y="${100 - h! - 6}" width="2" height="4" fill="#0f1a40"/>` : "");
  });
  return (
    (bg ? nightBg(221) +
    `<circle cx="64" cy="32" r="30" fill="#fff6c8" opacity=".12"/><circle cx="64" cy="32" r="21" fill="url(#gMoon)"/>` +
    `<circle cx="58" cy="26" r="3.6" fill="#e0d098" opacity=".7"/><circle cx="70" cy="38" r="4.6" fill="#e0d098" opacity=".7"/><circle cx="72" cy="24" r="2" fill="#e0d098" opacity=".7"/><circle cx="56" cy="40" r="2.4" fill="#e0d098" opacity=".7"/><circle cx="64" cy="46" r="1.6" fill="#e0d098" opacity=".7"/>` +
    cloud(-4, 58, 1.1, "#9fb4e0", 0.35) + cloud(62, 64, 1.3, "#9fb4e0", 0.3) + cloud(20, 26, 0.8, "#9fb4e0", 0.3) +
    roofs : "") +
    `<g><animateTransform attributeName="transform" type="translate" values="0 0;3 -3;0 0" dur="5s" ${loop}/>` +
    `<g transform="translate(30,48) scale(.62)">` +
    `<g opacity=".8">${[-6, -14, -24, -36].map((x, i) => `<polygon points="${star(x, 4 + (i % 2) * 4, 3.4 - i * 0.5, 0.8, 4)}" fill="#fff"><animate attributeName="opacity" values=".9;.2;.9" dur="${(1.2 + i * 0.3).toFixed(1)}s" ${loop}/></polygon>`).join("")}</g>` +
    `<path d="M26,-2 Q40,-8 52,-3 M26,0 Q50,-2 74,-3" stroke="${INK}" stroke-width=".6" fill="none" opacity=".7"/>` +
    `<g transform="translate(50,0)">${flyDeer(false)}</g><g transform="translate(80,0)">${flyDeer(true)}</g>` +
    `<path d="M-26,18 Q-10,24 18,22 Q32,22 36,10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M-26,18 Q-10,24 18,22 Q32,22 36,10" fill="none" stroke="url(#gGold)" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M-12,14 V20 M10,14 V21 M26,12 V18" stroke="#c98a10" stroke-width="1.4"/>` +
    `<path d="M-22,-10 Q-22,10 -10,14 H18 Q24,14 26,-2 L28,-10 Q20,-6 14,-8 Q4,-10 -4,-8 Q-14,-6 -22,-10Z" fill="url(#gRed)" ${ol(1)}/>` +
    `<path d="M-22,-10 Q-14,-6 -4,-8 Q4,-10 14,-8 Q20,-6 28,-10" fill="none" stroke="url(#gGold)" stroke-width="1.6"/><path d="M-18,4 Q0,10 22,2" fill="none" stroke="${GOLD}" stroke-width=".8" opacity=".9"/>` +
    `<path d="M26,-2 Q34,-6 32,-16 Q30,-14 28,-10" fill="url(#gGold)" ${ol(0.7)}/>` +
    `<path d="M-24,-6 Q-34,-14 -26,-24 Q-14,-26 -10,-12 Q-12,-6 -24,-6Z" fill="#8a5a32" ${ol(0.9)}/><path d="M-22,-9 q-2,-6 2,-10 M-16,-8 q0,-6 4,-8" stroke="#5a3a1a" stroke-width=".6" fill="none"/>` +
    `<rect x="-26" y="-28" width="7" height="6" fill="#1d5fa8" ${ol(0.6)} transform="rotate(-14 -22 -25)"/><rect x="-16" y="-26" width="6" height="5" fill="#2a8a4a" ${ol(0.6)} transform="rotate(10 -13 -23)"/>` +
    `<path d="M-6,-8 Q-4,-20 4,-20 Q12,-20 14,-8Z" fill="url(#gRed)" ${ol(0.9)}/><circle cx="4" cy="-24" r="5" fill="url(#gSkin)" ${ol(0.8)}/>` +
    `<path d="M-1,-22 Q-2,-14 4,-12 Q10,-14 9,-22 Q6,-18 4,-19 Q2,-18 -1,-22Z" fill="#fff" ${ol(0.7)}/><path d="M-1.6,-26 Q0,-34 8,-31 Q12,-30 12,-26 Q6,-28 -1.6,-26Z" fill="url(#gRed)" ${ol(0.8)}/><rect x="-2" y="-27" width="12" height="3" rx="1.5" fill="#fff" ${ol(0.5)}/><circle cx="12" cy="-31" r="2.2" fill="#fff" ${ol(0.5)}/>` +
    `<circle cx="2" cy="-24.6" r=".6" fill="${INK}"/><circle cx="6.4" cy="-24.6" r=".6" fill="${INK}"/><circle cx="4.2" cy="-22.4" r="1" fill="#e8908a"/>` +
    `<path d="M10,-12 Q22,-10 34,-4" stroke="#5a3a1a" stroke-width=".8" fill="none"/>` +
    `</g></g>` +
    (bg ? spark(12, 14, 1.2) + spark(88, 70, 0.9) + spark(40, 14, 0.8) + vignette : "")
  );
};

// ---------- 23: Dove ----------
const doveWing = (fill: string) => {
  let s = "";
  const rows = [
    { n: 6, len: 30, a0: -6, w: 5 },
    { n: 6, len: 22, a0: -2, w: 4.4 },
    { n: 5, len: 13, a0: 4, w: 3.6 },
  ];
  rows.forEach((rw) => {
    for (let i = 0; i < rw.n; i++) s += `<g transform="translate(-2,-4) rotate(${rw.a0 - i * 16})"><path d="${featherPath(rw.len, rw.w)}" fill="${fill}" ${ol(0.6)}/><path d="M0,-1 L0,${-rw.len + 3}" stroke="#aebde8" stroke-width=".4"/></g>`;
  });
  return s;
};
const scene23 = () => {
  let rays = "";
  for (let i = 0; i < 9; i++) rays += `<polygon points="50,100 ${f(50 + 90 * Math.cos(((200 + i * 17) * Math.PI) / 180))},${f(100 + 90 * Math.sin(((200 + i * 17) * Math.PI) / 180))} ${f(50 + 90 * Math.cos(((208 + i * 17) * Math.PI) / 180))},${f(100 + 90 * Math.sin(((208 + i * 17) * Math.PI) / 180))}" fill="#fff6c8" opacity=".16"/>`;
  let tail = "";
  [196, 210, 224, 238].forEach((a) => (tail += `<g transform="translate(-14,6) rotate(${a})"><path d="${featherPath(20, 3.6)}" fill="url(#gWing)" ${ol(0.6)}/></g>`));
  let leaves = "";
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const x = 33 + t * 22;
    const y = -8 - Math.sin(t * Math.PI * 0.9) * 5 + t * -4;
    leaves += `<ellipse cx="${f(x)}" cy="${f(y - 2)}" rx="4.4" ry="1.6" fill="${i % 2 ? "#6aa23a" : "#4a8a2a"}" ${ol(0.5)} transform="rotate(${-40 - i * 4} ${f(x)} ${f(y - 2)})"/><ellipse cx="${f(x)}" cy="${f(y + 2)}" rx="4.4" ry="1.6" fill="${i % 2 ? "#4a8a2a" : "#6aa23a"}" ${ol(0.5)} transform="rotate(${40 + i * 4} ${f(x)} ${f(y + 2)})"/>`;
  }
  let breast = "";
  for (let i = 0; i < 14; i++) breast += `<path d="M${f(-8 + (i % 7) * 4)},${f(6 + Math.floor(i / 7) * 4)} q1.4,1.6 2.8,0" fill="none" stroke="#c4d2f0" stroke-width=".5"/>`;
  return (
    `<rect width="100" height="100" fill="url(#dawn)"/>${rays}` +
    `<circle cx="50" cy="100" r="22" fill="#fff6c8" opacity=".6"/><circle cx="50" cy="100" r="14" fill="#fff" opacity=".8"/>` +
    cloud(-6, 84, 1.5, "#fff", 0.85) + cloud(60, 90, 1.7, "#ffeccc", 0.8) + cloud(14, 24, 0.9, "#fff", 0.6) + cloud(66, 18, 1, "#fff", 0.6) +
    `<g transform="translate(40,58) scale(1.05)"><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -2.6;0 0" dur="2.6s" ${loop}/>` +
    `<g transform="translate(3,-2) rotate(8) scale(.92)" opacity=".9">${doveWing("#dfe8ff")}</g>` + tail +
    `<ellipse cx="2" cy="3" rx="18" ry="10" fill="url(#gWing)" ${ol(1)} transform="rotate(-8 2 3)"/>` + breast +
    `<path d="M10,-4 Q18,-8 19,-2 Q18,6 8,8Z" fill="url(#gWing)"/>` +
    `<circle cx="21" cy="-9" r="6.4" fill="url(#gWing)" ${ol(1)}/><circle cx="23.4" cy="-10.4" r="1.4" fill="${INK}"/><circle cx="23.9" cy="-10.9" r=".5" fill="#fff"/><path d="M17,-12 Q19,-15 22,-14.6" stroke="#c4d2f0" stroke-width=".6" fill="none"/>` +
    `<path d="M26.4,-9.8 L33.4,-8.2 L26.6,-6.4Z" fill="#f0a030" ${ol(0.6)}/><ellipse cx="26.8" cy="-9.4" rx="1.4" ry=".9" fill="#fff"/>` +
    `<path d="M33,-8 Q44,-6 56,-14" fill="none" stroke="#3a6a22" stroke-width="1.4" stroke-linecap="round"/>` + leaves +
    `<path d="M44.2,-8.4 Q44.6,-6.6 45.2,-5.6 M50,-10.6 Q50.4,-8.6 51,-7.6" stroke="#3a6a22" stroke-width=".6" fill="none"/>` +
    `<ellipse cx="45.5" cy="-3.9" rx="1.5" ry="2" fill="#3a2a4a" ${ol(0.4)}/><ellipse cx="51.3" cy="-5.9" rx="1.5" ry="2" fill="#4a5a22" ${ol(0.4)}/><circle cx="45" cy="-4.6" r=".4" fill="#fff" opacity=".6"/>` +
        `<g><animateTransform attributeName="transform" type="rotate" values="0 -2 -4;-9 -2 -4;0 -2 -4" dur="1.8s" ${loop}/>${doveWing("url(#gWing)")}</g></g>` +
    spark(14, 40, 1.2) + spark(86, 36, 1) + spark(30, 70, 0.8) + spark(80, 64, 1.1) + spark(52, 14, 0.9) + vignette
  );
};

// ---------- 24: Nativity ----------
const scene24 = () => {
  const r = rng(241);
  let hay = "";
  for (let i = 0; i < 70; i++) {
    const x = 12 + r() * 76;
    const y = 84 + r() * 14;
    hay += `<path d="M${f(x)},${f(y)} l${f((r() - 0.5) * 6)},${f(-1 - r() * 2.4)}" stroke="${["#d8b860", "#f2d680", "#b8962c"][i % 3]}" stroke-width=".6" stroke-linecap="round"/>`;
  }
  return (
    nightBg(241) + `<polygon points="50,12 24,96 76,96" fill="url(#beam)" opacity=".6"/>` +
    `<g transform="translate(50,12)"><circle r="12" fill="url(#glow)"><animate attributeName="r" values="9;15;9" dur="3s" ${loop}/></circle><polygon points="${star(0, 0, 16, 1.7, 4)}" fill="#fff6c8"/><polygon points="${star(0, 0, 7, 2, 4)}" transform="rotate(45)" fill="#ffe27a"/><circle r="1.5" fill="#fff"/></g>` +
    `<path d="M0,72 Q25,62 50,70 T100,66 V100H0Z" fill="#14254d"/><path d="M0,84 Q50,78 100,86 V100H0Z" fill="#1a3a28"/>` +
    `<rect x="19" y="38" width="62" height="50" fill="#2a180a"/><rect x="19" y="38" width="62" height="50" fill="url(#vig)" opacity=".6"/>` +
    `<path d="M24,40 V86 M32,40 V86 M68,40 V86 M76,40 V86" stroke="#1a0e06" stroke-width=".6" opacity=".7"/>` +
    `<rect x="13" y="38" width="6" height="50" fill="url(#gWood)" ${ol(0.8)}/><rect x="81" y="38" width="6" height="50" fill="url(#gWood)" ${ol(0.8)}/><rect x="10" y="36" width="80" height="4" fill="url(#gWood)" ${ol(0.8)}/>` +
    `<polygon points="6,40 50,17 94,40" fill="#8a6234" ${ol(1.1)}/><polygon points="6,40 50,17 94,40" fill="url(#thatch)"/>` +
    `<path d="M6,40 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0 q2,3 4,0" fill="none" stroke="#6a4a20" stroke-width="1"/>` +
    `<path d="M30,41 V46" stroke="#555" stroke-width=".6"/><g transform="translate(30,48)"><circle r="9" fill="url(#glow)" opacity=".8"><animate attributeName="opacity" values=".6;.95;.6" dur="2.4s" ${loop}/></circle><rect x="-2" y="-3" width="4" height="6" rx="1" fill="#555" ${ol(0.5)}/><rect x="-1.4" y="-2.2" width="2.8" height="4.4" fill="${GOLD}"/></g>` +
    // ox
    `<path d="M22,88 Q20,70 28,64 Q38,60 42,70 L42,88Z" fill="#6b4a32" ${ol(0.9)}/><path d="M26,56 Q32,50 40,56 Q43,62 39,67 Q32,70 27,64Z" fill="#7a5a3a" ${ol(0.9)}/><path d="M27,56 Q22,52 21,56 M40,56 Q45,52 46,56" fill="none" stroke="#e8d8b0" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="25" cy="60" rx="3" ry="1.6" fill="#7a5a3a" ${ol(0.6)} transform="rotate(30 25 60)"/><ellipse cx="42" cy="60" rx="3" ry="1.6" fill="#7a5a3a" ${ol(0.6)} transform="rotate(-30 42 60)"/><ellipse cx="33" cy="66" rx="5" ry="3.4" fill="#d8b8a0" ${ol(0.6)}/><circle cx="31.4" cy="66" r=".7" fill="#333"/><circle cx="34.6" cy="66" r=".7" fill="#333"/><circle cx="30" cy="59" r=".9" fill="${INK}"/><circle cx="37" cy="59" r=".9" fill="${INK}"/>` +
    // donkey
    `<path d="M80,88 Q82,70 74,64 Q64,60 60,70 L60,88Z" fill="#8a8a92" ${ol(0.9)}/><path d="M76,58 Q70,52 62,58 Q60,64 63,68 Q70,70 76,64Z" fill="#9a9aa4" ${ol(0.9)}/><path d="M72,55 Q71,44 75,42 Q78,48 76,57Z" fill="#9a9aa4" ${ol(0.8)}/><path d="M74,53 Q74,46 75.4,45 Q76.4,48 76,54Z" fill="#e8a0a0"/><path d="M66,57 Q64,46 60,45 Q58,52 62,59Z" fill="#9a9aa4" ${ol(0.8)}/><ellipse cx="68.6" cy="66" rx="5" ry="3.4" fill="#d8d0c8" ${ol(0.6)}/><circle cx="67" cy="66" r=".7" fill="#333"/><circle cx="70.2" cy="66" r=".7" fill="#333"/><circle cx="64" cy="60" r=".9" fill="${INK}"/><circle cx="71" cy="60" r=".9" fill="${INK}"/>` +
    `<ellipse cx="50" cy="90" rx="38" ry="6" fill="#d8b860" opacity=".9"/>` + hay +
    // manger
    `<path d="M41,84 L59,84 L57,92 L43,92Z" fill="url(#gWood)" ${ol(0.9)}/><path d="M42,86.6 H58 M43,89.4 H57" stroke="#3a2210" stroke-width=".4"/><path d="M42,92 L38,98 M58,92 L62,98 M44,92 L56,98 M56,92 L44,98" stroke="#6b4423" stroke-width="1.4" stroke-linecap="round"/>` +
    `<path d="M40,84 Q50,76 60,84 Q50,87 40,84Z" fill="#f2d680" ${ol(0.5)}/>` +
    `<circle cx="50" cy="79" r="13" fill="url(#glow)"><animate attributeName="r" values="11;15;11" dur="2.6s" ${loop}/></circle>` +
    `<ellipse cx="50.6" cy="81" rx="6" ry="3" fill="#fff" ${ol(0.7)}/><path d="M48,80.4 L53,83 M52,79.6 L56,82" stroke="#dbe6f7" stroke-width=".5"/><circle cx="46.6" cy="79.6" r="2.4" fill="url(#gSkin)" ${ol(0.6)}/><path d="M45.8,79.4 h1 M47.4,79.4 h1" stroke="${INK}" stroke-width=".4"/><path d="M45.4,77.2 Q46.6,76.4 47.8,77.2" stroke="#c68a3d" stroke-width=".7" fill="none"/><ellipse cx="46.6" cy="76" rx="3" ry=".9" fill="none" stroke="${GOLD}" stroke-width=".7"/>` +
    // Mary
    `<path d="M22,92 Q21,72 33,68 Q44,72 43,92Z" fill="#2a5aa8" ${ol(1)}/><path d="M26,90 Q28,78 34,72 M38,90 Q38,80 36,72" stroke="#1a3a78" stroke-width=".6" fill="none"/><path d="M26,74 Q33,66 40,74 Q38,70 33,69 Q28,70 26,74Z" fill="#1d4a98"/>` +
    `<circle cx="33" cy="64.6" r="5.2" fill="#fff" ${ol(0.8)}/><circle cx="33.6" cy="65.4" r="3.6" fill="url(#gSkin)" ${ol(0.5)}/><path d="M32.2,65.4 h1 M34.2,65.4 h1" stroke="${INK}" stroke-width=".4"/><path d="M28.4,64 Q33,58 37.6,64 Q36,60 33,60 Q30,60 28.4,64Z" fill="#fff" ${ol(0.5)}/><ellipse cx="33" cy="60" rx="5.6" ry="1.4" fill="none" stroke="${GOLD}" stroke-width=".8"/>` +
    `<path d="M36,76 L40,72 M38,77 L41,73" stroke="#f4c7a1" stroke-width="1.6" stroke-linecap="round"/>` +
    // Joseph
    `<path d="M56,92 Q56,72 66,68 Q77,72 76,92Z" fill="#8a5a2a" ${ol(1)}/><path d="M60,90 Q62,78 66,72 M72,90 Q72,80 70,72" stroke="#5a3a18" stroke-width=".6" fill="none"/><path d="M60,76 Q66,70 72,76 Q70,72 66,71 Q62,72 60,76Z" fill="#6b4423"/>` +
    `<circle cx="66" cy="64" r="5" fill="url(#gSkin)" ${ol(0.8)}/><path d="M61.4,64 Q62,72 66,72.6 Q70,72 70.6,64 Q68,66 66,66 Q64,66 61.4,64Z" fill="#4a3320" ${ol(0.5)}/><path d="M61,62.6 Q66,57 71,62.6 Q70,59 66,58.6 Q62,59 61,62.6Z" fill="#6b4423" ${ol(0.5)}/><circle cx="64.2" cy="63.4" r=".5" fill="${INK}"/><circle cx="67.8" cy="63.4" r=".5" fill="${INK}"/><ellipse cx="66" cy="58.4" rx="5.2" ry="1.3" fill="none" stroke="${GOLD}" stroke-width=".8"/>` +
    `<path d="M80,50 V90" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M80,50 V90" stroke="#a8743c" stroke-width="1.4" stroke-linecap="round"/><path d="M80,50 q-3,-3 -1,-6" stroke="#a8743c" stroke-width="1.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M72,78 L77,74" stroke="#f4c7a1" stroke-width="1.6" stroke-linecap="round"/>` +
    spark(10, 16, 1.2) + spark(90, 14, 1) + spark(8, 54, 0.8) + spark(92, 50, 0.9) + vignette
  );
};

// ---------- 7: Candle in the window ----------
const scene7 = () => {
  let roofs = "";
  [[14, 10, 14], [26, 12, 10], [40, 9, 16], [52, 14, 12], [68, 10, 15], [80, 8, 11]].forEach(([x, w, h]) => {
    const y = 66 - h!;
    roofs += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#16244a"/><path d="M${x! - 1},${y} L${x! + w! / 2},${y - 4} L${x! + w! + 1},${y}Z" fill="#fff" opacity=".85"/><rect x="${x! + 2}" y="${y + 3}" width="2" height="2.4" fill="${GOLD}" opacity=".9"/>`;
  });
  const hangStar = (x: number, len: number, d: number) =>
    `<g><animateTransform attributeName="transform" type="rotate" values="-6 ${x} 8;6 ${x} 8;-6 ${x} 8" dur="${3 + d}s" ${loop}/><path d="M${x},8 V${8 + len}" stroke="#c9a040" stroke-width=".4"/><polygon points="${star(x, 8 + len + 3, 3.4, 1.4)}" fill="url(#gGold)" ${ol(0.5)}/></g>`;
  let back = "";
  let front = "";
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + 0.2;
    const g = `<g transform="translate(${f(50 + Math.cos(a) * 16)},${f(73 + Math.sin(a) * 4)}) scale(1,.62) rotate(${f((a * 180) / Math.PI + 90)}) scale(.3)">${leaf()}</g>`;
    if (Math.sin(a) < 0) back += g;
    else front += g;
  }
  const berries = [[33, 75], [65, 75], [48, 78], [28, 72], [72, 72]].map(([x, y]) => berry(x!, y!, 1.6) + berry(x! + 2.4, y! + 0.6, 1.6) + berry(x! + 1, y! - 1.8, 1.6)).join("");
  const curtain = `<path d="M0,0 H15 Q12,20 16,38 Q10,54 13,74 H0Z" fill="url(#gVelvet)" ${ol(1)}/><path d="M4,2 Q3,20 6,38 Q2,56 4,72 M9,2 Q9,20 11,38 Q7,56 9,72" fill="none" stroke="#3a0410" stroke-width=".7" opacity=".7"/>` +
    `<path d="M0,40 Q8,44 15.6,38" fill="none" stroke="${INK}" stroke-width="2.8"/><path d="M0,40 Q8,44 15.6,38" fill="none" stroke="url(#gGold)" stroke-width="1.8"/><path d="M15,39 l1,6 l-2,0Z" fill="url(#gGold)" ${ol(0.4)}/>`;
  return (
    `<rect width="100" height="100" fill="#3a1e14"/><rect width="100" height="100" fill="url(#lat)"/>` +
    `<g clip-path="url(#clipWin)"><rect width="100" height="100" fill="url(#sky)"/>${stars(72, 24, 40)}<circle cx="74" cy="20" r="9" fill="#fff6c8" opacity=".15"/><circle cx="74" cy="20" r="5" fill="url(#gMoon)"/>` +
    `<path d="M14,56 Q40,48 86,54 V66 H14Z" fill="#9fb8e0"/>${roofs}${pineBg(22, 60, 0.7)}${pineBg(86, 58, 0.8)}${snowfall(73, 22, 0.8)}` +
    `<circle cx="14" cy="8" r="14" fill="url(#frost)"/><circle cx="86" cy="8" r="12" fill="url(#frost)"/><circle cx="14" cy="66" r="13" fill="url(#frost)"/><circle cx="86" cy="66" r="15" fill="url(#frost)"/>` +
    `<circle cx="50" cy="28" r="26" fill="url(#glow)" opacity=".3"/></g>` +
    `<rect x="12" y="6" width="76" height="62" fill="none" stroke="${INK}" stroke-width="5.4"/><rect x="12" y="6" width="76" height="62" fill="none" stroke="url(#gWood)" stroke-width="4"/>` +
    `<path d="M50,8 V66 M14,37 H86" stroke="${INK}" stroke-width="3.4"/><path d="M50,8 V66 M14,37 H86" stroke="#8a5a32" stroke-width="2"/>` +
    hangStar(30, 10, 0) + hangStar(66, 5, 0.7) + hangStar(78, 14, 1.4) +
    curtain + `<g transform="translate(100,0) scale(-1,1)">${curtain}</g>` +
    `<rect width="100" height="5" fill="url(#gVelvet)" ${ol(0.8)}/><path d="M0,5.6 H100" stroke="url(#gGold)" stroke-width="1.4" stroke-dasharray="1 1.2"/>` +
    `<rect x="4" y="68" width="92" height="7" fill="url(#gWood)" ${ol(1)}/><rect x="2" y="75" width="96" height="3" fill="#4a2a12" ${ol(0.8)}/>` +
    `<ellipse cx="50" cy="72" rx="34" ry="5" fill="url(#glow)" opacity=".5"/>` +
    back + sprig(24, 74, -72) + sprig(76, 74, 72) +
    `<g transform="translate(20,74) rotate(-20)"><ellipse rx="4.6" ry="2.6" fill="#8a5a32" ${ol(0.6)}/><path d="M-3.4,-1.4 q1,2.4 2,0 M-1,-1.6 q1,2.4 2,0 M1.4,-1.4 q1,2.4 2,0 M-2.2,.8 q1,2.4 2,0 M.2,.8 q1,2.4 2,0" fill="none" stroke="#3a2210" stroke-width=".45"/></g>` +
    `<ellipse cx="50" cy="73" rx="14" ry="3.6" fill="url(#gBrass)" ${ol(0.9)}/><ellipse cx="50" cy="72.2" rx="11" ry="2.3" fill="#b88a20"/>` +
    `<circle cx="65.6" cy="72" r="2.8" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="65.6" cy="72" r="2.8" fill="none" stroke="url(#gBrass)" stroke-width="1.3"/>` +
    `<rect x="41" y="67.6" width="18" height="4.4" rx="1.4" fill="url(#gBrass)" ${ol(0.7)}/>` +
    `<path d="M42,68 V32 Q50,30 58,32 V68Z" fill="url(#gCandle)" ${ol(1)}/>` +
    `<path d="M44,40 Q45,52 44,64 M55,44 Q54,54 55.4,64" fill="none" stroke="#c9b48a" stroke-width=".5" opacity=".6"/>` +
    `<ellipse cx="50" cy="32" rx="8" ry="2" fill="#fffaf0" ${ol(0.6)}/><ellipse cx="50" cy="32.2" rx="4.2" ry="1" fill="#ffe8b0"/>` +
    `<path d="M42.3,32.4 Q42.1,40 43.6,41.8 Q45.2,40.6 45,33Z M54.6,33 Q55,43 56.4,45.4 Q57.9,43.4 57.7,32.5Z M48,32.6 Q48,36 49,36.6 Q50,36 49.8,32.8Z" fill="#fff8e6" ${ol(0.5)}/>` +
    `<ellipse cx="50" cy="38" rx="7" ry="5" fill="url(#glow)" opacity=".5"/>` +
    `<path d="M50,32 Q50.4,29.4 49.6,27.6" stroke="#222" stroke-width=".8" fill="none" stroke-linecap="round"/>` +
    `<g transform="translate(50,28)"><circle r="22" fill="url(#glow)" opacity=".8"><animate attributeName="r" values="18;24;18" dur="2s" ${loop}/></circle>` +
    `<g><animateTransform attributeName="transform" type="rotate" values="-3;3;-2;3;-3" dur="1.6s" ${loop}/>` +
    `<path d="M0,0 Q-5,-5 -3.4,-11 Q-1.6,-16 0,-21 Q1.6,-15 3.6,-11 Q5,-5 0,0Z" fill="url(#gFlame)"><animateTransform attributeName="transform" type="scale" values="1 1;.92 1.1;1 .96;1 1" dur=".9s" ${loop}/></path>` +
    `<path d="M0,-1 Q-3,-5 -1.6,-10 Q-.4,-13 0,-15 Q1,-11 2,-9 Q3,-4 0,-1Z" fill="#ffe680"/><path d="M0,-2 Q-1.4,-5 0,-9 Q1.4,-5 0,-2Z" fill="#fff"/>` +
    `<ellipse cy="-1.4" rx="1.6" ry="2.2" fill="#4a7aff" opacity=".7"/></g></g>` +
    front + berries + spark(30, 22, 0.8) + spark(70, 50, 0.7) + vignette
  );
};

// ---------- 8: Presents ----------
const giftBow = (cx: number, cy: number, s: number, fill: string) =>
  `<g transform="translate(${cx},${cy}) scale(${s})">` +
  `<path d="M-1,1 L-8,9 L-5,9.6 L-4,12 L1,2Z" fill="${fill}" ${ol(0.6)}/><path d="M1,1 L8,9 L5,9.6 L4,12 L-1,2Z" fill="${fill}" ${ol(0.6)}/>` +
  `<path d="M0,0 C-6,-10 -16,-8 -14,-2 C-12,3 -4,2 0,0Z" fill="${fill}" ${ol(0.8)}/><path d="M0,0 C6,-10 16,-8 14,-2 C12,3 4,2 0,0Z" fill="${fill}" ${ol(0.8)}/>` +
  `<path d="M0,0 C-4,-12 -2,-15 2,-12 C4,-8 2,-3 0,0Z" fill="${fill}" ${ol(0.7)}/>` +
  `<path d="M-2,-1 C-6,-6 -11,-6 -12,-3 M2,-1 C6,-6 11,-6 12,-3" stroke="#000" stroke-opacity=".25" stroke-width=".8" fill="none"/>` +
  `<path d="M-4,-5 C-7,-7 -10,-6 -11,-4 M4,-5 C7,-7 10,-6 11,-4" stroke="#fff" stroke-opacity=".6" stroke-width=".7" fill="none"/>` +
  `<ellipse rx="2.4" ry="2" fill="${fill}" ${ol(0.7)}/></g>`;
const box3d = (x: number, y: number, w: number, h: number, d: number, paper: string, rib: string, bowS: number) => {
  const dy = d * 0.55;
  const top = `${x},${y} ${x + d},${y - dy} ${x + w + d},${y - dy} ${x + w},${y}`;
  const side = `${x + w},${y} ${x + w + d},${y - dy} ${x + w + d},${y + h - dy} ${x + w},${y + h}`;
  const m = x + w / 2;
  const hm = y + h / 2;
  return (
    `<ellipse cx="${x + w / 2 + d / 2}" cy="${y + h + 0.6}" rx="${w / 2 + d}" ry="2" fill="#000" opacity=".35"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${paper}" ${ol(1)}/>` +
    `<polygon points="${top}" fill="${paper}" ${ol(1)}/><polygon points="${top}" fill="#fff" opacity=".22"/>` +
    `<polygon points="${side}" fill="${paper}" ${ol(1)}/><polygon points="${side}" fill="#000" opacity=".3"/>` +
    `<rect x="${m - 2}" y="${y}" width="4" height="${h}" fill="${rib}" ${ol(0.4)}/><path d="M${m - 0.8},${y + 1} V${y + h - 1}" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/>` +
    `<polygon points="${x + w},${hm - 2} ${x + w + d},${hm - 2 - dy} ${x + w + d},${hm + 2 - dy} ${x + w},${hm + 2}" fill="${rib}" ${ol(0.4)}/><polygon points="${x + w},${hm - 2} ${x + w + d},${hm - 2 - dy} ${x + w + d},${hm + 2 - dy} ${x + w},${hm + 2}" fill="#000" opacity=".2"/>` +
    `<polygon points="${m - 2},${y} ${m - 2 + d},${y - dy} ${m + 2 + d},${y - dy} ${m + 2},${y}" fill="${rib}" ${ol(0.4)}/>` +
    `<polygon points="${x + d / 2},${y - dy / 2 - 1.3} ${x + w + d / 2},${y - dy / 2 - 1.3} ${x + w + d / 2},${y - dy / 2 + 1.3} ${x + d / 2},${y - dy / 2 + 1.3}" fill="${rib}" ${ol(0.4)}/>` +
    giftBow(m + d / 2, y - dy / 2, bowS, rib)
  );
};
const giftTag = (x: number, y: number, rot: number, sx: number, sy: number) =>
  `<path d="M${sx},${sy} Q${(sx + x) / 2},${y - 1} ${x + 8},${y + 2.5}" stroke="#d8c8a0" stroke-width=".5" fill="none"/>` +
  `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,0 L8,0 L10,2.5 L8,5 L0,5Z" fill="#fff3d6" ${ol(0.5)}/><circle cx="8" cy="2.5" r=".6" fill="${INK}"/><path d="M1.4,1.6 H6 M1.4,3.2 H5" stroke="#a50d25" stroke-width=".5"/></g>`;
const curly = (x: number, y: number, col: string) => {
  const d = `M${x},${y} c2,-3 5,-1 3,2 c-2,3 2,5 4,2 c2,-3 5,-1 3,2 c-2,3 2,5 4,2`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.7"/><path d="${d}" fill="none" stroke="${col}" stroke-width="1"/>`;
};
const scene8 = () => {
  let boughs = "";
  for (let x = -6; x <= 106; x += 11) boughs += sprig(x, -3, 180 + ((x * 7) % 30) - 15) + sprig(x + 5, -6, 180 + ((x * 5) % 24) - 12);
  let lights = "";
  for (let i = 0; i < 11; i++) {
    const x = 3 + i * 9.4;
    const y = 10 + Math.sin(i * 1.1) * 2;
    const c = [RED, GOLD, "#4aa8ff", "#46d17a"][i % 4]!;
    lights += `<circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="${c}" opacity=".35"><animate attributeName="opacity" values=".15;.5;.15" dur="${(1.4 + (i % 3) * 0.5).toFixed(1)}s" begin="-${(i * 0.3).toFixed(1)}s" ${loop}/></circle><circle cx="${f(x)}" cy="${f(y)}" r="1.2" fill="${c}"/>`;
  }
  const bauble = (x: number, y: number, len: number, c: string) =>
    `<path d="M${x},6 V${y - 3.6}" stroke="#c9a040" stroke-width=".4"/><rect x="${x - 1}" y="${y - 4.4}" width="2" height="1.6" fill="url(#gGold)"/><circle cx="${x}" cy="${y}" r="${len}" fill="${c}" ${ol(0.7)}/><circle cx="${x}" cy="${y}" r="${len}" fill="url(#vig)" opacity=".5"/><circle cx="${f(x - len * 0.35)}" cy="${f(y - len * 0.35)}" r="${f(len * 0.28)}" fill="#fff" opacity=".85"/><path d="M${x - len},${y} Q${x},${y + len * 0.5} ${x + len},${y}" stroke="#fff" stroke-opacity=".4" stroke-width=".6" fill="none"/>`;
  return (
    `<rect width="100" height="100" fill="#3a1620"/><rect width="100" height="100" fill="url(#lat)"/>${bokeh(81, 12, ["#ffd23f", "#ff9d5a", "#fff"])}<circle cx="0" cy="70" r="44" fill="url(#glow)" opacity=".35"/>` +
    `<rect y="82" width="100" height="18" fill="#5a3320"/><rect y="82" width="100" height="18" fill="url(#plank)"/>` +
    `<ellipse cx="50" cy="92" rx="48" ry="8" fill="#8a1c2b" ${ol(0.8)}/><ellipse cx="50" cy="92" rx="44" ry="6.6" fill="none" stroke="${GOLD}" stroke-width=".8" stroke-dasharray="2 1.4"/>` +
    boughs + lights + bauble(18, 20, 3.4, RED) + bauble(57, 22, 3, "#4aa8ff") + bauble(86, 17, 3.2, GOLD) +
    box3d(8, 50, 36, 34, 12, "url(#wrapStripe)", "url(#gGold)", 1) +
    box3d(56, 36, 24, 48, 10, "url(#wrapDots)", "url(#gRed)", 0.8) +
    giftTag(16, 60, -12, 26, 52) + giftTag(62, 46, 10, 68, 38) +
    box3d(26, 72, 28, 20, 9, "url(#wrapStars)", "url(#gSilver)", 0.8) +
    box3d(64, 80, 20, 13, 7, "url(#wrapCheck)", "url(#gGold)", 0.6) +
    curly(4, 92, GOLD) + curly(84, 95, "#e03048") + curly(56, 96, "#c8d4e4") +
    spark(10, 40, 1) + spark(90, 30, 0.9) + spark(50, 60, 0.8) + vignette
  );
};

export const scenes: Record<number, () => string> = {
  1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6, 7: scene7, 8: scene8,
  9: scene9, 10: scene10, 11: scene11, 12: scene12, 13: scene13, 14: scene14, 15: scene15, 16: scene16,
  17: scene17, 18: scene18, 19: scene19, 20: scene20, 21: scene21, 22: scene22, 23: scene23, 24: scene24,
};

export { INK, GOLD, RED, loop, ol, rng, f, star, spark, cloud, pineBg, leaf, berry, robin, sprig };
export const snowmanFig = () => scene5(false);
export const treeFig = () => scene6(false);
export const churchFig = () => scene9(false);
export const sleighFig = () => scene22(false);
