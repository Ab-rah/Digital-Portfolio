import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import PipelineStrip from "@/components/site/PipelineStrip";
import Contact from "@/components/site/Contact";
import { getProjectBySlug } from "@/lib/projects";

// Read fresh on every request so a project added or edited in the admin
// panel appears immediately, with no rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.oneLine };
}

function TopNav() {
  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 md:px-12">
        <Link
          href="/"
          className="font-sans text-lg font-normal uppercase tracking-[0.05em] text-black no-underline transition-opacity hover:opacity-70"
        >
          Abdhul.
        </Link>
        <Link
          href="/#projects"
          className="group flex items-center gap-2 font-sans text-sm uppercase tracking-widest text-gray-500 no-underline transition-colors hover:text-black"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>
      </div>
    </header>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const study = project.studyLink && (
    <a href={project.studyLink} target="_blank" rel="noopener noreferrer"
       className="border-b border-black pb-1 text-xs font-semibold uppercase tracking-widest text-black no-underline transition-colors hover:border-gray-500 hover:text-gray-500">
      Read case study ↗
    </a>
  );
  const hasLinks = study || project.githubLink || project.liveLink;

  // ---- Lighter layout for non-featured projects ----
  if (!project.featured) {
    return (
      <div className="min-h-screen font-sans text-black">
        <TopNav />
        <main className="mx-auto max-w-3xl px-6 py-20 md:px-12 md:py-28">
          <span className="font-mono text-[11px] uppercase tracking-widest text-gray-400">
            {project.kicker || "Earlier project"}
          </span>
          <h1 className="mb-6 mt-4 font-serif text-4xl leading-tight text-black md:text-5xl">
            {project.title}
          </h1>
          <p className="mb-8 max-w-2xl text-lg font-light leading-relaxed text-gray-600">
            {project.content || project.oneLine}
          </p>

          {project.images.length > 0 && (
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.images.map((img) => (
                <div key={img.src} className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} className="h-auto w-full object-cover" />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          {hasLinks && (
            <div className="mt-8 flex flex-wrap gap-3">
              {study}
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-2 border-b border-black pb-1 text-xs font-semibold uppercase tracking-widest text-black no-underline transition-colors hover:border-gray-500 hover:text-gray-500">
                  View code
                </a>
              )}
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-2 border-b border-black pb-1 text-xs font-semibold uppercase tracking-widest text-black no-underline transition-colors hover:border-gray-500 hover:text-gray-500">
                  Live link
                </a>
              )}
            </div>
          )}

          <div className="mt-16 border-t border-gray-100 pt-8">
            <p className="text-sm text-gray-400">
              This is one of the smaller projects — a shorter write-up than the two
              production systems, which have full architecture pages.
            </p>
          </div>
        </main>
        <Contact />
      </div>
    );
  }

  // ---- Full case-study layout ----
  return (
    <div className="min-h-screen font-sans text-black">
      <TopNav />
      <main className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-black" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-widest text-gray-500">
            {project.kicker}
          </span>
        </div>
        <h1 className="mb-6 max-w-3xl font-serif text-4xl leading-[1.08] text-black md:text-6xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-xl font-light leading-relaxed text-gray-600">
          {project.oneLine}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-gray-100 pt-6 font-mono text-[12px] text-gray-500">
          {project.meta.map((m) => (
            <span key={m.key}>
              {m.key} · <b className="font-medium text-black">{m.value}</b>
            </span>
          ))}
          {hasLinks && (
            <span className="ml-auto flex flex-wrap gap-4">
              {study}
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-black no-underline hover:text-gray-500">
                  GitHub ↗
                </a>
              )}
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-black no-underline hover:text-gray-500">
                  Live ↗
                </a>
              )}
            </span>
          )}
        </div>

        {project.content && (
          <div className="mt-12 border-l-2 border-black bg-[#fafafa] px-6 py-5">
            <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-widest text-gray-500">
              The problem
            </span>
            <p className="text-[15.5px] leading-relaxed text-gray-700">{project.content}</p>
          </div>
        )}

        {project.images.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Screens</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.images.map((img) => (
                <div key={img.src} className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} className="h-auto w-full object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.pipelines.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Workflow</h2>
            <div className="overflow-hidden rounded-xl border border-gray-200">
              {project.pipelines.map((p) => (
                <PipelineStrip key={p.caption} pipeline={p} />
              ))}
            </div>
          </section>
        )}

        {project.slug === "rag-platform" ? (
          <section className="mt-16">
            <h2 className="mb-6 text-3xl font-semibold text-black">One architecture, three applications</h2>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-3">
              {project.architecture.map(({ term, body }, index) => (
                <article key={term} className="bg-white p-6">
                  <span className="font-mono text-xs text-gray-500">0{index + 1}</span>
                  <h3 className="my-4 font-serif text-2xl text-black">{term}</h3>
                  <p className="text-[15px] leading-relaxed text-gray-600">{body}</p>
                </article>
              ))}
            </div>
          </section>
        ) : project.architecture.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Architecture</h2>
            <dl className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]">
              {project.architecture.map((d, i) => (
                <div key={d.term} className="contents">
                  <dt className={`font-mono text-[11.5px] text-black md:pr-6 ${i === 0 ? "pt-0 md:border-t-0" : "border-t border-gray-100 pt-4"} pb-1 md:pb-4`}>
                    {d.term}
                  </dt>
                  <dd className={`m-0 text-[15.5px] leading-relaxed text-gray-600 ${i === 0 ? "pt-0 md:border-t-0" : "md:border-t md:border-gray-100"} pb-4 md:pt-4`}>
                    {d.body}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.challenges.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Engineering trade-offs</h2>
            <dl className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]">
              {project.challenges.map((d, i) => (
                <div key={d.term} className="contents">
                  <dt className={`font-mono text-[11.5px] text-black md:pr-6 ${i === 0 ? "pt-0 md:border-t-0" : "border-t border-gray-100 pt-4"} pb-1 md:pb-4`}>
                    {d.term}
                  </dt>
                  <dd className={`m-0 text-[15.5px] leading-relaxed text-gray-600 ${i === 0 ? "pt-0 md:border-t-0" : "md:border-t md:border-gray-100"} pb-4 md:pt-4`}>
                    {d.body}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.outcomes.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Outcomes</h2>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 sm:grid-cols-2">
              {project.outcomes.map((o) => (
                <div key={o.value} className="bg-white px-6 py-5">
                  <span className="block font-serif text-2xl text-black">{o.value}</span>
                  <span className="mt-1.5 block text-sm leading-snug text-gray-600">{o.label}</span>
                  <span className="mt-2 block font-mono text-[10.5px] text-gray-400">{o.proof}</span>
                </div>
              ))}
            </div>
            {project.outcomeNote?.title && (
              <div className="mt-6 rounded-lg border border-dashed border-gray-300 px-5 py-4 text-[14.5px] text-gray-600">
                <b className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-widest text-black">
                  {project.outcomeNote.title}
                </b>
                {project.outcomeNote.body}
              </div>
            )}
          </section>
        )}

        {project.stack.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-sans text-3xl font-semibold text-black">Stack</h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {project.stack.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-3 font-mono text-[12px] uppercase tracking-widest text-gray-500">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-20 border-t border-gray-100 pt-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 border-b border-black pb-1 font-sans text-sm font-medium uppercase tracking-widest text-black no-underline transition-colors hover:border-gray-500 hover:text-gray-500"
          >
            <ArrowLeft size={14} aria-hidden />
            Back to all projects
          </Link>
        </div>
      </main>
      <Contact />
    </div>
  );
}
