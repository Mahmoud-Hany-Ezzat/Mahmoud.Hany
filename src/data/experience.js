// Most recent role first. Mirrors the resume (public/Mahmoud-Hany-Resume.pdf);
// keep the two in sync when either changes.
const experience = [
  {
    role: "Software Engineer",
    company: "Elandia Fulfillment GmbH",
    country: "Germany",
    type: "Full-time",
    location: "Remote",
    dates: "Sep 2025 – Present",
    highlights: ["7+ production modules", "<100ms real-time chat", "Up to 20% faster loads"],
    bullets: [
      "Delivered 7+ production modules across e-commerce, ticketing, event booking, and internal tools, owning features from implementation through deployment.",
      "Built a real-time chat feature using WebSockets, delivering messages in under 100ms with instant updates.",
      "Hardened security across 7+ modules against XSS and SQL injection via input sanitization, output encoding, and parameterized queries.",
      "Improved page load performance by up to 20% on key modules by fixing integration issues and applying lazy loading and prefetching.",
      "Coordinated API contracts with engineers across multiple countries in a remote, distributed team, resolving cross-team integration issues.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Information Technology Institute (ITI)",
    country: "Egypt",
    type: "Full-time",
    location: "On-site",
    dates: "Mar 2025 – Aug 2025",
    highlights: ["5+ full-stack apps", "20+ REST endpoints"],
    bullets: [
      "Completed a competitive, intensive Full-Stack Development Diploma, building 5+ full-stack applications with database design, REST API integration, and Git workflows.",
      "Implemented 20+ REST API endpoints with authentication and full CRUD operations.",
      "Designed PostgreSQL schemas, defining relationships and indexes to improve query performance.",
      "Worked in Agile teams with Git/GitHub branching, code reviews, and sprint-based delivery.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Dates Store",
    country: "Saudi Arabia",
    type: "Freelance",
    location: "Remote",
    dates: "Jan 2025 – Mar 2025",
    highlights: ["30% faster page loads", "10+ endpoints removed"],
    bullets: [
      "Resolved a client-reported performance issue, reducing page load time by 30% and improving SEO and user experience across desktop and mobile.",
      "Refactored API functionality by eliminating 10+ redundant endpoints and optimizing the rest.",
      "Sped up queries by adding database indexes and cleaning up the schema.",
      "Rebuilt the product catalog and checkout flow with REST API integration.",
      "Reworked core UI components into a fully responsive layout, fixing layout issues on mobile.",
    ],
  },
  {
    role: "Coding Instructor",
    company: "iSchool",
    country: "Egypt",
    type: "Part-time",
    location: "Remote",
    dates: "Oct 2024 – Dec 2024",
    highlights: ["200+ students mentored"],
    bullets: [
      "Taught project-based Python and programming courses covering OOP, data structures, and algorithms.",
      "Mentored 200+ students and reviewed their projects, providing individualized code feedback.",
    ],
  },
];

export default experience;
