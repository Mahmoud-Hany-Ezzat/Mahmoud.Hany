import { m as motion } from "framer-motion";
import profile from "../../data/profile";
import Sonar from "./Sonar";
import SeaLife from "../Hero/SeaLife";
import "./SystemView.css";

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

/** First stop below the hero: the numbers, and a system on sonar. */
export default function SystemView({ marker }) {
  return (
    <section className="system" id="system" aria-labelledby="system-heading">
      <SeaLife variant="ambient" school={6} />
      <div className="system__inner">
        <div className="system__copy">
          <span className="system__marker">{marker}</span>
          <motion.h2 className="system__heading" id="system-heading" {...reveal}>
            What's under the surface,
            <br />
            <span>on sonar.</span>
          </motion.h2>
          <motion.p className="system__body" {...reveal}>
            A simplified view of how I build real-time features. Follow a
            message from one screen to another, and select any contact to see
            what that layer does.
          </motion.p>

          <dl className="system__stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  {stat.unit && <span>{stat.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Sonar />
      </div>
    </section>
  );
}
