import Section, { SectionHead, RichText } from "./Section";
import Reveal from "./Reveal";
import { roles } from "@/content/portfolio";

export default function Experience() {
  return (
    <Section id="experience" index="03" label="Experience">
      <SectionHead
        title="Where I’ve built, and what I owned"
        lede="Two employers, four years, and a consistent pattern: take something that half-works or doesn’t exist yet, own the whole lifecycle, and leave it documented."
      />
      {roles.map((role, i) => (
        <Reveal
          key={role.org}
          as="article"
          className={i === 0 ? "" : "mt-[clamp(26px,3.4vw,36px)] border-t border-rule pt-[clamp(26px,3.4vw,36px)]"}
        >
          <div className="mb-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h3 className="font-display text-[clamp(19px,2.2vw,23px)] font-semibold tracking-[-0.022em]">
              {role.title}
            </h3>
            <span className="font-mono text-xs text-ink-3 md:ml-auto">
              {role.period}
            </span>
          </div>
          <div className="text-[15px] font-medium text-signal">{role.org}</div>
          <p className="mt-3 max-w-[72ch] text-base text-ink-2">{role.summary}</p>

          <div className="mt-6 grid gap-[18px]">
            {role.workstreams.map((ws) => (
              <div
                key={ws.name}
                className="grid grid-cols-1 items-start gap-x-7 gap-y-2.5 md:grid-cols-[210px_minmax(0,1fr)]"
              >
                <div className="pt-0.5 font-mono text-xs leading-relaxed text-ink">
                  {ws.name}
                  <span className="mt-1 block text-[10.5px] uppercase tracking-[0.06em] text-ink-3">
                    {ws.tag}
                  </span>
                </div>
                <ul className="m-0 list-disc space-y-[7px] pl-[18px] text-[15.5px] leading-relaxed text-ink-2">
                  {ws.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 32)}>
                      <RichText text={bullet} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      ))}
    </Section>
  );
}
