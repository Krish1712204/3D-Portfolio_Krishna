import { ct, tks, scoe_logo, ssgm_logo, mvb_logo } from "../assets";

// ---------------------------------------------------------------------------
// All portfolio text lives in this file. Edit here; the layout updates itself.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Krishna Shelar",
  role: "GenAI Engineer at Techknomatic",
  tagline:
    "I build LLM-powered products, from Text-to-SQL analytics to AI agents, that work on real business data.",
  location: "Pune, Maharashtra, India",
  email: "krishnashelar790@gmail.com",
  github: "https://github.com/Krish1712204",
  linkedin: "https://www.linkedin.com/in/krishna-shelar-75294a255/",
  // Put your resume PDF in the /public folder with exactly this name.
  resume: "/Krishna_Shelar_Resume.pdf",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "certifications", title: "Certifications" },
  { id: "contact", title: "Contact" },
];

export const heroStats = [
  { value: "100M+", label: "rows queried live by InsightCanvas" },
  { value: "3–4 s", label: "dashboard chart load (was ~20 s)" },
  { value: "~85%", label: "of InsightCanvas commits" },
];

export const about = {
  paragraphs: [
    "I'm an Associate Consultant at Techknomatic, where I build Generative AI products using large language models (LLMs). I started in data, with a SQL internship at Celebal Technologies and a Business Intelligence internship at Techknomatic. That background now helps me build AI tools that work with real business data.",
    "My main work is InsightCanvas, an AI analytics platform where I'm the main developer. Users ask questions about their data in plain English, and the app uses LLMs and Text-to-SQL to turn them into SQL, charts and full dashboards. I've also built AI agents and workflows, like a voice-note report assistant and an OCR document verifier.",
  ],
  facts: [
    { label: "Currently", value: "Associate Consultant, AI Product Development" },
    { label: "Based in", value: "Pune, Maharashtra, India" },
    { label: "Education", value: "B.Tech Computer Engineering, Honours in AI/ML" },
    { label: "Learning", value: "RAG, embeddings, vector databases, LangChain, LangGraph" },
  ],
};

export const experiences = [
  {
    title: "Associate Consultant – AI Product Development",
    company: "Techknomatic Services Pvt. Ltd.",
    meta: "Full-time · Pune (On-site)",
    date: "Jul 2026 – Present",
    logo: tks,
    points: [
      "Lead developer of InsightCanvas, an AI analytics platform; about 85% of the commits across backend, LLM layer and UI.",
      "Designed LLM pipelines (GPT-4o, LiteLLM) that turn plain-English questions into SQL, charts and dashboards.",
      "Built a WhatsApp/Telegram agent (GPT-4o, Whisper) that turns voice notes in 3 languages into PDF reports.",
      "Presented AI products to leaders and clients; trained teammates through KT sessions and deployment guides.",
    ],
  },
  {
    title: "Business Intelligence Intern",
    company: "Techknomatic Services Pvt. Ltd.",
    meta: "Internship · Pune (On-site)",
    date: "Jan 2026 – Jul 2026",
    logo: tks,
    points: [
      "Built 8+ Power BI dashboards (ITSM, IT assets, insurance sales, receivables) with DAX and data modeling.",
      "Moved to the AI product team; built a predictive analytics chatbot on Microsoft Fabric data.",
      "Built an AI agent that compares live weather data with Excel data and emails alerts every 30 minutes.",
    ],
  },
  {
    title: "Data Analytics Trainee",
    company: "Techknomatic Services Pvt. Ltd.",
    meta: "Apprenticeship · Remote",
    date: "Sep 2025 – Jan 2026",
    logo: tks,
    points: [
      "Remote apprenticeship in data analytics and business intelligence that led to my on-site internship.",
      "Cleaned, modeled and analysed business data with Power BI and SQL.",
    ],
  },
  {
    title: "SQL Intern",
    company: "Celebal Technologies",
    meta: "Internship · Remote",
    date: "Jun 2025 – Aug 2025",
    logo: ct,
    points: [
      "Built SQL pipelines and ETL workflows with stored procedures, CTEs and window functions in SQL Server.",
      "Placed in the Top 3 of the Celebal Technologies Hackathon.",
    ],
  },
];

