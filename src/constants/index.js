import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  msfabric,
  photoshop,
  powerbi,
  python,
  sql,
  ai,
  logo,
  ct,
  scatterpie,
  tks,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "certification",
    title: "Certification",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Generative AI",
    subtitle: "LLMs, GPT-4o & Prompt Engineering",
    icon: ai,
  },
  {
    title: "Text-to-SQL",
    subtitle: "Conversational Analytics",
    icon: sql,
  },
  {
    title: "AI Agents",
    subtitle: "Agents & AI Workflows",
    icon: "🤖",
  },
  {
    title: "Python",
    subtitle: "Flask, FastAPI & React",
    icon: python,
  },
  {
    title: "Power BI",
    subtitle: "Dashboards & DAX",
    icon: powerbi,
  },
  {
    title: "Microsoft Fabric",
    subtitle: "Data Engineering",
    icon: msfabric,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Associate Consultant – AI Product Development",
    company_name: "Techknomatic Services Pvt. Ltd. · Full-time · Pune (On-site)",
    icon: tks,
    iconBg: "#ffffff",
    date: "Jul 2026 - Present",
    points: [
      "Lead developer of InsightCanvas, an AI analytics platform; made about 85% of the commits across the backend, LLM layer and UI.",
      "Designed LLM pipelines (GPT-4o, LiteLLM) that turn plain-English questions into SQL, charts and full dashboards.",
      "Built a WhatsApp/Telegram AI agent (GPT-4o, Whisper) that turns voice notes in English, Hindi and Marathi into PDF reports.",
      "Built an OCR-based document verifier that reads PAN details from emails and checks them against a database.",
      "Presented AI products to leaders and clients; trained teammates through KT sessions and deployment guides.",
      "Tools Used: Python, Flask, React, TypeScript, LLMs, SQL.",
    ],
  },
  {
    title: "Business Intelligence Intern",
    company_name: "Techknomatic Services Pvt. Ltd. · Internship · Pune (On-site)",
    icon: tks,
    iconBg: "#ffffff",
    date: "Jan 2026 - Jul 2026",
    points: [
      "Built 8+ Power BI dashboards (ITSM, IT assets, insurance sales, receivables) with DAX and data modeling.",
      "Moved to the AI product team and built an AI predictive analytics chatbot on Microsoft Fabric data.",
      "Built an AI agent that fetches weather data, compares it with Excel data and emails alerts every 30 minutes.",
      "Tools Used: Power BI, SQL, Python, FastAPI.",
    ],
  },
  {
    title: "Data Analytics Trainee",
    company_name: "Techknomatic Services Pvt. Ltd. · Apprenticeship · Remote",
    icon: tks,
    iconBg: "#ffffff",
    date: "Sep 2025 - Jan 2026",
    points: [
      "Completed a remote data analytics apprenticeship that led to my on-site internship at Techknomatic.",
      "Worked with Microsoft Power BI and SQL to clean, model and analyse business data.",
      "Built a strong base in business intelligence (BI) and dashboard design.",
      "Tools Used: Power BI, SQL, Excel.",
    ],
  },
  {
    title: "SQL Intern",
    company_name: "Celebal Technologies · Internship · Remote",
    icon: ct,
    iconBg: "#383E56",
    date: "Jun 2025 - Aug 2025",
    points: [
      "Built SQL pipelines and ETL workflows with stored procedures, CTEs and window functions in SQL Server.",
      "Placed in the Top 3 of the Celebal Technologies Hackathon.",
      "Tools Used: SQL Server, Power BI, Python.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "InsightCanvas",
    subtitle: "AI Conversational Analytics Platform",
    emoji: "📊",
    gradient: "from-[#915EFF] to-[#3b82f6]",
    description:
      "Ask questions about your data in plain English and get SQL, charts and full AI-built dashboards back. I designed a direct-query architecture for live PostgreSQL and MySQL, tested on 100M+ rows, cutting chart load time from about 20 s to 3–4 s.",
    tags: [
      { name: "llm", color: "blue-text-gradient" },
      { name: "text-to-sql", color: "green-text-gradient" },
      { name: "flask", color: "pink-text-gradient" },
      { name: "react", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
    ],
    label: "Lead Developer · Aug 2026 – Present",
  },
  {
    name: "Live Video Analysis",
    subtitle: "Construction-Site Safety AI",
    emoji: "🦺",
    gradient: "from-[#f59e0b] to-[#ef4444]",
    description:
      "Computer-vision product that detects safety issues on construction sites. Fixed fall detection for workers lying face-down using the existing pose model with no retraining, and redesigned the web UI.",
    tags: [
      { name: "computer-vision", color: "blue-text-gradient" },
      { name: "pose-model", color: "green-text-gradient" },
      { name: "docker", color: "pink-text-gradient" },
    ],
    label: "Team of 3 · Dec 2026 – Present",
  },
  {
    name: "AI Report Assistant",
    subtitle: "Voice Notes to PDF Reports",
    emoji: "🎙️",
    gradient: "from-[#10b981] to-[#0ea5e9]",
    description:
      "WhatsApp and Telegram bot: send a voice note in English, Hindi or Marathi and get back a ready PDF report. Whisper turns speech into text and GPT-4o structures it into report sections.",
    tags: [
      { name: "gpt-4o", color: "blue-text-gradient" },
      { name: "whisper", color: "green-text-gradient" },
      { name: "python", color: "pink-text-gradient" },
    ],
    label: "Jul 2026",
  },
  {
    name: "Smart PAN Verifier",
    subtitle: "OCR Document Verification",
    emoji: "🪪",
    gradient: "from-[#6366f1] to-[#a855f7]",
    description:
      "Reads PAN card details from email bodies and attachments using OCR, checks them against a database and supports automatic email replies.",
    tags: [
      { name: "ocr", color: "blue-text-gradient" },
      { name: "python", color: "green-text-gradient" },
      { name: "automation", color: "pink-text-gradient" },
    ],
    label: "Jul 2026",
  },
  {
    name: "AI Predictive Analytics Chatbot",
    subtitle: "Forecasting on Business Data",
    emoji: "📈",
    gradient: "from-[#ec4899] to-[#915EFF]",
    description:
      "Chatbot that answers business questions with forecasts, charts and recommendations. Pulls data from Microsoft Fabric and uses ARIMA, LSTM, XGBoost and Prophet models. Tested on 1,000 sample chats.",
    tags: [
      { name: "fastapi", color: "blue-text-gradient" },
      { name: "react", color: "green-text-gradient" },
      { name: "ms-fabric", color: "pink-text-gradient" },
    ],
    label: "May – Jun 2026",
  },
];

export { services, technologies, experiences, testimonials, projects };
