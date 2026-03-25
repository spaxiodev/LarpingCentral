import Link from "next/link";

import { Media } from "@/components/media/media";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { PACKAGES } from "@/lib/mock-data";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function PackageSpotlight({ className }: { className?: string }) {
  const featured = PACKAGES.filter((p) => p.featured).slice(0, 3);

  return (
    <div className={cn("grid gap-4 md:grid-cols-3 md:gap-5", className)}>
      {featured.map((p, idx) => (
        <Link
          key={p.id}
          href={`/package/${p.slug}`}
          className={cn(
            "group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)]",
            "bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)]",
            idx === 0 ? "md:col-span-2 min-h-[420px]" : "min-h-[420px]",
          )}
        >
          <Media src={p.images[0]} alt={p.title} className="absolute inset-0" sizes="(max-width: 768px) 100vw, 50vw" />

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[radial-gradient(900px_260px_at_50%_-40%,rgba(215,195,154,0.22),transparent_60%)]" />

          <div className="relative z-[2] flex h-full flex-col justify-end p-6">
            <div className="flex flex-wrap gap-2">
              <Chip tone="gold">Curated</Chip>
              <Chip>{p.city.replace("-", " ")}</Chip>
              {p.vibeTags.slice(0, 2).map((t) => (
                <Chip key={t}>{t.replace("-", " ")}</Chip>
              ))}
            </div>
            <div className="mt-4 font-[family-name:var(--font-display)] text-2xl leading-tight">
              {p.title}
            </div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
              From {money(p.priceEstimate)}{" "}
              <span className="text-[color:var(--lx-faint)]">• estimate</span>
            </div>
            <div className="mt-3 text-sm leading-relaxed text-[color:var(--lx-muted)] line-clamp-2">
              {p.description}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

