import { useMemo } from "react";
import useInView from "../../hooks/useInView";
import "./SeaLife.css";

const FISH = [
  { x: 12, y: 36, size: 30 },
  { x: 55, y: 12, size: 23 },
  { x: 62, y: 61, size: 34 },
  { x: 111, y: 30, size: 26 },
  { x: 136, y: 76, size: 21 },
  { x: 173, y: 48, size: 28 },
  { x: 95, y: 91, size: 19 },
  { x: 197, y: 15, size: 22 },
];

// Larger drifters for the ambient sections: each section gets its own pair.
const DRIFTER_SETS = [
  ["turtle", "jelly"],
  ["turtle", "jelly"],
  ["seahorse", "jelly"],
  ["ray", "turtle"],
  ["jelly", "seahorse"],
  ["ray", "jelly"],
  ["jelly", "turtle"],
];

// Where each drifter sits and how it moves, by its slot in the pair.
const DRIFTER_SLOTS = [
  { left: "8%", top: "62%", duration: 30, delay: -6 },
  { left: "80%", top: "18%", duration: 26, delay: -14 },
];

function Drifter({ kind }) {
  if (kind === "turtle") {
    return (
      <svg viewBox="0 0 120 80" className="sea-life__turtle">
        <g className="sea-life__flipper sea-life__flipper--front"><path d="M70 30C80 12 98 6 108 10C100 20 88 30 74 38Z" /></g>
        <g className="sea-life__flipper sea-life__flipper--back"><path d="M36 46C26 56 14 60 8 58C12 50 22 44 34 40Z" /></g>
        <path d="M28 40C30 22 48 14 64 16C82 18 92 30 90 42C88 54 72 60 56 60C40 60 26 54 28 40Z" />
        <path className="sea-life__shell" d="M40 40L52 26L68 28L78 40L66 52L48 52Z M52 26L48 52 M68 28L66 52 M40 40H78" />
        <path d="M88 36C96 30 106 32 110 38C106 44 96 46 88 42Z" />
        <circle cx="102" cy="37" r="1.4" className="sea-life__eye" />
        <path d="M70 56C76 64 74 72 68 74C66 68 64 62 62 58Z" opacity="0.8" />
      </svg>
    );
  }
  if (kind === "jelly") {
    return (
      <svg viewBox="0 0 60 110" className="sea-life__jelly">
        <path className="sea-life__jelly-bell" d="M6 34C6 14 18 4 30 4C42 4 54 14 54 34C48 38 40 36 30 38C20 36 12 38 6 34Z" />
        <g className="sea-life__jelly-arms">
          <path d="M14 38C10 54 20 64 14 82M24 38C22 58 30 70 24 96M36 38C38 58 30 70 36 100M46 38C50 54 40 64 46 84" />
        </g>
      </svg>
    );
  }
  if (kind === "seahorse") {
    return (
      <svg viewBox="0 0 60 110" className="sea-life__seahorse">
        <path d="M30 10C40 8 48 14 46 22L58 24L46 30C44 40 36 44 36 54C36 64 44 68 42 80C40 92 30 96 26 104C22 96 30 90 30 82C30 72 22 66 22 54C22 42 30 36 28 28C22 26 20 14 30 10Z" />
        <path className="sea-life__fin" d="M22 56C14 54 12 62 20 66" />
        <path className="sea-life__ridges" d="M24 40H30M23 48H29M23 60H31M26 72H33" />
        <circle cx="36" cy="18" r="1.6" className="sea-life__eye" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 160" className="sea-life__mini-ray">
      <g className="sea-life__ray-wings">
        <path d="M107 54C80 66 41 43 10 19C20 64 45 98 100 89Z" />
        <path d="M113 54C140 66 179 43 210 19C200 64 175 98 120 89Z" />
      </g>
      <path d="M110 42C93 54 91 79 104 96L110 101L116 96C129 79 127 54 110 42Z" />
      <path className="sea-life__ray-tail" d="M110 93C112 118 99 135 116 153" />
    </svg>
  );
}

/** Distant schools and a few slow drifters, kept clear of the story. */
export default function SeaLife({ variant = "dive", school = 0 }) {
  const [ref, inView] = useInView("100px");
  const ambient = variant === "ambient";
  // Each group keeps its route for this mount, even while scroll state updates.
  const groups = useMemo(() => Array.from({ length: 2 }, (_, groupIndex) => {
    const duration = 48 + Math.random() * 28;
    const count = ambient ? 5 + Math.floor(Math.random() * 4) : 7;
    return {
      top: (ambient ? 16 : 48) + groupIndex * (ambient ? 40 : 20) + Math.random() * (ambient ? 20 : 8),
      duration,
      // Opposite halves of the cycle give us both directions straight away.
      delay: -duration * (groupIndex === 0 ? 0.1 + Math.random() * 0.25 : 0.6 + Math.random() * 0.25),
      bob: 10 + Math.random() * 18,
      fish: FISH.slice(0, count).map((fish) => ({
        ...fish,
        x: fish.x + Math.random() * 14,
        y: fish.y + Math.random() * 14,
        size: fish.size * (0.7 + Math.random() * 0.3),
      })),
    };
  }), [ambient]);

  return (
    <div ref={ref} className={`sea-life sea-life--${variant}${inView ? " is-active" : ""}`} aria-hidden="true">
      {groups.map((group, groupIndex) => (
        <div className="sea-life__route" key={groupIndex} style={{
          "--school-top": `${group.top}%`,
          "--swim-duration": `${group.duration}s`,
          "--swim-delay": `${group.delay}s`,
          "--swim-bob": `${group.bob}px`,
          "--rest-left": `${12 + groupIndex * 48}%`,
        }}>
          <div className="sea-life__school">
            {group.fish.map((fish, index) => (
              <svg key={index} className="sea-life__fish" viewBox="0 0 64 32" style={{ left: fish.x, top: fish.y, "--fish-size": `${fish.size}px`, "--fish-delay": `${index * -0.37 - school}s` }}>
                <path d="M8 16C17 3 34 5 46 15L58 7L55 16L58 25L46 18C30 28 18 29 8 16Z" />
                <path d="M25 8L35 2L39 11M28 25L37 30L39 22" opacity="0.6" />
                <path className="sea-life__fish-highlight" d="M14 14Q28 6 42 15" />
                <circle cx="16" cy="14" r="1" className="sea-life__eye" />
              </svg>
            ))}
          </div>
        </div>
      ))}
      {ambient && (DRIFTER_SETS[school] ?? DRIFTER_SETS[0]).map((kind, i) => (
        <div
          key={kind + i}
          className={`sea-life__drifter sea-life__drifter--${kind}${i ? " is-second" : ""}`}
          style={{
            left: DRIFTER_SLOTS[i].left,
            top: DRIFTER_SLOTS[i].top,
            "--drift-duration": `${DRIFTER_SLOTS[i].duration + school}s`,
            "--drift-delay": `${DRIFTER_SLOTS[i].delay - school * 2}s`,
          }}
        >
          <Drifter kind={kind} />
        </div>
      ))}
      {!ambient && (
      <div className="sea-life__ray">
        <svg viewBox="0 0 220 160" fill="none">
          <g className="sea-life__ray-wings">
            <path d="M107 54C80 66 41 43 10 19C20 64 45 98 100 89Z" />
            <path d="M113 54C140 66 179 43 210 19C200 64 175 98 120 89Z" />
          </g>
          <path d="M110 42C93 54 91 79 104 96L110 101L116 96C129 79 127 54 110 42Z" />
          <path className="sea-life__ray-tail" d="M110 93C112 118 99 135 116 153" />
          <path className="sea-life__ray-highlight" d="M103 54Q110 48 117 54" />
        </svg>
      </div>
      )}
    </div>
  );
}
