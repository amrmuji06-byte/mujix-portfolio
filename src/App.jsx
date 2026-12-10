import { useTheme } from "./hooks/useTheme";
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

function App() {
  const { theme, toggle } = useTheme();

  return (
    <>
      <SkipLink />
      <Navbar theme={theme} onToggleTheme={toggle} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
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
