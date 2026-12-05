import { useEffect, useRef } from "react";
import { m as motion } from "framer-motion";
import "./SoundPrompt.css";

/**
 * Asked once per visit: browsers block autoplaying audio, so sound needs a
 * click anyway. A modal makes that a deliberate moment instead of a corner
 * button most visitors never notice.
 */
export default function SoundPrompt({ onAccept, onDecline }) {
  const dialogRef = useRef(null);
  const acceptRef = useRef(null);

  useEffect(() => {
    acceptRef.current?.focus();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onDecline();
        return;
      }
      // Keep focus inside the dialog.
      if (e.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
    };
  }, [onDecline]);

  return (
    <motion.div
      className="sound-prompt-overlay"
      onClick={onDecline}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        ref={dialogRef}
        className="sound-prompt"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sound-prompt-heading"
        aria-describedby="sound-prompt-body"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="sound-prompt__wave" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} style={{ "--i": i }} />
          ))}
        </span>
        <span className="sound-prompt__eyebrow">Before you dive</span>
        <h2 id="sound-prompt-heading" className="sound-prompt__heading">
          Dive in with <span>sound?</span>
        </h2>
        <p id="sound-prompt-body" className="sound-prompt__body">
          Soft underwater ambience, generated live in your browser. You can
          switch it off any time from the corner.
        </p>
        <div className="sound-prompt__actions">
          <button
            ref={acceptRef}
            type="button"
            className="sound-prompt__btn sound-prompt__btn--primary"
            onClick={onAccept}
          >
            Enable sound
          </button>
          <button
            type="button"
            className="sound-prompt__btn sound-prompt__btn--secondary"
            onClick={onDecline}
          >
            Continue muted
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
