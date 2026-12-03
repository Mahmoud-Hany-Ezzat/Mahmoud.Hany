import { useEffect, useId, useMemo, useRef, useState } from "react";
import SharkFace from "./SharkFace";
import "./SecurityDemo.css";

// Runs entirely in the browser: nothing typed here is sent anywhere.
const ATTACKS = [
  {
    tag: "XSS",
    name: "Script injection",
    desc: "Tries to run its own JavaScript in other visitors' browsers.",
    value: "<script>alert('hi')</script>",
  },
  {
    tag: "XSS",
    name: "Booby-trapped image",
    desc: "Hides code in an image that fails to load on purpose.",
    value: '<img src=x onerror="alert(1)">',
  },
  {
    tag: "SQL injection",
    name: "Drop the table",
    desc: "Tries to trick the database into deleting every message.",
    value: "' OR 1=1; DROP TABLE messages; --",
  },
];

const CHECKS = [
  { name: "<script> tag", test: /<\s*\/?\s*script/i },
  { name: "inline event handler", test: /\bon[a-z]+\s*=/i },
  { name: "javascript: URL", test: /javascript\s*:/i },
  { name: "injected HTML element", test: /<\s*(iframe|img|svg|object|embed|link|style)\b/i },
  { name: "SQL boolean bypass", test: /['"]\s*(or|and)\s+['"\w]+\s*=\s*['"\w]+/i },
  { name: "stacked SQL statement", test: /;\s*(drop|delete|update|insert|alter|truncate)\b/i },
  { name: "SQL comment", test: /(--|\/\*)/ },
];

const POKES = ["Hey! I'm on duty.", "Attacks only, please.", "Try an attack below ↓", "Still hungry."];

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Output encoding: the five characters that let text turn into markup. */
export function encodeHTML(value) {
  return value.replace(/[&<>"']/g, (ch) => ENTITIES[ch]);
}

const findThreats = (value) => CHECKS.filter((check) => check.test.test(value)).map((check) => check.name);

export default function SecurityDemo({ onThreatChange }) {
  const [input, setInput] = useState("");
  const [bite, setBite] = useState(0);
  const [poke, setPoke] = useState(null);
  const inputId = useId();
  const sharkRef = useRef(null);
  const pokeTimer = useRef(0);

  const threats = useMemo(() => findThreats(input), [input]);
  const hasInput = input.trim().length > 0;

  const update = (value, { launched = false } = {}) => {
    const next = findThreats(value);
    // Chomp on every launched attack, and when typing turns up a new threat.
    if (next.length && (launched || next.join() !== threats.join())) setBite((n) => n + 1);
    setInput(value);
    onThreatChange?.(next.length > 0);
  };

  const pokeShark = () => {
    setBite((n) => n + 1);
    setPoke(POKES[Math.floor(Math.random() * POKES.length)]);
    clearTimeout(pokeTimer.current);
    pokeTimer.current = setTimeout(() => setPoke(null), 2200);
  };

  useEffect(() => () => clearTimeout(pokeTimer.current), []);

  // The shark's eye follows the cursor while it is over the panel.
  const look = (e) => {
    const shark = sharkRef.current;
    if (!shark) return;
    const r = shark.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * 0.43);
    const dy = e.clientY - (r.top + r.height * 0.32);
    const d = Math.hypot(dx, dy) || 1;
    shark.style.setProperty("--look-x", (dx / d).toFixed(2));
    shark.style.setProperty("--look-y", (dy / d).toFixed(2));
  };

  const mood = !hasInput ? "idle" : threats.length ? "threat" : "clean";
  const message =
    poke ??
    (mood === "idle"
      ? "Feed me an attack. I'll catch it."
      : mood === "clean"
        ? "Clean message. Nothing to bite."
        : `Chomp! Caught: ${threats[0]}${threats.length > 1 ? ` +${threats.length - 1} more` : ""}.`);

  const encoded = encodeHTML(input);

  return (
    <div className="sec-demo" onPointerMove={look}>
      <div ref={sharkRef}>
        <SharkFace mood={mood} bite={bite} onPoke={pokeShark} message={message} />
      </div>

      <div className="sec-demo__head">
        <span className="sec-demo__eyebrow">Security check / live, in your browser</span>
        <h3>Try to break it.</h3>
        <p>
          A live demo of how I protect apps. Launch a real attack below, or
          write your own, and watch it get neutralized. Nothing you type
          leaves this page.
        </p>
      </div>

      <p className="sec-demo__step">
        <span aria-hidden="true">1</span> Pick an attack to launch
      </p>
      <div className="sec-demo__attacks" role="group" aria-label="Example attacks">
        {ATTACKS.map((attack) => (
          <button
            type="button"
            key={attack.name}
            className="sec-demo__attack"
            aria-pressed={input === attack.value}
            onClick={() => update(attack.value, { launched: true })}
          >
            <span className="sec-demo__attack-tag">{attack.tag}</span>
            <span className="sec-demo__attack-name">{attack.name}</span>
            <span className="sec-demo__attack-desc">{attack.desc}</span>
            <code className="sec-demo__attack-code">{attack.value}</code>
            <span className="sec-demo__attack-cta" aria-hidden="true">
              Launch attack <span>▶</span>
            </span>
          </button>
        ))}
      </div>

      <label className="sec-demo__step" htmlFor={inputId}>
        <span aria-hidden="true">2</span> …or type your own message
      </label>
      <div className="sec-demo__field">
        <textarea
          id={inputId}
          className="sec-demo__input"
          rows={2}
          spellCheck={false}
          autoComplete="off"
          placeholder="Write anything, harmless or not"
          value={input}
          onChange={(e) => update(e.target.value)}
        />
        {hasInput && (
          <button type="button" className="sec-demo__clear" onClick={() => update("")}>
            Clear
          </button>
        )}
      </div>

      <p className="sec-demo__step">
        <span aria-hidden="true">3</span> See how it's defused
      </p>
      <div className="sec-demo__panels">
        <div className="sec-demo__panel">
          <span>Shown on the page as plain text</span>
          <code>{hasInput ? encoded : "—"}</code>
        </div>
        <div className="sec-demo__panel">
          <span>Sent to PostgreSQL as data, not code</span>
          <code>
            INSERT INTO messages (body) VALUES ($1);
            <br />
            <em>-- $1 = {hasInput ? JSON.stringify(input) : "…"}</em>
          </code>
        </div>
      </div>

      <p className={`sec-demo__verdict${threats.length ? " is-threat" : ""}`} aria-live="polite">
        {!hasInput && "Waiting for an attack. Nothing you type leaves this page."}
        {hasInput && threats.length === 0 && "Clean message. Encoded and stored like any other."}
        {threats.length > 0 &&
          `Neutralized: ${threats.join(", ")}. It shows up as harmless text and is stored as data, never run as code.`}
      </p>
      <p className="sec-demo__note">
        The shark only spots attacks. What actually keeps you safe is output
        encoding and parameterized queries, the same defenses I applied across
        7+ production modules.
      </p>
    </div>
  );
}
