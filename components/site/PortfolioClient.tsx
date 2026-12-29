'use client'
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import Contact from "@/components/site/Contact";
import {
  profile,
  heroLines,
  profileSection,
  roles,
  principles,
} from "@/content/portfolio";
import type { Project } from "@/lib/project-types";

/** Renders **bold** spans inside a plain string — keeps content in data, not JSX. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-black">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * This page keeps the shape of the original design — serif hero, sticky
 * "About" heading with an accordion, an image-card "Selected Works" section,
 * a numbered Philosophy grid — and replaces every placeholder with real
 * content: the two production systems, their architecture diagrams, and the
 * roles that produced them. The footer is the new dark contact band.
 */
export default function PortfolioClient({ projects }: { projects: Project[] }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [openRole, setOpenRole] = useState<number | null>(0);
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const revealOnScroll = () => {
      const vh = window.innerHeight;
      revealRefs.current.forEach((el) => {
        if (!el) return;
        if (el.getBoundingClientRect().top < vh - 100) {
          el.classList.add("active");
        }
      });
    };
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(height > 0 ? (total / height) * 100 : 0);
      revealOnScroll();
    };
    revealOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const registerReveal = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <div className="min-h-screen font-sans text-black antialiased">
      <div className="noise-bg" aria-hidden />

      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-black transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden
      />

      {/* ---------------- Nav ---------------- */}
      <nav className="pointer-events-none fixed left-0 top-0 z-50 w-full transition-all duration-500">
        <div
          className={`pointer-events-none absolute inset-0 border-b transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            navScrolled
              ? "border-gray-200 bg-white/90 opacity-100 shadow-sm backdrop-blur-md"
              : "border-transparent bg-transparent opacity-0"
          }`}
        />
        <div
          className={`relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-12 ${
            navScrolled ? "py-4 md:py-6" : "py-8 md:py-10"
          }`}
        >
          <Link
            href="/"
            className="pointer-events-auto font-sans text-lg font-normal uppercase tracking-[0.05em] text-black no-underline transition-opacity hover:opacity-70 md:text-xl"
          >
            Abdhul.
          </Link>
          <div className="pointer-events-auto flex items-center gap-6 md:gap-10">
            <a href="#about" className="font-sans text-sm uppercase tracking-widest text-black no-underline transition-colors hover:text-gray-400">About</a>
            <a href="#projects" className="font-sans text-sm uppercase tracking-widest text-black no-underline transition-colors hover:text-gray-400">Work</a>
            <a href="#philosophy" className="hidden font-sans text-sm uppercase tracking-widest text-black no-underline transition-colors hover:text-gray-400 md:block">Philosophy</a>
            <a href="#contact" className="hidden font-sans text-sm uppercase tracking-widest text-black no-underline transition-colors hover:text-gray-400 md:block">Contact</a>
          </div>
        </div>
      </nav>

      <main className="w-full overflow-hidden">
        {/* ---------------- Hero ---------------- */}
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 md:px-12">
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-center pb-16 pt-32">
            <h1 className="mt-12 max-w-5xl cursor-default font-serif text-[11vw] leading-[1.05] -tracking-[0.02em] text-black sm:text-[7vw] lg:text-[4.6vw]">
              <span className="block">
                {heroLines.line1Bold}
                <span className="text-[#a3a3a3]"> {heroLines.line1Grey}</span>
              </span>
              <span className="mt-1 block lg:mt-3">
                {heroLines.line2Bold}
                <span className="text-[#a3a3a3]"> {heroLines.line2Grey}</span>
              </span>
            </h1>
          </div>

          <div className="absolute bottom-12 left-6 right-6 md:left-12 md:right-12">
            <div className="mb-6 h-px w-full bg-gray-200" />
            <div className="flex items-center justify-end">
              <div className="flex gap-6">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1 text-[11px] uppercase tracking-widest text-gray-500 no-underline transition-colors hover:text-black">
                  LinkedIn
                  <ArrowRight size={12} className="transform transition-transform group-hover:-rotate-45" />
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1 text-[11px] uppercase tracking-widest text-gray-500 no-underline transition-colors hover:text-black">
                  GitHub
                  <ArrowRight size={12} className="transform transition-transform group-hover:-rotate-45" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- About & Experience ---------------- */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          <div ref={registerReveal} className="reveal mb-20 h-px w-full bg-gray-200" />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <h2 ref={registerReveal} className="reveal font-sans text-5xl font-semibold leading-[0.9] text-black md:text-6xl">
                  About
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-12 lg:col-span-8">
              <div ref={registerReveal} className="reveal delay-100 flex flex-col gap-8">
                <p className="font-sans text-2xl font-light leading-relaxed text-black md:text-3xl">
                  {profileSection.body[0]}
                </p>
                <p className="font-sans text-xl font-light leading-relaxed text-gray-500 md:text-2xl">
                  {profileSection.body[1]}
                </p>
              </div>

              <div ref={registerReveal} className="reveal my-4 h-px w-full bg-gray-200" />

              <div className="flex flex-col">
                <div ref={registerReveal} className="reveal mb-12 font-sans text-sm uppercase tracking-widest text-gray-400">
                  Experience
                </div>

                {roles.map((role, i) => (
                  <div
                    key={role.org}
                    ref={registerReveal}
                    className="reveal group cursor-pointer border-b border-gray-200 py-8"
                    onClick={() => setOpenRole(openRole === i ? null : i)}
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div className="flex flex-col">
                        <h3 className="mb-1 font-sans text-2xl font-medium text-black transition-colors group-hover:text-gray-500 md:text-3xl">
                          {role.title}
                        </h3>
                        <p className="font-sans text-lg text-gray-500">{role.org}</p>
                      </div>
                      <div className="flex items-center gap-4 md:gap-8">
                        <span className="hidden font-sans text-sm uppercase tracking-widest text-gray-400 md:block">
                          {role.period}
                        </span>
                        <button
                          type="button"
                          aria-expanded={openRole === i}
                          aria-label={`${openRole === i ? "Collapse" : "Expand"} ${role.title}`}
                          className={`flex h-8 w-8 items-center justify-center text-black transition-transform duration-300 ${
                            openRole === i ? "rotate-180" : ""
                          }`}
                        >
                          <ChevronDown aria-hidden />
                        </button>
                      </div>
                    </div>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                        openRole === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="max-w-3xl pb-2 pt-6">
                          <p className="mb-6 font-sans text-lg leading-relaxed text-gray-600">
                            {role.summary}
                          </p>
                          <div className="flex flex-col gap-7">
                            {role.workstreams.map((ws) => (
                              <div key={ws.name} className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[180px_minmax(0,1fr)]">
                                <div className="pt-0.5 font-mono text-xs leading-relaxed text-black">
                                  {ws.name}
                                  <span className="mt-1 block text-[10px] uppercase tracking-widest text-gray-400">
                                    {ws.tag}
                                  </span>
                                </div>
                                <ul className="m-0 list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-gray-600">
                                  {ws.bullets.map((bullet) => (
                                    <li key={bullet.slice(0, 32)}>
                                      <RichText text={bullet} />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div ref={registerReveal} className="reveal flex justify-end pt-8">
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 border-b border-black pb-1 font-sans text-sm font-medium uppercase tracking-widest text-black no-underline transition-colors hover:border-gray-500 hover:text-gray-500"
                >
                  <Download size={16} aria-hidden /> Download résumé
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Projects ---------------- */}
        <section id="projects" className="mx-auto mb-24 max-w-7xl rounded-3xl bg-[#fafafa] px-6 py-24 md:px-12 md:py-32">
          <div ref={registerReveal} className="reveal mb-4 flex items-end justify-between">
            <h2 className="font-sans text-5xl font-semibold tracking-tight text-black md:text-6xl">Projects I&rsquo;ve worked on</h2>
            <span className="font-sans text-2xl font-light text-gray-300 md:text-4xl">R&amp;D &rsquo;26</span>
          </div>
          <p ref={registerReveal} className="reveal mb-16 max-w-xl font-sans text-gray-500">
            Explore how I handle permissions in AI systems, trace failures in data pipelines and keep checkout consistent when inventory changes.
          </p>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                ref={registerReveal}
                className="reveal group flex flex-col justify-between bg-white p-8 no-underline transition-colors hover:bg-[#fafafa] md:p-10"
              >
                <div>
                  <div className="mb-5 flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${project.featured ? "bg-black" : "bg-gray-300"}`} aria-hidden />
                    <span className={`font-mono text-[11px] uppercase tracking-widest ${project.featured ? "text-gray-500" : "text-gray-400"}`}>
                      {project.kicker}
                    </span>
                  </div>
                  <h3 className={`mb-3 font-sans font-medium text-black transition-colors ${project.featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
                    {project.title}
                  </h3>
                  <p className={`max-w-md font-sans font-light leading-relaxed text-gray-500 ${project.featured ? "" : "text-sm"}`}>
                    {project.oneLine}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((item) => (
                      <span key={item} className="tag">{item}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 border-b border-black pb-1 text-xs font-semibold uppercase tracking-widest text-black transition-all group-hover:border-gray-500 group-hover:text-gray-500">
                    {project.studyLink ? "Explore study" : "View project"}
                    <ArrowRight size={14} className="transform -rotate-45" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------------- Philosophy ---------------- */}
        <section id="philosophy" className="mx-auto max-w-7xl border-t border-gray-200 px-6 py-24 md:px-12 md:py-32">
          <div ref={registerReveal} className="reveal mb-20 flex flex-col items-start justify-between md:flex-row md:items-end">
            <h2 className="font-sans text-5xl font-semibold leading-tight text-black">
              Engineering<br />Philosophy
            </h2>
            <p className="mt-8 max-w-md font-sans text-xl font-light leading-relaxed text-gray-500 md:mt-0 md:text-right">
              Four positions I hold, each taken from a real decision on a real system.
            </p>
          </div>

          <div ref={registerReveal} className="reveal delay-100 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="group flex h-full cursor-default flex-col rounded-xl border border-gray-100 bg-white p-6 transition-colors hover:border-gray-300"
              >
                <span className="mb-12 font-mono text-xs text-gray-400">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-auto transform transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="mb-3 font-sans text-2xl font-medium text-black">{p.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-gray-500">{p.body}</p>
                  <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-gray-400">
                    {p.source}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ---------------- Footer (new design, kept as-is) ---------------- */}
      <Contact />
    </div>
  );
}
