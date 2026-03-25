import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow ? (
          <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
            {eyebrow}
          </div>
        ) : null}
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.06]">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

