// Board, doors and the picture frame for each day. The artwork itself lives in
// scenes.ts (behind the doors) and front.ts (the calendar front).

import { scenes } from "./scenes";
export { frontMarkup } from "./front";

const INK = "#1b1b2f";
const GOLD = "#ffd23f";
const RED = "#c8102e";

export const COLS = 6;
export const ROWS = 4;
const CELL = 100; // front-scene units per door cell

export const defsMarkup = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d26"/><stop offset=".6" stop-color="#1c3366"/><stop offset="1" stop-color="#3d64a0"/></linearGradient>
</defs></svg>`;

/** Full-board background (visible in the gutters between the doors). */
export function boardBackground(): string {
  return `<svg class="bg" viewBox="0 0 ${COLS * CELL} ${ROWS * CELL}" aria-hidden="true"><use href="#front"/></svg>`;
}

/** The closed door: a window onto the front picture, with a number plate. */
export function doorFront(day: number, cell: number): string {
  const x = (cell % COLS) * CELL;
  const y = Math.floor(cell / COLS) * CELL;
  const cx = x + 26;
  const cy = y + 26;
  return `<svg viewBox="${x + 8} ${y + 8} 84 84" aria-hidden="true">
    <use class="art" href="#frontStill"/>
    <rect class="tint" x="${x + 9}" y="${y + 9}" width="82" height="82" rx="4" fill="#0a0f24" opacity=".32"/>
    <rect x="${x + 9}" y="${y + 9}" width="82" height="82" rx="4" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 10.5}" y="${y + 10.5}" width="79" height="79" rx="3" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
    <rect x="${x + 10.5}" y="${y + 10.5}" width="79" height="79" rx="3" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="2 3"/>
    <g class="plate"><circle cx="${cx}" cy="${cy}" r="13" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="${cx}" cy="${cy}" r="10.4" fill="none" stroke="#a87a10" stroke-width=".8"/>
    <text x="${cx}" y="${cy}" dy=".36em" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="${day > 9 ? 13 : 16}" letter-spacing="${day > 9 ? -0.6 : 0}" fill="${INK}">${day}</text></g>
    <circle cx="${x + 84}" cy="${y + 52}" r="3.2" fill="${RED}" stroke="${INK}" stroke-width="1.5"/><circle cx="${x + 83.2}" cy="${y + 51.2}" r=".9" fill="#fff" opacity=".7"/>
  </svg>`;
}

/** Behind-the-door picture for a day (1-24), 100 x 100 units. */
export function picture(day: number, badge = false): string {
  const tag = badge
    ? `<circle cx="11" cy="11" r="8.5" fill="${GOLD}" stroke="${INK}" stroke-width="1.6"/><text x="11" y="11" dy=".36em" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="${day > 9 ? 8 : 9.5}" letter-spacing="${day > 9 ? -0.4 : 0}" fill="${INK}">${day}</text>`
    : "";
  const scene = scenes[day] ?? (() => `<rect width="100" height="100" fill="#14213d"/>`);
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${scene()}${tag}</svg>`;
}
