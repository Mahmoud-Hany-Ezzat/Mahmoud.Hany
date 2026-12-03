import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import useLiteExperience from "../../hooks/useLiteExperience";
import useAfterFirstPaint from "../../hooks/useAfterFirstPaint";

import Bubbles from "../Particles/Bubbles";
import AmbientSound from "../Audio/AmbientSound";
import profile from "../../data/profile";
import Hood from "../Hood/Hood";
import "./Hero.css";

const OceanScene = lazy(() => import("./OceanScene"));

const ease = [0.22, 1, 0.36, 1];

/** Phones and reduced-motion visitors get this instead of WebGL. */
function JellyfishSVG() {
  return (
    <svg className="hero__jelly" viewBox="0 0 120 240" fill="none" aria-hidden="true">
      <path className="hero__jelly-bell" d="M18 66C18 5 102 5 102 66Q90 83 78 69Q66 84 54 70Q42 83 30 69Q22 75 18 66Z" />
      <path d="M18 66Q60 44 102 66M36 60Q35 25 60 20Q85 25 84 60M60 20V57" />
      <g className="hero__jelly-tendrils">
        <path d="M32 73C10 110 65 120 36 156S42 198 28 220" />
        <path d="M49 75C76 108 20 128 53 164S40 201 52 235" />
        <path d="M65 75C44 111 95 120 66 156S80 199 65 220" />
        <path d="M83 73C107 110 56 122 87 159S78 188 91 205" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const lite = useLiteExperience();
  const load3D = useAfterFirstPaint(!lite);
  const enter = (delay) =>
    lite
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section className={`hero${lite ? " hero--lite" : ""}`} id="surface" aria-labelledby="hero-name">
      <div className="hero__scene" aria-hidden="true">
        {load3D && (
          <Suspense fallback={null}>
            <OceanScene />
          </Suspense>
        )}
      </div>

      <div className="hero__stage">
        <Hood
          align="right"
          note={
            lite
              ? "On this device the jellyfish is a CSS-animated SVG: no WebGL, so it stays light on battery and data."
              : "Procedural jellyfish: ~2,700 points, no model or texture. The bell pulse, tentacle waves and orange data pings all run in a vertex shader; the CPU advances one uniform per frame. three.js loads only after first paint."
          }
        />
        {lite && <JellyfishSVG />}
      </div>

      {!lite && <Bubbles count={8} />}

      <div className="hero__content">
        <div className="hero__copy">
          <motion.p className="hero__eyebrow" {...enter(0)}>
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            {profile.title} <span aria-hidden="true">·</span> {profile.location}
          </motion.p>

          <motion.h1 className="hero__name" id="hero-name" {...enter(0.05)}>
            Mahmoud <span>Hany.</span>
          </motion.h1>

          <motion.p className="hero__tagline" {...enter(0.12)}>
            I build real-time, secure web systems, from the database to the
            interface.
          </motion.p>

          <motion.div className="hero__actions" {...enter(0.2)}>
            <a href={profile.resume} className="hero__btn hero__btn--primary" download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <a href="#experience" className="hero__btn hero__btn--secondary">
              See my work <span aria-hidden="true">↘</span>
            </a>
            <span className="hero__socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </span>
          </motion.div>
        </div>

        <div className="hero__bar">
          <span className="hero__caption" aria-hidden="true">
            fig. 01 · {lite ? "jellyfish, SVG" : "procedural jellyfish, rendered live on your GPU"}
          </span>
          <a className="hero__scroll" href="#system">
            Scroll to dive <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <AmbientSound />
    </section>
  );
}
