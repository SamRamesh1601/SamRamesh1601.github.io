export const stats = [
  ["13+", "Applications delivered"],
  ["256+", "Platform users"],
  ["4", "Projects managed simultaneously"],
  ["90%", "Less manual work"],
];

export const highlights = [
  ["Product Ownership", "Managing projects from requirements and architecture through deployment."],
  ["Engineering Excellence", "Building maintainable applications with consistent development standards."],
  ["Business Impact", "Creating solutions that reduce manual work and improve operational efficiency."],
];

export const skills = [
  ["Frontend", ["React.js", "React Native", "Vue.js", "TypeScript", "JavaScript ES6+", "Redux", "Livewire", "Filament", "HTML5", "CSS3"]],
  ["Mobile", ["React Native", "Flutter", "Google Play Services"]],
  ["Backend", ["Node.js", "Express.js", "Laravel", "PHP", "Python", "Flask", "Django", "REST APIs", "WebSockets"]],
  ["Databases", ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Firebase Realtime Database"]],
  ["Auth & Integrations", ["JWT", "OAuth", "Firebase Authentication", "Payment Integration", "Push Notifications"]],
  ["DevOps & Engineering", ["GitHub Actions", "GitLab CI/CD", "Docker", "AWS EC2", "ESLint", "Husky", "Git", "Code Reviews"]],
  ["AI & Automation", ["Claude Code", "Cursor", "OpenAI Codex", "OpenAI API", "Agentic Coding Workflows", "n8n", "Computer Vision", "Face Recognition", "TensorFlow", "MediaPipe"]],
];

export const projects = [
  { name: "TH Driver & Admin Platform", cat: "Mobile Application · Business Operations",
    desc: "A driver and admin communication platform designed to streamline transportation operations through route tracking, job management, and internal messaging.",
    points: ["Reached 256+ users", "Reduced manual operational work by approximately 90%", "Route tracking and job management", "Internal communication features", "Stable production application with no crashes reported"],
    tech: ["React Native", "Backend APIs", "Real-time Communication"],
    links: [["Play Store", "https://play.google.com/store/apps/details?id=com.transporthandicap.app"], ["Website", "https://www.transporthandicap.ch/www/1-accueil"]] },
  { name: "Clubado", cat: "Mobile Application · Real-time Platform",
    desc: "A golf club rental platform that enables users to rent golf clubs between one another, supported by real-time updates and scalable backend services.",
    points: ["Full-stack application development", "Real-time updates using WebSockets", "Docker-based application infrastructure", "CI/CD using GitHub Actions", "Code quality standards using ESLint and Husky"],
    tech: ["React Native", "Node.js", "WebSockets", "Docker", "GitHub Actions"],
    links: [["Play Store", "https://play.google.com/store/apps/details?id=com.vistara.clubado"]] },
  { name: "College Tennis", cat: "Mobile Application · Sports Technology",
    desc: "A networking platform connecting tennis players, coaches, and colleges across the United States.",
    points: ["Mobile application development", "Scalable backend services", "CI/CD workflows"],
    tech: ["React Native", "Backend APIs"],
    links: [["Play Store", "https://play.google.com/store/apps/details?id=com.collegetennismobile"]] },
  { name: "Skylink", cat: "CRM · Business Automation",
    desc: "A CRM automation platform designed to digitalize business operations and streamline workflows.",
    points: ["Lead generation", "Appointment scheduling", "Staff and vehicle management", "Asset management", "Job conversion workflows", "Google Maps integration", "Email and SMS integrations", "Personal contribution: approximately 65% of the project"],
    tech: ["React.js", "Node.js", "MySQL", "Fastify"],
    links: [["Website", "https://www.skylinkwork.co.uk/"]] },
  { name: "Medvit", cat: "Healthcare · Medical Records",
    desc: "A medical record management system designed to support patient records, tracking, and observation workflows.",
    points: [], tech: ["Web Application Development", "Backend Services"],
    links: [["Website", "https://medvit.tigeensolution.com/"]] },
  { name: "HRM Power", cat: "SaaS · Human Resource Management",
    desc: "A human resource management platform covering employee records, leave management, payments, and time tracking.",
    points: ["Employee management", "Leave management", "HR dashboards", "Payment workflows", "Time tracking"], tech: [],
    links: [["Website", "https://icoretek.com/hrm-power/"]] },
  { name: "TileImpact", cat: "Business Automation",
    desc: "A weekly reporting automation system that generates and shares reports through accessible links with a customizable reporting interface.",
    points: [], tech: [], links: [] },
  { name: "Face Authentication Attendance", cat: "AI · Computer Vision",
    desc: "An intelligent attendance solution using facial recognition and computer vision to automate employee attendance tracking.",
    points: [], tech: ["Python", "Flask", "Django", "MediaPipe", "Face Recognition", "TensorFlow", "SQLAlchemy", "Firebase"], links: [] },
];

export const experience = [
  { role: "Full Stack Developer", org: "Tigeen Computing", when: "October 2024 – November 2026", where: "Hyderabad, India",
    points: ["Managed four large projects simultaneously", "Delivered 13+ web and mobile applications", "Led development activities across frontend and backend systems", "Established CI/CD pipelines using GitHub Actions", "Implemented Docker-based application workflows", "Improved React Native animation and navigation performance using native modules", "Developed real-time features using WebSockets", "Built secure internal application distribution infrastructure", "Integrated OpenAI API and n8n automation", "Used AI-assisted development tools to improve delivery speed"] },
  { role: "Full Stack Developer", org: "iCore Software Systems Private Limited", when: "May 2023 – September 2024", where: "Chennai, India",
    points: ["Developed web and mobile applications", "Contributed approximately 65% to the Skylink CRM project", "Developed business automation workflows", "Integrated Google Maps for engineer job allocation", "Worked on HRM Power SaaS platform"] },
  { role: "Python Developer Intern", org: "iCore Software Systems Private Limited", when: "2023", where: "Chennai, India",
    points: ["Developed face authentication attendance system", "Implemented computer vision and facial recognition", "Built REST APIs", "Integrated Firebase Realtime Database", "Integrated attendance functionality with HRM Power mobile application"] },
];

export const process = [
  ["Understand", "Business requirements and problem analysis."],
  ["Architect", "Technology selection and system architecture."],
  ["Build", "Frontend, backend, database, and integrations."],
  ["Deliver", "Testing, CI/CD, deployment, and release."],
  ["Improve", "Maintenance, optimization, and continuous development."],
];

export const services = [
  ["Custom Web Application Development", "Tailored web applications built around your workflows and scaled for growth."],
  ["React Native Mobile App Development", "iOS and Android apps from one codebase, shipped to the stores."],
  ["Full Stack SaaS Development", "Multi-user SaaS products, from data model to billing-ready interface."],
  ["Backend API & System Architecture", "Reliable REST and real-time APIs with clear, maintainable structure."],
  ["Business Process Automation", "Replace repetitive manual work with automated workflows and reporting."],
  ["Application Maintenance & Technical Support", "Ongoing updates, fixes, and performance care for live products."],
];
