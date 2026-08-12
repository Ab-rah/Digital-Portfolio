import Section, { SectionHead } from "./Section";
import Reveal from "./Reveal";
import { moreWork } from "@/content/portfolio";

export default function MoreWork() {
  return (
    <Section id="more" index="06" label="More work" tint>
      <SectionHead
        title="Earlier projects"
        lede="Where the retrieval work started, and a few things built for the pleasure of building them."
      />
      <div className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
        {moreWork.map((project, i) => (
          <Reveal
            key={project.title}
            as="article"
            delay={i * 60}
            className="bg-paper px-6 pb-[26px] pt-6"
          >
            <h3 className="mb-2.5 font-display text-[17px] font-semibold tracking-[-0.01em]">
              {project.title}
            </h3>
            <p className="text-[14.8px] leading-relaxed text-ink-2">{project.body}</p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
