// The site's core metaphor: scrolling down the ocean = going down the stack.
// Depths are the real oceanographic zone boundaries. Each zone gets an equal
// share of the page's scroll, so the gauge doesn't sit in one zone for most
// of the page.
export const DEPTH_ZONES = [
  { label: "Surface", layer: "Interface", from: 0 },
  { label: "Twilight Zone", layer: "API", from: 200 },
  { label: "Midnight Zone", layer: "Data", from: 1000 },
  { label: "Abyss", layer: "Security & infra", from: 4000 },
  { label: "Hadal Zone", layer: "Foundations", from: 6000 },
];

export const MAX_DEPTH = 7000;

const STOPS = [...DEPTH_ZONES.map((zone) => zone.from), MAX_DEPTH];

/** Scroll progress (0–1) → meters, piecewise so each zone spans equal scroll. */
export function progressToMeters(progress) {
  const segments = STOPS.length - 1;
  const scaled = Math.min(Math.max(progress, 0), 1) * segments;
  const i = Math.min(Math.floor(scaled), segments - 1);
  const t = scaled - i;
  return Math.round(STOPS[i] + (STOPS[i + 1] - STOPS[i]) * t);
}

/** Where a zone starts, as a 0–1 share of the scroll (for gauge ticks). */
export function zoneStartProgress(index) {
  return index / (STOPS.length - 1);
}

export function getDepthZone(meters) {
  return DEPTH_ZONES.reduce(
    (current, zone) => (meters >= zone.from ? zone : current),
    DEPTH_ZONES[0]
  );
}
