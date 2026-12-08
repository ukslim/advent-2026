// The calendar's front ("box art"): a snowy village on Christmas night, 600 x 400 units.
// Reuses the detailed figures from the door pictures so the front matches them.

import { GOLD, INK, RED, berry, churchFig, cloud, f, loop, ol, pineBg, rng, robin, sleighFig, snowmanFig, spark, star, treeFig } from "./scenes";

const starsWide = (seed: number, n: number) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * 600;
    const y = r() * 210;
    const rad = 0.5 + r() * 1.3;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="#fff">` +
      (i % 3 === 0 ? `<animate attributeName="opacity" values="1;.2;1" dur="${(2 + r() * 3).toFixed(1)}s" begin="-${(r() * 4).toFixed(1)}s" ${loop}/>` : "") + `</circle>`;
  }
  return s;
};

// ---- Wind ----
// Every wind effect runs on one shared clock: a 75 s cycle with three gusts at
// irregular moments, so the board and all 24 door flaps (which <use> this
// scene) always gust together.
const CYCLE = 75;
const GUSTS: [number, number][] = [[9, 7], [33, 5.5], [57, 8]]; // [start, length] in seconds

type Key = [number, string]; // [time in seconds, value]
/** Build values/keyTimes for a whole-cycle SMIL animation from timed keyframes. */
function timeline(keys: Key[], rest: string): string {
  const all: Key[] = [[0, rest], ...keys.filter(([t]) => t > 0 && t < CYCLE), [CYCLE, rest]];
  all.sort((p, q) => p[0] - q[0]);
  const out: Key[] = [];
  for (const k of all) {
    const last = out[out.length - 1];
    if (last && k[0] - last[0] < 0.005) k[0] = last[0] + 0.005;
    out.push(k);
  }
  out[out.length - 1]![0] = CYCLE;
  return `values="${out.map((k) => k[1]).join(";")}" keyTimes="${out.map((k) => (k[0] / CYCLE).toFixed(4)).join(";")}" dur="${CYCLE}s" ${loop}`;
}
const smooth = (u: number) => u * u * (3 - 2 * u);

/** Swirling path for one flake through one gust: sweep downwind, loop, hang in the air. */
function swirl(r: () => number, s: number, d: number, hold: number, lift: number): { keys: Key[]; end: [number, number] } {
  const push = 140 + r() * 170;
  const rad = 10 + r() * 32;
  const turns = (1 + r() * 1.8) * (r() < 0.25 ? -1 : 1);
  const phase = r() * Math.PI * 2;
  const keys: Key[] = [];
  let end: [number, number] = [0, 0];
  const N = 18;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const env = Math.sin(Math.PI * u);
    const th = phase + Math.PI * 2 * turns * u;
    const dx = push * smooth(u) + rad * env * (Math.cos(th) - Math.cos(phase) * (1 - u));
    const dy = -hold * d * u - lift * env + rad * env * Math.sin(th);
    end = [dx, dy];
    keys.push([s + d * u, `${f(dx)} ${f(dy)}`]);
  }
  return { keys, end };
}

/** Falling snow; during a gust each flake is held aloft, swept and spun, then fades back into the fall. */
const snowWide = (seed: number, n: number) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * 600;
    const dur = 8 + r() * 7;
    const fall = 420 / dur;
    const rad = 1.2 + r() * 2;
    const move: Key[] = [];
    const fade: Key[] = [];
    for (const [gs, gd] of GUSTS) {
      const st = gs + r() * 0.6;
      const { keys, end } = swirl(r, st, gd, fall * 0.55, 10 + r() * 30);
      const out = st + gd + 0.2 + r() * 0.5;
      move.push([st, "0 0"], ...keys, [out, `${f(end[0] + 20)} ${f(end[1])}`], [out + 0.01, "0 0"]);
      fade.push([st + gd - 1.2, "1"], [out - 0.05, "0"], [out + 0.4, "0"], [out + 1.6, "1"]);
    }
    s += `<g><animateTransform attributeName="transform" type="translate" ${timeline(move, "0 0")}/>` +
      `<circle cx="${f(x)}" cy="-10" r="${f(rad)}" fill="#fff" opacity=".9"><animate attributeName="cy" from="-10" to="410" dur="${f(dur)}s" begin="-${f(r() * dur)}s" ${loop}/><animate attributeName="cx" values="${f(x)};${f(x + 14)};${f(x)}" dur="${f(dur / 2)}s" ${loop}/>` +
      `<animate attributeName="fill-opacity" ${timeline(fade, "1")}/></circle></g>`;
  }
  return s;
};

/** Snow that exists only while a gust blows: powder whipped off the snowbanks
 *  (spindrift), or flakes carried in from beyond the left edge of the scene. */
const gustSnow = (seed: number, n: number, x0: number, x1: number, y0: number, y1: number, liftMin: number, liftMax: number) => {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0);
    const y = y0 + r() * (y1 - y0);
    const rad = 0.9 + r() * 1.6;
    const move: Key[] = [];
    const show: Key[] = [];
    for (const [gs, gd] of GUSTS) {
      const st = gs + 0.4 + r() * 2;
      const d = gd * (0.55 + r() * 0.4);
      const { keys } = swirl(r, st, d, 0, liftMin + r() * (liftMax - liftMin));
      move.push([st, "0 0"], ...keys);
      show.push([st, "0"], [st + 0.4, f(0.6 + r() * 0.35)], [st + d * 0.7, f(0.5 + r() * 0.3)], [st + d, "0"]);
    }
    s += `<g opacity="0"><animate attributeName="opacity" ${timeline(show, "0")}/><animateTransform attributeName="transform" type="translate" ${timeline(move, "0 0")}/>` +
      `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="#fff" stroke="#8fb0dc" stroke-width=".5"/></g>`;
  }
  return s;
};

/** A few faint swooshes that race across while the wind blows. */
const windStreaks = () => {
  const r = rng(77);
  let s = "";
  for (let i = 0; i < 10; i++) {
    const y = 60 + r() * 300;
    const x = r() * 300 - 40;
    const len = 160 + r() * 140;
    const curl = r() < 0.5;
    const d = curl
      ? `M${f(x)},${f(y)} c${f(len * 0.4)},-8 ${f(len * 0.7)},10 ${f(len * 0.82)},-6 c10,-16 -14,-26 -18,-10 c-2,10 12,14 20,6`
      : `M${f(x)},${f(y)} c${f(len * 0.35)},-10 ${f(len * 0.65)},8 ${f(len)},-4`;
    const show: Key[] = [];
    const dash: Key[] = [];
    for (const [gs, gd] of GUSTS) {
      const st = gs + 0.3 + r() * (gd - 2.4);
      show.push([st, "0"], [st + 0.3, ".5"], [st + 1.5, ".32"], [st + 2, "0"]);
      dash.push([st, String(len + 60)], [st + 2, String(-len)]);
    }
    s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${f(1 + r())}" stroke-linecap="round" stroke-dasharray="${f(len * 0.5)} ${f(len * 2)}" opacity="0">` +
      `<animate attributeName="opacity" ${timeline(show, "0")}/><animate attributeName="stroke-dashoffset" ${timeline(dash, String(len + 60))}/></path>`;
  }
  return s;
};

