import type { Pipeline, StageTone } from "@/lib/project-types";

const BOX_H = 66;
const GAP = 28;
const TOTAL_W = 1120;

const tone: Record<StageTone, string> = {
  human: "fill-warm-soft stroke-warm-line",
  neutral: "fill-paper stroke-rule-strong",
  verify: "fill-signal-soft stroke-signal-line",
  out: "fill-verify-soft stroke-verify-line",
};

/**
 * The signature element: a hairline schematic of the system's real request
 * lifecycle, colour-coded by the same convention used in the architecture
 * documents — warm for human language, cool for machine-verified.
 * Geometry is computed from the stage count so adding a stage needs no maths.
 */
export default function PipelineStrip({ pipeline }: { pipeline: Pipeline }) {
  const n = pipeline.stages.length;
  const width = (TOTAL_W - GAP * (n - 1)) / n;

  return (
    <div className="overflow-x-auto border-t border-rule bg-surface px-[clamp(22px,3.4vw,38px)] pb-5 pt-6 [&+&]:border-t-0">
      <span className="mb-3.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-3">
        {pipeline.caption}
      </span>
      <svg
        viewBox={`0 0 ${TOTAL_W} 96`}
        className="block h-auto w-full min-w-[720px]"
        role="img"
        aria-label={`Pipeline: ${pipeline.stages.map((s) => s.label).join(", ")}`}
      >
        <g>
          {pipeline.stages.slice(0, -1).map((stage, i) => {
            const x1 = (width + GAP) * i + width;
            return (
              <g key={`conn-${stage.label}`}>
                <line
                  x1={x1}
                  y1={49}
                  x2={x1 + GAP}
                  y2={49}
                  className="stroke-rule-strong"
                  strokeWidth={1.4}
                />
                <line
                  x1={x1}
                  y1={49}
                  x2={x1 + GAP}
                  y2={49}
                  className="flow-line stroke-signal"
                  strokeWidth={1.4}
                />
              </g>
            );
          })}
        </g>
        <g>
          {pipeline.stages.map((stage, i) => {
            const x = (width + GAP) * i;
            const cx = x + width / 2;
            return (
              <g key={stage.label}>
                <rect
                  x={x}
                  y={16}
                  width={width}
                  height={BOX_H}
                  rx={2}
                  strokeWidth={1}
                  className={tone[stage.tone]}
                />
                <text
                  x={cx}
                  y={44}
                  textAnchor="middle"
                  className="fill-ink font-mono text-[12px] font-medium"
                >
                  {stage.label}
                </text>
                <text
                  x={cx}
                  y={61}
                  textAnchor="middle"
                  className="fill-ink-3 font-mono text-[10px]"
                >
                  {stage.sub}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
