import Section, { SectionHead } from "./Section";
import Reveal from "./Reveal";
import { approachNote, principles } from "@/content/portfolio";

export default function Approach() {
  return (
    <Section id="approach" index="04" label="Approach" tint>
      <SectionHead
        title="How I make architectural decisions"
        lede="Four positions I hold, each one taken from a real decision on a real system rather than a principle I read somewhere."
      />
      <div className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
        {principles.map((principle, i) => (
          <Reveal
            key={principle.kicker}
            as="article"
            delay={i * 60}
            className="bg-paper px-[26px] pb-7 pt-[26px]"
          >
            <span className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-signal">
              {principle.kicker}
            </span>
            <h3 className="mb-2.5 font-display text-[18px] font-semibold tracking-[-0.015em]">
              {principle.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-ink-2">{principle.body}</p>
            <span className="mt-3 block font-mono text-[10.5px] text-ink-3">
              {principle.source}
            </span>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 rounded-sm border border-dashed border-rule-strong bg-paper px-5 py-4 text-[14.5px] text-ink-2">
        <b className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink">
          {approachNote.title}
        </b>
        {approachNote.body}
      </div>
    </Section>
  );
}