/** Chimney smoke: rises and drifts, and is bent flat and buffeted by each gust. */
function smoke(cx: number, top: number, seed: number): string {
  const r = rng(seed);
  const bend: Key[] = [];
  for (const [gs, gd] of GUSTS) {
    bend.push([gs, "0"], [gs + 0.7, "-58"]);
    for (let t = gs + 1.2; t < gs + gd - 0.4; t += 0.55 + r() * 0.4) bend.push([t, f(-52 - r() * 16)]);
    bend.push([gs + gd, "-48"], [gs + gd + 2.8, "0"]);
  }
  let puffs = "";
  for (let k = 0; k < 5; k++) {
    const b = `begin="-${k}s"`;
    puffs += `<circle cx="0" cy="0" r="3" fill="#dfe8f5" opacity=".6"><animate attributeName="cy" values="0;-42" dur="5s" ${b} ${loop}/><animate attributeName="r" values="2.6;9.5" dur="5s" ${b} ${loop}/><animate attributeName="opacity" values=".75;0" dur="5s" ${b} ${loop}/><animate attributeName="cx" values="0;10" dur="5s" ${b} ${loop}/></circle>`;
  }
  return `<g transform="translate(${f(cx)},${f(top)})"><g><animateTransform attributeName="transform" type="skewX" ${timeline(bend, "0")}/>` +
    `<g><animateTransform attributeName="transform" type="scale" ${timeline(bend.map(([t, v]) => [t, `1 ${f(1 + Number(v) / 160)}`] as Key), "1 1")}/>${puffs}</g></g></g>`;
}

