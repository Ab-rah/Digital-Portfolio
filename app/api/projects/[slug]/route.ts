import { NextResponse } from "next/server";
import { deleteProject, getProjectBySlug, upsertProject, type Project } from "@/lib/projects";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const body = (await req.json().catch(() => null)) as Partial<Project> | null;

  if (!body || !body.title) {
    return NextResponse.json({ error: "title is required." }, { status: 400 });
  }

  const existing = getProjectBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const newSlug = body.slug || slug;
  if (newSlug !== slug && getProjectBySlug(newSlug)) {
    return NextResponse.json(
      { error: `A project with slug "${newSlug}" already exists.` },
      { status: 409 },
    );
  }

  const updated = upsertProject({ ...existing, ...body, slug: newSlug } as Project, slug);
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const ok = deleteProject(slug);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
