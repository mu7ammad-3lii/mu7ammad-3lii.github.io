/**
 * Public site content for Muhammad Ali's portfolio.
 *
 * Content mirrors the local, uncommitted master_resume.yaml (source of truth)
 * and is rendered at build time by scripts/build.mjs. Edit here, then run
 * `npm run build`.
 */

export const site = {
  // Override at build time with SITE_URL / BASE_PATH env vars if you move hosts.
  url: "https://mu7ammad-3lii.github.io",
  basePath: "",
  locale: "en_US",
  title: "Muhammad Ali — AI Systems & Backend Engineer",
  shortTitle: "Muhammad Ali",
  description:
    "Muhammad Ali is a backend engineer focused on applied AI systems — RAG pipelines, semantic caching, and gRPC-based agent layers — with production Go and TypeScript experience across multi-tenant SaaS and ERP platforms.",
  keywords: [
    "Muhammad Ali",
    "AI systems engineer",
    "backend engineer",
    "applied AI",
    "RAG pipelines",
    "semantic caching",
    "Google ADK v2",
    "LangGraph",
    "CrewAI",
    "Go",
    "TypeScript",
    "Python",
    "gRPC",
    "PostgreSQL",
    "pgvector",
    "Neo4j",
    "OpenTelemetry",
    "Flutter",
    "Cairo",
    "Egypt",
  ],
  sourceRepo: "https://github.com/mu7ammad-3lii/mu7ammad-3lii.github.io",
};

export const profile = {
  name: "Muhammad Ali",
  firstName: "Muhammad",
  initials: "MA",
  role: "AI Systems & Backend Engineer",
  roleShort: "AI Systems & Backend Engineer",
  location: {
    city: "Cairo",
    country: "Egypt",
    timezone: "UTC+2",
    display: "Cairo, Egypt · UTC+2",
    mapUrl: "https://www.google.com/maps/place/Cairo",
  },
  email: "mu7ammad.3lii@gmail.com",
  phone: "+201128005224",
  phoneDisplay: "+20 112 800 5224",
  resumePdf: "/Resume.pdf",
  avatar: "/assets/portrait-800.webp",
  avatarSrcset: "/assets/portrait-480.webp 480w, /assets/portrait-800.webp 800w, /assets/portrait-1200.webp 1200w",
  socials: [
    { name: "GitHub", handle: "@mu7ammad-3lii", url: "https://github.com/mu7ammad-3lii", icon: "github" },
    { name: "LinkedIn", handle: "muhammad-3lii", url: "https://linkedin.com/in/muhammad-3lii", icon: "linkedin" },
    { name: "X", handle: "@Mu7ammad_3lii", url: "https://x.com/Mu7ammad_3lii", icon: "x" },
  ],
  githubAccounts: ["mu7ammad-3lii", "mu7ammad-3li"],
  status: {
    label: "Agentic AI Engineer @ Maplora Tech",
    detail: "Cairo · UTC+2 · Remote-first",
  },
};

export const resumeSummary =
  "Backend engineer focused on applied AI systems — RAG pipelines, semantic caching, and gRPC-based agent layers — with production Go and TypeScript experience across multi-tenant SaaS and ERP platforms.";

export const hero = {
  kicker: "AI systems · Backend engineering · Production reliability",
  heading: "Agents that reason.",
  headingAccent: "Systems that hold.",
  lede: "I'm Muhammad Ali, a backend engineer focused on applied AI systems — RAG pipelines, semantic caching, and gRPC-based agent layers — with production Go and TypeScript experience across multi-tenant SaaS and ERP platforms.",
  note: "I care about the unglamorous parts: deterministic guardrails, evaluations, tenant isolation, and latency you can prove.",
};

