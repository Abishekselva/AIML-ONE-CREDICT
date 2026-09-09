import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import "./App.css";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { name: "Java", level: 90, icon: "☕", category: "Language" },
  { name: "Python", level: 90, icon: "🐍", category: "Language" },
  { name: "C", level: 75, icon: "⚙️", category: "Language" },
  { name: "JavaScript", level: 80, icon: "🟨", category: "Language" },
  { name: "HTML", level: 90, icon: "🌐", category: "Web" },
  { name: "CSS", level: 85, icon: "🎨", category: "Web" },
  { name: "Machine Learning", level: 82, icon: "🤖", category: "AI/ML" },
  { name: "Power BI", level: 78, icon: "📊", category: "Analytics" },
];

const PROJECTS = [
  {
    id: 1,
    title: "AI-Based Fake Certificate Detection",
    description:
      "Designed a machine learning pipeline to detect tampered or forged certificates in PDF images using image forensics and feature extraction.",
    tags: ["Python", "ML", "Computer Vision", "Forensics"],
    image: null,
    github: "https://github.com/abish/ai-fake-certificate-detection",
    live: "#",
    color: "#7c3aed",
  },
  {
    id: 2,
    title: "Power BI Sales Dashboard",
    description:
      "Interactive sales analytics dashboard with real-time KPIs, trend analysis, and forecasting built in Power BI with DAX queries.",
    tags: ["Power BI", "DAX", "Analytics", "SQL"],
    image: null,
    github: "https://github.com/abish/powerbi-dashboard",
    live: "#",
    color: "#0891b2",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "This very portfolio! Built with React + Vite, featuring smooth animations, responsive design and a futuristic AI aesthetic.",
    tags: ["React", "Vite", "CSS", "JavaScript"],
    image: null,
    github: "https://github.com/abish/portfolio",
    live: "#",
    color: "#059669",
  },
];

