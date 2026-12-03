import Hood from "../Hood/Hood";
import "./DepthGauge.css";
import { DEPTH_ZONES, getDepthZone, zoneStartProgress } from "../../data/depthZones";

export default function DepthGauge({ meters, progress }) {
  const zone = getDepthZone(meters);

  return (
    <aside className="depth-gauge" aria-hidden="true">
      <Hood align="beside" note="useScrollDepth: one passive scroll listener throttled to requestAnimationFrame. Progress maps piecewise onto real ocean zone depths, and each zone names a stack layer." />
      <div className="depth-gauge__track">
        <div className="depth-gauge__fill" style={{ height: `${progress * 100}%` }} />
        {DEPTH_ZONES.slice(1).map((z, i) => (
          <span
            key={z.label}
            className={`depth-gauge__tick${meters >= z.from ? " is-passed" : ""}`}
            style={{ top: `${zoneStartProgress(i + 1) * 100}%` }}
          />
        ))}
        <div className="depth-gauge__marker" style={{ top: `${progress * 100}%` }} />
      </div>
      <div className="depth-gauge__readout">
        <span className="depth-gauge__meters">{meters.toLocaleString("en-US")}m</span>
        <span className="depth-gauge__zone">{zone.label}</span>
        <span className="depth-gauge__layer">{zone.layer}</span>
      </div>
    </aside>
  );
}
