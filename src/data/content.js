// All site copy lives here. Edit this file to update the site — no JSX changes needed.

export const profile = {
  name: "Newman Fernando",
  title: "Solution Architect · Applied AI",
  location: "Doha, Qatar",
  availability: "Open to roles across the GCC, Europe & remote",
  headline:
    "I design and deliver enterprise platforms for regulated industries — and bring AI into them with the guardrails they need.",
  intro:
    "8+ years architecting and shipping banking and healthcare platforms in the UAE and Qatar, from digital banking apps serving 2M+ customers to staff platforms for one of the region's largest health systems. TOGAF 10, AWS, PMP and Claude Certified Architect.",
  email: "newmanfdo230@gmail.com", // switch to newman@newmanfdo.com once forwarding is set up
  phone: "+974 7219 5419",
  linkedin: "https://www.linkedin.com/in/newman-fernando/",
  github: "https://github.com/Newman230",
};

export const stats = [
  { value: "8+", label: "Years in enterprise delivery" },
  { value: "2M+", label: "Banking customers served by platforms I architected" },
  { value: "6+", label: "Enterprise banking platforms led" },
  { value: "20+", label: "Customer journeys digitised end-to-end" },
];

export const about = {
  paragraphs: [
    "I work where architecture meets delivery. My job is to turn business goals into systems that are secure, scalable and maintainable — and then stay close enough to the code to make sure they actually ship.",
    "At Abu Dhabi Commercial Bank I led the architecture and delivery of the bank's digital channels and drove the strategy to modernise them from VoltMX to React. Today at Hamad Medical Corporation I lead the mobility platform for HMC's staff, including the migration of the Sanaad app to Flutter.",
    "My focus now is applied AI in regulated environments: RAG, agentic workflows and in-app assistants that respect data boundaries, are evaluated like any other system, and earn trust before they earn scale.",
  ],
  principles: [
    { title: "Decisions on record", text: "Architecture decision records, explicit trade-offs and NFRs agreed up front — so the next team knows why, not just what." },
    { title: "Secure by design", text: "Identity, OWASP and compliance built into the first design review, not bolted on before go-live." },
    { title: "Evidence over hype", text: "Build-vs-buy with a proof of concept, and AI features shipped with evaluations and guardrails." },
    { title: "Hands on the code", text: "I review pull requests and prototype the hard parts myself — architecture that can't be built isn't architecture." },
  ],
};

