import type { ReactNode } from "react";

/**
 * Every section shares one scaffold: a sticky left rail carrying the section
 * number and label, and a single content column at a comfortable measure.
 * The numbering is real ordering information, not decoration.
 */
export default function Section({
  id,
  index,
  label,
  tint = false,
  children,
}: {
  id: string;
  index: string;
  label: string;
  tint?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-[clamp(56px,8vw,96px)] ${
        tint ? "border-y border-rule bg-surface" : ""
      }`}
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[clamp(18px,4vw,48px)] px-[clamp(20px,5vw,64px)] md:grid-cols-[132px_minmax(0,1fr)]">
        <div className="flex items-baseline gap-3 self-start md:sticky md:top-24 md:block">
          <span className="block font-mono text-[11px] tracking-[0.14em] text-signal md:mb-2">
            {index}
          </span>
          <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-ink-3">
            {label}
          </span>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function SectionHead({
  title,
  lede,
}: {
  title: string;
  lede?: string;
}) {
  return (
    <div className="mb-[clamp(28px,4vw,44px)] max-w-[70ch]">
      <h2 className="font-display text-[clamp(26px,3.4vw,38px)] font-semibold leading-[1.14] tracking-[-0.022em]">
        {title}
      </h2>
      {lede ? (
        <p className="mt-3.5 text-[clamp(17px,1.9vw,20px)] leading-[1.58] text-ink-2">
          {lede}
        </p>
      ) : null}
    </div>
  );
}

/** Renders **bold** spans inside a plain string — keeps content in data, not JSX. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
