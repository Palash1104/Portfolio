// ---------------------------------------------------------------------------
// Everything written on the site lives here. Edit this file to update the
// page; the components only arrange what they find below.
// ---------------------------------------------------------------------------

import html from "../assets/tech/html.png";
import css from "../assets/tech/css.png";
import javascript from "../assets/tech/javascript.png";
import reactjs from "../assets/tech/reactjs.png";
import nodejs from "../assets/tech/nodejs.png";
import threejs from "../assets/tech/threejs.svg";
import tailwind from "../assets/tech/tailwind.png";
import materialui from "../assets/tech/materialui.png";
import bootstrap from "../assets/tech/bootstrap.png";
import git from "../assets/tech/git.png";
import python from "../assets/tech/python.png";
import c from "../assets/tech/c.png";
import fastapi from "../assets/tech/fastapi.svg";
import mongodb from "../assets/tech/mongodb.png";
import githubMark from "../assets/tech/github-mark.svg";
import qiskit from "../assets/tech/qiskit.svg";
import espressif from "../assets/tech/espressif.svg";
import gemini from "../assets/tech/gemini.svg";
import claude from "../assets/tech/claude.svg";
import telegram from "../assets/tech/telegram.svg";

import github from "../assets/tech/github.svg";
import linkedin from "../assets/tech/linkedin.svg";
import instagram from "../assets/tech/instagram.svg";

// Line-art icons used on the project cards, as SVG path data.
export const icons = {
  quantum:
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M3 12c0 2.2 4 4 9 4s9-1.8 9-4 M12 12l4-5",
  nfc: "M7 9.5a3.5 3.5 0 0 1 0 5 M10.5 7a7 7 0 0 1 0 10 M14 4.5a10.5 10.5 0 0 1 0 15 M17.5 2.5a13 13 0 0 1 0 19",
  bag: "M6 8h12l-1 12H7L6 8z M9 8V6a3 3 0 0 1 6 0v2",
  chart: "M4 19h16 M5 15l4-4 3 3 6-7 M14 7h4v4",
  news: "M5 5h11v14H6a1 1 0 0 1-1-1V5z M16 9h3v9a1 1 0 0 1-2 0 M8 9h5 M8 12h5 M8 15h3",
  web: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M3 12h18 M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9 M12 3c-2.5 2.5-3.8 5.5-3.8 9s1.3 6.5 3.8 9",
};

