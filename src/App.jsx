import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Globe,
  GraduationCap,
  ListTodo,
  Mail,
  Menu,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Terminal,
  Timer,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";

import CursorEffects2D from "./components/CursorEffects2D";
import NeuralCanvas3D from "./components/NeuralCanvas3D";
import ProjectModal from "./components/ProjectModal";
import SkillsOrbit3D from "./components/SkillsOrbit3D";
import TiltCard3D from "./components/TiltCard3D";
import VinayTerminal from "./components/VinayTerminal";
import {
  ABOUT_PILLARS,
  EDUCATION,
  INITIAL_TASKS,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "./data/portfolioData";

import "./App.css";

const TASKS_STORAGE_KEY = "arun_portfolio_tasks_v1";
const TIMER_STORAGE_KEY = "arun_portfolio_focus_seconds_v1";

const PILLAR_ICONS = {
  ai: BrainCircuit,
  dev: Code2,
  solve: Terminal,
};

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#dashboard", label: "Workspace" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const FOCUS_PRESETS = [
  { id: "stopwatch", label: "Free", target: 0 },
  { id: "sprint", label: "15m", target: 15 * 60 },
  { id: "pomodoro", label: "25m", target: 25 * 60 },
];

function SectionTitle({ number, label, title, accent }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
    >
      <p className="section-tag">
        {number} / {label}
      </p>
      <h2>
        {title} <span>{accent}</span>
      </h2>
    </motion.div>
  );
}

function loadStoredTasks() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return INITIAL_TASKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

