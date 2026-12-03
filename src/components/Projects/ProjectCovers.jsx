import "./ProjectCovers.css";

/**
 * Hand-built covers for the project cards: SVG + CSS, no image files.
 * Each one carries its project's mood and hints at a real feature:
 *  - Balady Cafe: a warm Egyptian ahwa at night, bilingual title, steaming cup;
 *  - Nova: a running shoe drifting through deep water, cycling its colourways.
 * Hovering a card still swaps in the live site.
 */

function HoverHint() {
  return (
    <span className="pcover__hint">
      <span aria-hidden="true">●</span> Hover for live preview
    </span>
  );
}

/* ---------- Balady Cafe ---------- */
function BaladyCover() {
  return (
    <div className="pcover pcover--balady">
      <svg className="pcover__bg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="balady-glow" cx="72%" cy="58%" r="70%">
            <stop offset="0" stopColor="#c7792f" />
            <stop offset="0.45" stopColor="#6b3214" />
            <stop offset="1" stopColor="#21100a" />
          </radialGradient>
          {/* Mashrabiya-style eight-point star lattice. */}
          <pattern id="balady-lattice" width="44" height="44" patternUnits="userSpaceOnUse">
            <rect x="12" y="12" width="20" height="20" fill="none" stroke="#f3c77a" strokeWidth="1" />
            <rect x="12" y="12" width="20" height="20" fill="none" stroke="#f3c77a" strokeWidth="1" transform="rotate(45 22 22)" />
            <path d="M0 22H8M36 22H44M22 0V8M22 36V44" stroke="#f3c77a" strokeWidth="1" />
          </pattern>
          <radialGradient id="balady-lamp" r="0.5">
            <stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="balady-fade" x1="0" x2="1">
            <stop offset="0" stopColor="#21100a" stopOpacity="0.9" />
            <stop offset="0.55" stopColor="#21100a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#balady-glow)" />
        <rect width="640" height="400" fill="url(#balady-lattice)" opacity="0.16" />
        <rect width="640" height="400" fill="url(#balady-fade)" />

        {/* Arch framing the cup. */}
        <g transform="translate(392 70)">
          <path d="M0 330V118C0 52 52 8 100 0C148 8 200 52 200 118V330Z" fill="rgba(20, 8, 3, 0.45)" />
          <path d="M0 330V118C0 52 52 8 100 0C148 8 200 52 200 118V330" fill="none" stroke="#f3c77a" strokeOpacity="0.55" strokeWidth="2" />
          <path d="M14 330V122C14 62 60 22 100 14C140 22 186 62 186 122V330" fill="none" stroke="#f3c77a" strokeOpacity="0.22" strokeWidth="1" />

          {/* Steam. */}
          <g className="pcover__steam" fill="none" stroke="#fbeedd" strokeLinecap="round" strokeWidth="3.5">
            <path d="M84 196C74 176 94 166 84 142" />
            <path d="M102 192C92 168 114 158 102 128" />
            <path d="M120 196C110 178 130 168 120 146" />
          </g>

          {/* Saucer and cup. */}
          <ellipse cx="100" cy="292" rx="70" ry="11" fill="#e9d6bb" />
          <ellipse cx="100" cy="289" rx="52" ry="6" fill="#cdb592" />
          <path d="M146 236C168 232 172 262 146 268" fill="none" stroke="#f4e6d0" strokeWidth="7" strokeLinecap="round" />
          <path d="M52 220H148C146 258 130 286 100 286C70 286 54 258 52 220Z" fill="#f4e6d0" />
          <path d="M55 238H145L142 252H58Z" fill="#27a497" />
          <path d="M58 246H142" stroke="#f3c77a" strokeWidth="1.5" />
          <ellipse cx="100" cy="220" rx="48" ry="6" fill="#3b1d0e" />
          <ellipse cx="100" cy="220" rx="48" ry="6" fill="none" stroke="#f3c77a" strokeWidth="1.5" />
        </g>

        {/* Fanous (lantern) hanging top-right. */}
        <g className="pcover__lantern" transform="translate(590 0)">
          <circle cx="0" cy="96" r="58" fill="url(#balady-lamp)" />
          <path d="M0 0V44" stroke="#f3c77a" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M-10 44H10L16 58H-16Z" fill="#c99a4b" />
          <path d="M-16 58H16L22 90L12 124H-12L-22 90Z" fill="#ffcf73" fillOpacity="0.85" stroke="#c99a4b" strokeWidth="2" />
          <path d="M0 58V124M-22 90H22" stroke="#c99a4b" strokeWidth="1.5" />
          <path d="M-12 124H12L6 134H-6Z" fill="#c99a4b" />
        </g>
      </svg>

      <div className="pcover__text">
        <span className="pcover__eyebrow">Ahwa · Sharm El Sheikh</span>
        <span className="pcover__arabic" lang="ar" dir="rtl">قهوة بلدي</span>
        <span className="pcover__title">Balady Cafe</span>
        <span className="pcover__chips">
          <span>عربي · EN</span>
          <span>Open-now status</span>
        </span>
      </div>
      <HoverHint />
    </div>
  );
}

