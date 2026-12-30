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
  title: "Senior Software Developer",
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
  line1Bold: "I'm Abdhul,",
  line1Grey: "Senior Software Developer.",
  line2Bold: "I build",
  line2Grey: "data platforms and AI applications.",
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
    "I build software that helps people find answers in company records. I work across the interface, the search service and the database.",
    "I start with the question someone needs to answer. Then I work backwards to the source they can check, the records they’re allowed to see and what the product should do when the evidence is incomplete.",
  ],
};

export const roles = [
  {
    title: "SDE 2 — Research & Development",
    org: "Information Evolution",
    period: "Jan 2026 — present",
    summary: "I lead the design and development of applied AI tools, from gathering requirements with teams to deploying and supporting the software in production.",
  },
  {
    title: "Junior Software Developer",
    org: "Exchange Data International",
    period: "Dec 2023 — Jan 2026",
    summary: "I automated daily financial data processing and modernised a legacy web platform while keeping existing reporting services running.",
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
