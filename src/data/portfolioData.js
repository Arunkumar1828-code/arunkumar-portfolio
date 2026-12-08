export const PROFILE = {
  brand: "ARUN",
  name: "Arunkumar P",
  eyebrow: "HELLO, I'M ARUNKUMAR P",
  badge: "OPEN TO LEARNING & INTERNSHIP OPPORTUNITIES",
  roleTags: ["PYTHON DEVELOPER", "AI ENTHUSIAST", "BCA STUDENT"],
  headline: {
    prefix: "Building the",
    highlight: "Intelligence",
    suffix: "of Tomorrow.",
  },
  description:
    "BCA student, Python programmer and aspiring AI researcher. I explore artificial intelligence, neural architectures, and intelligent software systems that solve meaningful problems.",
  aboutBio:
    "I'm Arunkumar P, a Bachelor of Computer Applications student at Bishop Heber College, Tiruchirappalli, passionate about Python, artificial intelligence, and local LLM systems. I enjoy turning curiosity into working prototypes—from backend APIs with FastAPI to local AI assistants powered by Ollama. My long-term ambition is to grow into an AI researcher.",
  email: "your-email@example.com",
  github: "https://github.com/Arunkumar1828-code",
  linkedin: "https://www.linkedin.com/",
  location: "Tiruchirappalli, India",
};

export const ABOUT_PILLARS = [
  {
    id: "ai",
    tag: "RESEARCH & MODELS",
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning fundamentals, prompt engineering, local LLM inference, and intelligent agent workflows.",
    metric: "Core Focus",
  },
  {
    id: "dev",
    tag: "SYSTEMS & APIS",
    title: "Python Development",
    description:
      "Designing modular Python backends, REST APIs with FastAPI, and clean web interfaces backed by modern tooling.",
    metric: "Full-Stack AI",
  },
  {
    id: "solve",
    tag: "ITERATIVE BUILDER",
    title: "Problem Solving",
    description:
      "Learning through hands-on experimentation, rapid prototyping, debugging, and continuous architectural improvement.",
    metric: "Daily Practice",
  },
];

export const SKILLS = [
  {
    name: "Python",
    category: "Programming",
    level: 78,
    color: "#9b4dff",
    summary: "Scripting, OOP, data structures, automation, and AI backend logic.",
  },
  {
    name: "Artificial Intelligence",
    category: "AI Systems",
    level: 70,
    color: "#c084fc",
    summary: "Local LLMs, Ollama workflows, prompt design, and conversational agents.",
  },
  {
    name: "Machine Learning",
    category: "Learning",
    level: 58,
    color: "#38bdf8",
    summary: "Supervised/unsupervised concepts, model evaluation, and Python ML foundations.",
  },
  {
    name: "FastAPI",
    category: "Backend",
    level: 68,
    color: "#ec4899",
    summary: "High-performance async endpoints, Pydantic schemas, and AI service APIs.",
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    level: 74,
    color: "#a855f7",
    summary: "Version control, branching workflows, and open-source project hosting.",
  },
  {
    name: "SQL",
    category: "Database",
    level: 65,
    color: "#60a5fa",
    summary: "Relational schema design, querying, filtering, and data persistence.",
  },
];

export const PROJECTS = [
  {
    number: "01",
    name: "VINAY AI",
    type: "PERSONAL AI ASSISTANT",
    description:
      "A personal AI chatbot built using Python, FastAPI, and Ollama. Exploring local AI conversations, low-latency streaming, and intelligent contextual interactions.",
    technologies: ["Python", "FastAPI", "Ollama", "REST API"],
    status: "In Development",
    highlights: [
      "Runs private local language models via Ollama without external cloud dependencies.",
      "FastAPI backend designed for structured chat history and modular tool extensions.",
      "Planned integration directly into this portfolio's live interactive workspace.",
    ],
    architecture: "React Client  ->  FastAPI Gateway  ->  Ollama Local LLM Runtime",
    githubUrl: "https://github.com/Arunkumar1828-code",
  },
  {
    number: "02",
    name: "AI Learning Projects",
    type: "ARTIFICIAL INTELLIGENCE",
    description:
      "A curated collection of practical experiments, Python automation scripts, and beginner machine learning prototypes built on the path toward AI research.",
    technologies: ["Python", "AI", "Data Science", "Algorithms"],
    status: "Active Learning",
    highlights: [
      "Hands-on notebooks and scripts exploring data preprocessing and core algorithms.",
      "Voice assistant & CLI automation experiments in Python.",
      "Structured progression from foundational Python to applied neural concepts.",
    ],
    architecture: "Python Core  ->  Data & Experimentation  ->  Iterative Prototypes",
    githubUrl: "https://github.com/Arunkumar1828-code",
  },
];

export const EDUCATION = {
  label: "UNDERGRADUATE EDUCATION",
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Bishop Heber College, Tiruchirappalli",
  timeline: "2025 — 2028 (Expected)",
  focusAreas: [
    "Programming in Python & Core CS",
    "Database Management Systems (SQL)",
    "Artificial Intelligence & Software Engineering",
  ],
};

export const INITIAL_TASKS = [
  { id: 1, text: "Practice Python programming", done: false },
  { id: 2, text: "Learn Artificial Intelligence", done: false },
  { id: 3, text: "Work on VINAY AI", done: true },
];

export const VINAY_PROMPTS = [
  {
    label: "Who is Arun?",
    prompt: "Tell me about Arunkumar P.",
    response:
      "Arunkumar P is a BCA student at Bishop Heber College, Tiruchirappalli (Class of 2028), focused on Python programming, FastAPI backends, and local AI systems like VINAY AI.",
  },
  {
    label: "VINAY AI Stack",
    prompt: "How does VINAY AI work?",
    response:
      "VINAY AI pairs a Python + FastAPI backend with Ollama for private, local LLM inference—allowing fast conversational intelligence without relying on cloud APIs.",
  },
  {
    label: "2026 Roadmap",
    prompt: "What is Arun learning next?",
    response:
      "Current roadmap: deepening Machine Learning foundations, connecting VINAY AI's live FastAPI endpoint to a persistent database, and building interactive AI web experiences.",
  },
];
