import { useEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView";
import Hood from "../Hood/Hood";
import "./Sonar.css";

// A simplified, honest diagram of how a real-time message moves through the
// systems Mahmoud builds. Every claim below comes from the résumé.
const NODES = [
  {
    id: "client",
    label: "Client A",
    sub: "React",
    x: 78, y: 118,
    detail: "React interface. Sends the message over REST and listens on a WebSocket for everything that comes back.",
  },
  {
    id: "guard",
    label: "Guard",
    sub: "XSS · SQLi",
    x: 186, y: 66,
    hot: true,
    detail: "Every input is parsed, sanitized and output-encoded before it goes anywhere: the hardening I applied across 7+ production modules.",
  },
  {
    id: "api",
    label: "API",
    sub: "Node · Express",
    x: 304, y: 112,
    detail: "Node.js and Express. Validates the payload, persists it, then hands it to the real-time hub, following API contracts agreed across countries.",
  },
  {
    id: "db",
    label: "PostgreSQL",
    sub: "indexed schema",
    x: 318, y: 252,
    detail: "Parameterized queries only, so injected SQL has nowhere to go. Schemas designed with relationships and indexes for query speed.",
  },
  {
    id: "ws",
    label: "WS hub",
    sub: "WebSockets",
    x: 196, y: 292,
    hot: true,
    detail: "Broadcasts the message to everyone in the conversation over WebSockets, delivered in under 100 ms. No polling, no refresh.",
  },
  {
    id: "client-b",
    label: "Client B",
    sub: "React",
    x: 82, y: 252,
    detail: "The other side of the conversation sees the message appear instantly.",
  },
];

const LINKS = [
  { id: "l1", from: "client", to: "guard", d: "M78 118 Q120 70 186 66" },
  { id: "l2", from: "guard", to: "api", d: "M186 66 Q260 60 304 112" },
  { id: "l3", from: "api", to: "db", d: "M304 112 Q340 180 318 252" },
  { id: "l4", from: "api", to: "ws", d: "M304 112 Q230 190 196 292" },
  { id: "l5", from: "ws", to: "client-b", d: "M196 292 Q130 300 82 252" },
];

const READOUTS = [
  { label: "Delivery", value: "<100", unit: "ms" },
  { label: "Inputs", value: "Encoded", unit: "" },
  { label: "Queries", value: "Param.", unit: "" },
];

/**
 * Interactive sonar view of a real-time system.
 * Each contact is a focusable button; selecting one explains that layer.
 */
export default function Sonar() {
  const [active, setActive] = useState("guard");
  const [viewRef, inView] = useInView("0px");
  const svgRef = useRef(null);
  const current = NODES.find((n) => n.id === active);

  // SMIL animations keep running off-screen; pause them with the section.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg?.pauseAnimations) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduced) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [inView]);

  const onNodeKey = (e, id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(id);
    }
  };

  return (
    <div className="sonar" ref={viewRef}>
      <figure className="sonar__screen">
        <Hood align="bottom" note="Pure SVG + SMIL, no canvas. Each contact is a keyboard-focusable button, and the animations pause via svg.pauseAnimations() once the section leaves the viewport." />
        <span className="sonar__title" aria-hidden="true">
          Sonar · live chat
        </span>
        <div className="sonar__scope">
          <div className="sonar__sweep" aria-hidden="true" />
          <svg ref={svgRef} viewBox="0 0 400 360" aria-labelledby="sonar-desc">
            <desc id="sonar-desc">
              A message travels from Client A through an input guard to the API,
              is stored in PostgreSQL, and is broadcast through a WebSocket hub to Client B.
            </desc>
            <g className="sonar__grid" aria-hidden="true">
              <circle cx="200" cy="180" r="60" />
              <circle cx="200" cy="180" r="120" />
              <circle cx="200" cy="180" r="175" />
              <path d="M200 0 V360 M20 180 H380" />
            </g>

            {LINKS.map((link) => (
              <path
                key={link.id}
                id={`sonar-${link.id}`}
                className={`sonar__link${link.from === active || link.to === active ? " is-active" : ""}`}
                d={link.d}
                aria-hidden="true"
              />
            ))}

            {LINKS.map((link, i) => (
              <circle key={`p-${link.id}`} className="sonar__ping" r="3.5" aria-hidden="true">
                <animateMotion dur="3s" begin={`${(i % 4) * 0.55}s`} repeatCount="indefinite">
                  <mpath href={`#sonar-${link.id}`} />
                </animateMotion>
              </circle>
            ))}

            {NODES.map((node) => (
              <g
                key={node.id}
                className={`sonar__node${node.hot ? " is-hot" : ""}${node.id === active ? " is-active" : ""}`}
                transform={`translate(${node.x} ${node.y})`}
                role="button"
                tabIndex={0}
                aria-pressed={node.id === active}
                aria-label={`${node.label}, ${node.sub}`}
                onMouseEnter={() => setActive(node.id)}
                onFocus={() => setActive(node.id)}
                onClick={() => setActive(node.id)}
                onKeyDown={(e) => onNodeKey(e, node.id)}
              >
                <circle className="sonar__hit" r="24" />
                <circle className="sonar__halo" r="14" />
                <circle className="sonar__dot" r="5" />
                <text className="sonar__label" y="-20" textAnchor="middle">{node.label}</text>
                <text className="sonar__sub" y="30" textAnchor="middle">{node.sub}</text>
              </g>
            ))}
          </svg>
        </div>

        <figcaption className="sonar__readouts">
          {READOUTS.map((r) => (
            <span key={r.label}>
              {r.label}
              <strong>
                {r.value}
                {r.unit && <small>{r.unit}</small>}
              </strong>
            </span>
          ))}
        </figcaption>
      </figure>

      <div className="sonar__detail" aria-live="polite">
        <span className="sonar__detail-label">
          Contact {String(NODES.indexOf(current) + 1).padStart(2, "0")} / {current.label}
          <i>Hover or tap a contact</i>
        </span>
        <p>{current.detail}</p>
      </div>
    </div>
  );
}
