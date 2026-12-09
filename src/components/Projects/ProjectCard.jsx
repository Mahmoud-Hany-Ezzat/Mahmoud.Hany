import { m as motion } from "framer-motion";
import previews from "../../data/previews.json";
import useInView from "../../hooks/useInView";
import "./ProjectCard.css";

/**
 * A screenshot of the live site in a slim browser frame. Hover (or focus)
 * scrolls slowly down the page; on touch screens it tours on its own while the
 * card is on screen. Screenshots come from `npm run capture`.
 */
function SitePreview({ project }) {
  const shot = previews[project.id];
  const [ref, inView] = useInView("0px");
  const host = project.url ? new URL(project.url).host : "";

  if (!shot) {
    return (
      <div className="project-card__frame">
        <div className="project-card__thumb-fallback" aria-hidden="true">
          <div className="project-card__thumb-fallback-mark">
            <span>{project.title.charAt(0)}</span>
          </div>
        </div>
      </div>
    );
  }

  // Longer pages tour for longer, at roughly the same reading speed.
  const tour = Math.max(4, (shot.height / shot.width) * 2.6);

  return (
    <div ref={ref} className={`project-card__frame site-preview${inView ? " is-in-view" : ""}`}>
      <div className="site-preview__bar" aria-hidden="true">
        <span className="site-preview__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="site-preview__url">{host}</span>
      </div>
      <div className="site-preview__viewport">
        <img
          className="site-preview__shot"
          src={shot.src}
          srcSet={`${shot.srcSmall} ${shot.width / 2}w, ${shot.src} ${shot.width}w`}
          sizes="(max-width: 760px) 90vw, 50vw"
          width={shot.width}
          height={shot.height}
          alt={`Screenshot of the ${project.title} website`}
          loading="lazy"
          decoding="async"
          style={{ "--tour": `${tour.toFixed(1)}s` }}
        />
        <span className="site-preview__hint" aria-hidden="true">
          <span>↓</span> Hover to scroll
        </span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      style={{ "--accent": index % 2 === 0 ? "#3FE8D3" : "#5EC9F0" }}
      aria-labelledby={`project-${project.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
    >
      <div className="project-card__showcase">
        <SitePreview project={project} />

        <div className="project-card__links">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="project-card__visit"
            >
              Visit live site ↗
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="project-card__code"
            >
              View Code ↗
            </a>
          )}
        </div>
      </div>

      <div className="project-card__meta">
        <span className="project-card__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-card__node" aria-hidden="true" />
        <span className="project-card__label">Dive report / {String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-card__title" id={`project-${project.id}`}>{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <ul className="project-card__stack" aria-label="Stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {project.report && (
          <dl className="project-card__report">
            <div>
              <dt>The brief</dt>
              <dd>{project.report.brief}</dd>
            </div>
            <div>
              <dt>What I built</dt>
              <dd>
                <ul>
                  {project.report.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Engineering notes</dt>
              <dd>{project.report.notes}</dd>
            </div>
          </dl>
        )}
      </div>
    </motion.article>
  );
}
