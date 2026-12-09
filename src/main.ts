import "@fontsource/cinzel-decorative/latin-700.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "@fontsource/eb-garamond/latin-600.css";
import "./style.css";
import { treats } from "./content";
import { boardBackground, defsMarkup, doorFront, frontMarkup, picture } from "./art";
import { sceneDefsMarkup } from "./scenes";
import { seasonOf } from "./season";
import { track } from "./analytics";

const STORAGE_KEY = "advent-opened-v1";
const DAYS = 24;

/** The "current" day of December. Override with ?day=N for testing. */
function currentDay(): number {
  const override = new URLSearchParams(location.search).get("day");
  if (override !== null) {
    const n = Number(override);
    if (Number.isInteger(n)) return n;
  }
  const now = new Date();
  if (now.getMonth() < 11) return 0; // before December
  return now.getMonth() === 11 ? now.getDate() : DAYS + 1;
}

interface Saved {
  season: number;
  days: number[];
}

function loadOpened(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as Saved | number[];
    // Before seasons were recorded, a plain list was saved; that was Advent 2026.
    const saved: Saved = Array.isArray(parsed) ? { season: 2026, days: parsed } : parsed;
    return saved.season === seasonOf(new Date()) ? new Set(saved.days) : new Set();
  } catch {
    return new Set();
  }
}

function saveOpened(opened: Set<number>): void {
  const saved: Saved = { season: seasonOf(new Date()), days: [...opened] };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

/** Fixed shuffle so door positions look random but are stable. */
function doorOrder(): number[] {
  const order = Array.from({ length: DAYS }, (_, i) => i + 1);
  let seed = 2024;
  for (let i = order.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

let today = currentDay();
const opened = loadOpened();
const app = document.querySelector<HTMLElement>("#app")!;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function daysLeft(): string {
  if (today < 1) return "December hasn\u2019t begun yet \u2013 come back on the first";
  if (today > DAYS) return "A very merry Christmas";
  const left = DAYS + 1 - today;
  return `${left}\u00a0${left === 1 ? "sleep" : "sleeps"} until Christmas`;
}

function buildDoor(day: number, cell: number): HTMLButtonElement {
  const door = el("button", "door");
  door.type = "button";
  door.dataset.day = String(day);
  door.innerHTML = `<span class="behind">${picture(day, true)}</span><span class="flap">${doorFront(day, cell)}</span>`;
  refreshDoor(door, day);
  door.addEventListener("click", () => onDoorClick(door, day));
  door.addEventListener("animationend", () => door.classList.remove("shake"));
  return door;
}

function refreshDoor(door: HTMLButtonElement, day: number): void {
  const isOpen = opened.has(day);
  const locked = day > today;
  door.classList.toggle("open", isOpen);
  door.classList.toggle("locked", locked);
  door.setAttribute("aria-disabled", String(locked));
  door.setAttribute(
    "aria-label",
    locked ? `Door ${day}, locked until ${day} December` : `Door ${day}${isOpen ? ", opened" : ""}`,
  );
}

function onDoorClick(door: HTMLButtonElement, day: number): void {
  checkDate();
  if (day > today) {
    door.classList.remove("shake");
    void door.offsetWidth; // restart animation
    door.classList.add("shake");
    track(`door-${day}-locked`, `tried locked door ${day}`);
    return;
  }
  if (opened.has(day)) track(`door-${day}-again`, `reopened door ${day}`);
  else track(`door-${day}`, `opened door ${day}`);
  opened.add(day);
  saveOpened(opened);
  refreshDoor(door, day);
  showTreat(day);
}

function showTreat(day: number): void {
  const treat = treats[day - 1]!;
  const dialog = document.querySelector<HTMLDialogElement>("#treat")!;
  dialog.querySelector(".treat-day")!.textContent = `${day}\u00a0December`;
  dialog.querySelector(".treat-pic")!.innerHTML = picture(day);
  dialog.querySelector(".treat-title")!.textContent = treat.title;
  dialog.querySelector(".treat-text")!.textContent = treat.text;
  if (!dialog.open) dialog.showModal();
}

function render(): void {
  const header = el("header");
  header.append(el("h1", undefined, "Advent Calendar"), el("p", "subtitle", daysLeft()));

  const board = el("div", "board");
  board.insertAdjacentHTML("afterbegin", boardBackground());
  const grid = el("div", "grid");
  doorOrder().forEach((day, cell) => grid.append(buildDoor(day, cell)));
  board.append(grid);

  const dialog = el("dialog");
  dialog.id = "treat";
  dialog.innerHTML = `
    <p class="treat-day"></p>
    <div class="treat-pic" aria-hidden="true"></div>
    <h2 class="treat-title"></h2>
    <p class="treat-text"></p>
    <button type="button" class="close">Lovely</button>`;
  dialog.querySelector(".close")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  const reset = el("button", "foot-link", "Close all doors");
  reset.type = "button";
  reset.addEventListener("click", () => {
    track("close-all-doors", "closed all doors");
    opened.clear();
    saveOpened(opened);
    grid.querySelectorAll<HTMLButtonElement>(".door").forEach((d) => {
      refreshDoor(d, Number(d.dataset.day));
    });
  });

  const about = el("button", "foot-link", "About");
  about.type = "button";
  about.setAttribute("popovertarget", "about");
  const home = el("a", "foot-link", "john.hartnup.uk");
  home.setAttribute("href", "/");
  const footer = el("footer", "foot");
  footer.append(reset, about, home);
  footer.insertAdjacentHTML(
    "beforeend",
    `<div id="about" popover>
      <p>This was 100% vibe-coded in December 2026 using Claude Opus 5.5, primarily to see what it could do. All the pictures and animations, not just the code, were generated by Claude from a brief prompt. <a href="https://github.com/ukslim/advent-2026">[source on GitHub]</a></p>
      <p><a href="/">john.hartnup.uk</a></p>
    </div>`,
  );

  footer.querySelector("#about")!.addEventListener("toggle", (e) => {
    if ((e as ToggleEvent).newState === "open") track("about", "opened About");
  });

  app.replaceChildren(header, board, dialog, footer);
}

document.body.insertAdjacentHTML("afterbegin", defsMarkup + sceneDefsMarkup + frontMarkup);
render();

/**
 * The page may stay open for days, so look at the date again at midnight, when
 * the page comes back into view (a sleeping laptop misses the midnight timer),
 * and whenever a door is clicked.
 */
function checkDate(): void {
  const now = currentDay();
  if (now === today) return;
  today = now;
  document.querySelector(".subtitle")!.textContent = daysLeft();
  document.querySelectorAll<HTMLButtonElement>(".door").forEach((d) => refreshDoor(d, Number(d.dataset.day)));
}
function checkAtMidnight(): void {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  setTimeout(() => {
    checkDate();
    checkAtMidnight();
  }, midnight.getTime() - now.getTime() + 1000);
}
checkAtMidnight();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkDate();
});
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("svg").forEach((svg) => svg.pauseAnimations());
}
