
import "./App.css";
import { useEffect, useState } from "react";

const words = ["AI DEVELOPER", "FULL STACK DEV", "INNOVATOR"];

function App() {
  // Typing Animation
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[wordIndex];

    if (charIndex < currentWord.length) {
      const timer = setTimeout(() => {
        setText(currentWord.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 120);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCharIndex(0);
      setText("");
      setWordIndex((wordIndex + 1) % words.length);
    }, 1800);

    return () => clearTimeout(timer);
  }, [charIndex, wordIndex]);

  // Scroll Reveal Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    document
      .querySelectorAll(".about, .skills, .projects, .contact")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          MUJI<span>X</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <p className="tag">✦ AI DEVELOPER PORTFOLIO</p>

        <h1>
          BUILDING THE
          <br />
          <span className="animated-text">
            {text}
            <span className="typing-cursor">|</span>
          </span>
        </h1>

        <p className="description">
          Hi, I'm Mujibur Rahman.
          <br />
          I create intelligent digital experiences
          with AI and modern technologies.
        </p>

        <div className="buttons">
          <a href="#projects" className="primary-btn">
            Explore Projects ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="ai-card">
          <div className="circle">
            <div className="core">AI</div>
          </div>

          <p>ARTIFICIAL INTELLIGENCE</p>
          <span>Innovate. Create. Evolve.</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about reveal" id="about">
        <p className="tag">// DEVELOPER PROFILE — MUJIX</p>

        <h2>
          BUILT TO
          <br />
          <span>THINK DIFFERENT.</span>
          <br />
          ENGINEER TO PERFORM.
        </h2>

        <p className="about-intro">
          I'm <span className="highlight">Mujiburrahman</span> —
          a Computer Science and Engineering student at
          M.A.M College of Engineering and Technology, Trichy,
          graduating in 2027.

          <br /><br />

          I don't just build interfaces. I build experiences,
          engineer systems, and turn ideas into software
          designed to work in the real world.

          <br /><br />

          With a focus on Full Stack Development, Frontend
          Engineering, and Python, I explore how technology
          can become faster, smarter, and more reliable.

          <br /><br />

          Beyond the screen, I'm fascinated by cars,
          driving, and the engineering behind performance.
          I bring that same mindset into every project —
          precision, efficiency, and attention to detail.

          <br /><br />

          <span className="highlight">My goal is simple:</span>

          <br />

          Build meaningful technology. Keep evolving.
          Make every line of code count.
        </p>

        <div className="about-stats">
          <div>
            <h3>2027</h3>
            <span>GRADUATION</span>
          </div>

          <div>
            <h3>FULL</h3>
            <span>STACK</span>
          </div>

          <div>
            <h3>∞</h3>
            <span>EVOLUTION</span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills reveal" id="skills">
        <p className="tag">// TECHNICAL ARSENAL</p>

        <h2>
          MY <span>SKILLS</span>
        </h2>

        <p className="skills-intro">
          Technologies I use to build intelligent
          and modern digital experiences.
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>01</h3>
            <h4>Frontend Development</h4>
            <p>HTML · CSS · JavaScript · React</p>
          </div>

          <div className="skill-card">
            <h3>02</h3>
            <h4>Backend Development</h4>
            <p>Python · Node.js · APIs</p>
          </div>

          <div className="skill-card">
            <h3>03</h3>
            <h4>AI & Automation</h4>
            <p>AI Tools · Smart Systems · Automation</p>
          </div>

          <div className="skill-card">
            <h3>04</h3>
            <h4>Creative Engineering</h4>
            <p>UI Design · Problem Solving · Innovation</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects reveal" id="projects">
        <p className="tag">// MY WORK</p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="project-grid">
          <div className="project-card">
            <span className="project-number">01 / AI & WEB</span>
            <h3>MUJIX Portfolio</h3>
            <p>
              Futuristic personal portfolio with neon UI,
              smooth animations and responsive design.
            </p>
            <div className="project-tech">
              React · CSS · JavaScript
            </div>
            <a href="#contact">Explore Project ↗</a>
          </div>

          <div className="project-card">
            <span className="project-number">02 / INTELLIGENCE</span>
            <h3>AI Assistant</h3>
            <p>
              Smart digital assistant designed to simplify
              interactions and automate daily tasks.
            </p>
            <div className="project-tech">
              Python · AI · Automation
            </div>
            <a href="#contact">Explore Project ↗</a>
          </div>

          <div className="project-card">
            <span className="project-number">03 / DEVELOPMENT</span>
            <h3>Smart Web</h3>
            <p>
              Modern responsive web experience with
              creative UI and smooth user interaction.
            </p>
            <div className="project-tech">
              HTML · CSS · JavaScript
            </div>
            <a href="#contact">Explore Project ↗</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact reveal" id="contact">
        <p className="tag">// INITIATE CONNECTION</p>

        <h2>
          LET'S BUILD THE <span>FUTURE.</span>
        </h2>

        <p className="contact-description">
          Have an idea, a project, or an opportunity?
          <br />
          Let's connect and create something extraordinary.
        </p>

        <div className="contact-buttons">
          <a
            href="mailto:amruji06@gmail.com"
            className="primary-btn"
          >
            SEND EMAIL ↗
          </a>

          <a
            href="https://[amrmuji06-byte](https://github.com/amrmuji06-byte)"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            GITHUB ↗
          </a>

          <a
            href="https://https://www.linkedin.com/in/mujiburrahman20"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            LINKEDIN ↗
          </a>
        </div>

        <p className="contact-status">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <h2 className="logo">
          MUJI<span>X</span>
        </h2>

        <p>© 2026 MUJIX · Powered by Creativity & AI</p>
        <p>Designed & Built by Mujibur Rahman</p>
      </footer>
    </div>
  );
}

export default App;