function house(x: number, base: number, w: number, h: number, wall: string, roof: string, windows: number, brick: boolean, seed: number, live: boolean): string {
  const r = rng(seed);
  const top = base - h;
  const rh = 20;
  let s = "";
  // chimney (behind the roof) with rising smoke
  const cx = x + w * 0.7;
  s += `<rect x="${f(cx)}" y="${top - rh - 10}" width="10" height="24" fill="url(#bricks)" ${ol(1)}/><rect x="${f(cx - 1.6)}" y="${top - rh - 13}" width="13.2" height="3.4" fill="#5a2a1a" ${ol(0.8)}/><path d="M${f(cx - 1.6)},${top - rh - 13} q6.6,-4.4 13.2,0Z" fill="#fff"/>`;
  if (live) s += smoke(cx + 5, top - rh - 16, seed + 50);
  // walls
  s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${wall}" ${ol(1.2)}/>`;
  if (brick) s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="url(#bricks)" opacity=".5"/>`;
  else for (let y = top + 4; y < base; y += 4) s += `<path d="M${x},${y} H${x + w}" stroke="#000" stroke-opacity=".14" stroke-width=".7"/>`;
  // hip roof, side view
  const roofPts = `${x - 7},${top + 1} ${x + 9},${top - rh} ${x + w - 9},${top - rh} ${x + w + 7},${top + 1}`;
  s += `<polygon points="${roofPts}" fill="${roof}" ${ol(1.2)}/><polygon points="${roofPts}" fill="url(#shingle)"/>`;
  // snow blanket with a wavy lower edge
  let d = `M${x - 5},${top - 3} L${x + 9.5},${top - rh - 1.6} L${x + w - 9.5},${top - rh - 1.6} L${x + w + 5},${top - 3}`;
  const n = Math.round(w / 9);
  for (let k = 1; k <= n; k++) {
    const xk = x + w + 5 - (k * (w + 10)) / n;
    d += ` Q${f(xk + (w + 10) / n / 2)},${f(top - 7 + (k % 2) * 4)} ${f(xk)},${f(top - 3 - (k % 2) * 1.5)}`;
  }
  s += `<path d="${d} Z" fill="#fff" stroke="#bcd0ec" stroke-width=".8"/>`;
  // icicles along the eave
  for (let ix = x - 4; ix < x + w + 4; ix += 4.2) {
    const len = 3 + r() * 6;
    s += `<path d="M${f(ix)},${top + 1} L${f(ix + 1.2)},${f(top + 1 + len)} L${f(ix + 2.4)},${top + 1}Z" fill="#eaf5ff" stroke="#a9c3e6" stroke-width=".4"/>`;
  }
  // windows
  const ww = 13;
  const wh = 14;
  for (let i = 0; i < windows; i++) {
    const wx = x + w * (windows === 1 ? 0.62 : 0.5 + i * 0.28) - ww / 2;
    const wy = top + 10;
    s += `<ellipse cx="${f(wx + ww / 2)}" cy="${base + 5}" rx="16" ry="3.4" fill="url(#glow)" opacity=".55"/>`;
    s += `<rect x="${f(wx - 1.8)}" y="${wy - 1.8}" width="${ww + 3.6}" height="${wh + 3.6}" fill="#f4ece0" ${ol(0.9)}/>`;
    s += `<rect x="${f(wx)}" y="${wy}" width="${ww}" height="${wh}" fill="#ffd86a"><animate attributeName="fill" values="#ffd86a;#ffc850;#ffd86a" dur="${(2 + i).toFixed(1)}s" ${loop}/></rect>`;
    s += i % 2 === 0
      ? `<path d="M${f(wx + ww / 2)},${wy + wh - 1} l-3.6,0 l3.6,-8 l3.6,8Z" fill="#1f7a3d"/><circle cx="${f(wx + ww / 2)}" cy="${wy + wh - 9.4}" r=".9" fill="${RED}"/>`
      : `<rect x="${f(wx + ww / 2 - 1)}" y="${wy + wh - 6}" width="2" height="5" fill="#fff"/><path d="M${f(wx + ww / 2)},${wy + wh - 9.4} q1,1.6 0,2.6 q-1,-1 0,-2.6Z" fill="#ff7b00"/>`;
    s += `<path d="M${f(wx)},${wy} h3.4 q-1.4,${wh / 2} 0,${wh} h-3.4Z M${f(wx + ww)},${wy} h-3.4 q1.4,${wh / 2} 0,${wh} h3.4Z" fill="${RED}" opacity=".9"/>`;
    s += `<path d="M${f(wx + ww / 2)},${wy} V${wy + wh} M${f(wx)},${wy + wh / 2} H${f(wx + ww)}" stroke="#f4ece0" stroke-width="1.3"/>`;
    s += `<rect x="${f(wx - 3)}" y="${wy + wh + 1.6}" width="${ww + 6}" height="2.6" rx="1.3" fill="#fff" ${ol(0.5)}/>`;
  }
  // door with a wreath and a lantern
  const dx = x + w * 0.1;
  const dh = 21;
  s += `<path d="M${f(dx)},${base} V${base - dh + 6} a6,6 0 0 1 12,0 V${base}Z" fill="url(#gWood)" ${ol(1)}/>`;
  s += `<rect x="${f(dx + 2)}" y="${base - 11}" width="3.4" height="8" fill="none" stroke="#3a2210" stroke-width=".5"/><rect x="${f(dx + 6.6)}" y="${base - 11}" width="3.4" height="8" fill="none" stroke="#3a2210" stroke-width=".5"/><circle cx="${f(dx + 10)}" cy="${base - 9}" r=".8" fill="${GOLD}"/>`;
  s += `<circle cx="${f(dx + 6)}" cy="${base - dh + 6}" r="3.6" fill="none" stroke="${INK}" stroke-width="3.4"/><circle cx="${f(dx + 6)}" cy="${base - dh + 6}" r="3.6" fill="none" stroke="#1f7a3d" stroke-width="2.4"/>${berry(dx + 4, base - dh + 4.4, 0.8)}${berry(dx + 8, base - dh + 7, 0.8)}<path d="M${f(dx + 6)},${base - dh + 9.6} l-2,2 M${f(dx + 6)},${base - dh + 9.6} l2,2" stroke="${RED}" stroke-width="1.2"/>`;
  s += `<rect x="${f(dx - 4.6)}" y="${base - 15}" width="3" height="4" rx=".6" fill="${GOLD}" ${ol(0.5)}/><circle cx="${f(dx - 3.1)}" cy="${base - 13}" r="6" fill="url(#glow)" opacity=".8"/>`;
  s += `<rect x="${f(dx - 2)}" y="${base}" width="16" height="2.4" fill="url(#gStone)" ${ol(0.5)}/>`;
  // snow drifted against the wall
  s += `<path d="M${x - 6},${base + 2} Q${x + w * 0.3},${base - 5} ${x + w * 0.55},${base + 1} T${x + w + 6},${base + 1} V${base + 6} H${x - 6}Z" fill="#fff" stroke="#c9dcf3" stroke-width=".8"/>`;
  return s;
}

function lamppost(x: number, base: number): string {
  return (
    `<ellipse cx="${x}" cy="${base + 2}" rx="34" ry="6" fill="url(#glow)" opacity=".55"/>` +
    `<path d="M${x - 7},${base} L${x - 4.4},${base - 9} H${x + 4.4} L${x + 7},${base}Z" fill="#1e2230" ${ol(1)}/>` +
    `<rect x="${x - 2.2}" y="${base - 78}" width="4.4" height="70" fill="#1e2230" ${ol(1)}/><path d="M${x - 0.8},${base - 76} V${base - 10}" stroke="#5a6280" stroke-width=".8"/>` +
    `<rect x="${x - 3.4}" y="${base - 34}" width="6.8" height="3" rx="1" fill="#1e2230" ${ol(0.7)}/><rect x="${x - 3.4}" y="${base - 64}" width="6.8" height="3" rx="1" fill="#1e2230" ${ol(0.7)}/>` +
    `<path d="M${x - 11},${base - 72} H${x + 11} M${x - 11},${base - 72} q-3,3 0,5 M${x + 11},${base - 72} q3,3 0,5" fill="none" stroke="#1e2230" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="${x}" cy="${base - 88}" r="30" fill="url(#glow)" opacity=".75"><animate attributeName="r" values="26;32;26" dur="3s" ${loop}/></circle>` +
    `<polygon points="${x - 7},${base - 96} ${x + 7},${base - 96} ${x + 5},${base - 78} ${x - 5},${base - 78}" fill="#ffe27a" ${ol(1)}/>` +
    `<path d="M${x},${base - 96} V${base - 78} M${x - 6},${base - 87} H${x + 6}" stroke="#1e2230" stroke-width="1"/>` +
    `<polygon points="${x - 9.4},${base - 96} ${x},${base - 105} ${x + 9.4},${base - 96}" fill="#1e2230" ${ol(1)}/><circle cx="${x}" cy="${base - 107}" r="2" fill="#1e2230"/>` +
    `<path d="M${x - 9},${base - 96.6} Q${x - 4},${base - 103} ${x},${base - 104} Q${x + 4},${base - 103} ${x + 9},${base - 96.6} Q${x},${base - 99} ${x - 9},${base - 96.6}Z" fill="#fff"/>` +
    `<circle cx="${x}" cy="${base - 48}" r="6.4" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="${base - 48}" r="6.4" fill="none" stroke="#1f7a3d" stroke-width="3.6"/>` +
    berry(x - 4, base - 52, 1.2) + berry(x + 5, base - 46, 1.2) + berry(x - 3, base - 43, 1.2) +
    `<path d="M${x},${base - 41.6} l-4,6 l2,0 M${x},${base - 41.6} l4,6 l-2,0" stroke="${RED}" stroke-width="1.8" fill="none"/><circle cx="${x}" cy="${base - 41.6}" r="1.8" fill="${RED}" ${ol(0.5)}/>`
  );
}

function fence(x1: number, x2: number, y: number): string {
  let s = `<rect x="${x1}" y="${y - 14}" width="${x2 - x1}" height="3" fill="url(#gWood)" ${ol(0.7)}/><rect x="${x1}" y="${y - 6}" width="${x2 - x1}" height="3" fill="url(#gWood)" ${ol(0.7)}/>`;
  s += `<path d="M${x1},${y - 14.4} H${x2}" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  for (let x = x1 + 2; x <= x2 - 2; x += 14) {
    s += `<path d="M${x - 2.4},${y + 2} V${y - 19} L${x},${y - 23} L${x + 2.4},${y - 19} V${y + 2}Z" fill="url(#gWood)" ${ol(0.8)}/><path d="M${x - 2.8},${y - 19.4} L${x},${y - 24} L${x + 2.8},${y - 19.4} Q${x},${y - 20.6} ${x - 2.8},${y - 19.4}Z" fill="#fff"/>`;
  }
  return s;
}

