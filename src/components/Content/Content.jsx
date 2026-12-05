import { useEffect, useState } from "react";
import { m as motion } from "framer-motion";
import Bubbles from "../Particles/Bubbles";
import SeaLife from "../Hero/SeaLife";
import profile from "../../data/profile";
import useInView from "../../hooks/useInView";
import "../../styles/fieldLog.css";
import "./Content.css";

// Sample lessons for the phone preview: the format, not real posts.
const LESSONS = [
  {
    hook: "What is a closure?",
    code: ["function counter() {", "  let n = 0;", "  return () => ++n;", "}"],
    caption: "The inner function remembers n.",
  },
  {
    hook: "Stop nesting if-statements",
    code: ["if (!user) return;", "if (!user.active) return;", "", "sendWelcome(user);"],
    caption: "Return early, read top to bottom.",
  },
  {
    hook: "map vs forEach",
    code: ["const prices = items", "  .map(i => i.price);", "", "// map returns a new array"],
    caption: "Need the result? Use map.",
  },
];

const FORMATS = [
  { title: "One idea per video", body: "Each lesson covers a single concept, short enough to watch between tasks." },
  { title: "Code on screen", body: "Real snippets, typed out line by line, so you can follow along and copy them." },
  { title: "Plain language", body: "No jargon walls. The same way I explained code to 200+ students in class." },
];

const PLATFORMS = [
  { key: "tiktok", label: "TikTok", url: profile.tiktok },
  { key: "instagram", label: "Instagram", url: profile.instagram },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function PhonePreview() {
  const [ref, inView] = useInView("0px");
  const [index, setIndex] = useState(0);

  // Cycle the sample lessons while the phone is on screen.
  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % LESSONS.length), 5200);
    return () => clearInterval(id);
  }, [inView]);

  const lesson = LESSONS[index];

  return (
    <figure className="content-phone" ref={ref}>
      <div className="content-phone__frame">
        <div className="content-phone__notch" aria-hidden="true" />
        <div className="content-phone__progress" aria-hidden="true">
          {LESSONS.map((l, i) => (
            <span key={l.hook} className={i < index ? "is-done" : i === index ? "is-current" : ""} />
          ))}
        </div>
        <div className="content-phone__screen" key={index}>
          <p className="content-phone__hook">{lesson.hook}</p>
          <pre className="content-phone__code" aria-label={lesson.code.join("\n")}>
            {lesson.code.map((line, i) => (
              <code key={i} style={{ "--line": i }}>{line || " "}</code>
            ))}
          </pre>
          <p className="content-phone__caption">{lesson.caption}</p>
        </div>
        <div className="content-phone__rail" aria-hidden="true">
          <span className="content-phone__avatar">//</span>
          <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-9.3-9C1 8.5 3 5 6.5 5c2 0 3.4 1.1 4.5 2.6C12.1 6.1 13.5 5 15.5 5 19 5 21 8.5 19.3 12 17 16.4 12 21 12 21Z" /></svg>
          <svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4Z" /></svg>
          <svg viewBox="0 0 24 24"><path d="M5 4h14v17l-7-4.5L5 21Z" /></svg>
        </div>
      </div>
      <figcaption className="content-phone__fig">fig. 02 · the lesson format, sample code</figcaption>
    </figure>
  );
}

const { pseudo } = profile;

export default function Content({ marker }) {
  const links = PLATFORMS.filter((p) => p.url);

  return (
    <section className="content field-section" id="content" aria-labelledby="content-heading">
      <Bubbles count={20} />
      <SeaLife variant="ambient" school={0} />
      <div className="field-section__inner content__inner">
        <div className="content__copy">
          <motion.span className="field-section__marker" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.3 }}>
            {marker}
          </motion.span>
          <motion.h2 className="field-section__heading" id="content-heading" {...reveal()}>
            I also teach code,<br /><span>one short video at a time.</span>
          </motion.h2>
          <motion.p className="field-section__body" {...reveal(0.1)}>
            On TikTok and Instagram I run Pseudo, a channel of short
            programming tutorials: one concept, a few lines of code, explained
            simply. If I can explain it in a minute, I understand it well
            enough to build with it.
          </motion.p>

          <motion.div className="content__brand" {...reveal(0.12)}>
            <img src={pseudo.logo} alt={pseudo.name} className="content__brand-logo" width="1517" height="305" />
            <blockquote className="content__slogan">“{pseudo.slogan}”</blockquote>
            <span className="content__handle">{pseudo.handle}</span>
          </motion.div>

          <motion.ul className="content__formats" {...reveal(0.15)}>
            {FORMATS.map((f, i) => (
              <li key={f.title}>
                <span className="content__format-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              </li>
            ))}
          </motion.ul>

          {links.length > 0 && (
            <motion.div className="content__links" {...reveal(0.2)}>
              {links.map((p) => (
                <a key={p.key} href={p.url} target="_blank" rel="noreferrer" className={`content__link content__link--${p.key}`}>
                  Watch on {p.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </motion.div>
          )}
        </div>

        <motion.div className="content__visual" {...reveal(0.1)}>
          <PhonePreview />
        </motion.div>
      </div>
    </section>
  );
}
