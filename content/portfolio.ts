/**
 * Single source of truth for every word on the site.
 * Edit content here — components render it, nothing is hard-coded in JSX.
 *
 * Provenance rule: any number on this site carries a `proof` label
 * ("measured" / "simulated" / "projected" / "delivered"). Keep it that way —
 * qualified numbers are what make the unqualified ones believable.
 */

export const profile = {
  name: "Abdhul Rahim Sheikh M",
  shortName: "Abdhul Rahim",
  role: "SDE 2 · R&D",
  title: "Full-stack engineer & software architect",
  email: "mbabdhulrahim@gmail.com",
  github: "https://github.com/Ab-rah",
  linkedin: "https://linkedin.com/in/abdhul-rahim-sheikh-822027222",
  /** Drop your PDF into /public and point this at it, e.g. "/Abdhul-Rahim-Sheikh.pdf" */
  resume: "/resume.pdf",
  location: "India · open to remote",
  current: {
    role: "SDE 2 (R&D)",
    org: "Information Evolution",
    period: "Jan 2026 → present",
  },
  previous: {
    org: "Exchange Data International",
    period: "Dec 2023 → Jan 2026",
  },
} as const;

export const hero = {
  eyebrow: "Full-stack engineering & software architecture",
  headlineWarm: "questions people ask",
  headlineLead: "I turn",
  headlineTail: "into systems that answer correctly.",
  lede:
    "Two production platforms in the last year: a retrieval-augmented document assistant that cites its evidence, and an NL→SQL analytics engine that refuses to run a query it cannot verify. I own them end to end — frontend, backend, architecture and deployment — and I write down where they are still weak.",
  facts: [
    { value: "2", label: "Production AI platforms architected end to end" },
    { value: "~1 → 100+", label: "Concurrent users after the async redesign" },
    { value: "5.4 → 8.3", label: "PHP legacy platform modernised and shipped" },
    { value: "15+", label: "RPA & ETL pipelines for financial data" },
  ],
};

/** Two-line serif treatment — the original site's headline rhythm, true content. */
export const heroLines = {
  line1Bold: "I'm Abdhul, a full-stack engineer",
  line1Grey: "who architects systems.",
  line2Bold: "Building",
  line2Grey: "retrieval, analytics & platforms end to end.",
};

export const nav = [
  { href: "#systems", label: "Systems" },
  { href: "#experience", label: "Experience" },
  { href: "#approach", label: "Approach" },
  { href: "#skills", label: "Skills" },
  { href: "#more", label: "More work" },
];

export const profileSection = {
  heading: "An engineer who designs for the failure path first",
  body: [
    "I work the full stack — React and TypeScript interfaces on the front, FastAPI and PostgreSQL underneath — but the part I care about most is the architecture that connects them. I build systems where being wrong is more expensive than being slow: analytics assistants that put a number in front of a decision-maker, document assistants that answer policy questions people act on. That constraint shapes everything I design, from the interface down to the database: layered services with one direction of dependency, validation that happens in the database rather than in a prompt, and caches that fall through to real work the moment they cannot prove their answer still applies.",
    "My last two years have run along two tracks. At Exchange Data International I modernised a legacy financial platform — a PHP 5.4 → 8.3 upgrade, a REST layer and Next.js front end on top of it, and a Parquet-based redesign for serving roughly 2 GB/day of historical files. At Information Evolution I act as architect on R&D systems outright: requirements, system design, the full build across frontend and backend, and the support that follows.",
    "I'm moving deliberately toward solution architecture for distributed systems — capacity models rather than guesses, service objectives you can argue with, and honest documents about what a system cannot yet do.",
  ],
  pillars: [
    {
      title: "Full stack, architecture-first",
      body: "React and TypeScript interfaces, FastAPI and PostgreSQL backends, and the retrieval, permission and cache layers that connect them — designed as one system, not handed off in pieces.",
    },
    {
      title: "Full lifecycle ownership",
      body: "Requirements gathering through production support. Both current platforms were specified, built and documented by me, including the architecture blueprints and the user guides.",
    },
    {
      title: "Modernisation under constraint",
      body: "Legacy code that still has to run. Runtime upgrades, storage redesigns and API layers delivered incrementally against live business requirements.",
    },
  ],
};

export interface Workstream {
  name: string;
  tag: string;
  bullets: string[];
}

export interface Role {
  title: string;
  org: string;
  period: string;
  summary: string;
  workstreams: Workstream[];
}

