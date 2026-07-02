// -----------------------------------------------------------------------
// Centralized content for the portfolio. Edit this file to update text,
// links, skills, projects, experience, and education without touching
// component markup.
// -----------------------------------------------------------------------

export const profile = {
  name: "Deepak Raj D",
  title: "Cloud Engineer | Network Support",
  tagline:
    "MCA student building hands-on expertise in AWS Cloud, Networking, Linux administration and Java — passionate about deploying resilient infrastructure and solving real-world network & server issues.",
  email: "deepakrajdevaraj1@gmail.com",
  phone: "+91 6383554245",
  location: "Tamil Nadu, India",
  resumeUrl: "/resume.pdf", // Place your resume file in the /public folder as resume.pdf
  githubUrl: "https://github.com/",
  linkedinUrl: "https://linkedin.com/",
}

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm an MCA student with a strong pull toward cloud infrastructure and networking — the systems that keep applications online, fast, and secure. I enjoy the mix of hands-on troubleshooting and architectural thinking that cloud and network engineering demands.",
    "My core interests include AWS cloud services, Linux server administration, and Java-based backend development. I like getting into the details: configuring a VPC, deploying an app on Ubuntu, tracing a routing issue, or scripting a fix on the command line.",
    "I'm currently focused on building practical, deployable skills — server deployment, network troubleshooting, and backend fundamentals — so I can step into a Cloud Engineer or Network Support role ready to contribute from day one.",
  ],
  focusAreas: [
    "Cloud infrastructure & deployment",
    "Server administration (Linux)",
    "Network troubleshooting",
    "Backend fundamentals (Java)",
  ],
}

// Skill groups rendered as cards. `icon` refers to a lucide-react icon name.
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "LayoutTemplate",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "Server",
    skills: ["Java", "Python"],
  },
  {
    id: "cloud",
    title: "Cloud (AWS)",
    icon: "Cloud",
    skills: [
      "EC2",
      "VPC",
      "IAM",
      "S3",
      "Route 53",
      "CloudWatch",
      "Auto Scaling",
      "Load Balancer",
    ],
  },
  {
    id: "networking",
    title: "Networking",
    icon: "Network",
    skills: [
      "TCP/IP",
      "OSI Model",
      "DNS",
      "DHCP",
      "Subnetting",
      "Routing & Switching",
      "CIDR",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "Terminal",
    skills: ["Linux", "Nginx", "Supervisor", "Gunicorn", "Redis", "MariaDB", "MongoDB"],
  },
]

export const projects = [
  {
    id: "aws-lms",
    title: "AWS LMS SaaS Architecture Design",
    description:
      "Designed a scalable, multi-tenant SaaS architecture for a Learning Management System on AWS, covering compute, storage, networking and auto-scaling for variable classroom load.",
    tech: ["AWS EC2", "VPC", "S3", "Load Balancer", "Auto Scaling", "Route 53"],
    githubUrl: "https://github.com/",
  },
  {
    id: "erpnext",
    title: "ERPNext Deployment on Ubuntu Server",
    description:
      "Deployed and configured ERPNext on an Ubuntu server end-to-end — installation, process management, reverse proxy setup, and production hardening for a business-ready ERP instance.",
    tech: ["Ubuntu", "Linux", "Nginx", "Supervisor", "Gunicorn", "MariaDB"],
    githubUrl: "https://github.com/",
  },
  {
    id: "sms-mongo",
    title: "Student Management System",
    description:
      "Built a full student records system with CRUD operations for student, course, and attendance data, backed by a MongoDB document store for flexible schema design.",
    tech: ["MongoDB", "JavaScript", "React.js", "Node.js"],
    githubUrl: "https://github.com/",
  },
  {
    id: "java-console",
    title: "Java Console Project",
    description:
      "A console-based Java application demonstrating core OOP principles, file handling, and logic design — built to strengthen backend fundamentals and problem-solving.",
    tech: ["Java", "OOP", "Collections"],
    githubUrl: "https://github.com/",
  },
]

export const experience = [
  {
    id: "tech-info",
    role: "Frontend Developer Intern",
    company: "Tech Info Private Limited",
    duration: "3 Months",
    points: [
      "Built and maintained responsive web pages across devices and screen sizes.",
      "Contributed UI improvements to enhance usability and visual consistency.",
      "Performed testing and debugging to identify and resolve front-end issues.",
    ],
  },
]

export const education = [
  {
    id: "mca",
    degree: "MCA (Master of Computer Applications)",
    institution: "KGiSL Institute of Information Management",
    duration: "2025 – 2027",
  },
  {
    id: "bsc",
    degree: "B.Sc Computer Science",
    institution: "Srinivasan College of Arts and Science",
    duration: "2022 – 2025",
  },
]

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]
