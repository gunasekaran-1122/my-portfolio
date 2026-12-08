/* ============================================================
   EDIT EVERYTHING HERE.
   This is the only file you need to touch to make the portfolio
   yours. Text, links, projects, skills — all of it lives below.
   ============================================================ */

export const profile = {
  /* ---- Identity -------------------------------------------------- */
  name: "Guna Sekaran R",
  firstName: "Guna",
  logoLetter: "G",
  role: "Software Developer",
  heroTitle: "Software Developer",
  tagline:
    "I build backend systems and REST APIs with Python, Django and FastAPI — turning ideas into clean, reliable software.",
  heroLabel: "Creativity Meets Code",

  /* Floating badge on the hero image */
  badge: {
    name: "Guna Sekaran",
    role: "Software Developer",
  },

  /* ---- Contact --------------------------------------------------- */
  email: "gunarobertkennedy@gmail.com",
  phone: "+91 63832 09535",
  location: "Chennai, Tamil Nadu",
  focus: "Python Backend Development",
  availability: "Open to Opportunities",

  /* ---- Links (leave "" to hide a link) --------------------------- */
  /* Resume lives at public/resume.pdf — replace that file to update it. */
  resumeUrl: "/resume.pdf",
  resumeFileName: "Guna-Sekaran-R-Resume.pdf",
  socials: {
    github: "https://github.com/gunasekaran-1122",
    linkedin: "https://www.linkedin.com/in/guna-11-22-r",
    twitter: "",
  },

  /* ---- Hero visual ----------------------------------------------- */
  /* Transparent cut-out. profile.webp loads first, profile.png is the
     fallback. If both are missing, an elegant monogram is shown instead. */
  photo: "/profile.webp",
  photoFallback: "/profile.png",
  photoAlt: "Portrait of Guna Sekaran R",
};

/* ============================================================
   ABOUT
   ============================================================ */
export const about = {
  label: "Discover My Journey",
  title: "Beyond The",
  highlight: "Code.",
  subtitle:
    "A little about who I am, what I build, and the technologies I use to turn ideas into meaningful digital experiences.",

  paragraphs: [
    "I'm a software developer focused on Python backend development, building web applications and REST APIs with Django, Django REST Framework and FastAPI. I enjoy turning business logic into clean, reliable APIs.",
    "My experience covers backend development, database management, Django ORM, PostgreSQL, JWT authentication and Role-Based Access Control (RBAC). I care about data validation, clean models and endpoints that are easy to maintain.",
    "I've also built AI-powered workflows — from BiRefNet-based product cut-outs and prompt-based background generation to RAG and agentic AI — and I'm always looking for ways to bring intelligent features into practical products.",
  ],

  experienceCard: {
    value: "10",
    unit: "Months",
    role: "Python Full Stack Developer Intern",
    company: "Uniq Technologies",
    period: "Feb 2026 – Present",
  },

  educationCard: {
    degree: "B.Sc.",
    field: "Computer Science",
    school: "Loyola College, Chennai",
    period: "2020 – 2023",
  },
};

/* ============================================================
   EXPERIENCE TIMELINE
   ============================================================ */
export const experience = [
  {
    period: "February 2026 — Present",
    role: "Python Full Stack Developer Intern",
    company: "Uniq Technologies",
    location: "Chennai, India",
    type: "Internship",
    points: [
      "Develop backend applications using Python, Django and Django REST Framework.",
      "Build and integrate REST APIs to implement application-specific business logic.",
      "Implement JWT authentication and role-based permissions to manage user access.",
      "Work with PostgreSQL, Django ORM, models, serializers and database relationships.",
      "Handle data validation, database migrations, API request/response processing and backend debugging.",
      "Test API endpoints and application workflows using Postman.",
      "Collaborate with developers using Git and GitHub for source control.",
    ],
    tech: ["Python", "Django", "DRF", "FastAPI", "PostgreSQL", "JWT", "Git", "Postman"],
  },
];

/* ============================================================
   SKILLS
   ============================================================ */
export const skills = {
  label: "What I Work With",
  title: "My Technical",
  highlight: "Arsenal.",
  subtitle:
    "The technologies and tools I use to build backend systems, APIs and AI-powered applications.",
  groups: [
    {
      index: "01",
      title: "Backend Development",
      subtitle: "Building scalable APIs",
      items: ["Python", "Django", "DRF", "FastAPI", "REST APIs", "SQLAlchemy"],
    },
    {
      index: "02",
      title: "Databases & Security",
      subtitle: "Storing and protecting data",
      items: ["PostgreSQL", "MySQL", "Redis", "JWT", "RBAC", "Data Validation"],
    },
    {
      index: "03",
      title: "Frontend, AI & Tools",
      subtitle: "Shipping complete products",
      items: ["React", "HTML", "CSS", "Bootstrap", "PyTorch", "LangChain", "RAG", "Git", "Postman"],
    },
  ],
};