export const roles: Role[] = [
  {
    title: "SDE 2 — Research & Development",
    org: "Information Evolution",
    period: "Jan 2026 — present",
    summary:
      "Own the complete software development lifecycle across R&D projects — requirements gathering, solution architecture, system design, development, testing, deployment and post-production support.",
    workstreams: [
      {
        name: "NL→SQL analytics assistant",
        tag: "System 01",
        bullets: [
          "Architected a database-agnostic platform that **introspects any relational schema** and answers questions in plain English, with permission-scoped SQL bound to the requesting user’s allowed tables, columns and rows.",
          "Redesigned a blocking single-worker pipeline into a fully async architecture, taking it from **~1 to 100+ concurrent users at sub-3-second p95**, down from 6–10 s.",
          "Built an entity-normalised query template cache with a governed lifecycle, raising simulated cache hit rate from **33.7% to 98.8%** on a 60-entry registry, with a projected 50–75% cut in per-query LLM cost.",
          "Wrote the AST-based verification pipeline and the v2.0 target-state architecture blueprint, including capacity model and service objectives.",
        ],
      },
      {
        name: "DocX_Chatbot RAG platform",
        tag: "System 02",
        bullets: [
          "Led design and development of a production-grade RAG backend for multi-format enterprise document Q&A, with **hybrid retrieval, multi-tenant knowledge bases and multi-model generation**.",
          "Delivered the full product surface: ingestion, chunking, retrieval, reranking, grounded and cited generation, per-chat-app configuration, and a chat history subsystem with scoped and cross-KB search.",
          "Implemented JWT auth with token revocation, owner/shared authorisation, and a **PII-masking layer** that redacts sensitive entities from retrieved context before it reaches any model.",
        ],
      },
      {
        name: "Platform migration",
        tag: "Also",
        bullets: [
          "Ported a Next.js application to **Django templates** with server-side form handling and ORM persistence — including honeypot spam protection and a Post/Redirect/Get flow.",
          "Migrated the database backend from **MongoDB to PostgreSQL**, using Django’s ORM abstraction so the change stayed in configuration rather than application code.",
        ],
      },
    ],
  },
  {
    title: "Junior Software Developer",
    org: "Exchange Data International",
    period: "Dec 2023 — Jan 2026",
    summary:
      "Financial data engineering and legacy modernisation — ingestion pipelines that had to run every day, and a platform that had to keep running while it was rebuilt.",
    workstreams: [
      {
        name: "Symbol Master modernisation",
        tag: "Legacy platform",
        bullets: [
          "Led end-to-end modernisation of a legacy platform, **upgrading PHP 5.4 → 8.3**, resolving deprecated functionality and improving system stability.",
          "Delivered the full lifecycle from planning and stakeholder engagement through deployment, and authored a **high-level architectural proposal** as the blueprint for long-term modernisation.",
          "Architected phase two: a scalable **REST API layer** and a Next.js UI, improving maintainability and front-end responsiveness.",
          "Replaced traditional database ingestion with a **Parquet-based columnar architecture** for serving ~2 GB/day of historical file offerings, reducing storage cost and improving access performance.",
        ],
      },
      {
        name: "RPA & ETL automation",
        tag: "Financial data",
        bullets: [
          "Designed, built and deployed **15+ RPA bots** (Python, Selenium, BeautifulSoup, pandas) automating extraction, transformation and normalisation of high-volume financial datasets — corporate actions, index and ETF fund data, market news, pricing feeds and regulatory filings.",
          "Built a scalable ingestion framework spanning public websites, APIs, email and internal systems, powering **daily ETL pipelines** into MySQL and MongoDB, and exported as JSON/XML over SFTP and REST.",
        ],
      },
      {
        name: "Symphony EDI bot",
        tag: "Inherited system",
        bullets: [
          "Took full ownership after a team transition and kept development and operations continuous.",
          "Improved system performance by **40%** through Redis caching and optimised data access, integrated MongoDB, and maintained the Flask APIs and Jinja interfaces.",
        ],
      },
      {
        name: "FII enterprise application",
        tag: "Full stack",
        bullets: [
          "Contributed to an internal enterprise application with **46+ dynamic data-entry screens**, implementing validation logic and API-based search across .NET, Bootstrap, jQuery and SQL.",
          "Built a centralised dropdown management system and a **role-based access control framework**, improving security and maintainability.",
        ],
      },
    ],
  },
];

