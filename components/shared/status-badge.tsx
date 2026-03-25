import { cn } from "@/lib/utils";

type Tone = "neutral" | "gold" | "emerald" | "blue" | "red" | "amber";

export function StatusBadge({
  label,
  tone = "neutral",
  className,
}: {
  label: string;
  tone?: Tone;
  className?: string;
}) {
  const map: Record<Tone, string> = {
    neutral: "border-white/12 bg-white/5 text-[color:var(--lx-muted)]",
    gold: "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-gold)]",
    emerald:
      "border-[rgba(15,59,51,0.60)] bg-[rgba(15,59,51,0.26)] text-[rgba(210,255,244,0.86)]",
    blue: "border-[rgba(12,22,52,0.60)] bg-[rgba(12,22,52,0.35)] text-[rgba(210,230,255,0.86)]",
    red: "border-[rgba(255,90,90,0.45)] bg-[rgba(255,90,90,0.10)] text-[rgba(255,210,210,0.92)]",
    amber:
      "border-[rgba(255,200,90,0.42)] bg-[rgba(255,200,90,0.10)] text-[rgba(255,232,200,0.92)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] tracking-[0.14em] uppercase",
        map[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}

