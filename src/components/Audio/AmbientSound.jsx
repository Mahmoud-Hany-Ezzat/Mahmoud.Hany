import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import useUnderwaterAmbience from "./useUnderwaterAmbience";
import SoundPrompt from "./SoundPrompt";
import "./AmbientSound.css";

// The visitor's answer, kept across visits: "on" or "off".
const CHOICE_KEY = "sound-choice";

const readChoice = () => {
  try {
    return localStorage.getItem(CHOICE_KEY);
  } catch {
    return null;
  }
};

const saveChoice = (on) => {
  try {
    localStorage.setItem(CHOICE_KEY, on ? "on" : "off");
  } catch {
    // Storage can be unavailable (private mode); the modal just asks again.
  }
};

/**
 * Underwater ambience, synthesized in-browser (see useUnderwaterAmbience.js;
 * no audio file). The modal asks once, on the first visit. The answer is
 * remembered: "on" restarts the ambience on later visits, "off" stays
 * silent. The corner toggle changes the answer at any time.
 */
export default function AmbientSound() {
  const [choice] = useState(readChoice);
  const [playing, setPlaying] = useState(choice === "on");
  const [showPrompt, setShowPrompt] = useState(false);
  const { start, stop } = useUnderwaterAmbience();

  useEffect(() => {
    if (choice === "on") {
      // Browsers may hold audio until the first click or key press;
      // the hook resumes it then.
      start();
      return undefined;
    }
    if (choice === "off") return undefined;
    // First visit: let the hero land, then ask.
    const id = setTimeout(() => setShowPrompt(true), 700);
    return () => clearTimeout(id);
    // Runs once on mount, with the choice read at load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const accept = useCallback(() => {
    start();
    setPlaying(true);
    setShowPrompt(false);
    saveChoice(true);
  }, [start]);

  const decline = useCallback(() => {
    setShowPrompt(false);
    saveChoice(false);
  }, []);

  const toggle = () => {
    const next = !playing;
    if (next) start();
    else stop();
    setPlaying(next);
    saveChoice(next);
  };

  return (
    <>
      {/* Rendered on <body> so no section stacking context can cover it. */}
      {createPortal(
        <AnimatePresence>
          {showPrompt && <SoundPrompt onAccept={accept} onDecline={decline} />}
        </AnimatePresence>,
        document.body
      )}

      <button
        type="button"
        className="ambient-sound"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Mute underwater ambience" : "Play underwater ambience"}
      >
        <span className={`ambient-sound__icon ${playing ? "is-on" : ""}`} />
        {playing ? "Sound on" : "Sound off"}
      </button>
    </>
  );
}
