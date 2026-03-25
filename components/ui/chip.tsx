import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "gold";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs",
        tone === "gold"
          ? "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.08)] text-[color:var(--lx-gold)]"
          : "border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.04)] text-[color:var(--lx-muted)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