function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    setActive(link);
    setMenuOpen(false);
    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo" onClick={() => handleNav("Home") }>
        <span className="logo-bracket">&lt;</span>
        <span className="logo-name">ABISHEK S</span>
        <span className="logo-bracket">/&gt;</span>
      </div>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            className={`nav-link ${active === link ? "active" : ""}`}
            onClick={() => handleNav(link)}
          >
            {link}
          </button>
        ))}
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  const [displayed, setDisplayed] = useState("");
  const titles = ["AI & ML Enthusiast", "Data Analyst", "Python Developer", "Problem Solver"];
  const titleIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const type = () => {
      const current = titles[titleIndex.current];
      if (!deleting.current) {
        setDisplayed(current.slice(0, charIndex.current + 1));
        charIndex.current++;
        if (charIndex.current === current.length) {
          deleting.current = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        setDisplayed(current.slice(0, charIndex.current - 1));
        charIndex.current--;
        if (charIndex.current === 0) {
          deleting.current = false;
          titleIndex.current = (titleIndex.current + 1) % titles.length;
        }
      }
      setTimeout(type, deleting.current ? 60 : 100);
    };
    const t = setTimeout(type, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.section 
      id="home" 
      className="hero"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-bg">
        <div className="grid-lines" />
        <div className="glow-orb orb1" />
        <div className="glow-orb orb2" />
        <div className="glow-orb orb3" />
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }} />
        ))}
      </div>
      <div className="hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className="badge-dot" />
          Available for opportunities
        </motion.div>
        <motion.h1 
          className="hero-name"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Hi, I'm <span className="gradient-text">Abishek S</span>
        </motion.h1>
        <motion.h2 
          className="hero-title"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          <span className="typed">{displayed}</span>
          <span className="cursor">|</span>
        </motion.h2>
        <motion.p 
          className="hero-desc"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          Passionate and self-motivated aspiring Junior Java Full Stack Developer and AI/ML student, driven by real-world impact.
          Currently strengthening backend, frontend, and data analytics skills through practical projects and continuous learning.
        </motion.p>
        <motion.div 
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          <button className="btn-primary" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
            View My Work
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Get In Touch
          </button>
        </motion.div>
        <motion.div 
          className="hero-stats"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        >
          <div className="stat"><span className="stat-num">8+</span><span className="stat-label">Technologies</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">3+</span><span className="stat-label">Projects</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">AI/ML</span><span className="stat-label">Focused</span></div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section 
      id="about" 
      className="about section"
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <span className="section-tag">// 01</span>
        <h2 className="section-title">About Me</h2>
      </motion.div>
      <motion.div 
        className="about-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <motion.div 
          className="about-image-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <div className="avatar-placeholder">
            <div className="avatar-inner">
              <span className="avatar-emoji">👨‍💻</span>
            </div>
            <div className="avatar-ring" />
            <div className="avatar-ring ring2" />
          </div>
          <div className="about-badges">
            <span className="badge">🤖 AI/ML</span>
            <span className="badge">📊 Power BI</span>
            <span className="badge">🐍 Python</span>
          </div>
        </motion.div>
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <h3>About Me: <span className="gradient-text">AI Developer & Backend Specialist</span></h3>
          <p>
            I am Abishek S, an AI Developer specializing in Python, Java, FastAPI, AI/ML,
            Generative AI, and backend development.
          </p>
          <p>
            I build practical AI-powered applications, REST APIs, automation solutions, and computer vision systems.
            My experience includes YOLO, NLP, LLMs, RAG, database integration, and AI model integration, supported by a strong foundation in Java and object-oriented programming.
          </p>
          <p>
            I focus on creating reliable, scalable, and easy-to-use solutions based on project requirements.
            I am available for freelance projects involving Python and Java development, AI integration, FastAPI backends, NLP and LLM applications, computer vision, REST APIs, and database integration.
          </p>
          <div className="about-info">
            <div className="info-item"><span className="info-label">📍 Location</span><span>Thiruchengode, Tamil Nadu</span></div>
            <div className="info-item"><span className="info-label">🎓 Education</span><span>B.E. AI & ML (2023-2027)</span></div>
            <div className="info-item"><span className="info-label">💼 Open to</span><span>Freelance AI, Python, Java & Backend Projects</span></div>
          </div>
          <div className="about-achievements">
            <h4>Achievements</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <li>Completed Virtual Internship on EduSkill as Java Full Stack Developer.</li>
              <li>Participated in KPR College of Technology Hackathon 2025 (problem-solving track).</li>
              <li>Paper Presentation at Excel College of Engineering 2024.</li>
              <li>Participated in Shri Shakthi Engineering College Zen AI Hackathon.</li>
            </ul>
          </div>
          <a href="#" className="btn-primary" style={{ marginTop: "24px" }} download>Download Resume ↓</a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

function SkillBar({ skill, visible }) {
  return (
    <div className="skill-card">
      <div className="skill-name">{skill.name}</div>
    </div>
  );
}

