import "./SectionDivider.css";

/**
 * A depth marker between two sections: a wave line with a sonar ping at its
 * centre and the section being entered. It has no height of its own, so it sits
 * across the seam without changing the layout.
 */
export default function SectionDivider({ index, label }) {
  return (
    <div className="divider" aria-hidden="true">
      <div className="divider__band">
        <svg className="divider__wave divider__wave--left" viewBox="0 0 400 20" preserveAspectRatio="none">
          <path d="M0 10Q25 2 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10" />
        </svg>
        <span className="divider__label">
          <span className="divider__ping" />
          <span className="divider__depth">↓ {index}</span>
          <span className="divider__zone">{label}</span>
        </span>
        <svg className="divider__wave divider__wave--right" viewBox="0 0 400 20" preserveAspectRatio="none">
          <path d="M0 10Q25 2 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10" />
        </svg>
      </div>
    </div>
  );
}
