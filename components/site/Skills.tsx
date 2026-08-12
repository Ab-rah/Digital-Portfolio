import Section, { SectionHead } from "./Section";
import { skillGroups } from "@/content/portfolio";

export default function Skills() {
  return (
    <Section id="skills" index="05" label="Skills">
      <SectionHead
        title="Grouped by how deeply I’ve used them"
        lede="Not a keyword list. Everything in the first two groups appears in a system I designed and shipped."
      />
      {skillGroups.map((group, i) => (
        <div
          key={group.title}
          className={`grid grid-cols-1 gap-x-7 gap-y-3 py-6 md:grid-cols-[220px_minmax(0,1fr)] ${
            i === 0 ? "pt-0" : "border-t border-rule"
          }`}
        >
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em]">
              {group.title}
            </h3>
            <span className="mt-1.5 block font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.06em] text-ink-3">
              {group.hint}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