function sled(x: number, y: number): string {
  return (
    `<g transform="translate(${x},${y}) rotate(-6)">` +
    `<path d="M-22,6 H18 Q26,6 26,-2 Q26,-6 22,-6" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M-22,6 H18 Q26,6 26,-2 Q26,-6 22,-6" fill="none" stroke="${RED}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-16,6 V0 M-2,6 V0 M12,6 V0" stroke="${RED}" stroke-width="1.6"/>` +
    [-20, -12, -4, 4, 12].map((sx) => `<rect x="${sx}" y="-3" width="7" height="3" rx=".8" fill="url(#gWood)" ${ol(0.6)}/>`).join("") +
    `<path d="M-20,-3 Q-12,-5 18,-3" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M22,-6 Q34,-14 30,2 Q28,10 38,12" fill="none" stroke="#c8a060" stroke-width=".9"/></g>`
  );
}

function footprints(): string {
  let s = "";
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const x = 330 - 26 * t + Math.sin(t * 5) * 6;
    const y = 398 - 92 * t;
    const sc = 1 - t * 0.55;
    s += `<ellipse cx="${f(x + (i % 2 ? 3 : -3) * sc)}" cy="${f(y)}" rx="${f(2.4 * sc)}" ry="${f(1.2 * sc)}" fill="#b8cce8"/>`;
  }
  return s;
}

