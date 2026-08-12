import Section, { SectionHead } from "./Section";
import Reveal from "./Reveal";
import CaseStudy from "./CaseStudy";
import { caseStudies } from "@/content/portfolio";

export default function Systems() {
  return (
    <Section id="systems" index="02" label="Selected systems" tint>
      <SectionHead
        title="Two platforms, built end to end"
        lede="Both are R&D products at Information Evolution. For each I gathered the requirements, designed the architecture, wrote the backend, and documented it — the architecture blueprint and the user guide are mine as well."
      />
      <div className="flex flex-col gap-[clamp(28px,4vw,44px)]">
        {caseStudies.map((study) => (
          <Reveal key={study.id}>
            <CaseStudy study={study} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