// Case studies: add a screenshot or GIF by importing it and setting `image`.
export const caseStudies = [
  {
    name: "InsightCanvas",
    subtitle: "AI conversational analytics platform",
    role: "Lead developer",
    date: "Aug 2026 – Present",
    image: null,
    problem:
      "Business users wait days for an analyst to write SQL or build a dashboard. The company wanted its own AI analytics product to show and sell to clients.",
    built: [
      "Data Canvas: ask a question in plain English, typed or spoken. The LLM writes SQL from the schema, and the app runs it and draws the chart.",
      "Intelligence Hub: the AI builds a full dashboard through chat, with a KPI Assistant for questions, chart edits and undo.",
      "A direct-query architecture, so dashboards run on live PostgreSQL and MySQL databases with no data import.",
      "A LiteLLM layer to switch model providers through settings, plus Microsoft SSO and voice and video AI modes.",
    ],
    stack: ["Python", "Flask", "React", "TypeScript", "LiteLLM", "GPT-4o", "PostgreSQL", "MySQL", "DuckDB"],
    results: [
      "Tested on 100M+ rows (the old import cap was 2M).",
      "Chart load time cut from about 20 s to 3–4 s.",
      "Deployed and demoed to management, presales and clients.",
    ],
  },
  {
    name: "Live Video Analysis",
    subtitle: "Construction-site safety AI",
    role: "Team of 3",
    date: "Dec 2026 – Present",
    image: null,
    problem:
      "Site supervisors can't watch every camera all the time, so falls and other safety issues get missed.",
    built: [
      "Fixed fall detection for workers lying face-down, using the existing pose model with no retraining.",
      "Redesigned the web UI (login, sidebar, dashboard) and added a guided product tour.",
      "Wrote the Docker setup guide so anyone on the team can run it locally.",
    ],
    stack: ["Python", "Computer Vision", "Pose Estimation", "Docker"],
    results: [
      "Face-down falls are now detected, tested on site video.",
      "A cleaner UI and setup guide that make the product easier to demo and run.",
    ],
  },
];

export const moreProjects = [
  {
    name: "AI Report Assistant",
    description:
      "WhatsApp and Telegram bot: send a voice note in English, Hindi or Marathi and get back a ready PDF report. Whisper transcribes, GPT-4o structures.",
    tags: ["GPT-4o", "Whisper", "Python"],
    date: "Jul 2026",
  },
  {
    name: "Smart PAN Verifier",
    description:
      "Reads PAN card details from email bodies and attachments using OCR, checks them against a database and supports automatic replies.",
    tags: ["OCR", "Python", "Automation"],
    date: "Jul 2026",
  },
  {
    name: "AI Predictive Analytics Chatbot",
    description:
      "Answers business questions with forecasts and charts, using Microsoft Fabric data and ARIMA, LSTM, XGBoost and Prophet models.",
    tags: ["FastAPI", "React", "Microsoft Fabric"],
    date: "May – Jun 2026",
  },
];

export const skillGroups = [
  {
    title: "GenAI",
    items: ["LLMs", "OpenAI GPT-4o", "Whisper", "LiteLLM", "Text-to-SQL", "Prompt Engineering", "AI Agents", "OCR"],
  },
  {
    title: "Development",
    items: ["Python", "Flask", "FastAPI", "React", "TypeScript", "JavaScript", "REST APIs"],
  },
  {
    title: "Data",
    items: ["SQL", "PostgreSQL", "MySQL", "DuckDB", "SQL Server", "Power BI (DAX)", "Microsoft Fabric"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Docker", "Azure", "DigitalOcean", "Railway", "Render"],
  },
];

export const learning = ["RAG", "Embeddings", "Vector Databases", "LangChain", "LangGraph", "MCP"];

// Add `url` to show a "Verify credential" link.
export const certifications = [
  {
    code: "DP-600",
    title: "Microsoft Certified: Fabric Analytics Engineer Associate",
    issuer: "Microsoft",
    color: "#0078D4",
    url: "",
  },
  {
    code: "GH-600",
    title: "GitHub Certified: Agentic AI Developer",
    issuer: "GitHub",
    color: "#24292F",
    url: "",
  },
];

export const achievements = [
  "Top 3 – Celebal Technologies Hackathon",
  "5-star SQL badge on HackerRank",
  "Completed LeetCode SQL 50",
];

export const education = [
  {
    degree: "B.Tech in Computer Engineering, Honours in AI/ML",
    school: "Sanjivani College of Engineering, Kopargaon",
    date: "2022 – 2026",
    grade: "CGPA 8.44 / 10",
    logo: scoe_logo,
  },
  {
    degree: "HSC, Science",
    school: "S.S.G.M. College, Kopargaon",
    date: "2020 – 2022",
    grade: "68.67%",
    logo: ssgm_logo,
  },
  {
    degree: "SSC",
    school: "Madhyamik Vidyalaya, Brahmangaon",
    date: "2019 – 2020",
    grade: "87.88%",
    logo: mvb_logo,
  },
];
