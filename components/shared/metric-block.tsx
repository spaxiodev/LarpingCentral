import { cn } from "@/lib/utils";

export function MetricBlock({
  label,
  value,
  delta,
  hint,
  className,
}: {
  label: string;
  value: string;
  delta?: { label: string; tone?: "up" | "down" | "flat" };
  hint?: string;
  className?: string;
}) {
  const deltaTone =
    delta?.tone === "up"
      ? "text-[rgba(210,255,244,0.86)] border-[rgba(15,59,51,0.55)] bg-[rgba(15,59,51,0.20)]"
      : delta?.tone === "down"
        ? "text-[rgba(255,210,210,0.92)] border-[rgba(255,90,90,0.45)] bg-[rgba(255,90,90,0.10)]"
        : "text-[color:var(--lx-muted)] border-white/10 bg-white/5";

  return (
    <div
      className={cn(
        "rounded-[18px] border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-4 shadow-[0_18px_44px_rgba(0,0,0,0.34)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
            {label}
          </div>
          <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-none">
            {value}
          </div>
          {hint ? (
            <div className="mt-2 text-xs leading-relaxed text-[color:var(--lx-muted)]">{hint}</div>
          ) : null}
        </div>
        {delta ? (
          <div className={cn("shrink-0 rounded-full border px-2.5 py-1 text-xs", deltaTone)}>
            {delta.label}
          </div>
        ) : null}
      </div>
    </div>
  );
}