export const experience = [
  {
    role: "Mobility Lead / Solution Architect",
    company: "Hamad Medical Corporation",
    via: "via Malomatia",
    period: "Jun 2025 — Present",
    location: "Doha, Qatar",
    current: true,
    summary: "Leading the architecture and delivery of HMC's enterprise mobility platform for its staff.",
    points: [
      "Lead the architecture of Sanaad, HMC's enterprise staff app, including its migration from VoltMX to Flutter — SSO/OAuth2 identity, push notifications, mobile security hardening and release pipelines for iOS and Android.",
      "Own end-to-end design for HMCAMS, the asset management platform — data model, API contracts, workflow engine and enterprise integrations.",
      "Run technical design reviews and technology evaluations, and mentor engineers on architecture and engineering practices.",
      "Identifying where AI can reduce support load in staff apps — the starting point for my open-source AppCompass project.",
    ],
    tags: ["Flutter", "NestJS", "TypeScript", "PostgreSQL", "SSO / OAuth2", "Mobile security"],
  },
  {
    role: "Senior Software Engineer — Solution Architecture & Technical Lead",
    company: "Abu Dhabi Commercial Bank",
    via: "via Dicetek",
    period: "Sep 2021 — Jun 2025",
    location: "Abu Dhabi, UAE",
    summary: "Architecture and delivery lead for the bank's digital channels in a regulated environment.",
    points: [
      "Led architecture and end-to-end delivery of 6+ banking applications — mobile, web and micro-apps for customers and staff — serving 2M+ customers.",
      "Defined and drove the VoltMX → React modernisation strategy, improving load times, user experience and maintainability across applications.",
      "Designed 20+ digitised customer journeys — transfers, bill payments, IPO workflows, HR services and service requests — integrated with core banking systems.",
      "Built security and compliance into every flow (OWASP, banking regulations) and integrated UAE PASS, EFR and Dynatrace.",
      "Reworked APIs and Azure DevOps CI/CD pipelines, cutting deployment errors by 40% and speeding up releases.",
      "Mentored engineers and coordinated business stakeholders, QA, architects and vendors to deliver on time.",
    ],
    tags: ["VoltMX / Temenos Infinity", "React", "Microservices", "API design", "Azure DevOps", "Dynatrace"],
  },
  {
    role: "Specialist Software Engineer",
    company: "L&T Infotech",
    period: "Dec 2020 — Sep 2021",
    location: "Chennai, India",
    points: [
      "Built enterprise applications and prototypes to validate product direction and technical feasibility.",
      "Mentored junior developers and worked with stakeholders to align solutions with business goals.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Nesh Technologies",
    period: "May 2018 — Dec 2020",
    location: "Chennai, India",
    points: [
      "Delivered 4+ web and mobile applications across healthcare, entertainment and HR — full-stack development, API integrations, CI/CD and production support.",
    ],
  },
];

export const work = [
  {
    name: "Sanaad",
    domain: "Healthcare · Enterprise mobility",
    org: "Hamad Medical Corporation",
    problem: "A business-critical staff app on an ageing low-code platform, with tightening security and release requirements.",
    contribution: "Architecture and delivery lead for the Flutter migration — identity, push, mobile security and the release pipeline.",
    tags: ["Flutter", "SSO / OAuth2", "APNs / FCM", "Mobile security"],
  },
  {
    name: "HMCAMS",
    domain: "Healthcare · Asset management",
    org: "Hamad Medical Corporation",
    problem: "Tracking and managing medical and enterprise assets across a large hospital network.",
    contribution: "End-to-end architecture — data model, API contracts, workflow engine and enterprise integrations.",
    tags: ["NestJS", "PostgreSQL", "Workflow", "Integration"],
  },
  {
    name: "Digital Banking & Service Digitalisation",
    domain: "Banking · Digital channels",
    org: "Abu Dhabi Commercial Bank",
    problem: "Moving branch-bound services into secure self-service channels for 2M+ customers.",
    contribution: "Architected 6+ apps and 20+ journeys on core banking, and led the modernisation path from VoltMX to React.",
    tags: ["Microservices", "Core banking", "React", "OWASP"],
  },
  {
    name: "AppCompass",
    status: "In progress · Open source",
    domain: "Applied AI · Developer tooling",
    org: "Personal project",
    problem: "Users get stuck in complex apps and support teams absorb the cost.",
    contribution: "An in-app AI guide any app can plug in — Flutter SDK, FastAPI backend, Claude API with RAG over help docs, swappable adapters, and an evaluation suite in CI. Designed for regulated industries.",
    tags: ["Claude API", "RAG", "FastAPI", "pgvector", "Flutter SDK", "Evals"],
    link: "https://github.com/Newman230",
  },
];

export const skills = [
  { group: "Architecture", items: ["Solution & enterprise architecture", "TOGAF 10", "ADRs", "HLD / LLD", "NFRs", "Build-vs-buy", "Technology roadmaps", "AWS Well-Architected"] },
  { group: "Applied AI", items: ["Claude API", "Amazon Bedrock", "RAG", "Embeddings & vector DBs", "Agentic workflows", "Prompt engineering", "Evaluations", "Responsible AI"] },
  { group: "Cloud & platform", items: ["AWS", "Azure DevOps", "Docker", "Kubernetes", "Serverless", "CI/CD", "Observability"] },
  { group: "Engineering", items: ["TypeScript", "Node.js / NestJS", "Python / FastAPI", "React", "Flutter", "VoltMX / Temenos Infinity", "REST & OpenAPI"] },
  { group: "Data & integration", items: ["PostgreSQL", "MongoDB", "SQL Server", "Microservices", "Event-driven (Kafka, SQS/SNS)", "API-led integration"] },
  { group: "Security & delivery", items: ["OAuth2 / OIDC / SSO", "RBAC", "OWASP Top 10", "PMP", "Agile / Scrum", "Stakeholder management"] },
];

export const certifications = [
  { name: "Claude Certified Architect — Professional", issuer: "Anthropic", year: "2026", featured: true },
  { name: "Claude Certified Architect — Foundations", issuer: "Anthropic", year: "2026", featured: true },
  { name: "TOGAF® 10 Enterprise Architecture — Foundation & Practitioner", issuer: "The Open Group", year: "2026", featured: true },
  { name: "AWS Certified Solutions Architect — Associate", issuer: "Amazon Web Services", year: "2025", featured: true },
  { name: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", year: "2026", featured: true },
  { name: "Project Management Professional (PMP)®", issuer: "PMI", year: "2025", featured: true },
  { name: "VoltMX / Temenos Infinity Certified", issuer: "Temenos", year: "2019", note: "93rd percentile" },
  { name: "Generative AI for Software Development & Product Management", issuer: "IBM", year: "2025" },
];

export const education = {
  degree: "Bachelor of Engineering — Electronics & Instrumentation",
  school: "St. Joseph's College of Engineering, Chennai",
  period: "2014 — 2018",
};
