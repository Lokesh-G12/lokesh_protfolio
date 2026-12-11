// ✏️ EDIT ONLY THIS FILE to update your whole portfolio.
// Images: put files in /public/images and write the name here, e.g. image: "/images/lock.png"
export const profile = {
  name: "Lokesh G",
  first: "PYTHON",
  title: "DEVELOPER",
  tagline: "I build smart systems and web apps that work in the real world.",
  code: "</ PYTHON. EMBEDDED. IOT />",
  photo: "/photo.jpg",
  resume: "/Lokesh_G_Resume.pdf",
  email: "lokesht178@gmail.com",
  phone: "9042428192",
  location: "Chennai, Tamil Nadu",
  linkedin: "https://www.linkedin.com/in/lokesh-g-ece2025",
  github: "https://github.com/Lokesh-G12",
  about: "Hi, I'm Lokesh G, an Electronics and Communication Engineering graduate (2021–2025) with a strong foundation in Python full stack, embedded systems and IoT. Eager to contribute and grow in a technology-driven team.",
};

export const stats = [
  { n: "3", label: "Projects built" },
  { n: "2", label: "Internships" },
  { n: "3", label: "Certifications" },
  { n: "7.79", label: "CGPA (B.E.)" },
];

export const services = [
  { title: "PYTHON FULL STACK", icon: "{ }", text: "Django apps with clean CRUD, data handling and usable interfaces." },
  { title: "EMBEDDED & IOT", icon: "⚡", text: "Microcontroller systems with real-time data, automation and monitoring." },
  { title: "DEEP LEARNING", icon: "◈", text: "CNN models for medical imaging with measurable accuracy gains." },
  { title: "WEB FRONT END", icon: "</>", text: "Interactive pages in HTML, CSS, JavaScript and React." },
];

export const projects = [
  { title: "CRM SYSTEM", image: "/images/crm.svg", kind: "Python Web Application", tags: ["Python", "Web"],
    blurb: "A Python CRM to manage customer data and sales pipelines.",
    points: ["Full CRUD for storing and retrieving data", "Structured data handling for easier use", "Streamlined sales workflow"] },
  { title: "ALZHEIMER'S DETECTION", image: "/images/alzheimers.svg", kind: "Deep Learning with MRI data (Python)", tags: ["Python", "Deep Learning"],
    blurb: "A CNN model that detects Alzheimer's disease early from MRI scans.",
    points: ["90%+ detection accuracy", "20% better classification with CNNs", "15% lower error through preprocessing"] },
  { title: "SMART LOCK SYSTEM", image: "/images/smart-lock.svg", kind: "Embedded Systems & IoT", tags: ["IoT", "Embedded"],
    blurb: "Secure access control with real-time authentication and monitoring on a microcontroller.",
    points: ["Built on embedded systems and IoT", "Real-time authentication and monitoring", "Tuned for security and efficiency"] },
];


export const toolkit = [
  { name: "Python", short: "Py" }, { name: "Django", short: "Dj" }, { name: "JavaScript", short: "JS" }, { name: "React", short: "Re" },
  { name: "HTML", short: "H5" }, { name: "CSS", short: "C3" }, { name: "Git", short: "Git" }, { name: "VS Code", short: "VS" },
  { name: "Embedded C", short: "EC" }, { name: "IoT", short: "IoT" }, { name: "CNN", short: "NN" }, { name: "Claude", short: "AI" },
];

export const process = [
  { t: "UNDERSTAND", d: "Clarify the problem, users and constraints." },
  { t: "DESIGN", d: "Plan the architecture, circuit or interface." },
  { t: "BUILD", d: "Write clean, tested code and firmware." },
  { t: "DELIVER", d: "Test, optimise and ship with care." },
];

export const experience = [
  { role: "Web Developer Intern", org: "Prodigy InfoTech", when: "Jan 2023 – Feb 2023",
    points: ["Built a weather app, tic-tac-toe and a stopwatch", "Used HTML, CSS and JavaScript for front-end design and UX"] },
  { role: "Embedded Systems and IoT Intern", org: "Retech Solutions", when: "Jun 2022 – Sep 2022",
    points: ["Integrated IoT devices with embedded systems for real-time data acquisition", "Developed and tested embedded systems for home automation"] },
];

export const education = [
  { title: "B.E. Electronics and Communication Engineering", place: "Dhanalakshmi College of Engineering, Tambaram", when: "2021 – 2025 · CGPA 7.79 / 10" },
  { title: "HSC 81% · SSLC 74%", place: "Himayam Matriculation Higher Secondary School, Kovilambakkam", when: "" },
];

export const certifications = ["Python Full Stack Certification", "Microsoft Office Fundamentals Certification", "AWS Solutions Architecture Job Simulation Certification"];
