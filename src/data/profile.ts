export const profile = {
  name: "Jaspreet Ahluwalia",
  role: "Electrical Engineering @ San José State",
  location: "San Jose, CA",
  email: "jaspreetahluwalia007@gmail.com",
  github: "https://github.com/JaspreetSinghA",
  githubUser: "JaspreetSinghA",
  linkedin: "https://www.linkedin.com/in/jaspreet-ahluwalia007/",
  resume: "/Jaspreet_Ahluwalia_Resume.pdf",
  photo: "/headshot.jpg",
  goatcounter: "jaspreeta",
  seeking: "Seeking Summer 2027 internships in embedded systems, hardware, and electrical engineering.",
  summary:
    "I build embedded systems for an electric race car and tools that measure bias in AI. On Spartan Racing I own the firmware for the car's new low-voltage battery board and co-wrote the SPI driver for our vehicle control unit. I also built BiasLens, an open-source LLM bias-detection toolkit.",
};

export type Experience = {
  org: string;
  orgNote: string;
  role: string;
  period: string;
  location?: string;
  /** A bullet can name a blog post id; its link only shows once that post is published. */
  points: (string | { text: string; post: string })[];
  link?: string;
  /** Blog post id of a case study; only linked once the post is published. */
  writeup?: string;
};

export const experience: Experience[] = [
  {
    org: "Spartan Racing",
    orgNote: "SJSU Formula SAE Electric",
    role: "Electronics & Software — BMS, VCU, Derating",
    period: "Sep 2026 — Present",
    points: [
      "Own the firmware for the car's new low-voltage battery board (STM32F105, C): charger and cell-monitor drivers, sleep/wake, and CAN.",
      {
        text: "Co-wrote an interrupt-driven SPI driver in C for the team's vehicle control unit on Roku LT OS (an RTOS), and owned the thread-side transfers (locking, timeouts).",
        post: "dont-wait-on-failed-hardware",
      },
      {
        text: "Built a battery thermal model for power derating that cut peak-temperature prediction error 72% (3.76 °C → 1.05 °C) on unseen runs; presented it at the team's Critical Design Review and wrote the derating test plan.",
        post: "power-limit-simulator",
      },
      {
        text: "Built post-run telemetry checks (under 1 s per log) that catch logging and sensor faults; merged into the team's pipeline.",
        post: "spartan-racing-bms-derating",
      },
    ],
  },
  {
    org: "BiasLens",
    orgNote: "Backed by United Sikhs, a UN-partnered NGO",
    role: "Founder & Sole Developer",
    period: "Jan 2024 — Nov 2026",
    link: "https://github.com/JaspreetSinghA/biaslense",
    points: [
      "Shipped a Python SDK on PyPI, a rate-limited FastAPI REST API, a Streamlit web app, and an MCP server.",
      {
        text: "Rebuilt the scorer as a structured LLM-as-judge that rates text 1–5 on 5 dimensions with a written rationale; validated it on a hand-labeled benchmark with a held-out test split.",
        post: "biaslens-llm-as-judge",
      },
      {
        text: "Calibrated the original rule-based scorer on 276 human ratings of responses from 3 LLMs (6 raters) with Krippendorff's alpha; presented at the United Sikhs Summit 2025.",
        post: "raters-agreed-on-different-questions",
      },
    ],
  },
  {
    org: "Rayfield Systems",
    orgNote: "VC-backed energy-efficiency startup",
    role: "AI & Automation Intern — Harvard Undergraduate Ventures-TECH",
    period: "Jun 2025 — Jul 2025",
    location: "Remote",
    points: [
      "Cut manual reporting time 35% and raised data accuracy 25% by automating compliance reporting with a Python tool.",
      "Trained 8 teammates to run the new reporting process.",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href: string;
  writeup?: string;
  /** Live demos, docs, packages. */
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "BiasLens",
    description:
      "Modular framework to detect and mitigate cultural and religious bias in LLM output. SDK, REST API, Streamlit app, and MCP server.",
    tags: ["Python", "FastAPI", "LLM-as-judge", "MCP"],
    href: "https://github.com/JaspreetSinghA/biaslense",
    writeup: "biaslens-llm-as-judge",
    links: [
      { label: "API docs", href: "https://web-production-59ba5.up.railway.app/docs" },
      { label: "PyPI", href: "https://pypi.org/project/biaslense/" },
    ],
  },
  {
    name: "Emissions Anomaly Dashboard",
    description:
      "Full-stack app for Rayfield Systems: upload facility emissions CSVs, train ML models, flag anomalies, and export plain-English reports.",
    tags: ["TypeScript", "scikit-learn", "Data viz"],
    href: "https://github.com/JaspreetSinghA/rayfield",
  },
];

export const education = [
  {
    school: "San José State University",
    detail: "B.S. Electrical Engineering",
    period: "Expected May 2029",
    note: "EE 30 Microcontrollers (C), Linear Algebra & Diff. Equations",
  },
  {
    school: "Diablo Valley College",
    detail: "CollegeConnect Dual Enrollment",
    period: "Completed Jun 2026",
    note: "8 transferable courses · 3.90 GPA",
  },
];

export const honors = [
  "AIME Qualifier (2022)",
  "National Merit Commended Scholar",
  "AP Scholar with Distinction",
  "Eagle Scout",
];

export const leadership = [
  {
    org: "Blind Dev, California High School",
    role: "Vice President",
    period: "2023 — 2026",
    text: "Co-led 3 accessibility hackathons with ~90 participants a year; mentored 12 teams building computer-vision tools like AI-powered glasses, OCR readers, and navigation aids.",
  },
  {
    org: "Boy Scouts of America",
    role: "Eagle Scout · Senior Patrol Leader",
    period: "2022 — 2025",
    text: "Led a 120-scout troop through 30+ outings, 10+ service projects, and three 8-day, 50-mile backpacking expeditions (Yosemite, Grand Canyon). Eagle project delivered ~1,400 books and ~1,300 school supplies (>$15,000) to Jaswant Singh Khalra Elementary.",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "C", "Java", "TypeScript"],
  "Hardware & Embedded": ["STM32 HAL (ARM Cortex-M)", "STM32CubeMX", "Roku LT OS (RTOS)", "SPI", "CAN", "BMS telemetry", "MoTeC i2 Pro"],
  "ML & Data": ["LLM-as-judge", "Prompt engineering", "NLP", "Inter-rater reliability", "scikit-learn", "pandas", "NumPy"],
  Tools: ["FastAPI", "REST APIs", "Streamlit", "OpenAI & Anthropic APIs", "MCP", "pytest", "Git"],
};

export const about = [
  "I like figuring out why things work the way they do. On Spartan Racing I write drivers for our vehicle control unit and dig through battery data to check that our sensors measure what we think they do.",
  "BiasLens comes from the same instinct, pointed at a question close to home: how do language models describe Sikhs, and can you measure that honestly? It's taught me that a score is only useful if people agree with it.",
  "Outside engineering I dance competitive bhangra with Bhangra Empire All-Stars (including a Warriors halftime show), run cross country (18:25 5K), and swim.",
];

export const talks = [
  { event: "United Sikhs Summit", year: "2025", text: "Presented BiasLens: how LLMs represent Sikhs and how to measure it." },
  { event: "Diablo Valley College", year: "2026", text: "Student commencement speaker." },
];

export const blogDescription = "Notes on embedded systems, race-car electronics, AI evaluation, and what I'm building.";
