import { cn } from "@/lib/utils";

export function Surface({
  children,
  className,
  tone = "panel",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "panel" | "glass" | "solid";
}) {
  return (
    <div
      className={cn(
        "relative rounded-[20px]",
        tone === "panel"
          ? "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.10)] shadow-[0_24px_70px_rgba(0,0,0,0.42)]"
          : "",
        tone === "glass"
          ? "bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.04))] border border-[rgba(255,255,255,0.12)] backdrop-blur"
          : "",
        tone === "solid" ? "bg-black/60 border border-white/10" : "",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[20px] opacity-80"
        style={{
          background:
            "radial-gradient(900px 220px at 18% -10%, rgba(215,195,154,0.14), transparent 55%), radial-gradient(900px 220px at 82% -10%, rgba(12,22,52,0.20), transparent 55%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

