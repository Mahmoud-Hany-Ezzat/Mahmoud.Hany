// Single source for identity details reused across sections.
// Mirrors the header and summary of the resume.
const profile = {
  name: "Mahmoud Hany",
  title: "Software Engineer",
  focus: "Full-stack · Node.js, React, PostgreSQL",
  location: "Alexandria, Egypt",
  summary:
    "Software engineer with 2 years of experience building production web applications with Node.js, React, and PostgreSQL. I work on RESTful API design, real-time systems, and application security, and I've delivered 7+ production modules from development through deployment.",
  email: "mahmoud.hany.mahmoud@outlook.com",
  github: "https://github.com/Mahmoud-Hany-Ezzat",
  githubHandle: "Mahmoud-Hany-Ezzat",
  linkedin: "https://www.linkedin.com/in/mahmoud-hany-ezzat",
  linkedinHandle: "mahmoud-hany-ezzat",
  // Pseudo: the programming-tutorial channel.
  pseudo: {
    name: "Pseudo",
    handle: "@pseudo.explains",
    slogan: "It's not hard, just badly explained.",
    logo: "/pseudo-logo.svg",
  },
  tiktok: "https://www.tiktok.com/@pseudo.explains",
  instagram: "https://www.instagram.com/pseudo.explains/",
  resume: "/Mahmoud-Hany-Resume.pdf",
  stats: [
    { value: "2", unit: "yrs", label: "Building production web apps" },
    { value: "7+", unit: "", label: "Production modules shipped" },
    { value: "<100", unit: "ms", label: "Real-time message delivery" },
  ],
  education: {
    degree: "Bachelor of Computer Science",
    school: "Alexandria University, Faculty of Science",
    program: "Software Industry and Multimedia (SIM)",
    dates: "2020 – 2024",
  },
};

export default profile;