export const ticker = [
  "Go · gRPC",
  "TypeScript · Bun",
  "Python · FastAPI",
  "RAG pipelines",
  "Google ADK v2",
  "LangGraph",
  "CrewAI",
  "Semantic caching",
  "PostgreSQL · pgvector",
  "Neo4j",
  "Docker · AWS",
  "OpenTelemetry · Tempo",
  "Flutter · LiveKit",
  "PostgreSQL RLS",
];

export const metrics = [
  {
    value: "~3",
    unit: "yrs",
    label: "Production engineering",
    detail: "Go microservices, PostgreSQL, multi-tenant SaaS, and applied AI systems.",
  },
  {
    value: "70%",
    label: "Cloud cost reduction",
    detail: "On-demand EC2 + S3 orchestration eliminated idle AWS spend.",
  },
  {
    value: "40–80%",
    label: "Lower LLM cost",
    detail: "Semantic caching cut recurring model API overhead.",
  },
  {
    value: "800→150",
    unit: "ms",
    label: "API latency",
    detail: "Tracing and tuning across the agent stack, measured end to end.",
  },
  {
    value: "93%",
    label: "Malware TPR @ 2% FPR",
    detail: "XGBoost thesis model over 71,000+ PE samples and 7 isolated VMs.",
  },
];

export const architecture = {
  eyebrow: "01 / Architecture spotlight",
  title: "An agent loop you can audit.",
  lede: "Meridien Engine is a Go 1.22 modular monolith with four internal gRPC services. The AI layer can reason and call tools — but pricing, writes, and tenant boundaries stay deterministic.",
  nodes: {
    agent: {
      tag: "Orchestrator",
      title: "Mera Agent",
      detail: "Google ADK v2 · directed graph · HITL timeout",
    },
    erp: {
      tag: "Service",
      title: "ERP Core",
      detail: "Catalog · orders · deterministic pricing",
    },
    rag: {
      tag: "Service",
      title: "Knowledge RAG",
      detail: "pgvector · semantic chunking",
    },
    db: {
      tag: "PostgreSQL 16",
      title: "Tenant-scoped data",
      detail: "Row-Level Security · UUID scoping · pgvector",
    },
  },
  supporting: ["Synapse UCM", "HITL timeout daemon", "OpenTelemetry → Tempo", "Prometheus → Grafana"],
  guardrail: {
    title: "The model never invents a price.",
    body: "Mera submits a SKU and quantity only. ERP Core resolves catalog pricing deterministically, so a creative model cannot produce a creative invoice.",
  },
  trace: {
    title: "interaction_traces",
    lines: [
      "prompt + model",
      "retrieved chunks",
      "tool calls",
      "tokens + latency",
    ],
    result: "800ms → 150ms",
  },
  bullets: [
    "Four internal gRPC services: ERP Core, Synapse UCM, Knowledge RAG, and Mera Agent.",
    "Zero-hallucination pricing guardrails driven by deterministic catalog resolution.",
    "PostgreSQL 16 Row-Level Security with UUID tenant scoping across operational and vector tables.",
    "Full AI observability with OpenTelemetry, Tempo, Prometheus, Grafana, and structured interaction traces.",
  ],
};

