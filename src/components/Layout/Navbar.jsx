import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import profile from "../../data/profile";
import "./Navbar.css";

const LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#content", label: "Content" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="navbar">
        <a href="#surface" className="navbar__mark" aria-label="Mahmoud Hany — back to top">
          {/* Same monogram as the favicon: MH riding a wave. */}
          <svg className="navbar__logo" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="navbar-logo-edge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3fe8d3" />
                <stop offset="1" stopColor="#2a7fd4" />
              </linearGradient>
              <clipPath id="navbar-logo-clip">
                <rect width="64" height="64" rx="16" />
              </clipPath>
            </defs>
            <rect x="1" y="1" width="62" height="62" rx="15" fill="#071f38" stroke="url(#navbar-logo-edge)" strokeWidth="2" />
            <g clipPath="url(#navbar-logo-clip)">
              <path
                className="navbar__logo-wave"
                d="M-28 48c6-5 14 5 20 0s14 5 20 0 14 5 20 0 14 5 20 0 14 5 20 0"
                stroke="#3fe8d3"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
            <path
              className="navbar__logo-letters"
              d="M12 39V22l9 10 9-10v17m7-17v17m15-17v17M37 30h15"
              stroke="#e8f5fb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <ul className="navbar__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href={profile.resume} className="navbar__cv" download>
              Resume ↓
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
                <a href={profile.resume} download onClick={() => setMenuOpen(false)}>
                  Resume ↓
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
