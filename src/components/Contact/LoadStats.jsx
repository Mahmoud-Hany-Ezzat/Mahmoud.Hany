import { useEffect, useState } from "react";
import useLiteExperience from "../../hooks/useLiteExperience";
import Hood from "../Hood/Hood";

// A tab opened in the background doesn't paint until it's shown, which would
// make "first paint" look absurdly slow. If the page was ever hidden before
// it painted, the numbers don't describe the site, so we don't show them.
let hiddenBeforePaint = typeof document !== "undefined" && document.visibilityState !== "visible";
if (typeof document !== "undefined") {
  const onHide = () => {
    if (document.visibilityState !== "visible" && !performance.getEntriesByName("first-contentful-paint").length) {
      hiddenBeforePaint = true;
    }
  };
  document.addEventListener("visibilitychange", onHide);
}

const fmt = (ms) => (ms == null ? "…" : ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`);

/**
 * Real numbers from this visit, read from the Performance API — nothing here
 * is hard-coded. Shows that an immersive page can still paint fast.
 */
export default function LoadStats() {
  const lite = useLiteExperience();
  const [stats, setStats] = useState({ fcp: null, lcp: null, ready3d: null });

  useEffect(() => {
    if (typeof PerformanceObserver === "undefined") return;
    const observers = [];

    const watch = (type, onEntry) => {
      try {
        const po = new PerformanceObserver((list) => list.getEntries().forEach(onEntry));
        po.observe({ type, buffered: true });
        observers.push(po);
      } catch {
        // entry type unsupported in this browser (e.g. LCP in Safari)
      }
    };

    watch("paint", (e) => {
      if (e.name === "first-contentful-paint") setStats((s) => ({ ...s, fcp: e.startTime }));
    });
    watch("largest-contentful-paint", (e) => setStats((s) => ({ ...s, lcp: e.startTime })));
    watch("mark", (e) => {
      if (e.name === "3d-ready") setStats((s) => ({ ...s, ready3d: e.startTime }));
    });

    return () => observers.forEach((po) => po.disconnect());
  }, []);

  if (hiddenBeforePaint) return null;

  return (
    <div className="load-stats" aria-label="Page load measured in your browser">
      <Hood align="above" note="Live Performance API data from your visit: paint + largest-contentful-paint entries and a performance.mark() set when the first WebGL context is created." />
      <span className="load-stats__label">This visit</span>
      <span>
        First paint <strong>{fmt(stats.fcp)}</strong>
      </span>
      {stats.lcp != null && (
        <span>
          Main content <strong>{fmt(stats.lcp)}</strong>
        </span>
      )}
      <span>
        3D scene{" "}
        <strong>
          {lite ? "skipped on this device" : stats.ready3d == null ? "streams in after paint" : `${fmt(stats.ready3d)}, after paint`}
        </strong>
      </span>
    </div>
  );
}