export const projects = [
  {
    slug: "grapheval-mcp",
    index: "01",
    title: "GraphEval-MCP",
    category: "AI & Agents",
    categoryKey: "ai",
    kicker: "Agent evaluation · Neo4j GraphRAG",
    description:
      "Built a Hybrid GraphRAG (Neo4j), deterministic tooling, and agent evaluation engine in Python to benchmark and verify multi-step LLM agent reliability.",
    inside: [
      "Hybrid GraphRAG over Neo4j",
      "Deterministic tooling exposed through MCP",
      "Agent evaluation engine for multi-step LLM reliability",
    ],
    stack: ["Python", "Neo4j", "GraphRAG", "MCP", "Agent Evaluation"],
    link: { label: "View GraphEval-MCP on GitHub", href: "https://github.com/mu7ammad-3lii/GraphEval-MCP" },
    repo: "mu7ammad-3lii/GraphEval-MCP",
    featured: true,
  },
  {
    slug: "papertrail",
    index: "02",
    title: "papertrail",
    category: "AI & Agents",
    categoryKey: "ai",
    kicker: "LLM copilot · Equity research",
    description:
      "Built a Python-based US-equity research, risk analysis, and virtual paper-trading AI copilot POC (research and simulation only, no live order execution).",
    inside: [
      "US-equity research and risk analysis",
      "Virtual paper-trading copilot",
      "Research and simulation only — no live order execution",
    ],
    stack: ["Python", "LLM Copilot", "Risk & Equity Research"],
    link: { label: "View papertrail on GitHub", href: "https://github.com/mu7ammad-3lii/papertrail" },
    repo: "mu7ammad-3lii/papertrail",
    featured: false,
  },
  {
    slug: "meridien-engine",
    index: "03",
    title: "Meridien Engine",
    category: "Backend & Data",
    categoryKey: "backend",
    kicker: "Modular monolith · Google ADK v2",
    description:
      "Built a Go 1.22 modular-monolith ERP/CRM and AI reasoning platform with four internal gRPC services, PostgreSQL Row-Level Security, and Google ADK v2 agent orchestration with HITL timeout handling. Implemented zero-hallucination pricing guardrails, pgvector semantic chunking/RAG, and full AI observability via OpenTelemetry, Tempo, Prometheus, Grafana, and interaction_traces.",
    inside: [
      "Go 1.22 modular monolith with four internal gRPC services",
      "PostgreSQL Row-Level Security",
      "Google ADK v2 agent orchestration with HITL timeout handling",
      "Zero-hallucination pricing guardrails and pgvector semantic chunking/RAG",
      "OpenTelemetry, Tempo, Prometheus, Grafana, and interaction_traces",
    ],
    stack: ["Go 1.22", "PostgreSQL 16", "pgvector", "gRPC", "sqlc", "OpenTelemetry", "Prometheus", "Grafana", "Google ADK v2"],
    link: { label: "View Meridien Engine on GitHub", href: "https://github.com/meridien-engine" },
    repo: "meridien-engine",
    featured: false,
  },
  {
    slug: "rifqah",
    index: "04",
    title: "Rifqah",
    category: "Systems & Mobile",
    categoryKey: "systems",
    kicker: "Flutter · Go · LiveKit",
    description:
      "Built a cross-platform Flutter mobile app with a Go backend handling real-time signaling via WebSockets and Redis Pub/Sub, a custom C++/FFI audio pipeline for low-level audio processing, and LiveKit SFU integration for scalable real-time audio/video sessions.",
    inside: [
      "Cross-platform Flutter mobile app",
      "Go backend with WebSockets and Redis Pub/Sub",
      "Custom C++/FFI audio pipeline",
      "LiveKit SFU for real-time audio/video",
    ],
    stack: ["Flutter", "Dart", "Go", "C++/FFI", "Redis", "WebSockets", "LiveKit"],
    link: { label: "View Rifqah on GitHub", href: "https://github.com/mu7ammad-3li/Rifqah" },
    repo: "mu7ammad-3li/Rifqah",
    featured: false,
  },
  {
    slug: "assist-plus",
    index: "05",
    title: "Assist+",
    category: "Full-stack & SaaS",
    categoryKey: "saas",
    kicker: "Multi-tenant AI support SaaS",
    description:
      "Built a multi-tenant AI customer support SaaS using a Bun/Hono backend with Drizzle ORM and a Next.js frontend. Implemented semantic caching with pgvector to reduce redundant LLM calls, cutting LLM cost by 40–80% depending on query overlap.",
    inside: [
      "Multi-tenant AI customer support SaaS",
      "Bun/Hono backend, Drizzle ORM, Next.js frontend",
      "Semantic caching with pgvector",
      "40–80% lower LLM cost depending on query overlap",
    ],
    stack: ["TypeScript", "Bun", "Hono", "Drizzle ORM", "Next.js", "pgvector", "Redis", "BullMQ", "Vercel AI SDK"],
    link: { label: "View Assist+ on GitHub", href: "https://github.com/mu7ammad-3li/assist-plus" },
    repo: "mu7ammad-3li/assist-plus",
    featured: true,
  },
  {
    slug: "ledger-go",
    index: "06",
    title: "ledger-go",
    category: "Backend & Data",
    categoryKey: "backend",
    kicker: "Double-entry ledger · Go",
    description:
      "Built a production-grade double-entry payment ledger in Go with PostgreSQL, including ACID-compliant transaction handling verified via rollback testing, and instrumented the service with Prometheus metrics for operational observability.",
    inside: [
      "Double-entry payment ledger in Go",
      "PostgreSQL with ACID-compliant transactions",
      "Rollback-tested transaction handling",
      "Prometheus metrics for operational observability",
    ],
    stack: ["Go", "PostgreSQL", "pgx v5", "golang-migrate", "Prometheus"],
    link: { label: "View backend repositories on GitHub", href: "https://github.com/mu7ammad-3li" },
    repo: "mu7ammad-3li",
    featured: true,
  },
  {
    slug: "cv-lize",
    index: "07",
    title: "CV-lize",
    category: "AI & Agents",
    categoryKey: "ai",
    kicker: "Resume analysis · NLP + LLM",
    description:
      "Built a resume analysis tool using FastAPI and spaCy for NLP-based parsing, with an LLM layer via OpenRouter/Gemini for qualitative feedback.",
    inside: [
      "FastAPI backend",
      "spaCy NLP-based resume parsing",
      "LLM layer via OpenRouter/Gemini for qualitative feedback",
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "MongoDB", "spaCy", "OpenRouter/Gemini"],
    link: { label: "View CV-lize on GitHub", href: "https://github.com/mu7ammad-3li/cv-lize" },
    repo: "mu7ammad-3li/cv-lize",
    featured: false,
  },
  {
    slug: "redis-clone",
    index: "08",
    title: "Redis clone (from scratch)",
    category: "Systems & Mobile",
    categoryKey: "systems",
    kicker: "In-memory store · C",
    description:
      "Implemented a Redis-compatible in-memory data store from scratch in C, covering core commands and the wire protocol.",
    inside: [
      "Redis-compatible in-memory data store",
      "Core commands and wire protocol",
      "Written from scratch in C",
    ],
    stack: ["C"],
    link: { label: "View Redis clone on GitHub", href: "https://github.com/mu7ammad-3li/redis-clone" },
    repo: "mu7ammad-3li/redis-clone",
    featured: false,
  },
  {
    slug: "swiftcart",
    index: "09",
    title: "SwiftCart",
    category: "Full-stack & SaaS",
    categoryKey: "saas",
    kicker: "E-commerce · React + Firebase",
    description:
      "Built a full-stack e-commerce platform using React, TypeScript, ShadCN-UI, Tailwind CSS, and Firebase (Firestore, Auth, Storage).",
    inside: [
      "React + TypeScript storefront",
      "ShadCN-UI and Tailwind CSS",
      "Vite build tooling",
      "Firebase (Firestore, Auth, Storage)",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "ShadCN-UI", "Vite", "Firebase (Firestore, Auth, Storage)"],
    link: { label: "View SwiftCart on GitHub", href: "https://github.com/mu7ammad-3li/swiftcart" },
    repo: "mu7ammad-3li/swiftcart",
    featured: false,
  },
];

