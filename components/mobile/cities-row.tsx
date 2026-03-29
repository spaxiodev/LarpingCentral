import Link from "next/link";

import { Media } from "@/components/media/media";
import { CITIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function MobileCitiesRow() {
  return (
    <section className="md:hidden mt-6 mb-2">
      <div className="px-4 flex items-center justify-between mb-3">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--lx-faint)]">
          Top cities
        </p>
        <Link
          href="/city/miami"
          className="text-[11px] text-[color:var(--lx-gold)] tracking-[0.06em]"
        >
          See all
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto scrollbar-none -mx-4 px-4 pb-2 snap-x snap-mandatory">
        {CITIES.map((city) => (
          <Link
            key={city.slug}
            href={`/city/${city.slug}`}
            className={cn(
              "group flex-shrink-0 snap-start relative overflow-hidden rounded-[18px]",
              "border border-[rgba(255,255,255,0.10)]",
              "w-[110px] h-[140px]",
              "shadow-[0_8px_28px_rgba(0,0,0,0.45)]",
            )}
          >
            <Media
              src={city.heroImage}
              alt={city.name}
              className="absolute inset-0"
              sizes="110px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.80)] via-[rgba(0,0,0,0.15)] to-transparent" />
            <div className="relative z-[2] flex h-full flex-col justify-end p-3">
              <span className="text-[13px] font-medium text-[color:var(--lx-text)] leading-tight">
                {city.name}
              </span>
              <span className="text-[10px] text-[color:var(--lx-faint)] mt-0.5">
                {city.country}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