/* ============================================================
   MID-PAGE CTA
   ============================================================ */
export const cta = {
  label: "Always Building. Always Learning.",
  title: "Turning Ideas Into",
  highlight: "Reality.",
  subtitle:
    "I believe great software comes from curiosity, continuous improvement and the willingness to solve challenging problems.",
  button: { label: "Let's Connect", href: "#contact" },
};

/* ============================================================
   PROJECTS
   Covers use real screenshots from public/projects/*.webp
   (with .jpg fallbacks). If no cover file is set, a CSS cover
   with `coverTitle` / `coverTagline` is generated instead.
   ============================================================ */
export const projects = {
  label: "Things I've Built",
  title: "My",
  highlight: "Projects.",
  subtitle:
    "A collection of projects where ideas meet creativity, problem-solving and code. Each project represents something I've learned, built and improved along the way.",
  featuredLabel: "Featured Projects",
  moreLabel: "More Projects",
  items: [
    {
      index: "01",
      kind: "Team Project",
      category: "AI / Computer Vision",
      title: "V2I Teaser Studio",
      subtitle: "AI-Powered Video-to-Image Teaser Studio",
      cover: "/projects/v2i.webp",
      coverFallback: "/projects/v2i.jpg",
      coverTitle: "Extract. Generate. Launch.",
      coverTagline: "Product videos into launch teasers.",
      description:
        "An AI-powered studio that turns product videos into ready-to-post teaser images. OpenCV analyses the best frames, BiRefNet and PyTorch cut the product out, and prompt-based backgrounds are generated — with FastAPI, React, Celery and Redis handling uploads and asynchronous jobs.",
      tech: ["Python", "FastAPI", "React", "OpenCV", "PyTorch", "BiRefNet", "Celery", "Redis"],
      github: "https://github.com/gunasekaran-1122/v2i-video-to-image-teaser-studio",
      live: "",
    },
    {
      index: "02",
      kind: "Personal Project",
      category: "Full-Stack Development",
      title: "VideoSaver",
      subtitle: "Multi-Platform Video & Audio Downloader",
      cover: "/projects/videosaver.webp",
      coverFallback: "/projects/videosaver.jpg",
      coverTitle: "Download. Preview. Manage.",
      coverTagline: "HD video and MP3 audio in one library.",
      description:
        "A full-stack downloader for YouTube and Instagram with MP3 extraction. It includes email-OTP signup, JWT authentication and role-based access, video previews, live download progress with cancellation, searchable history, CSV/Excel/PDF exports and an admin analytics dashboard.",
      tech: ["Python", "Django", "DRF", "React", "PostgreSQL", "JWT", "yt-dlp", "FFmpeg"],
      github: "https://github.com/gunasekaran-1122/video-saver",
      live: "",
    },
  ],
};

/* ============================================================
   GITHUB CTA
   ============================================================ */
export const githubCta = {
  label: "More Than What's Shown",
  title: "Explore My",
  highlight: "GitHub.",
  subtitle:
    "These projects are just part of my development journey. Visit my GitHub to explore repositories, source code and future experiments.",
  button: { label: "Visit GitHub" },
};

/* ============================================================
   CONTACT
   ============================================================ */
export const contact = {
  label: "Let's Connect",
  title: "Get In",
  highlight: "Touch.",
  subtitle:
    "Have an opportunity, an exciting project or just want to connect? I'd love to hear from you. Let's create something meaningful together.",

  hireCard: {
    title: "Looking to Hire a",
    highlight: "Developer?",
    description:
      "I'm actively looking forward to new opportunities where I can contribute my skills, learn from talented people and build impactful digital experiences. If you're looking for a dedicated developer, let's talk.",
    button: { label: "Send an Email" },
  },

  cards: [
    {
      key: "email",
      title: "Email Me",
      description: "Let's discuss opportunities",
      value: "gunarobertkennedy@gmail.com",
      action: "Send an Email",
      href: "mailto:gunarobertkennedy@gmail.com",
    },
    {
      key: "github",
      title: "GitHub",
      description: "Explore my code and projects",
      value: "github.com/gunasekaran-1122",
      action: "Visit GitHub",
      href: "https://github.com/gunasekaran-1122",
    },
    {
      key: "linkedin",
      title: "LinkedIn",
      description: "Let's connect professionally",
      value: "linkedin.com/in/guna-11-22-r",
      action: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/guna-11-22-r",
    },
    {
      key: "phone",
      title: "Call Me",
      description: "Available for a quick chat",
      value: "+91 63832 09535",
      action: "Call or WhatsApp",
      href: "tel:+916383209535",
    },
  ],
};

/* ============================================================
   FOOTER
   ============================================================ */
export const footer = {
  tagline: "Designed & Built with passion by",
  note: "All rights reserved",
};

/* ============================================================
   SITE SETTINGS
   ============================================================ */
export const settings = {
  customCursor: true, // mouse-style cursor that follows the pointer
  noise: true, // subtle film grain overlay
};
