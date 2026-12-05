import { LazyMotion, domAnimation } from "framer-motion";
import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Content from "./components/Content/Content";
import Contact from "./components/Contact/Contact";
import SystemView from "./components/Sonar/SystemView";
import DepthGauge from "./components/DepthGauge/DepthGauge";
import SectionDivider from "./components/Layout/SectionDivider";
import CursorRipples from "./components/Effects/CursorRipples";
import useLiteExperience from "./hooks/useLiteExperience";
import useScrollDepth from "./hooks/useScrollDepth";

// Order is recruiter-first: who → what I shipped → proof → stack → me → reach me.
// Depth = stack layer: the gauge reads where you are in the ocean *and* the stack.
export default function App() {
  const lite = useLiteExperience();
  const { progress, meters } = useScrollDepth();

  // m.* components share one small feature set instead of the full motion bundle.
  return (
    <LazyMotion features={domAnimation} strict>
      {!lite && <CursorRipples />}
      <Navbar />
      <DepthGauge progress={progress} meters={meters} />
      <main>
        <Hero />
        <SectionDivider index="00" label="System view" />
        <SystemView marker="00 / System view" />
        <SectionDivider index="01" label="Experience" />
        <Experience marker="01 / Experience" />
        <SectionDivider index="02" label="Projects" />
        <Projects marker="02 / Projects" />
        <SectionDivider index="03" label="Skills" />
        <Skills marker="03 / Skills" />
        <SectionDivider index="04" label="About" />
        <About marker="04 / About" />
        <SectionDivider index="05" label="Content" />
        <Content marker="05 / Content" />
        <SectionDivider index="06" label="Contact" />
        <Contact marker="06 / Contact" />
      </main>
    </LazyMotion>
  );
}
