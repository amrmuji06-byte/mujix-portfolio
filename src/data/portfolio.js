// Single source of truth for all site content.
// Edit text here; components only render it.
//
// Rules:
//  - Never invent facts. Anything unknown is `null` / empty with a TODO.
//  - Components hide any element whose value is missing, so no broken links.

export const site = {
  name: "Mujibur Rahman A",
  brand: "MUJIX",
  title: "Mujibur Rahman A | Frontend & React Developer — MUJIX",
  description:
    "Mujibur Rahman A (MUJIX) is a frontend and React developer from Tiruchirappalli, India, building accessible interfaces and Python automations.",
  // TODO: set to the production URL after the first Vercel deploy.
  // While this is null, index.html intentionally omits the canonical URL
  // and og:url tags instead of inventing a domain.
  url: null,
  locale: "en",
};

export const profile = {
  name: "Mujibur Rahman A",
  location: "Tiruchirappalli, Tamil Nadu, India",
  roles: ["Frontend Developer", "React Developer", "Python Enthusiast"],
  valueStatement:
    "I build fast, accessible React interfaces and use Python to automate the rest.",
  availability: "Open to internships / entry-level roles",
  email: "amrmuji06@gmail.com",
  // Phone stays hidden unless you set show: true.
  phone: { number: "", show: false },
  socials: {
    github: "https://github.com/amrmuji06-byte",
    linkedin: "https://www.linkedin.com/in/mujiburrahman20",
  },
  resume: {
    href: "/Mujibur-Rahman-A-Resume.pdf",
    downloadName: "Mujibur-Rahman-A-Resume.pdf",
    // TODO: set to true after adding the PDF to /public.
    enabled: false,
  },
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export const sections = {
  about: { eyebrow: "About", title: "A bit about me" },
  skills: { eyebrow: "Skills", title: "What I work with" },
  projects: { eyebrow: "Projects", title: "Selected work" },
  experience: { eyebrow: "Experience", title: "Where I’ve worked" },
  education: { eyebrow: "Education", title: "Education & certifications" },
  leadership: { eyebrow: "Leadership", title: "Leadership & volunteering" },
  contact: {
    eyebrow: "Contact",
    title: "Let’s talk",
    intro:
      "I’m looking for internships and entry-level roles. The quickest way to reach me is email.",
  },
};

export const about = {
  summary:
    "I’m a final-year Computer Science and Engineering student in Tiruchirappalli who enjoys turning interface ideas into fast, responsive React experiences. My internships taught me to build clean UI with HTML, CSS and JavaScript and to work with backend developers on web performance. I also use Python for data processing and automation, and I’m currently building an LLM agent that calls real Python functions for accurate results. I mentor juniors in JavaScript fundamentals and I’m looking for internships and entry-level roles.",
  facts: [
    { label: "Location", value: "Tiruchirappalli, Tamil Nadu, India" },
    { label: "Education", value: "B.E. Computer Science and Engineering" },
    { label: "Focus", value: "Frontend / React, with Python" },
  ],
};

export const skills = [
  {
    id: "frontend",
    title: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "languages",
    title: "Languages",
    items: ["JavaScript (ES6+)", "Python", "Java"],
  },
  {
    id: "backend-cloud",
    title: "Backend, Data & Cloud",
    items: ["MySQL", "AWS"],
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

// Project fields:
//  tech       -> chips (hidden if empty)
//  links      -> buttons (each hidden if null)
//  visual     -> { src, alt } image or null (card falls back to a typographic panel)
export const projects = [
  {
    id: "ecommerce",
    title: "E-Commerce Website",
    pitch:
      "A responsive storefront covering the full shopping flow, from search to payment.",
    period: null,
    status: null,
    // TODO: confirm the tech stack used for this project, then list it here.
    tech: [],
    highlights: [
      "Product search and filtering, wishlist, cart and order management in one responsive storefront.",
      "User authentication and database integration behind the shopping flow.",
      "Online payment support, wrapped in a deliberate black-and-white visual theme.",
    ],
    links: {
      // TODO: add repo URL (or leave null to hide the button)
      repo: null,
      // TODO: add live demo URL (or leave null to hide the button)
      live: null,
    },
    // TODO: add screenshots, e.g. { src: "/projects/ecommerce.webp", alt: "..." }
    visual: null,
  },
  {
    id: "llm-agent",
    title: "Autonomous LLM Tool-Calling Agent",
    pitch:
      "An agent that turns natural-language requests into real Python function calls for exact results.",
    period: "April 2026 – present",
    status: "Self-initiated",
    tech: ["Python", "LangChain", "OpenAI API", "Pydantic"],
    highlights: [
      "Understands natural-language input and detects the user’s intent.",
      "Extracts structured data from the request and passes it to Python functions.",
      "Runs code for accurate calculations instead of relying on AI-generated text alone.",
    ],
    links: {
      // TODO: add repo URL (or leave null to hide the button)
      repo: null,
      live: null,
    },
    // TODO: add a screenshot or an SVG architecture diagram
    visual: null,
  },
  {
    id: "portfolio",
    title: "MUJIX Portfolio",
    pitch:
      "This site: a fast, accessible, single-page portfolio with a light and dark theme.",
    period: null,
    status: null,
    tech: ["React 19", "Vite", "Tailwind CSS"],
    highlights: [
      "Frontend-only static site with all content in one editable data file.",
      "Accessible by design: semantic landmarks, keyboard navigation and reduced-motion support.",
      "Light and dark themes that follow the system setting and remember your choice.",
    ],
    links: {
      // Assumes the GitHub repo is public at this address.
      repo: "https://github.com/amrmuji06-byte/mujix-portfolio",
      // TODO: add the Vercel URL after the first deploy
      live: null,
    },
    visual: null,
  },
];

// Reverse-chronological. Do NOT state a total internship count anywhere.
export const experience = [
  {
    id: "scripting-spider",
    kind: "internship",
    role: "Python Developer Intern",
    org: "Scripting Spider Pvt. Ltd.",
    period: "Jun 2026 – Jul 2026",
    bullets: [
      "Wrote Python scripts that automated data-processing tasks.",
      "Helped debug and test internal tools.",
    ],
  },
  {
    id: "nisc",
    kind: "internship",
    role: "Front End Development Intern",
    org: "NISC",
    period: "Feb 2025 – Mar 2025",
    bullets: [
      "Built and maintained responsive user interfaces with HTML, CSS and JavaScript.",
      "Worked with backend developers to improve web performance.",
    ],
  },
  // TODO: add any further internships here (company, role, period, 1-2 bullets).
  // If details aren't available, leave them out. Don't add a total count.
  {
    id: "innovatrix",
    kind: "recognition",
    role: "Recognition",
    org: "INNOVATRIX Club, M.A.M. College",
    // TODO: add period if you want it shown
    period: null,
    bullets: [
      "Appreciated by the CSE Department for web development contributions.",
      "Mentored juniors in JavaScript fundamentals.",
    ],
  },
];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  institution: "M.A.M. College of Engineering and Technology",
  period: "Sep 2023 – May 2027",
  cgpa: "7.57",
};

export const certifications = [
  { title: "Front-end Development", issuer: "NISC", year: "2025" },
  { title: "Python Programming", issuer: "Scripting Spider", year: "2025" },
  { title: "Graphic Designing", issuer: "Scripting Spider", year: "2025" },
  // TODO: add the issuers for the two below if you want them shown.
  { title: "AWS Cloud Architecting", issuer: null, year: "2026" },
  { title: "ICT Certificate", issuer: null, year: "2026" },
];

export const leadership = [
  {
    id: "code-connection",
    title: "Code Connection",
    org: "College symposium",
    // TODO: add your role in Code Connection
    role: null,
  },
  {
    id: "eec",
    title: "Environmental Energy Club",
    org: null,
    role: "Student Member",
  },
  {
    id: "iic",
    title: "Institution’s Innovation Council (IIC)",
    org: null,
    role: "Student Member",
  },
];

export const contact = {
  copyLabel: "Copy email",
  copiedMessage: "Email copied to clipboard",
  mailtoLabel: "Send an email",
};

export const footer = {
  name: "Mujibur Rahman A",
  note: "Designed and built by Mujibur Rahman A.",
};

export const hero = {
  ctaProjects: "View Projects",
  ctaResume: "Download Resume",
  ctaContact: "Contact",
};
