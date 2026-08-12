import Section from "./Section";
import { certifications, education } from "@/content/portfolio";

export default function Background() {
  return (
    <Section id="background" index="07" label="Background">
      <div className="grid grid-cols-1 gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
        <div>
          <h3 className="mb-3 font-display text-[17px] font-semibold tracking-[-0.01em]">
            Education
          </h3>
          <p className="text-[15px] text-ink-2">
            {education.degree}
            <span className="mt-0.5 block font-mono text-[11px] text-ink-3">
              {education.detail}
            </span>
          </p>
          <h3 className="mb-3 mt-9 font-display text-[17px] font-semibold tracking-[-0.01em]">
            Currently
          </h3>
          <p className="text-[15px] text-ink-3">{education.currently}</p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-[17px] font-semibold tracking-[-0.01em]">
            Certifications
          </h3>
          <ul className="m-0 list-none p-0 text-[15px] text-ink-2">
            {certifications.map((cert, i) => (
              <li
                key={cert.name}
                className={`py-2.5 ${i === 0 ? "pt-0" : "border-t border-rule"}`}
              >
                {cert.name}
                <span className="block font-mono text-[11px] text-ink-3">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