function loadStoredSeconds() {
  try {
    const raw = localStorage.getItem(TIMER_STORAGE_KEY);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function App() {
  const [tasks, setTasks] = useState(loadStoredTasks);
  const [newTask, setNewTask] = useState("");
  const [seconds, setSeconds] = useState(loadStoredSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [focusPreset, setFocusPreset] = useState("stopwatch");

  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0].name);
  const [activeProject, setActiveProject] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactTopic, setContactTopic] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(TIMER_STORAGE_KEY, String(seconds));
    } catch {
      // Ignore storage quota errors
    }
  }, [seconds]);

  useEffect(() => {
    if (!timerRunning) return undefined;

    const interval = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timerRunning]);

  const completedTasks = tasks.filter((task) => task.done).length;
  const productivity =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  const activePresetObj =
    FOCUS_PRESETS.find((preset) => preset.id === focusPreset) ?? FOCUS_PRESETS[0];

  const timerProgress =
    activePresetObj.target > 0
      ? Math.min(100, Math.round((seconds / activePresetObj.target) * 100))
      : Math.min(100, ((seconds % 60) / 60) * 100);

  const ringCircumference = 2 * Math.PI * 84;
  const ringOffset =
    ringCircumference - (timerProgress / 100) * ringCircumference;

  const activeSkillDetails =
    SKILLS.find((skill) => skill.name === selectedSkill) ?? SKILLS[0];

  const formatTime = (value) => {
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const remainingSeconds = value % 60;

    return [hours, minutes, remainingSeconds]
      .map((number) => String(number).padStart(2, "0"))
      .join(":");
  };

  const addTask = (event) => {
    event.preventDefault();
    const cleaned = newTask.trim();
    if (!cleaned) return;

    setTasks((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: cleaned,
        done: false,
      },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleQuickMailto = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      contactTopic.trim() || "Hello Arunkumar — Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Hi Arunkumar,\n\nMy name is ${contactName.trim() || "a visitor"}.\n\n`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">
      <CursorEffects2D />

      <header className="navbar">
        <a href="#home" className="brand">
          {PROFILE.brand}
          <span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href="#contact" className="nav-cta">
            LET&apos;S TALK <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.nav
            className="mobile-nav-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-aura" aria-hidden="true" />

          <div className="hero-layout">
            <div className="hero-content">
              <motion.div
                className="availability"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="status-dot" />
                {PROFILE.badge}
              </motion.div>

              <motion.p
                className="eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                {PROFILE.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14 }}
              >
                {PROFILE.headline.prefix}
                <br />
                <span>{PROFILE.headline.highlight}</span>
                <br />
                {PROFILE.headline.suffix}
              </motion.h1>

              <motion.p
                className="hero-description"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
              >
                {PROFILE.description}
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
              >
                <a href="#projects" className="primary-btn">
                  Explore my work <ArrowUpRight size={17} />
                </a>

                <a href="#dashboard" className="secondary-btn">
                  Open AI Workspace <Sparkles size={16} />
                </a>
              </motion.div>

              <motion.div
                className="hero-meta-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.36 }}
              >
                <div className="social-links">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <Code2 size={18} />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Globe size={18} />
                  </a>

                  <a href={`mailto:${PROFILE.email}`} aria-label="Email">
                    <Mail size={18} />
                  </a>
                </div>

                <div className="telemetry-chip">
                  <Cpu size={14} />
                  <span>INTERACTIVE 3D NEURAL CORE</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="hero-stage-3d"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12 }}
            >
              <NeuralCanvas3D />

              <TiltCard3D className="hero-holo-badge" intensity={12}>
                <div className="holo-avatar-crop">
                  <img
                    src="/avatar.jpg"
                    alt="Arunkumar P avatar"
                    className="avatar-portrait avatar-portrait-head"
                  />
                </div>
                <div className="holo-badge-info">
                  <span className="holo-badge-kicker">AI RESEARCH PATH</span>
                  <strong>{PROFILE.name}</strong>
                  <div className="holo-tags">
                    {PROFILE.roleTags.slice(0, 2).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>

          <a href="#about" className="scroll-note">
            SCROLL TO EXPLORE ↓
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">
          <SectionTitle
            number="01"
            label="ABOUT ME"
            title="Curious mind."
            accent="Builder's mindset."
          />

          <div className="about-profile">
            <TiltCard3D className="about-photo-frame" intensity={11}>
              <div className="about-photo-crop">
                <img
                  src="/avatar.jpg"
                  alt="Arunkumar P avatar"
                  className="about-photo avatar-portrait"
                />
              </div>
              <div className="about-photo-caption">
                <span>BCA &apos;28</span>
                <span>•</span>
                <span>{PROFILE.location}</span>
              </div>
            </TiltCard3D>

            <div className="about-bio-wrap">
              <p className="section-description about-lead">
                {PROFILE.aboutBio}
              </p>

              <div className="about-quick-stats">
                <div>
                  <strong>02+</strong>
                  <span>Active AI Projects</span>
                </div>
                <div>
                  <strong>Python</strong>
                  <span>Primary Language</span>
                </div>
                <div>
                  <strong>2028</strong>
                  <span>BCA Graduation</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-grid">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? BrainCircuit;
              return (
                <TiltCard3D
                  key={pillar.id}
                  className="info-card"
                  intensity={9}
                >
                  <div className="info-card-top">
                    <div className="info-card-icon">
                      <Icon size={24} />
                    </div>
                    <span className="info-card-metric">{pillar.metric}</span>
                  </div>
                  <p className="info-card-tag">{pillar.tag}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </TiltCard3D>
              );
            })}
          </div>
        </section>

        {/* PRODUCTIVITY DASHBOARD */}
        <section className="section dashboard-section" id="dashboard">
          <SectionTitle
            number="02"
            label="PERSONAL WORKSPACE"
            title="My productivity"
            accent="dashboard."
          />

          <p className="section-description">
            An interactive 2D + 3D workspace to manage daily learning goals,
            run focused study sessions, monitor completion metrics, and preview
            VINAY AI.
          </p>

          <div className="dashboard-grid">
            {/* TASK MANAGER */}
            <TiltCard3D className="dashboard-card task-panel" intensity={5}>
              <div className="dashboard-card-heading">
                <div className="dashboard-heading-icon">
                  <ListTodo size={20} />
                </div>
                <div>
                  <h3>My Tasks</h3>
                  <p>Saved locally in your browser</p>
                </div>
              </div>

              <form className="task-form" onSubmit={addTask}>
                <input
                  type="text"
                  value={newTask}
                  onChange={(event) => setNewTask(event.target.value)}
                  placeholder="Add a learning or coding goal..."
                  aria-label="New task"
                />
                <button type="submit" aria-label="Add task">
                  <Plus size={18} />
                </button>
              </form>

              <div className="task-list">
                <AnimatePresence initial={false}>
                  {tasks.map((task) => (
                    <motion.div
                      className="task-item"
                      key={task.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button
                        type="button"
                        className={`task-check ${task.done ? "completed" : ""}`}
                        onClick={() => toggleTask(task.id)}
                        aria-label="Toggle task completion"
                      >
                        {task.done && <CheckCircle2 size={15} />}
                      </button>

                      <span className={task.done ? "task-done" : ""}>
                        {task.text}
                      </span>

                      <button
                        type="button"
                        className="task-delete"
                        onClick={() => deleteTask(task.id)}
                        aria-label="Delete task"
                      >
                        <Trash2 size={15} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {tasks.length === 0 && (
                  <p className="empty-tasks">
                    No tasks yet. Add your first goal above.
                  </p>
                )}
              </div>

              <p className="task-summary">
                {completedTasks} of {tasks.length} tasks completed
              </p>
            </TiltCard3D>

            {/* FOCUS TIMER */}
            <TiltCard3D className="dashboard-card focus-panel" intensity={5}>
              <div className="dashboard-card-heading">
                <div className="dashboard-heading-icon">
                  <Timer size={20} />
                </div>
                <div>
                  <h3>Focus Timer</h3>
                  <p>Animated SVG session tracker</p>
                </div>
              </div>

              <div className="focus-presets">
                {FOCUS_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-pill ${focusPreset === preset.id ? "is-active" : ""}`}
                    onClick={() => setFocusPreset(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="focus-svg-wrap">
                <svg
                  className="focus-svg"
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="focusRingGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#9b4dff" />
                      <stop offset="50%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="100"
                    cy="100"
                    r="84"
                    className="focus-ring-track"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="84"
                    className="focus-ring-progress"
                    stroke="url(#focusRingGrad)"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>

                <div className="focus-circle-inner">
                  <Timer size={22} />
                  <strong>{formatTime(seconds)}</strong>
                  <span>
                    {activePresetObj.target > 0
                      ? `${timerProgress}% OF ${activePresetObj.label}`
                      : "DEEP WORK"}
                  </span>
                </div>
              </div>

              <div className="timer-controls">
                <button
                  type="button"
                  className="timer-button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                >
                  {timerRunning ? <Pause size={16} /> : <Play size={16} />}
                  {timerRunning ? "Pause" : "Start"}
                </button>

                <button
                  type="button"
                  className="timer-reset"
                  onClick={() => {
                    setTimerRunning(false);
                    setSeconds(0);
                  }}
                  aria-label="Reset timer"
                >
                  <RotateCcw size={16} />
                </button>
              </div>
            </TiltCard3D>

            {/* ANALYTICS */}
            <TiltCard3D
              className="dashboard-card analytics-panel"
              intensity={5}
            >
              <div className="dashboard-card-heading">
                <div className="dashboard-heading-icon">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h3>Productivity Analytics</h3>
                  <p>Live task completion telemetry</p>
                </div>
              </div>

              <div className="analytics-content">
                <div
                  className="productivity-ring"
                  style={{ "--progress": `${productivity}%` }}
                >
                  <div className="productivity-ring-inner">
                    <strong>{productivity}%</strong>
                    <span>Completed</span>
                  </div>
                </div>

                <div className="analytics-stats">
                  <div>
                    <span>Total tasks</span>
                    <strong>{tasks.length}</strong>
                  </div>
                  <div>
                    <span>Completed</span>
                    <strong>{completedTasks}</strong>
                  </div>
                  <div>
                    <span>Remaining</span>
                    <strong>{tasks.length - completedTasks}</strong>
                  </div>
                </div>
              </div>
            </TiltCard3D>

            {/* INTERACTIVE VINAY AI TERMINAL */}
            <VinayTerminal />
          </div>

          <p className="dashboard-note">
            Tasks and focus time persist automatically in localStorage. Full
            FastAPI + Ollama backend integration for VINAY AI is in progress.
          </p>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <SectionTitle
            number="03"
            label="TECHNICAL SKILLS"
            title="Tools I work"
            accent="with."
          />

          <div className="skills-showcase">
            <div className="skills-3d-panel">
              <SkillsOrbit3D
                skills={SKILLS}
                selectedSkill={selectedSkill}
                onSelect={setSelectedSkill}
              />
            </div>

            <div className="skills-right-column">
              <div className="skill-inspector-banner">
                <div>
                  <span className="project-type">
                    SELECTED NODE • {activeSkillDetails.category.toUpperCase()}
                  </span>
                  <h3>{activeSkillDetails.name}</h3>
                  <p>{activeSkillDetails.summary}</p>
                </div>
                <div className="skill-level-badge">
                  <strong>{activeSkillDetails.level}%</strong>
                  <span>PROFICIENCY</span>
                </div>
              </div>

              <div className="skills-grid">
                {SKILLS.map((skill) => {
                  const isActive = skill.name === selectedSkill;
                  return (
                    <TiltCard3D
                      key={skill.name}
                      className={`skill-card ${isActive ? "is-selected" : ""}`}
                      intensity={8}
                      onClick={() => setSelectedSkill(skill.name)}
                    >
                      <div className="skill-card-head">
                        <span>{skill.category}</span>
                        <strong>{skill.level}%</strong>
                      </div>
                      <h3>{skill.name}</h3>
                      <div className="skill-bar-track">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          style={{ backgroundColor: skill.color }}
                        />
                      </div>
                    </TiltCard3D>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="skills-note">
            Click any 3D orbital node or skill card to inspect focus areas.
            Skills are actively growing through hands-on builds.
          </p>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <SectionTitle
            number="04"
            label="SELECTED WORK"
            title="Ideas into"
            accent="reality."
          />

          <div className="projects-list">
            {PROJECTS.map((project) => (
              <TiltCard3D
                key={project.number}
                className="project-card"
                intensity={6}
                onClick={() => setActiveProject(project)}
              >
                <div className="project-card-grid">
                  <div className="project-number">{project.number}</div>

                  <div className="project-details">
                    <div className="project-title-row">
                      <p className="project-type">{project.type}</p>
                      <span className="project-status">{project.status}</span>
                    </div>

                    <h3>{project.name}</h3>

                    <p className="project-description">{project.description}</p>

                    <div className="tech-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="project-inspect-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveProject(project);
                    }}
                    aria-label={`Inspect ${project.name}`}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section education-section" id="education">
          <SectionTitle
            number="05"
            label="EDUCATION"
            title="Learning is"
            accent="a journey."
          />

          <TiltCard3D className="education-card" intensity={6}>
            <div className="education-icon-box">
              <GraduationCap size={34} />
            </div>

            <div className="education-body">
              <p className="project-type">{EDUCATION.label}</p>
              <h3>{EDUCATION.degree}</h3>
              <p className="education-school">{EDUCATION.institution}</p>
              <span className="education-timeline">{EDUCATION.timeline}</span>

              <div className="tech-tags">
                {EDUCATION.focusAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>
          </TiltCard3D>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact-section" id="contact">
          <SectionTitle
            number="06"
            label="CONTACT"
            title="Let's build"
            accent="something meaningful."
          />

          <div className="contact-grid">
            <div className="contact-info">
              <p className="section-description">
                Interested in AI projects, Python collaborations, or internship
                opportunities? Reach out directly or compose a quick note.
              </p>

              <div className="contact-cta-row">
                <a href={`mailto:${PROFILE.email}`} className="primary-btn">
                  Contact me <Mail size={17} />
                </a>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                  {copiedEmail ? "Email Copied" : "Copy Email"}
                </button>
              </div>

              <div className="contact-social">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={14} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <TiltCard3D className="contact-form-card" intensity={6}>
              <form className="contact-form" onSubmit={handleQuickMailto}>
                <p className="project-type">QUICK MESSAGE BUILDER</p>
                <input
                  type="text"
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                />
                <input
                  type="text"
                  value={contactTopic}
                  onChange={(event) => setContactTopic(event.target.value)}
                  placeholder="Topic (e.g., AI Collaboration / Internship)"
                  aria-label="Message topic"
                />
                <button type="submit" className="primary-btn">
                  Open in Mail Client <ArrowUpRight size={16} />
                </button>
              </form>
            </TiltCard3D>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand">
          {PROFILE.brand}
          <span>.</span>
        </a>
        <p>DESIGNED &amp; DEVELOPED BY ARUNKUMAR P</p>
        <p>© 2026 ALL RIGHTS RESERVED</p>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

export default App;