export const projectFilters = [
  { key: "all", label: "All systems" },
  { key: "ai", label: "AI & Agents" },
  { key: "backend", label: "Backend & Data" },
  { key: "saas", label: "Full-stack & SaaS" },
  { key: "systems", label: "Systems & Mobile" },
];

// eBSEG (Site Reliability Engineer, Jul 2026–Aug 2026) is marked
// include_by_default: false in master_resume.yaml, so it is not shown in the
// default portfolio/résumé view.
export const experience = [
  {
    company: "Maplora Tech",
    link: null,
    role: "Agentic AI Engineer",
    location: "Quebec, Canada (Remote — Client: Vitesse Transport)",
    start: "2026-08",
    end: null,
    summary:
      "Architecting Python data-ingestion pipelines and LLM-driven automation for transportation and logistics backend infrastructure (client: Vitesse Transport).",
    highlights: [
      "Architect technical blueprints and Python data ingestion pipelines to integrate LLM-driven automation into core transportation and logistics backend infrastructure.",
      "Partner with cross-functional engineering and operations teams to audit manual supply-chain workflows, identifying systemic bottlenecks and translating operational requirements into scalable AI-augmented services.",
      "Spearhead technical discovery and evaluation for intelligent automation workflows, establishing reliability, latency, and operational efficiency targets.",
    ],
    stack: ["Docker", "Python", "FastAPI", "LLMs", "RAG", "Data Pipelines"],
  },
  {
    company: "Meridien Engine",
    link: "https://github.com/meridien-engine",
    role: "Backend Software Engineer",
    location: "Cairo, EG (Self-employed / Open Source)",
    start: "2025-09",
    end: "2026-11",
    summary:
      "A Go 1.22 modular monolith with four internal gRPC services, pgvector RAG, database-enforced tenant isolation, and full agent observability.",
    highlights: [
      "Architected a Go 1.22 modular monolith with four internal gRPC services (ERP Core, Synapse UCM, Knowledge RAG, and Mera Agent using Google ADK v2 directed-graph orchestration and a HITL timeout daemon).",
      "Built a production pgvector RAG pipeline with LLM-based semantic chunking and zero-hallucination pricing guardrails (AI submits SKU and quantity; ERP resolves catalog prices).",
      "Engineered multi-tenant data isolation using PostgreSQL 16 Row-Level Security (RLS) with UUID-based tenant scoping (ExecWithTenant) across operational and vector tables.",
      "Instrumented full AI observability with OpenTelemetry, Tempo, Prometheus, Grafana, and interaction_traces logging prompts, retrieved chunks, tool calls, and token/latency metrics (cutting API latency from 800ms to 150ms).",
    ],
    stack: ["Go 1.22", "PostgreSQL 16", "pgvector", "gRPC", "sqlc", "Redis", "OpenTelemetry", "Prometheus", "Grafana", "Google ADK v2"],
  },
  {
    company: "Cubeish (MediaSee)",
    link: null,
    role: "Full Stack Engineer",
    location: "Remote (Freelance)",
    start: "2024-09",
    end: "2025-09",
    summary:
      "Built media-heavy web and desktop products, automated AWS orchestration, and shipped an AI-assisted licensing and packaging pipeline.",
    highlights: [
      "Leveraged agentic coding workflows (Claude Code and Codex) with iterative review loops to build a single-click automated licensing and packaging pipeline (standalone EXE files), eliminating 80% of manual packaging work.",
      "Developed a full-stack PDF management application with annotation, audio, and video capabilities; engineered an offline-first Electron desktop pivot for infrastructure-constrained environments.",
      "Automated CI/CD pipelines on AWS and built an on-demand Node.js orchestration service (launching Windows EC2 instances, orchestrating builds, publishing S3 artifacts, and self-terminating with zero idle cost), cutting cloud infrastructure costs by 70%.",
      "Integrated FFmpeg with Amazon S3 for automated media compression and retrieval at scale.",
    ],
    stack: ["React", "Electron", "Node.js", "AWS", "FFmpeg", "S3"],
  },
  {
    company: "Bella Egypt",
    link: null,
    role: "Founder & Software Engineer",
    location: "Cairo, EG",
    start: "2023-02",
    end: "2025-02",
    summary:
      "Designed and deployed a custom ERP/CRM platform, then added Gemini-powered support and a RAG pipeline with semantic caching.",
    highlights: [
      "Designed and deployed a custom ERP/CRM platform (MERN stack: React, Node.js, Express, MongoDB) with WooCommerce integration and real-time Recharts analytics dashboards for sales velocity and inventory turnover.",
      "Integrated Google Gemini LLMs into customer-facing workflows to autonomously handle support and triage inquiries, increasing lead qualification by 25%.",
      "Redesigned customer support AI using a RAG pipeline and embedding models with semantic caching, cutting recurring LLM API expenditure by 30%.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Recharts", "Go", "PostgreSQL", "WooCommerce"],
  },
];