export const principles = [
  {
    kicker: "Enforcement > validation",
    title: "Put the control where it cannot be argued with",
    body: "String-level SQL validation is a heuristic, however good the parser. Per-department read-only database users are an enforcement. Mirroring table grants into the database itself means a total bypass of the application validator produces a permission error rather than a data breach — and it is a configuration change, not a code change.",
    source: "NL→SQL · security model",
  },
  {
    kicker: "Fail toward correctness",
    title: "A slow correct answer beats a fast wrong one",
    body: "The cache serves a stored query only when the similarity clears threshold and every extracted entity binds to a placeholder. Anything less falls through to a fresh generation. The same instinct shapes generation: when the retrieved passages don’t contain the answer, “there isn’t enough information here” is the designed behaviour.",
    source: "Both systems · cache and generation policy",
  },
  {
    kicker: "Operability is a cost",
    title: "Every addition has to earn the price of running it",
    body: "No separate vector database, no message broker beyond Redis, no service mesh. pgvector keeps embeddings transactionally consistent with the metadata they describe and collapses four systems into one backup story; Redis Streams covers the queueing this workload actually needs. Both decisions are revisitable — and the threshold for revisiting them is written down.",
    source: "NL→SQL · technology choices",
  },
  {
    kicker: "Numbers you can argue with",
    title: "Size from a model, not from intuition",
    body: "Capacity came from Little’s Law — 9 requests per second at peak, 1.2 s mean service time, 11 in flight — designed with 3× headroom. “Production ready” is stated as objectives with the instrument that measures each one, so a claim about the system is something a reviewer can check rather than accept.",
    source: "NL→SQL · deployment and SLOs",
  },
];

export const approachNote = {
  title: "I also write the documents",
  body: "Each platform ships with an architecture blueprint and a plain-language user guide, both written by me. The blueprints carry the component map, request lifecycle, data model, API surface, security layers and service objectives; the guides explain the same system to the people who use it, without the jargon. Design that only exists in someone’s head isn’t architecture — it’s memory.",
};

export const skillGroups = [
  {
    title: "Core, in production",
    hint: "Daily · systems I own",
    items: ["Python", "FastAPI", "async/await", "SQLAlchemy async", "Motor / MongoDB", "PostgreSQL", "pgvector", "Redis", "ChromaDB", "MySQL", "React", "TypeScript", "Next.js", "REST API design", "JWT & RBAC"],
  },
  {
    title: "Retrieval & applied AI",
    hint: "Designed the pipelines end to end",
    items: ["RAG architecture", "Hybrid search (vector + BM25)", "Reciprocal Rank Fusion", "Cross-encoder reranking", "Semantic chunking", "Semantic & exact caching", "HNSW indexing", "SQL AST parsing", "Schema-grounded NER", "Prompt engineering & versioning", "Gemini", "LLaMA 3", "sentence-transformers", "FAISS"],
  },
  {
    title: "Architecture & system design",
    hint: "The part of the job I want more of",
    items: ["Layered / modular architecture", "Repository & factory patterns", "Multi-tenant data isolation", "Cache hierarchies", "Streaming APIs (SSE)", "Defence in depth", "Capacity modelling", "SLO definition", "Legacy modernisation strategy", "Stateless / 12-factor services", "Technical documentation"],
  },
  {
    title: "Platform & operations",
    hint: "Ship, observe, keep running",
    items: ["Docker", "Kubernetes", "GitHub Actions", "AWS EC2 · S3 · Lightsail · CloudFront", "Prometheus", "Grafana", "OpenTelemetry", "Redis Streams", "SFTP automation"],
  },
  {
    title: "Also worked with",
    hint: "Shipped with, not currently central",
    items: ["PHP", ".NET Core", "Flask", "Django", "Jinja", "jQuery", "Bootstrap 5", "Selenium", "BeautifulSoup", "pandas", "Parquet", "PyTorch", "TensorFlow"],
  },
];

export const education = {
  degree: "B.Tech, Information and Communication Technology",
  detail: "SASTRA Deemed University · 2019–2023 · CGPA 7.33",
  currently:
    "Working toward solution architecture for complex distributed systems — deeper on distributed data, evaluation methodology for LLM systems, and the operational side of running what I design.",
};

export const certifications = [
  { name: "Introduction to Large Language Models", issuer: "Google" },
  { name: "Generative AI Fundamentals", issuer: "Databricks" },
  { name: "Foundations of Data Engineering", issuer: "Google" },
  { name: "Introduction to Prompt Engineering", issuer: "Simplilearn" },
  { name: "Tweet Emotion Recognition using TensorFlow", issuer: "Coursera" },
  { name: "Introduction to Programming using Python", issuer: "—" },
];

export const contact = {
  heading: "If you’re building something that has to be right, I’d like to hear about it.",
  body: "Open to full-stack, platform and software architecture roles, and to conversations about system design. The fastest way to reach me is email.",
};
