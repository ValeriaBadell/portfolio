export const profile = {
  name: "Valeria Badell",
  title: "Senior Full Stack Engineer",
  tagline: "I build the layer where the data has to be right.",
  lede:
    "Six years of production web applications — React, Next.js and TypeScript on the front, Node.js services behind them. I own REST APIs end to end: service architecture, data modeling, transaction handling, testing. Promoted twice on merit.",
  email: "valeria.badell28@gmail.com",
  phone: "+58 424 617 1967",
  phoneHref: "tel:+584246171967",
  linkedin: "https://linkedin.com/in/valeria-badell-9068233b5",
  location: "Caracas, Venezuela",
  meta: [
    { label: "Available for new work", live: true },
    { label: "Caracas, Venezuela — remote", live: false },
    { label: "Full overlap, US Eastern", live: false },
    { label: "English C1", live: false },
  ],
};

export type Stage = { x: number; label: string; sub: string };

export const requestStages: Stage[] = [
  { x: 130, label: "HTTP", sub: "route + validate" },
  { x: 315, label: "SERVICE", sub: "business logic" },
  { x: 500, label: "REPOSITORY", sub: "data access" },
  { x: 685, label: "POSTGRES", sub: "BEGIN" },
  { x: 870, label: "COMMIT", sub: "all or nothing" },
];

export type Project = {
  title: string;
  tag: string;
  role: string;
  body: string;
  details?: string[];
  chips: string[];
  feature?: boolean;
};

export const projects: Project[] = [
  {
    title: "Production commerce platform",
    tag: "Owned end to end",
    role: "Dev Technology Group · Node.js + TypeScript REST API",
    body:
      "Catalog, cart, order and authentication workflows for a live commerce platform. The interesting problem here wasn't the endpoints — it was making sure an order that spans inventory, cart and order records either lands completely or not at all.",
    details: [
      "Service and repository layers kept business logic decoupled from the HTTP layer, so the rules stayed testable independent of transport.",
      "Database transaction handling for operations spanning multiple writes — the failure mode that quietly corrupts commerce data.",
      "API contracts, validation and error handling designed as one system rather than added per-endpoint.",
      "Services containerized with Docker and wired into CI.",
    ],
    chips: ["Node.js", "TypeScript", "REST", "PostgreSQL", "Transactions", "Docker", "CI"],
    feature: true,
  },
  {
    title: "Two stack migrations",
    tag: "Led",
    role: "BIGWISE Corp · backend and frontend",
    body:
      "Led a backend migration from Spring to Node.js, consolidating onto one language across the whole stack, and a client frontend migration from Angular to React. Both shipped without stopping feature work.",
    chips: ["Spring → Node.js", "Angular → React", "Next.js"],
  },
  {
    title: "AI support agent",
    tag: "Built + coordinated",
    role: "Dev Technology Group · chat interface",
    body:
      "Built the chat interface for an agent answering client questions from a knowledge base, and coordinated delivery across the team building it. I also use AI coding agents in my own workflow — reviewed against team standards, never shipped unverified.",
    chips: ["React", "Knowledge base", "Python"],
  },
  {
    title: "Component libraries + design systems",
    tag: "Architected",
    role: "Across client and internal projects",
    body:
      "Reusable component libraries and design systems in React, Next.js and Tailwind that cut delivery time on new work. Performance handled through code splitting, lazy loading and rendering optimization, backed by Jest and React Testing Library.",
    chips: ["React", "Tailwind", "Jest", "RTL"],
  },
  {
    title: "Multi-language backend integration",
    tag: "Owned",
    role: "BINWUS · NexTrade platform",
    body:
      "Node.js and TypeScript API services supporting customer-service workflows, integrated against existing Java and .NET services rather than treated as an isolated layer — business logic, data access, validation and error handling across the boundary.",
    chips: ["Node.js", "TypeScript", "Java", ".NET"],
  },
];

export type Role = {
  date: string;
  title: string;
  company: string;
  promo?: string;
  current?: boolean;
  points?: string[];
};

export const roles: Role[] = [
  {
    date: "Mar 2024 — Jun 2026",
    title: "Senior Software Engineer",
    company: "Dev Technology Group, Inc. · Reston, VA — remote",
    current: true,
    points: [
      "Owned the Node.js + TypeScript REST API for a production commerce platform.",
      "Led frontend architecture across client and internal projects in React, Next.js and TypeScript.",
      "Built the chat interface for an AI support agent and coordinated team delivery.",
      "Containerized services with Docker and integrated them into CI.",
    ],
  },
  {
    date: "Jan 2021 — Feb 2024",
    title: "Senior Technology Consultant",
    company: "BIGWISE Corp · Miami, FL — remote",
    promo: "Promoted to Senior",
    points: [
      "Led backend migration from Spring to Node.js and frontend migration from Angular to React.",
      "Built frontend applications for enterprise clients with shared UI component libraries.",
      "Mentored engineers and set code quality practices adopted across projects.",
      "Managed client relationships across Central America and the US.",
    ],
  },
  {
    date: "Nov 2019 — Jan 2021",
    title: "Software Engineer",
    company: "BINWUS · Táchira, Venezuela",
    promo: "Promoted from Junior",
    points: [
      "Owned Node.js and TypeScript API services on the NexTrade platform.",
      "Integrated across a multi-language backend of existing Java and .NET services.",
      "Built responsive frontend interfaces in Angular and JavaScript.",
    ],
  },
  {
    date: "Jan 2021 — Sep 2024",
    title: "Bachelor of Systems Engineering",
    company: "Universidad Metropolitana · Caracas, Venezuela",
  },
];

export const stack = [
  { group: "Languages", items: "TypeScript, JavaScript, SQL, HTML5, CSS3" },
  {
    group: "Frontend",
    items: "React, Next.js, Angular, Redux, Tailwind CSS, component libraries, design systems",
  },
  {
    group: "Backend",
    items:
      "Node.js, Express, REST API design, authentication and authorization, service and repository architecture",
  },
  { group: "Data", items: "PostgreSQL, MongoDB, schema design, query optimization, transaction handling" },
  { group: "Cloud & DevOps", items: "AWS, Docker, CI/CD, GitHub Actions, Git" },
  {
    group: "Testing & practices",
    items: "Jest, React Testing Library, Cypress, system design, code review, Agile/Scrum",
  },
];

export const stackNote =
  "Also worked with Python for AI agent development, and Java and .NET service integration.";
