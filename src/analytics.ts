// GoatCounter events. count.js is only added to production builds, so in
// development window.goatcounter is missing and these calls do nothing.

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string; title: string; event: boolean }) => void };
  }
}

// Visits that use the ?day=N testing override are not counted as door events.
const testing = new URLSearchParams(location.search).has("day");

/** Record an event, e.g. track("door-7", "opened door 7") counts /advent-2026/door-7. */
export function track(name: string, title: string): void {
  if (testing) return;
  window.goatcounter?.count?.({ path: location.pathname + name, title: `${document.title} — ${title}`, event: true });
}