/** The front scene. `live` adds everything that moves; without it the scene is a still. */
function frontScene(live: boolean): string {
  const r = rng(404);
  let farLights = "";
  for (let i = 0; i < 16; i++) farLights += `<rect x="${f(30 + r() * 540)}" y="${f(226 + r() * 10)}" width="1.6" height="1.6" fill="${GOLD}" opacity=".8"/>`;
  let glints = "";
  for (let i = 0; i < 14; i++) glints += spark(f(20 + r() * 560) as unknown as number, f(336 + r() * 56) as unknown as number, 0.8);
  return (
    `<rect width="600" height="400" fill="url(#sky)"/><ellipse cx="300" cy="120" rx="360" ry="80" fill="#5a78b8" opacity=".12"/>` +
    starsWide(5, 120) +
    // moon
    `<circle cx="505" cy="80" r="52" fill="#fff6c8" opacity=".07"/><circle cx="505" cy="80" r="40" fill="#fff6c8" opacity=".1"/><circle cx="505" cy="80" r="28" fill="url(#gMoon)"/>` +
    `<g fill="#e0d098" opacity=".7"><circle cx="496" cy="72" r="5"/><circle cx="514" cy="92" r="6.4"/><circle cx="514" cy="68" r="2.6"/><circle cx="494" cy="92" r="3"/><circle cx="522" cy="80" r="2"/></g>` +
    cloud(420, 104, 2.4, "#9fb4e0", 0.22) + cloud(60, 66, 2.8, "#9fb4e0", 0.18) + cloud(190, 140, 2, "#9fb4e0", 0.15) +
    // Santa's sleigh crossing the sky
    (live ? `<g><animateTransform attributeName="transform" type="translate" values="-150 0;640 0" dur="40s" ${loop}/><g transform="translate(0,34) scale(1.1)">${sleighFig()}</g></g>` : "") +
    // Star of Bethlehem
    `<polygon points="300,70 236,262 364,262" fill="url(#beam)" opacity=".35"/>` +
    `<g transform="translate(300,58)"><circle r="40" fill="url(#glow)"><animate attributeName="r" values="32;46;32" dur="3s" ${loop}/></circle>` +
    `<polygon points="${star(0, 0, 52, 3.6, 4)}" fill="#fff6c8" ${ol(0.8)}/><polygon points="${star(0, 0, 28, 3.4, 4)}" transform="rotate(45)" fill="#ffe27a"/>` +
    `<polygon points="${star(0, 0, 13, 5.6, 8)}" fill="${GOLD}" ${ol(0.8)}/><circle r="4" fill="#fff"/></g>` +
    // far hills, pines and village lights
    `<path d="M0,238 Q80,206 170,228 T340,220 T600,224 V400 H0Z" fill="#7f9acb"/>` + farLights +
    [20, 52, 96, 140, 198, 398, 446, 520, 572].map((x, i) => pineBg(x, 234 - (i % 3) * 3, 1.1 + (i % 2) * 0.4, "#2a4a6a")).join("") +
    `<path d="M0,260 Q120,238 260,254 T600,248 V400 H0Z" fill="#b7cbe9"/>` +
    // mid hill: village and church
    `<path d="M0,282 Q150,260 300,276 T600,270 V400 H0Z" fill="url(#gSnow)"/>` +
    house(26, 284, 86, 42, "#8a4b38", "#3a2a3a", 2, true, 1, live) +
    house(414, 278, 66, 36, "#6a5a8a", "#2a2a40", 1, false, 2, live) +
    house(494, 282, 92, 44, "#8a6a38", "#3a2a2a", 2, false, 3, live) +
    `<g transform="translate(212.5,143) scale(1.75)">${churchFig()}</g>` +
    pineBg(150, 286, 1.9) + pineBg(126, 292, 1.2, "#0e3526") + pineBg(196, 282, 1.3) + pineBg(400, 284, 1.4) + pineBg(590, 276, 1.6, "#0e3526") +
    // foreground
    `<path d="M0,332 Q150,304 300,328 T600,320 V400 H0Z" fill="url(#gSnow)"/>` +
    `<path d="M0,350 Q140,334 300,352 T600,344 M40,380 Q200,366 360,382" fill="none" stroke="#c9dcf3" stroke-width="2"/>` +
    footprints() +
    fence(168, 254, 340) + fence(352, 446, 336) +
    `<g transform="translate(240,304) scale(.34)">${robin()}</g>` +
    `<g transform="translate(16,224) scale(1.45)">${treeFig()}</g>` +
    sled(166, 372) +
    lamppost(300, 376) +
    `<g transform="translate(466,236) scale(1.45)">${snowmanFig()}</g>` +
    glints +
    (live ? windStreaks() + snowWide(9, 44) + gustSnow(13, 34, -40, 560, 320, 396, 70, 190) + gustSnow(14, 56, -320, 300, 0, 320, -40, 60) : "")
  );
}

// "#front" is the one animated copy, drawn behind the whole board. Closed doors are
// transparent windows onto it. "#frontStill" is a frozen copy that a door flap shows
// only while it tilts, shakes or swings open: 24 animated copies would be far too slow.
const still = frontScene(false).replace(/<animate(Transform)?\b[^>]*\/>/g, "");
export const frontMarkup = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><g id="front">${frontScene(true)}</g><g id="frontStill">${still}</g></defs></svg>`;
