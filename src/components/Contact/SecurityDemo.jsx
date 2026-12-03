import { useId, useMemo, useState } from "react";
import Hood from "../Hood/Hood";
import "./SecurityDemo.css";

// Runs entirely in the browser: nothing typed here is sent anywhere.
const SAMPLES = [
  { label: "XSS · script tag", value: "<script>alert('hi')</script>" },
  { label: "XSS · onerror", value: '<img src=x onerror="alert(1)">' },
  { label: "SQL injection", value: "' OR 1=1; DROP TABLE messages; --" },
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

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Output encoding: the five characters that let text turn into markup. */
export function encodeHTML(value) {
  return value.replace(/[&<>"']/g, (ch) => ENTITIES[ch]);
}

export default function SecurityDemo({ onThreatChange }) {
  const [input, setInput] = useState("");
  const inputId = useId();

  const threats = useMemo(
    () => CHECKS.filter((check) => check.test.test(input)).map((check) => check.name),
    [input]
  );

  const update = (value) => {
    setInput(value);
    onThreatChange?.(CHECKS.some((check) => check.test.test(value)));
  };

  const encoded = encodeHTML(input);
  const hasInput = input.trim().length > 0;

  return (
    <div className="sec-demo">
      <Hood align="right" note="Real code: encodeHTML() escapes & < > &quot; ' and the query panel shows a parameterized statement. Pattern checks only drive the verdict and the shark; safety never depends on detecting an attack." />
      <div className="sec-demo__head">
        <span className="sec-demo__eyebrow">Security check / live, in your browser</span>
        <h3>Try to break it.</h3>
        <p>
          Paste an attack into the message box. The shark reacts to anything
          suspicious, but what actually keeps you safe is output encoding and
          parameterized queries, the same defenses I applied across 7+
          production modules.
        </p>
      </div>

      <label className="sec-demo__label" htmlFor={inputId}>
        Message
      </label>
      <textarea
        id={inputId}
        className="sec-demo__input"
        rows={2}
        spellCheck={false}
        autoComplete="off"
        placeholder="<img src=x onerror=alert(1)>"
        value={input}
        onChange={(e) => update(e.target.value)}
      />
      <div className="sec-demo__samples" aria-label="Example attacks">
        {SAMPLES.map((sample) => (
          <button type="button" key={sample.label} onClick={() => update(sample.value)}>
            {sample.label}
          </button>
        ))}
        {hasInput && (
          <button type="button" className="sec-demo__clear" onClick={() => update("")}>
            Clear
          </button>
        )}
      </div>

      <div className="sec-demo__panels">
        <div className="sec-demo__panel">
          <span>1 · Rendered as text, after encoding</span>
          <code>{hasInput ? encoded : "—"}</code>
        </div>
        <div className="sec-demo__panel">
          <span>2 · Sent to PostgreSQL as</span>
          <code>
            INSERT INTO messages (body) VALUES ($1);
            <br />
            <em>-- $1 = {hasInput ? JSON.stringify(input) : "…"}</em>
          </code>
        </div>
      </div>

      <p className={`sec-demo__verdict${threats.length ? " is-threat" : ""}`} aria-live="polite">
        {!hasInput && "Waiting for input. Nothing you type leaves this page."}
        {hasInput && threats.length === 0 && "Clean message. Encoded and stored like any other."}
        {threats.length > 0 &&
          `Neutralized: ${threats.join(", ")}. It renders as harmless text and is stored as data, never as code.`}
      </p>
    </div>
  );
}
