import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import HoodBanner from "./components/Hood/HoodBanner";
import SystemView from "./components/Sonar/SystemView";
import DepthGauge from "./components/DepthGauge/DepthGauge";
import CursorRipples from "./components/Effects/CursorRipples";
import useLiteExperience from "./hooks/useLiteExperience";
import useScrollDepth from "./hooks/useScrollDepth";

// Order is recruiter-first: who → what I shipped → proof → stack → me → reach me.
// Depth = stack layer: the gauge reads where you are in the ocean *and* the stack.
export default function App() {
  const lite = useLiteExperience();
  const { progress, meters } = useScrollDepth();

  return (
    <>
      {!lite && <CursorRipples />}
      <Navbar />
      <DepthGauge progress={progress} meters={meters} />
      <main>
        <Hero />
        <SystemView marker="00 / System view" />
        <Experience marker="01 / Experience" />
        <Projects marker="02 / Projects" />
        <Skills marker="03 / Skills" />
        <About marker="04 / About" />
        <Contact marker="05 / Contact" />
      </main>
      <HoodBanner />
    </>
  );
}
