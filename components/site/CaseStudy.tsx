"use client";

import { useRef, useState } from "react";
import type { CaseStudy as CaseStudyType } from "@/content/portfolio";
import PipelineStrip from "./PipelineStrip";

const TABS = ["Architecture", "Hard problems", "Outcomes", "Stack"] as const;
type Tab = (typeof TABS)[number];

export default function CaseStudy({ study }: { study: CaseStudyType }) {
  const [tab, setTab] = useState<Tab>("Architecture");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const delta =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + TABS.length) % TABS.length;
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <article className="overflow-hidden rounded border border-rule bg-paper">
      <div className="px-[clamp(22px,3.4vw,38px)] pb-[clamp(20px,2.6vw,28px)] pt-[clamp(24px,3.4vw,38px)]">
        <div className="mb-3.5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
          <span className="rounded-sm bg-signal-soft px-1.5 py-1 tracking-[0.1em] text-signal">
            {study.index}
          </span>
          <span>{study.kicker}</span>
        </div>

        <h3 className="max-w-[26ch] font-display text-[clamp(20px,2.4vw,26px)] font-semibold leading-[1.14] tracking-[-0.022em]">
          {study.title}
        </h3>

        <p className="mt-3 max-w-[74ch] text-[16.5px] text-ink-2">
          {study.oneLine}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[11.5px] text-ink-3">
          {study.meta.map((item) => (
            <span key={item.key}>
              {item.key} ·{" "}
              <b className="font-medium text-ink-2">{item.value}</b>
            </span>
          ))}
        </div>

        <div className="mt-[clamp(20px,3vw,28px)] border-l-2 border-warm bg-warm-soft px-5 py-4 text-[15.5px] text-ink-2">
          <span className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-warm">
            The problem
          </span>
          {study.problem}
        </div>
      </div>

      {study.pipelines.map((pipeline) => (
        <PipelineStrip key={pipeline.caption} pipeline={pipeline} />
      ))}

      <div
        role="tablist"
        aria-label={`${study.title} detail`}
        className="flex flex-wrap border-b border-rule px-[clamp(14px,3.4vw,30px)]"
      >
        {TABS.map((name, i) => (
          <button
            key={name}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${study.id}-tab-${i}`}
            aria-selected={tab === name}
            aria-controls={`${study.id}-panel-${i}`}
            tabIndex={tab === name ? 0 : -1}
            onClick={() => setTab(name)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`cursor-pointer border-b-2 px-3 py-4 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
              tab === name
                ? "border-signal text-signal"
                : "border-transparent text-ink-3 hover:text-ink"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="px-[clamp(22px,3.4vw,38px)] pb-[clamp(28px,3.6vw,40px)] pt-[clamp(24px,3.4vw,36px)]">
        {(tab === "Architecture" || tab === "Hard problems") && (
          <dl
            role="tabpanel"
            id={`${study.id}-panel-${tab === "Architecture" ? 0 : 1}`}
            aria-labelledby={`${study.id}-tab-${tab === "Architecture" ? 0 : 1}`}
            className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]"
          >
            {(tab === "Architecture" ? study.architecture : study.challenges).map(
              (detail, i) => (
                <div key={detail.term} className="contents">
                  <dt
                    className={`font-mono text-[11.5px] tracking-[0.04em] text-ink md:pr-5 ${
                      i === 0
                        ? "pt-0 md:border-t-0"
                        : "border-t border-rule pt-4 md:pt-4"
                    } pb-1 md:pb-4`}
                  >
                    {detail.term}
                  </dt>
                  <dd
                    className={`m-0 text-[15.5px] leading-relaxed text-ink-2 ${
                      i === 0 ? "pt-0 md:border-t-0" : "md:border-t md:border-rule"
                    } pb-4 md:pt-4`}
                  >
                    {detail.body}
                  </dd>
                </div>
              ),
            )}
          </dl>
        )}

        {tab === "Outcomes" && (
          <div
            role="tabpanel"
            id={`${study.id}-panel-2`}
            aria-labelledby={`${study.id}-tab-2`}
          >
            <div className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
              {study.outcomes.map((outcome) => (
                <div key={outcome.value} className="bg-paper px-5 py-5">
                  <span className="block font-display text-2xl font-semibold tracking-[-0.02em] text-verify">
                    {outcome.value}
                  </span>
                  <span className="mt-1.5 block text-[14.5px] leading-snug text-ink-2">
                    {outcome.label}
                  </span>
                  <span className="mt-2 block font-mono text-[10.5px] tracking-[0.03em] text-ink-3">
                    {outcome.proof}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-sm border border-dashed border-rule-strong px-5 py-4 text-[14.5px] text-ink-2">
              <b className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink">
                {study.outcomeNote.title}
              </b>
              {study.outcomeNote.body}
            </div>
          </div>
        )}

        {tab === "Stack" && (
          <div
            role="tabpanel"
            id={`${study.id}-panel-3`}
            aria-labelledby={`${study.id}-tab-3`}
            className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2"
          >
            {study.stack.map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink-3">
                  {group.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
