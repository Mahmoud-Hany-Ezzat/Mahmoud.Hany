import "./Hood.css";

/**
 * An "Under the hood" annotation. Invisible until engineer mode is switched
 * on (html.hood-on), then it pins a short note about how the element it sits
 * in was built. The parent must be positioned (relative/absolute/fixed).
 */
// `align` takes one or more of: left, right, bottom, beside, above.
export default function Hood({ note, align = "left" }) {
  const placement = align.split(" ").map((a) => `hood--${a}`).join(" ");
  return (
    <span className={`hood ${placement}`} role="note">
      <span className="hood__tag" aria-hidden="true">&lt;/&gt;</span>
      {note}
    </span>
  );
}
