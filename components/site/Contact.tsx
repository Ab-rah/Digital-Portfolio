import { contact, profile } from "@/content/portfolio";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-ink py-[clamp(64px,9vw,110px)] text-white"
    >
      <div className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)]">
        <span className="eyebrow text-[#8a94a3]">Contact</span>
        <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(30px,4.6vw,50px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
          {contact.heading}
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] text-[#b7bfcb]">{contact.body}</p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-sm border border-white bg-white px-5 py-3 text-[15px] font-medium text-ink no-underline transition-colors hover:border-signal hover:bg-signal hover:text-white"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-[#2b3543] px-5 py-3 text-[15px] text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-[#2b3543] px-5 py-3 text-[15px] text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.resume}
            className="rounded-sm border border-[#2b3543] px-5 py-3 text-[15px] text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Download résumé (PDF)
          </a>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#2b3543] pt-6 text-[12px] text-[#6b7684] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="no-underline transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
