export const portfolioData = {
  name: "Alex Morgan",
  initials: "AM",
  role: "Software Developer",
  tagline: "Full Stack & Systems Builder",
  availability: "Software Developer • Open to Opportunities",
  location: "San Francisco, CA (Remote)",
  typingPhrases: [
    "Full Stack Web Applications",
    "Interactive UI & Animations",
    "Scalable Backend APIs",
    "Clean Developer Tooling"
  ],
  bio: "I build fast, accessible, and interactive web applications with clean architecture, thoughtful micro-interactions, and reliable backend systems. Everything here is dummy placeholder data ready for your details.",
  heroCode: {
    fileName: "developer.js",
    logName: "runtime.log",
    snippet: [
      { key: "const", rest: " developer = {" },
      { key: "  name:", val: '"Alex Morgan",' },
      { key: "  role:", val: '"Software Developer",' },
      { key: "  stack:", val: '["Next.js", "React", "Node.js", "PostgreSQL"],' },
      { key: "  focus:", val: '"Clean UI + Resilient Systems",' },
      { key: "  available:", val: "true" },
      { key: "};", rest: "" }
    ],
    logs: [
      { level: "INFO", text: "Booting portfolio runtime v2.4.0 on Node 21" },
      { level: "INFO", text: "Connected to PostgreSQL pool & Redis cache" },
      { level: "INFO", text: "Animations & interactive UI layer hydrated" },
      { level: "READY", text: "GET /api/health -> 200 OK (12ms)" }
    ]
  },
  about: {
    badgeText: "< I build stuff />",
    paragraphs: [
      "Hello! I'm Alex Morgan, a software developer passionate about bridging crisp user interfaces with dependable backend engineering. Replace this dummy paragraph with your own background, story, and what excites you about software.",
      "From responsive Next.js interfaces with smooth micro-interactions to REST APIs and background job pipelines, I enjoy turning complex problems into simple, maintainable software."
    ],
    metrics: [
      { value: 3, suffix: "+", label: "Years Building" },
      { value: 18, suffix: "+", label: "Projects Shipped" },
      { value: 99, suffix: ".9%", label: "Uptime Mindset" }
    ],
    resumeUrl: "#contact"
  },
  skills: {
    Frontend: [
      { name: "Next.js", short: "NX", color: "#e4e4e7" },
      { name: "React", short: "RE", color: "#38bdf8" },
      { name: "JavaScript", short: "JS", color: "#facc15" },
      { name: "HTML5", short: "H5", color: "#fb923c" },
      { name: "CSS3", short: "C3", color: "#60a5fa" },
      { name: "Tailwind CSS", short: "TW", color: "#22d3ee" },
      { name: "Motion UI", short: "MO", color: "#c084fc" },
      { name: "Redux", short: "RX", color: "#a78bfa" }
    ],
    Backend: [
      { name: "Node.js", short: "ND", color: "#4ade80" },
      { name: "Express.js", short: "EX", color: "#cbd5e1" },
      { name: "Python", short: "PY", color: "#38bdf8" },
      { name: "PostgreSQL", short: "PG", color: "#60a5fa" },
      { name: "MongoDB", short: "MG", color: "#34d399" },
      { name: "Redis", short: "RD", color: "#f87171" },
      { name: "REST APIs", short: "API", color: "#2dd4bf" },
      { name: "GraphQL", short: "GQ", color: "#f472b6" }
    ],
    "Tools & Cloud": [
      { name: "Git & GitHub", short: "GT", color: "#f8fafc" },
      { name: "Docker", short: "DK", color: "#38bdf8" },
      { name: "Linux", short: "LX", color: "#fbbf24" },
      { name: "Vercel", short: "VC", color: "#e2e8f0" },
      { name: "AWS", short: "AW", color: "#fb923c" },
      { name: "CI/CD", short: "CI", color: "#34d399" }
    ]
  },
  projects: [
    {
      id: "01",
      title: "PulseBoard Workspace",
      category: "Full Stack",
      accent: "cyan",
      description:
        "A real-time collaborative issue tracker and sprint board built for small product teams with optimistic UI updates and keyboard navigation.",
      tech: ["Next.js", "JavaScript", "PostgreSQL", "WebSockets"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/pulseboard"
    },
    {
      id: "02",
      title: "StreamSync Analytics",
      category: "Full Stack",
      accent: "emerald",
      description:
        "Event ingestion dashboard visualizing API latency, throughput percentiles, and webhook delivery logs in dark-mode glassmorphic charts.",
      tech: ["React", "Node.js", "Redis", "Express"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/streamsync"
    },
    {
      id: "03",
      title: "MotionCraft UI Kit",
      category: "Frontend",
      accent: "violet",
      description:
        "Lightweight collection of accessible, GPU-accelerated dark UI components with 3D card tilt, magnetic buttons, and scroll-reveal primitives.",
      tech: ["React", "CSS3", "JavaScript"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/motioncraft"
    },
    {
      id: "04",
      title: "DevMetrics CLI",
      category: "Backend",
      accent: "amber",
      description:
        "Zero-dependency terminal utility that inspects repository commit cadence, bundle sizes, and CI duration directly from your shell.",
      tech: ["Node.js", "CLI", "REST API"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/devmetrics-cli"
    },
    {
      id: "05",
      title: "CloudNote Markdown",
      category: "Frontend",
      accent: "sky",
      description:
        "Distraction-free developer notebook with split-pane Markdown preview, syntax pills, instant search, and offline local caching.",
      tech: ["Next.js", "JavaScript", "LocalStorage"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/cloudnote"
    },
    {
      id: "06",
      title: "StatusBeacon Worker",
      category: "Backend",
      accent: "rose",
      description:
        "Scheduled HTTP health probe and alert dispatcher supporting exponential backoff retries, Docker deployment, and Slack/Discord webhooks.",
      tech: ["Node.js", "Docker", "PostgreSQL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/username/statusbeacon"
    }
  ],
  timeline: {
    experience: [
      {
        title: "Software Developer",
        org: "Acme Technologies",
        period: "2024 — Present",
        location: "Remote",
        bullets: [
          "Built and maintained modular Next.js web applications serving 50k+ monthly active users.",
          "Reduced API p95 latency by 35% through query indexing and Redis response caching.",
          "Collaborated closely with design to ship smooth interactive workflows and accessible UI."
        ],
        tags: ["Next.js", "Node.js", "PostgreSQL", "Redis"]
      },
      {
        title: "Junior Software Engineer",
        org: "Northstar Labs",
        period: "2022 — 2024",
        location: "San Francisco, CA",
        bullets: [
          "Developed reusable React component libraries and client-side state workflows.",
          "Implemented automated integration tests and streamlined CI/CD release checks.",
          "Migrated legacy endpoints into clean, documented Express microservices."
        ],
        tags: ["React", "JavaScript", "Express", "Docker"]
      },
      {
        title: "Software Engineering Intern",
        org: "Brightline Studio",
        period: "2021 — 2022",
        location: "Hybrid",
        bullets: [
          "Built responsive landing pages and interactive dashboards with modern CSS animations.",
          "Fixed production UI bugs and improved Lighthouse performance scores to 95+."
        ],
        tags: ["JavaScript", "React", "CSS3", "Git"]
      }
    ],
    education: [
      {
        title: "B.S. in Computer Science",
        org: "State University of Technology",
        period: "2018 — 2022",
        location: "Placeholder City",
        bullets: [
          "Core coursework: Data Structures & Algorithms, Operating Systems, Databases, Computer Networks, and Distributed Systems.",
          "Led the campus open-source developer club and organized annual hackathons."
        ],
        tags: ["Algorithms", "DBMS", "Operating Systems", "Networks"]
      },
      {
        title: "Full Stack Web Specialization",
        org: "Online Engineering Cohort",
        period: "2021",
        location: "Remote",
        bullets: [
          "Completed intensive capstone projects covering REST APIs, authentication patterns, and production deployment."
        ],
        tags: ["Full Stack", "SQL", "System Design"]
      }
    ]
  },
  contact: {
    email: "hello@example.com",
    note: "Interested in collaborating on a project, discussing an engineering role, or just saying hello? Drop a message below or copy my email.",
    socials: [
      { label: "GitHub", url: "https://github.com/username" },
      { label: "LinkedIn", url: "https://linkedin.com/in/username" },
      { label: "X / Twitter", url: "https://x.com/username" }
    ]
  }
};