export const education = [
  {
    school: "Suez Canal University",
    degree: "Bachelor of Engineering in Control and Computer Engineering",
    location: "Ismailia, Egypt",
    start: "2018",
    end: "Jan 2023",
    details: [
      "Graduation Thesis: Hypervisor-level malware detection platform (Xen hypervisor with 7 isolated Windows VMs, DRAKVUF agentless kernel syscall tracing, N-gram/TF-IDF feature extraction); Dynamic XGBoost model achieved 93% TPR at 2% FPR on 71,000+ PE samples.",
    ],
  },
];

export const training = [
  {
    name: "Cybersecurity Training Program (60 Hours) — Information Technology Institute (ITI)",
    detail: "System hardening, Server Administration",
    year: "Summer 2019",
  },
  {
    name: "Embedded C Programming",
    detail: "Online — Microcontrollers, Assembly Language",
    year: "Oct 2023",
  },
  {
    name: "Become an AI Engineer (Ali Aminian)",
    detail:
      "Six-project program covering LLM foundations, RAG, agentic systems, reasoning models, and multimodal generation — outputs fed into Meridien Engine and Assist+.",
    year: "",
  },
];

export const skillGroups = [
  {
    id: "languages",
    title: "Languages",
    icon: "terminal",
    blurb: "The languages I reach for across backend, mobile, and low-level work.",
    preview: ["Go", "TypeScript", "Python", "C"],
    items: ["Go", "TypeScript", "JavaScript", "Python", "C", "Dart"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "cpu",
    blurb: "Concurrent services and the protocols between them.",
    preview: ["Microservices", "gRPC", "Protocol Buffers", "REST APIs"],
    items: ["Microservices", "gRPC", "Protocol Buffers", "REST APIs", "WebSockets", "Redis Pub/Sub"],
  },
  {
    id: "data",
    title: "Data & Persistence",
    icon: "database",
    blurb: "Relational, vector, graph, and cache stores.",
    preview: ["PostgreSQL", "Redis", "pgvector", "Neo4j"],
    items: ["PostgreSQL", "Redis", "pgvector", "Neo4j", "sqlc", "Drizzle ORM", "MongoDB"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layers",
    blurb: "Interfaces around the system, not just the API.",
    preview: ["React", "Next.js", "Tailwind CSS", "ShadCN-UI"],
    items: ["React", "Next.js", "Tailwind CSS", "ShadCN-UI", "Electron", "Recharts"],
  },
  {
    id: "infra",
    title: "Infrastructure & Observability",
    icon: "cloud",
    blurb: "Cost-aware infrastructure and traces across the stack.",
    preview: ["Docker", "AWS (EC2, S3, Lambda)", "Azure", "GitHub Actions"],
    items: [
      "Docker",
      "AWS (EC2, S3, Lambda)",
      "Azure",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Tempo",
      "Linux",
      "Xen Hypervisor",
    ],
  },
  {
    id: "ai",
    title: "AI & Applied ML",
    icon: "spark",
    blurb: "Applied AI systems: retrieval, agents, evaluation, and caching.",
    preview: ["RAG pipelines", "Vector search", "LLM tool use / agentic systems", "Google ADK v2"],
    items: [
      "RAG pipelines",
      "Vector search",
      "LLM tool use / agentic systems",
      "Google ADK v2",
      "LangGraph",
      "CrewAI",
      "Semantic caching",
      "spaCy",
      "XGBoost",
      "TF-IDF",
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: "phone",
    blurb: "Cross-platform clients with native audio and real-time media.",
    preview: ["Flutter", "C++/FFI", "LiveKit (SFU/WebRTC)"],
    items: ["Flutter", "C++/FFI", "LiveKit (SFU/WebRTC)"],
  },
  {
    id: "other",
    title: "Security & Other",
    icon: "shield",
    blurb: "Isolation, auth, and supporting tools.",
    preview: ["Embedded C", "PostgreSQL RLS (Row-Level Security)", "RBAC", "JWT auth"],
    items: [
      "Embedded C",
      "PostgreSQL RLS (Row-Level Security)",
      "RBAC",
      "JWT auth",
      "Firebase (Firestore, Auth, Storage)",
      "Bun",
      "Hono",
      "WooCommerce (working familiarity)",
    ],
  },
];

export const principles = [
  {
    number: "01",
    title: "Determinism where it matters",
    body: "The model proposes; the system decides. Pricing, writes, and invariants stay in deterministic domain code.",
  },
  {
    number: "02",
    title: "Isolation belongs in the database",
    body: "Multi-tenancy is enforced with PostgreSQL Row-Level Security and UUID tenant scoping — not only application-layer filters.",
  },
  {
    number: "03",
    title: "Evals are the test suite",
    body: "Grounding, tool choice, and failure modes are measured and regression-tested instead of assumed.",
  },
  {
    number: "04",
    title: "Observability is part of the product",
    body: "Prompts, retrievals, tool calls, tokens, and latency are traced end to end so the agent loop stays auditable.",
  },
  {
    number: "05",
    title: "Cost is an architectural constraint",
    body: "Semantic caching and on-demand infrastructure cut recurring LLM spend by 30–80% and cloud cost by 70%.",
  },
  {
    number: "06",
    title: "Boring foundations, ambitious edges",
    body: "Go, PostgreSQL, and Redis where reliability matters; agents where the leverage is real.",
  },
];

export const contact = {
  eyebrow: "Have a hard systems problem?",
  title: "Bring me the system that can't fail quietly.",
  body: "I'm always happy to talk architecture, agent reliability, retrieval quality, or backend performance. Email is the fastest route.",
  emailSubject: "Systems conversation",
};

/** JSON Resume export (https://jsonresume.org/schema) generated at /resume.json */
export function toJsonResume() {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.role,
      email: profile.email,
      phone: profile.phoneDisplay,
      url: `${site.url}${site.basePath}/`,
      summary: site.description,
      location: {
        city: profile.location.city,
        countryCode: "EG",
        region: profile.location.country,
      },
      profiles: profile.socials.map((s) => ({
        network: s.name,
        username: s.handle.replace(/^@/, ""),
        url: s.url,
      })),
    },
    work: experience.map((job) => ({
      name: job.company,
      position: job.role,
      location: job.location,
      startDate: job.start,
      endDate: job.end || undefined,
      url: job.link || undefined,
      summary: job.summary,
      highlights: job.highlights,
      keywords: job.stack,
    })),
    education: education.map((ed) => ({
      institution: ed.school,
      area: ed.degree,
      startDate: ed.start,
      endDate: ed.end,
      location: ed.location,
      courses: ed.details,
    })),
    projects: projects.map((p) => ({
      name: p.title,
      description: p.description,
      keywords: p.stack,
      url: p.link.href,
    })),
    skills: skillGroups.map((g) => ({
      name: g.title,
      keywords: g.items,
    })),
    certificates: training.map((t) => ({
      name: t.name,
      date: t.year || undefined,
      summary: t.detail,
    })),
    meta: {
      canonical: `${site.url}${site.basePath}/resume.json`,
      version: "1.0.0",
      lastModified: "2026-12-25",
    },
  };
}