function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section 
      id="skills" 
      className="skills section" 
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <span className="section-tag">// 02</span>
        <h2 className="section-title">Skills & Technologies</h2>
      </motion.div>
      <motion.div 
        className="skills-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <p>Technologies I work with — from systems programming to AI/ML pipelines and data visualization.</p>
      </motion.div>
      <motion.div 
        className="skills-grid"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
          >
            <SkillBar skill={skill} visible={isInView} />
          </motion.div>
        ))}
      </motion.div>
      <motion.div 
        className="skills-extras"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <h4>Also experienced with:</h4>
        <div className="tag-cloud">
          {["Git", "GitHub", "VS Code", "Jupyter", "scikit-learn", "pandas", "NumPy", "SQL", "Linux"].map((t, index) => (
            <motion.span 
              key={t} 
              className="tech-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.4 + index * 0.05, duration: 0.4 }}
            >
              {t}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}

function ProjectCard({ project }) {
  const [imgFile, setImgFile] = useState(null);
  const inputRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImgFile(URL.createObjectURL(file));
  };

  return (
    <div className="project-card" style={{ "--accent": project.color }}>
      <div className="project-image" onClick={() => inputRef.current.click()}>
        {imgFile ? (
          <img src={imgFile} alt={project.title} />
        ) : (
          <div className="project-placeholder">
            <span className="upload-icon">📸</span>
            <span>Click to add project screenshot</span>
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" onChange={handleImage} style={{ display: "none" }} />
        <div className="project-overlay">
          <span>Change Image</span>
        </div>
      </div>
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((t) => (
            <span key={t} className="project-tag">{t}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer" className="proj-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" className="proj-link live">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section 
      id="projects" 
      className="projects section"
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <span className="section-tag">// 03</span>
        <h2 className="section-title">Featured Projects</h2>
      </motion.div>
      <motion.p 
        className="projects-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        A collection of projects that showcase my skills in AI/ML, data analytics, and web development.
        Click any project image to upload your own screenshot!
      </motion.p>
      <motion.div 
        className="projects-grid"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        {PROJECTS.map((p, index) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>
      <motion.div 
        className="more-projects"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <a href="https://github.com/Abishekselva" target="_blank" rel="noreferrer" className="btn-secondary">
          View All on GitHub →
        </a>
      </motion.div>
    </motion.section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setStatus("Message sent successfully!");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("Failed to send message. Please try again.");
      console.error("Contact submit error:", error);
    } finally {
      setTimeout(() => {
        setSent(false);
        setStatus("");
      }, 4000);
    }
  };

  return (
    <motion.section 
      id="contact" 
      className="contact section"
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <span className="section-tag">// 04</span>
        <h2 className="section-title">Get In Touch</h2>
      </motion.div>
      <motion.div 
        className="contact-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <h3>Let's build something <span className="gradient-text">amazing together</span></h3>
          <p>
            Whether it's an AI project, data analytics collaboration, or just a chat about tech —
            my inbox is always open!
          </p>
          <div className="contact-links">
            <motion.a 
              href="tel:+919361557488" 
              className="contact-item"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <span className="contact-icon">📞</span>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">+91 93615 57488</div>
              </div>
            </motion.a>
            <motion.a 
              href="mailto:abishek14122k2@gmail.com" 
              className="contact-item"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <span className="contact-icon">✉️</span>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">abishek14122k2@gmail.com</div>
              </div>
            </motion.a>
            <motion.a 
              href="https://github.com/Abishekselva" 
              target="_blank" 
              rel="noreferrer" 
              className="contact-item"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0, duration: 0.5 }}
            >
              <span className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </span>
              <div>
                <div className="contact-label">GitHub</div>
                <div className="contact-value">github.com/Abishekselva</div>
              </div>
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/abishek-s-670731292/" 
              target="_blank" 
              rel="noreferrer" 
              className="contact-item"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              <span className="contact-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </span>
              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-value">linkedin.com/in/abishek-s-670731292</div>
              </div>
            </motion.a>
          </div>
        </motion.div>
        <motion.form 
          className="contact-form" 
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <motion.div 
            className="form-group"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <label>Your Name</label>
            <input type="text" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </motion.div>
          <motion.div 
            className="form-group"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </motion.div>
          <motion.div 
            className="form-group"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <label>Message</label>
            <textarea rows="5" placeholder="Tell me about your project..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
          </motion.div>
          <motion.button 
            type="submit" 
            className={`btn-primary submit-btn ${sent ? "sent" : ""}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {sent ? "✓ Message Sent!" : "Send Message →"}
          </motion.button>
          {status && <div className="form-status" style={{ marginTop: "10px", color: "#fff", fontSize: "0.95rem" }}>{status}</div>}
        </motion.form>
      </motion.div>
    </motion.section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <span className="logo-bracket">&lt;</span>ABISHEK S<span className="logo-bracket">/&gt;</span>
        </div>
        <p className="footer-text">Built with React + Vite · Designed with ❤️ and lots of ☕</p>
        <div className="footer-links">
          <a href="https://github.com/Abishekselva" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/abishek-s-670731292/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:abishek14122k2@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase()));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)); });
    }, { threshold: 0.4 });
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar active={active} setActive={setActive} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
