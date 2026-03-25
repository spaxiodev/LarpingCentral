import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      )}
    >
      {eyebrow ? (
        <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.08]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

