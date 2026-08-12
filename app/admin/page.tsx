import Link from "next/link";
import { readProjects } from "@/lib/projects";
import DeleteButton from "@/components/admin/DeleteButton";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const projects = readProjects();

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6 md:px-12">
          <div>
            <h1 className="font-serif text-2xl text-black">Projects</h1>
            <p className="text-sm text-gray-500">
              {projects.length} project{projects.length === 1 ? "" : "s"} · edits are read by the
              site on the next page load
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-black">
              View site
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-12">
        <Link
          href="/admin/new"
          className="mb-8 inline-flex items-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-90"
        >
          + New project
        </Link>

        <div className="divide-y divide-gray-100 border-t border-gray-100">
          {projects.map((p) => (
            <div key={p.slug} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${p.featured ? "bg-black" : "bg-gray-300"}`} aria-hidden />
                  <span className="truncate font-medium text-black">{p.title || "(untitled)"}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-gray-400">
                  /projects/{p.slug} {p.featured ? "· full case study" : "· brief write-up"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Link
                  href={`/projects/${p.slug}`}
                  target="_blank"
                  className="text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-black"
                >
                  View
                </Link>
                <Link
                  href={`/admin/${p.slug}`}
                  className="text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-black"
                >
                  Edit
                </Link>
                <DeleteButton slug={p.slug} title={p.title} />
              </div>
            </div>
          ))}

          {projects.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-400">
              No projects yet — add your first one.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
