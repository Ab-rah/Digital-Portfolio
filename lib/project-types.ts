/**
 * Pure types and helpers for the Project shape — no filesystem access, so
 * this file is safe to import from client components (the admin form) as
 * well as server code. The filesystem read/write lives in lib/projects.ts.
 */

export type StageTone = "human" | "neutral" | "verify" | "out";

export interface PipelineStage {
  label: string;
  sub: string;
  tone: StageTone;
}

export interface Pipeline {
  caption: string;
  stages: PipelineStage[];
}

export interface ProjectImage {
  /** Path or URL — e.g. "/projects/nl2sql/dashboard.png" or a full https:// URL. */
  src: string;
  alt: string;
}

export interface MetaItem {
  key: string;
  value: string;
}

export interface DetailItem {
  term: string;
  body: string;
}

export interface OutcomeItem {
  value: string;
  label: string;
  proof: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface Project {
  /** URL-safe unique id — becomes /projects/<slug>. */
  slug: string;
  /** true = full case study layout (workflow diagram, architecture, outcomes). false = a lighter single-page write-up. */
  featured: boolean;
  /** Small label above the title, e.g. "System 01" or "Earlier project". */
  category?: string;
  kicker: string;
  title: string;
  /** One or two sentences — used on the homepage tile and as the page subtitle. */
  oneLine: string;
  /** The longer write-up: what it does, the problem it solves. */
  content: string;
  images: ProjectImage[];
  studyLink?: string;
  githubLink: string;
  liveLink: string;
  meta: MetaItem[];
  pipelines: Pipeline[];
  architecture: DetailItem[];
  challenges: DetailItem[];
  outcomes: OutcomeItem[];
  outcomeNote: { title: string; body: string };
  stack: StackGroup[];
  tags: string[];
}

export function emptyProject(): Project {
  return {
    slug: "",
    featured: false,
    kicker: "",
    title: "",
    oneLine: "",
    content: "",
    images: [],
    githubLink: "",
    liveLink: "",
    meta: [],
    pipelines: [],
    architecture: [],
    challenges: [],
    outcomes: [],
    outcomeNote: { title: "", body: "" },
    stack: [],
    tags: [],
  };
}

/** Basic slugify for the "generate from title" button in the admin form. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
