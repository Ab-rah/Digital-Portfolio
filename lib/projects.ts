import "server-only";
import fs from "fs";
import path from "path";
import type { Project } from "./project-types";

// Re-export the shape so server code can import everything from one place.
export type {
  Project,
  ProjectImage,
  MetaItem,
  DetailItem,
  OutcomeItem,
  StackGroup,
  Pipeline,
  PipelineStage,
  StageTone,
} from "./project-types";
export { emptyProject, slugify } from "./project-types";

/**
 * All project content lives in content/projects.json — no database. This
 * module is the only thing that touches that file. Every server-side page
 * and API route reads and writes through here so there is one source of
 * truth. It's marked "server-only" so it can never accidentally end up in
 * a client bundle — the admin form imports its types and pure helpers
 * (emptyProject, slugify) from ./project-types instead.
 *
 * IMPORTANT — where this works: fs.writeFileSync only persists when the
 * process has a writable filesystem that survives between requests. That's
 * true for `next start` on a VPS, a Docker container with a mounted volume,
 * or local development. It is NOT true on Vercel or most serverless hosts —
 * their filesystem is read-only (or resets per-invocation), so admin edits
 * there would appear to succeed but vanish. See MIGRATION.md before you
 * deploy if you're using one of those.
 */

const DATA_PATH = path.join(process.cwd(), "content", "projects.json");

export function readProjects(): Project[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeProjects(projects: Project[]): void {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(projects, null, 2) + "\n", "utf-8");
}

export function getProjectBySlug(slug: string): Project | null {
  return readProjects().find((p) => p.slug === slug) ?? null;
}

export function slugExists(slug: string): boolean {
  return readProjects().some((p) => p.slug === slug);
}

/**
 * Creates a new project, or updates an existing one. Pass `previousSlug`
 * when editing and the slug itself may have changed (renaming a project).
 */
export function upsertProject(project: Project, previousSlug?: string): Project {
  const projects = readProjects();
  const matchSlug = previousSlug ?? project.slug;
  const index = projects.findIndex((p) => p.slug === matchSlug);
  if (index === -1) {
    projects.push(project);
  } else {
    projects[index] = project;
  }
  writeProjects(projects);
  return project;
}

export function deleteProject(slug: string): boolean {
  const projects = readProjects();
  const next = projects.filter((p) => p.slug !== slug);
  if (next.length === projects.length) return false;
  writeProjects(next);
  return true;
}
