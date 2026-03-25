import Link from "next/link";

import { Media } from "@/components/media/media";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { Listing } from "@/lib/types";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SimilarRow({ items }: { items: Listing[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((l) => (
        <Link
          key={l.id}
          href={`/listing/${l.slug}`}
          className={cn(
            "group relative shrink-0 overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.10)]",
            "bg-[rgba(255,255,255,0.03)] shadow-[0_22px_70px_rgba(0,0,0,0.55)]",
            "w-[320px] md:w-[420px] min-h-[260px]",
          )}
        >
          <Media src={l.images[0]} alt={l.title} className="absolute inset-0" sizes="420px" />
          <div className="relative z-[2] flex h-full flex-col justify-end p-5">
            <div className="flex flex-wrap gap-2">
              {l.featured ? <Chip tone="gold">Featured</Chip> : null}
              <Chip>{l.city.replace("-", " ")}</Chip>
            </div>
            <div className="mt-3 font-[family-name:var(--font-display)] text-xl leading-tight">
              {l.title}
            </div>
            <div className="mt-1 text-sm text-[color:var(--lx-muted)]">
              {money(l.price)}{" "}
              <span className="text-[color:var(--lx-faint)]">/ {l.pricingType}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

