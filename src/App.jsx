import { useCallback, useRef, useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { useAmbientPause, useReveal } from "./hooks/useReveal";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { shouldShowSplash } from "./hooks/useSplash";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import SkipLink from "./components/layout/SkipLink";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Leadership from "./components/sections/Leadership";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Splash from "./components/ui/Splash";

function App() {
  const { theme, toggle } = useTheme();
  // Read the session flag once, before either state initializer runs.
  const [showSplash] = useState(shouldShowSplash);
  const [splashDone, setSplashDone] = useState(() => !showSplash);
  const [entranceReady, setEntranceReady] = useState(() => !showSplash);
  const progressRef = useRef(null);

  const startEntrance = useCallback(() => setEntranceReady(true), []);
  const finishSplash = useCallback(() => {
    setEntranceReady(true);
    setSplashDone(true);
  }, []);

  // Reveals and the hero entrance begin as the splash starts sliding away.
  useReveal(entranceReady);
  useAmbientPause(entranceReady);
  useScrollProgress(progressRef);

  return (
    <>
      <div
        ref={progressRef}
        className="scroll-progress"
        aria-hidden="true"
      />
      <SkipLink />
      {!splashDone && (
        <Splash onExitStart={startEntrance} onDone={finishSplash} />
      )}
      <Navbar theme={theme} onToggleTheme={toggle} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero entranceReady={entranceReady} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
