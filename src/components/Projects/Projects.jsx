import { m as motion } from "framer-motion";
import Bubbles from "../Particles/Bubbles";
import SeaLife from "../Hero/SeaLife";
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";
import "../../styles/fieldLog.css";
import "./Projects.css";

export default function Projects({ marker }) {
  return (
    <section className="projects field-section" id="projects" aria-labelledby="projects-heading">
      <Bubbles count={20} />
      <SeaLife variant="ambient" school={4} />
      <div className="field-section__inner">
        <div className="field-section__header">
          <div className="field-section__intro">
            <motion.span className="field-section__marker" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.3 }}>
              {marker}
            </motion.span>
            <motion.h2 className="field-section__heading" id="projects-heading" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              Selected projects,<br /><span>live and open source.</span>
            </motion.h2>
            <motion.p className="field-section__body" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.1 }}>
              Personal builds you can open right now. Hover or focus a project to load a live preview, or jump straight to the code.
            </motion.p>
          </div>
          <motion.div className="field-section__note" initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: 0.1 }} aria-label={`${projects.length} selected projects`}>
            <span>Project archive</span>
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <span className="field-section__note-caption">Selected builds</span>
          </motion.div>
        </div>
        <div className="projects__log">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
