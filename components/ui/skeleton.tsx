import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.04)]",
        "before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)]",
        "before:animate-[shimmer_1.2s_infinite]",
        className,
      )}
    />
  );
}

