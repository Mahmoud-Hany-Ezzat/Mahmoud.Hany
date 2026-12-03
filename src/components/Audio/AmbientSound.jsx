import { useState } from "react";
import useUnderwaterAmbience from "./useUnderwaterAmbience";
import Hood from "../Hood/Hood";
import "./AmbientSound.css";

/**
 * Underwater ambience, synthesized in-browser (see useUnderwaterAmbience.js
 * — no audio file needed). Off by default and offered as a small, always
 * visible toggle: nobody has to dismiss anything before reading the page.
 */
export default function AmbientSound() {
  const [playing, setPlaying] = useState(false);
  const { start, stop } = useUnderwaterAmbience();

  const toggle = () => {
    if (playing) {
      stop();
    } else {
      start();
    }
    setPlaying((p) => !p);
  };

  return (
    <button
      type="button"
      className="ambient-sound"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Mute underwater ambience" : "Play underwater ambience"}
    >
      <Hood align="above" note="No audio file: synthesized live with the Web Audio API. Filtered brown noise, a slow LFO on the filter for current, and randomly timed sine blips for bubbles." />
      <span className={`ambient-sound__icon ${playing ? "is-on" : ""}`} />
      {playing ? "Ambience on" : "Ambience off"}
    </button>
  );
}
