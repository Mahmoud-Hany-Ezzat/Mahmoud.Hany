// The resume's "Technical Skills", regrouped by stack layer. Each layer sits at
// the ocean depth zone it maps to (see depthZones.js): the deeper the layer,
// the further from what the user sees.
const skillCategories = [
  {
    label: "Interface",
    zone: "Surface",
    depth: "0 m",
    color: "#3FE8D3",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    label: "API",
    zone: "Twilight Zone",
    depth: "200 m",
    color: "#5EC9F0",
    items: ["Node.js", "Express.js", "Flask", "WebSockets", "RESTful API Design", "Postman"],
  },
  {
    label: "Data",
    zone: "Midnight Zone",
    depth: "1,000 m",
    color: "#A8B4F0",
    items: ["PostgreSQL", "SQL", "Database Design"],
  },
  {
    label: "Security & infra",
    zone: "Abyss",
    depth: "4,000 m",
    color: "#F0955E",
    items: ["Web Security (XSS, SQL Injection)", "Docker", "Linux", "Git", "GitHub"],
  },
  {
    label: "Foundations",
    zone: "Hadal Zone",
    depth: "6,000 m",
    color: "#F0D65E",
    items: [
      "Java",
      "Python",
      "OOP",
      "SOLID Principles",
      "Data Structures & Algorithms",
      "Design Patterns",
      "Agile / Scrum",
    ],
  },
];

export default skillCategories;
