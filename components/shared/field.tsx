import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-end justify-between gap-3">
        <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
          {label}
        </div>
        {hint ? <div className="text-xs text-[color:var(--lx-muted)]">{hint}</div> : null}
      </div>
      {children}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-11 w-full rounded-[14px] border border-white/10 bg-white/5 px-3 text-sm text-[color:var(--lx-text)] outline-none transition-[border,box-shadow] placeholder:text-white/35 focus:border-[rgba(215,195,154,0.35)] focus:shadow-[0_0_0_4px_rgba(215,195,154,0.12)]",
        props.className,
      )}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "min-h-28 w-full resize-y rounded-[16px] border border-white/10 bg-white/5 px-3 py-3 text-sm text-[color:var(--lx-text)] outline-none transition-[border,box-shadow] placeholder:text-white/35 focus:border-[rgba(215,195,154,0.35)] focus:shadow-[0_0_0_4px_rgba(215,195,154,0.12)]",
        props.className,
      )}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "h-11 w-full rounded-[14px] border border-white/10 bg-white/5 px-3 text-sm text-[color:var(--lx-text)] outline-none transition-[border,box-shadow] focus:border-[rgba(215,195,154,0.35)] focus:shadow-[0_0_0_4px_rgba(215,195,154,0.12)]",
        props.className,
      )}
    />
  );
}

