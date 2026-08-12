import { ArrowRight } from "lucide-react";
import { hero, profile } from "@/content/portfolio";

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] pb-[clamp(40px,6vw,64px)] pt-[clamp(56px,9vw,104px)]">
      <div className="grid grid-cols-1 items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
        <div>
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="mt-4 font-display text-[clamp(40px,6.4vw,74px)] font-bold leading-[1.02] tracking-[-0.035em]">
            {hero.headlineLead}{" "}
            <span className="text-warm">{hero.headlineWarm}</span>{" "}
            {hero.headlineTail}
          </h1>
          <p className="mt-6 max-w-[56ch] text-[clamp(17px,1.9vw,20px)] leading-[1.58] text-ink-2">
            {hero.lede}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-sm border border-ink bg-ink px-[18px] py-2.5 text-[14.5px] font-medium text-white no-underline transition-all hover:-translate-y-px hover:border-signal hover:bg-signal"
            >
              Read the case studies
              <ArrowRight size={15} aria-hidden />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-sm border border-rule-strong px-[18px] py-2.5 text-[14.5px] font-medium no-underline transition-all hover:-translate-y-px hover:border-ink"
            >
              Email me
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm border border-rule-strong px-[18px] py-2.5 text-[14.5px] font-medium no-underline transition-all hover:-translate-y-px hover:border-ink"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm border border-rule-strong px-[18px] py-2.5 text-[14.5px] font-medium no-underline transition-all hover:-translate-y-px hover:border-ink"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <dl className="border-l-2 border-signal pl-[18px] font-mono text-[12.5px] leading-[1.85] text-ink-2">
          <dt className="font-semibold text-ink">{profile.current.role}</dt>
          <dd className="m-0">{profile.current.org}</dd>
          <dd className="m-0">{profile.current.period}</dd>
          <dt className="mt-4 text-ink-3">Previously</dt>
          <dd className="m-0">{profile.previous.org}</dd>
          <dd className="m-0">{profile.previous.period}</dd>
          <dt className="mt-4 text-ink-3">Based in</dt>
          <dd className="m-0">{profile.location}</dd>
        </dl>
      </div>

      <div className="mt-[clamp(44px,6vw,72px)] grid grid-cols-2 border-y border-rule md:grid-cols-4">
        {hero.facts.map((fact, i) => (
          <div
            key={fact.value}
            className={`px-6 pb-5 pt-[22px] ${
              i < hero.facts.length - 1 ? "md:border-r md:border-rule" : ""
            } ${i % 2 === 0 ? "border-r border-rule" : ""} ${
              i < 2 ? "border-b border-rule md:border-b-0" : ""
            }`}
          >
            <span className="block font-display text-[26px] font-semibold tracking-[-0.02em]">
              {fact.value}
            </span>
            <span className="mt-1.5 block font-mono text-[11px] leading-normal tracking-[0.05em] text-ink-3">
              {fact.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
