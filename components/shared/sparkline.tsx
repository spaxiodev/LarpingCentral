import { cn } from "@/lib/utils";

function clamp01(n: number) {
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export function Sparkline({
  values,
  className,
  stroke = "rgba(215,195,154,0.78)",
  fill = "rgba(215,195,154,0.10)",
}: {
  values: number[];
  className?: string;
  stroke?: string;
  fill?: string;
}) {
  const w = 140;
  const h = 38;

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = Math.max(1, max - min);

  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * (w - 2) + 1;
    const y = (1 - clamp01((v - min) / range)) * (h - 2) + 1;
    return { x, y };
  });

  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
  const fillD = `${d} L ${w - 1} ${h - 1} L 1 ${h - 1} Z`;

  return (
    <svg
      className={cn("h-[38px] w-[140px] overflow-visible", className)}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Trend"
    >
      <path d={fillD} fill={fill} />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

