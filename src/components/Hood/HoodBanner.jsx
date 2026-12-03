import { AnimatePresence, motion } from "framer-motion";
import useHoodMode from "../../hooks/useHoodMode";
import "./Hood.css";

/** Explains engineer mode while it's on, with a way out. */
export default function HoodBanner() {
  const [on, toggle] = useHoodMode();

  return (
    <AnimatePresence>
      {on && (
        <motion.aside
          className="hood-banner"
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hood-banner__tag" aria-hidden="true">&lt;/&gt;</span>
          <p>
            <strong>Under the hood is on.</strong> Yellow notes show how each part of
            this page is built. Scroll around, then switch it off any time.
          </p>
          <a
            href="https://github.com/Mahmoud-Hanyy"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <button type="button" onClick={toggle}>
            Turn off
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
