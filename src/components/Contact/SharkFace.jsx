import "./SharkFace.css";

/**
 * The security demo's guard: a shark head peeking into the panel.
 *  - its eye follows the cursor (--look-x / --look-y, set by the parent);
 *  - mood "idle" | "clean" | "threat" changes the eye and the jaw;
 *  - every new attack (bite key) plays a lunge-and-chomp;
 *  - clicking it makes it snap too.
 */
export default function SharkFace({ mood, bite, onPoke, message }) {
  return (
    <div className={`shark-face is-${mood}`}>
      <button
        type="button"
        className="shark-face__btn"
        onClick={onPoke}
        aria-label="Poke the security shark"
      >
        <svg
          key={bite}
          className={`shark-face__svg${bite ? " is-biting" : ""}`}
          viewBox="0 0 150 112"
          aria-hidden="true"
        >
          {/* Mouth interior, seen when the jaw drops. */}
          <path className="shark-face__mouth" d="M20 61 L136 63 L136 96 C96 94 52 82 20 63 Z" />

          {/* Lower jaw, hinged near the gills. */}
          <g className="shark-face__jaw">
            <path className="shark-face__belly" d="M20 61 C46 64 92 65 150 64 L150 104 C104 104 56 90 20 63 Z" />
            <path
              className="shark-face__teeth"
              d="M34 64 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -5 l4 5 l4 -5 l4 5"
            />
          </g>

          {/* Head and snout. */}
          <path
            className="shark-face__head"
            d="M150 6 C108 4 56 16 18 50 C12 55 13 60 20 61 C60 63 104 64 150 63 Z"
          />
          {/* Countershading along the mouth line. */}
          <path className="shark-face__shade" d="M22 60 C60 62 104 63 150 62 L150 55 C108 57 62 56 30 54 Z" />
          <path
            className="shark-face__teeth shark-face__teeth--top"
            d="M30 61 l4 6 l4 -6 l4 7 l4 -7 l4 7 l4 -7 l4 7 l4 -7 l4 7 l4 -7 l4 7 l4 -7 l4 6 l4 -6 l4 5 l4 -5"
          />

          {/* Gills. */}
          <path className="shark-face__gill" d="M112 30 q-6 13 0 26 M121 28 q-6 14 0 28 M130 27 q-6 14 0 29" />

          {/* Eye: white glint follows the cursor, lid handles blinks and squints. */}
          <g className="shark-face__eye">
            <circle cx="64" cy="36" r="7" className="shark-face__eyeball" />
            <circle cx="64" cy="36" r="3.2" className="shark-face__pupil" />
            <circle cx="62" cy="34" r="1.4" className="shark-face__glint" />
            <path className="shark-face__brow" d="M54 26 L74 30" />
          </g>
          {/* Nostril. */}
          <path className="shark-face__nostril" d="M30 46 q4 -2 8 0" />
        </svg>
      </button>
      <p className="shark-face__bubble" aria-hidden="true">
        {message}
      </p>
    </div>
  );
}
