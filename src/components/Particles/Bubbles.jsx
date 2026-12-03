import { useMemo } from "react";
import useInView from "../../hooks/useInView";
import "./Bubbles.css";

/**
 * Air bubbles that behave like the real thing:
 *  - tiny ones are spheres rising in thin, steady streams (a "fizz" chain);
 *  - bigger ones are flattened (oblate), rise faster, zigzag and wobble;
 *  - all of them grow slightly as the pressure drops on the way up.
 * Each bubble is three nested spans: rise (vertical travel), zig (side to
 * side) and shell (shape and shading), so every animation is a cheap transform.
 */

const rand = (min, max) => min + Math.random() * (max - min);

function buildBubbles(count) {
  const bubbles = [];

  // Streams of tiny bubbles, each from one fixed source point.
  const streams = Math.max(1, Math.round(count / 5));
  for (let s = 0; s < streams; s++) {
    const left = rand(6, 94);
    const duration = rand(9, 13);
    const drift = rand(-18, 18);
    const start = -rand(0, duration);
    const length = 5 + Math.floor(Math.random() * 4);
    for (let i = 0; i < length; i++) {
      bubbles.push({
        kind: "tiny",
        size: rand(2.5, 5),
        left,
        duration,
        delay: start - i * rand(0.28, 0.45),
        drift,
        zig: rand(0.5, 1.5),
        zigTime: rand(0.6, 0.9),
        opacity: rand(0.45, 0.7),
      });
    }
  }

  // Single larger bubbles: oblate, wobbling, zigzagging.
  for (let i = 0; i < count; i++) {
    const large = i % 4 === 0;
    const size = large ? rand(18, 30) : rand(7, 14);
    bubbles.push({
      kind: large ? "large" : "small",
      size,
      left: rand(4, 96),
      // Larger bubbles rise faster.
      duration: large ? rand(6.5, 8.5) : rand(8, 11),
      delay: -rand(0, 12),
      drift: rand(-40, 40),
      zig: large ? rand(6, 12) : rand(3, 6),
      zigTime: large ? rand(0.9, 1.3) : rand(0.7, 1),
      opacity: large ? rand(0.55, 0.8) : rand(0.4, 0.65),
    });
  }

  return bubbles;
}

export default function Bubbles({ count = 12 }) {
  const [ref, inView] = useInView("100px");
  const bubbles = useMemo(() => buildBubbles(count), [count]);

  return (
    <div ref={ref} className={`bubbles${inView ? " is-active" : ""}`} aria-hidden="true">
      {bubbles.map((b, index) => (
        <span
          key={index}
          className={`bubbles__rise bubbles__rise--${b.kind}`}
          style={{
            "--b-left": `${b.left}%`,
            "--b-size": `${b.size}px`,
            "--b-duration": `${b.duration}s`,
            "--b-delay": `${b.delay}s`,
            "--b-drift": `${b.drift}px`,
            "--b-zig": `${b.zig}px`,
            "--b-zig-time": `${b.zigTime}s`,
            "--b-opacity": b.opacity,
          }}
        >
          <span className="bubbles__zig">
            <span className="bubbles__shell" />
          </span>
        </span>
      ))}
    </div>
  );
}
