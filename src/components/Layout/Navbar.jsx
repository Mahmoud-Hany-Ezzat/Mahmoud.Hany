import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import profile from "../../data/profile";
import useHoodMode from "../../hooks/useHoodMode";
import "./Navbar.css";

const LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoodOn, toggleHood] = useHoodMode();

  const hoodButton = (className, onDone) => (
    <button
      type="button"
      className={className}
      aria-pressed={hoodOn}
      onClick={() => {
        toggleHood();
        onDone?.();
      }}
    >
      <span aria-hidden="true">&lt;/&gt;</span> Under the hood
    </button>
  );

  return (
    <>
      <nav className="navbar">
        <a href="#surface" className="navbar__mark" aria-label="Mahmoud Hany — back to top">
          MH
        </a>

        <ul className="navbar__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>{hoodButton("navbar__hood")}</li>
          <li>
            <a href={profile.resume} className="navbar__cv" download>
              Résumé ↓
            </a>
          </li>
        </ul>

        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="navbar-mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Rendered as a sibling of <nav>, not a child — <nav> has its own
          backdrop-filter (for the scroll-blur effect), and backdrop-filter
          on an ancestor creates a new containing block for any
          position:fixed descendant. Nested inside <nav>, this menu's
          inset:0 was resolving against the navbar's own ~60px box instead
          of the viewport. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="navbar-mobile-menu"
            className="navbar__mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05 }}
                >
                  <a href={l.href} onClick={() => setMenuOpen(false)}>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + LINKS.length * 0.05 }}
              >
                {hoodButton("navbar__hood navbar__hood--mobile", () => setMenuOpen(false))}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + LINKS.length * 0.05 }}
              >
                <a href={profile.resume} download onClick={() => setMenuOpen(false)}>
                  Résumé ↓
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
