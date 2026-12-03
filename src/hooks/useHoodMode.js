import { useSyncExternalStore } from "react";

// "Under the hood" engineer mode. The source of truth is a class on <html>,
// so pure-CSS annotations (see components/Hood) react with no re-renders;
// React components subscribe through this tiny external store.
const KEY = "hood-mode";
const listeners = new Set();

function read() {
  return document.documentElement.classList.contains("hood-on");
}

export function setHoodMode(on) {
  document.documentElement.classList.toggle("hood-on", on);
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    // storage blocked (private mode): the toggle still works for this visit
  }
  listeners.forEach((fn) => fn());
}

// Restore the visitor's choice before first paint of the React tree.
try {
  if (localStorage.getItem(KEY) === "1") document.documentElement.classList.add("hood-on");
} catch {
  // ignore
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export default function useHoodMode() {
  const on = useSyncExternalStore(subscribe, read, () => false);
  return [on, () => setHoodMode(!on)];
}