/* ---------- Nova ---------- */

// A fixed field of glowing plankton (seeded, so it is identical on every render).
const STARS = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 70 }, () => ({
    x: rand() * 640,
    y: rand() * 400,
    r: rand() * 1.4 + 0.3,
    d: rand() * 4,
  }));
})();

const COLORWAYS = [
  { id: "lagoon", a: "#3fe8d3", b: "#1f8c82" },
  { id: "current", a: "#5ec9f0", b: "#2a5fd4" },
  { id: "coral", a: "#ff8a6a", b: "#ff6b4a" },
];

// A side-on running shoe (heel left, toe right), reused per colourway.
const SHOE_UPPER =
  "M24 104C22 80 26 56 38 40C44 32 56 30 66 36C80 44 92 50 108 52C140 56 176 64 214 78C246 90 276 92 294 100C298 102 296 104 292 104Z";
const SHOE_SOLE = "M20 108C18 122 30 132 56 132H252C278 132 298 124 302 110L298 102L24 104Z";

function NovaCover() {
  return (
    <div className="pcover pcover--nova">
      <svg className="pcover__bg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="nova-sky" cx="70%" cy="40%" r="80%">
            <stop offset="0" stopColor="#0f3a52" />
            <stop offset="0.5" stopColor="#0a2e4d" />
            <stop offset="1" stopColor="#061a30" />
          </radialGradient>
          <radialGradient id="nova-nebula" r="0.5">
            <stop offset="0" stopColor="#3fe8d3" stopOpacity="0.28" />
            <stop offset="1" stopColor="#3fe8d3" stopOpacity="0" />
          </radialGradient>
          {COLORWAYS.map((c) => (
            <linearGradient key={c.id} id={`nova-${c.id}`} x1="0" x2="1" y1="0" y2="0.4">
              <stop offset="0" stopColor={c.b} />
              <stop offset="1" stopColor={c.a} />
            </linearGradient>
          ))}
        </defs>
        <rect width="640" height="400" fill="url(#nova-sky)" />
        <circle cx="470" cy="120" r="190" fill="url(#nova-nebula)" />
        <g className="pcover__stars">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${-s.d}s` }} />
          ))}
        </g>
        {/* Orbits. */}
        <g fill="none" stroke="#3fe8d3" strokeOpacity="0.22">
          <ellipse cx="440" cy="250" rx="230" ry="62" transform="rotate(-12 440 250)" />
          <ellipse cx="440" cy="250" rx="170" ry="40" transform="rotate(-12 440 250)" strokeDasharray="3 7" />
        </g>
        {/* Speed lines. */}
        <g stroke="#ffffff" strokeOpacity="0.25" strokeLinecap="round" strokeWidth="2">
          <path d="M210 220H290M190 244H300M226 268H296" />
        </g>

        <g className="pcover__shoe" transform="translate(270 132) scale(1.1)">
          <ellipse cx="160" cy="150" rx="140" ry="9" fill="#000" fillOpacity="0.35" />
          {COLORWAYS.map((c, i) => (
            <g key={c.id} className="pcover__colorway" style={{ animationDelay: `${-i * 3}s` }}>
              <path d={SHOE_UPPER} fill={`url(#nova-${c.id})`} />
            </g>
          ))}
          <path d={SHOE_SOLE} fill="#e8f5fb" />
          <path d="M28 118H296" stroke="#9fc7dc" strokeWidth="2" />
          {/* Toe cap, heel tab, panel line and laces. */}
          <path d="M236 88C262 90 284 96 294 101L292 104H232Z" fill="#ffffff" fillOpacity="0.22" />
          <path d="M30 46L22 30L34 27L42 38Z" fill="#ffffff" fillOpacity="0.85" />
          <path d="M40 92C100 94 170 90 236 96" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" />
          <g fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeLinecap="round" strokeWidth="2.5">
            <path d="M112 58L122 72M128 61L138 76M144 65L154 80M160 70L169 83" />
          </g>
          <circle cx="54" cy="70" r="5" fill="#ffffff" fillOpacity="0.8" />
        </g>
      </svg>

      <div className="pcover__text">
        <span className="pcover__eyebrow">Concept · live 3D product page</span>
        <span className="pcover__title pcover__title--nova">NOVA</span>
        <span className="pcover__swatches" aria-hidden="true">
          {COLORWAYS.map((c, i) => (
            <span
              key={c.id}
              style={{ "--sw-a": c.a, "--sw-b": c.b, animationDelay: `${-i * 3}s` }}
            />
          ))}
          <em>3 colourways</em>
        </span>
      </div>
      <HoverHint />
    </div>
  );
}

const COVERS = { balady: BaladyCover, nova: NovaCover };

export default function ProjectCover({ cover }) {
  const Cover = COVERS[cover];
  return Cover ? <Cover /> : null;
}