export const profile = {
  name: "Palash Tralshawala",
  shortName: "palash",
  email: "tralpalash@gmail.com",
  // Opens a Gmail compose window addressed to me.
  emailLink:
    "https://mail.google.com/mail/?view=cm&fs=1&to=tralpalash@gmail.com",
  greeting: "hi, palash here.",
  intro:
    "I'm a 20-year-old computer engineering student at NMIMS MPSTME, Mumbai.",
  github: "https://github.com/Palash1104",
  linkedin: "https://www.linkedin.com/in/palash-tralshawala-b83a222b2/",
  instagram: "https://www.instagram.com/palash_1104/",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

// The two projects that get a large card, then the four smaller ones.
export const featuredProjects = [
  {
    title: "AdaptQ",
    badge: "Smart India Hackathon 2026",
    color: "#7c3aed",
    icon: icons.quantum,
    desc: "Quantum reinforcement learning for adaptive radiotherapy planning. A classical PPO agent and a quantum PPO agent with a variational-circuit policy learn to adjust radiation dose, trained on 340 head-and-neck cancer cases from the OpenKBP dataset.",
    tags: ["Python", "Quantum ML", "Reinforcement Learning", "OpenKBP"],
  },
  {
    title: "NIVARA",
    badge: "IEEE YESIST12 2026, Special Track",
    color: "#dc2626",
    icon: icons.nfc,
    desc: "NFC-based patient identification. Tap. Verify. Access. A patient's NFC card is read by an RC522 module on an ESP32, verified by the backend, and their record opens on a dashboard.",
    tags: ["ESP32", "RC522 NFC", "IoT", "Healthcare"],
  },
];

export const otherProjects = [
  {
    title: "Bagged",
    color: "#059669",
    icon: icons.bag,
    desc: "Order scanner for Indian markets. Watches NSE and BSE announcements for new order wins and uses Gemini to pull out the key details, so big contract news doesn't slip past.",
    tags: ["Gemini", "NSE / BSE", "LLM"],
  },
  {
    title: "PEAD Score Tool",
    color: "#d97706",
    icon: icons.chart,
    desc: "Monitors BSE and NSE filings in real time, scores each earnings result for post-earnings announcement drift, and sends a Telegram alert when a result looks strong.",
    tags: ["Claude Haiku", "AI Agent", "Telegram Bot"],
  },
  {
    title: "BASIS",
    color: "#2563eb",
    icon: icons.news,
    desc: "A personal newsdesk. Picks the day's important world, US and India stories, explains each in two or three plain lines, and flags which stocks or commodities it could move.",
    tags: ["Gemini", "LLM", "Markets"],
  },
  {
    title: "Findrome Website",
    color: "#0d9488",
    icon: icons.web,
    desc: "The new website for Findrome, the finance cell of MPSTME, built as Head of Tech for AY 2025–26.",
    tags: ["Web"],
  },
];

// group decides which filter pill shows the logo; kind is the small caption.
export const techGroups = [
  "All",
  "Languages",
  "Web",
  "Backend",
  "AI",
  "Quantum & hardware",
  "Tools",
];

export const technologies = [
  { name: "Python", kind: "Language", group: "Languages", icon: python },
  { name: "JavaScript", kind: "Language", group: "Languages", icon: javascript },
  { name: "C", kind: "Language", group: "Languages", icon: c },
  { name: "HTML", kind: "Language", group: "Languages", icon: html },
  { name: "CSS", kind: "Language", group: "Languages", icon: css },
  { name: "React JS", kind: "Web", group: "Web", icon: reactjs },
  { name: "Node JS", kind: "Web", group: "Web", icon: nodejs },
  { name: "Three JS", kind: "Web, 3D", group: "Web", icon: threejs },
  { name: "Tailwind CSS", kind: "Web", group: "Web", icon: tailwind },
  { name: "Material UI", kind: "Web", group: "Web", icon: materialui },
  { name: "Bootstrap", kind: "Web", group: "Web", icon: bootstrap },
  { name: "FastAPI", kind: "Backend", group: "Backend", icon: fastapi },
  { name: "MongoDB", kind: "Database", group: "Backend", icon: mongodb },
  { name: "Gemini API", kind: "AI", group: "AI", icon: gemini },
  { name: "Claude API", kind: "AI", group: "AI", icon: claude },
  {
    name: "Qiskit",
    kind: "Quantum",
    group: "Quantum & hardware",
    icon: qiskit,
  },
  {
    name: "ESP32",
    kind: "Hardware",
    group: "Quantum & hardware",
    icon: espressif,
  },
  { name: "Git", kind: "Tools", group: "Tools", icon: git },
  { name: "GitHub", kind: "Tools", group: "Tools", icon: githubMark },
  { name: "Telegram Bots", kind: "Tools", group: "Tools", icon: telegram },
];

// The timeline. kind "role" gets a filled dot, "school" a hollow one.
export const timeline = [
  {
    period: "Now",
    title: "Quantum computing",
    org: "Self-directed study",
    desc: "Studying quantum computing and its applications.",
    kind: "current",
  },
  {
    period: "2025–26",
    title: "Head of Tech, Findrome",
    org: "The Finance Cell of MPSTME · Term completed",
    desc: "Led the committee's technology function and built its new website. Mentored junior members in web development and version control with Git and GitHub.",
    kind: "role",
  },
  {
    period: "2023–24",
    title: "Executive, GDSC NMIMS",
    org: "Google Developer Student Clubs",
    desc: "Developed projects for the chapter as part of its executive team. Recognised with the Star Executive Award.",
    kind: "role",
  },
  {
    period: "2028",
    title: "B.Tech Integrated, Computer Engineering",
    org: "SVKM's NMIMS MPSTME, Mumbai · Education",
    desc: "",
    kind: "school",
  },
  {
    period: "2022",
    title: "Gokuldham High School & Jr. College",
    org: "Mumbai · Education",
    desc: "",
    kind: "school",
  },
];

export const featuredAwards = [
  {
    headline: "Finalist",
    title: "IEEE YESIST12 2026, Special Track",
    desc: "Finalist in IEEE's international social-innovation competition with NIVARA, an NFC-based patient identification system.",
  },
  {
    headline: "Representing",
    title: "Smart India Hackathon 2026",
    desc: "Representing NMIMS MPSTME with AdaptQ, a quantum reinforcement learning system for adaptive radiotherapy.",
  },
];

export const otherAwards = [
  {
    headline: "3rd",
    title: "Hack N Code",
    desc: "Third place at IET MPSTME's hackathon with WonderWeave.",
  },
  {
    headline: "2nd",
    title: "Debathon",
    desc: "Second place at Tarq MPSTME's debathon with Conversify.",
  },
  {
    headline: "Star",
    title: "Star Executive Award",
    desc: "Recognised for contributions to GDSC NMIMS in 2023–24.",
  },
];

// Each one links to where it can be verified. The MNIT certificate is a PDF
// kept in public/certificates and opens in the browser's own PDF viewer.
export const certifications = [
  {
    title: "Retrieval-Augmented Generation (RAG)",
    issuer: "Board Infinity on Coursera",
    href: "https://www.coursera.org/account/accomplishments/verify/TMV122ESSWKK",
    action: "Verify on Coursera",
  },
  {
    title: "QT-00 & QT-01: Foundations of Quantum Computing & Applications",
    issuer: "MNIT Jaipur",
    href: "/certificates/MNIT_QT_0_1.pdf",
    action: "View certificate",
  },
  {
    title: "Basics of Quantum Information",
    issuer: "IBM badge",
    href: "https://www.credly.com/badges/0c7f79e5-6b44-4a38-a335-c101d9cb816f",
    action: "View on Credly",
  },
  {
    title: "Quantum Machine Learning",
    issuer: "IBM badge",
    href: "https://www.credly.com/badges/6b4ae959-b862-43e3-8cae-d1dfaf2affb1",
    action: "View on Credly",
  },
];

export const about = {
  eyebrow: "Off the clock",
  heading: "You scrolled this far. No turning back now.",
  bio: "I'm Palash Tralshawala, 20, from Mumbai. I study computer engineering at NMIMS MPSTME and spend the rest of my time watching stock charts, reading about qubits and building tools that do the boring parts for me.",
  // { label, value } — value may be a string, or { text, link, linkText }
  rows: [
    { label: "Based in", value: "Mumbai, India" },
    { label: "Age", value: "20" },
    {
      label: "Studying",
      value: "B.Tech Integrated, Computer Engineering at NMIMS MPSTME",
    },
    { label: "Graduating", value: "2028" },
    {
      label: "Can't stop thinking about",
      value:
        "Stock markets, algorithmic trading and quantum computing. Often all at once.",
    },
    {
      label: "Side quests",
      value: "Building tools I'd actually use, then actually using them",
    },
    {
      label: "Looking for",
      value: {
        before: "An internship. Yes, you can ",
        linkText: "email me",
        href: profile.emailLink,
        after: ".",
      },
    },
    { label: "Blog", value: "Coming soon. Probably." },
  ],
};

export const socialLinks = [
  { href: profile.github, img: github, label: "GitHub" },
  { href: profile.linkedin, img: linkedin, label: "LinkedIn" },
  { href: profile.instagram, img: instagram, label: "Instagram" },
];
