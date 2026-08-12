import { NextResponse } from "next/server";
import { readProjects, upsertProject, type Project } from "@/lib/projects";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(readProjects());
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Partial<Project> | null;

  if (!body || !body.slug || !body.title) {
    return NextResponse.json({ error: "slug and title are required." }, { status: 400 });
  }

  const projects = readProjects();
  if (projects.some((p) => p.slug === body.slug)) {
    return NextResponse.json(
      { error: `A project with slug "${body.slug}" already exists.` },
      { status: 409 },
    );
  }

  const created = upsertProject(body as Project);
  return NextResponse.json(created, { status: 201 });
}
