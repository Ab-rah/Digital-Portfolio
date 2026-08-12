import Section, { SectionHead } from "./Section";
import Reveal from "./Reveal";
import { profileSection } from "@/content/portfolio";

export default function Profile() {
  return (
    <Section id="profile" index="01" label="Profile">
      <SectionHead title={profileSection.heading} />
      <div className="max-w-[68ch] text-[17.5px]">
        {profileSection.body.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mb-4 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-3">
        {profileSection.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 80} className="bg-paper px-[22px] pb-6 pt-[22px]">
            <h3 className="mb-2 font-display text-[17px] font-semibold tracking-[-0.01em]">
              {pillar.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-ink-2">{pillar.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
