"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Media } from "@/components/media/media";
import { Chip } from "@/components/ui/chip";
import type { Listing } from "@/lib/types";
import { cn } from "@/lib/utils";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function MobileFeaturedScroll({
  listings,
  title = "Featured",
}: {
  listings: Listing[];
  title?: string;
}) {
  return (
    <section className="md:hidden mt-6">
      <div className="px-4 flex items-center justify-between mb-3">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--lx-faint)]">
          {title}
        </p>
        <Link
          href="/discover"
          className="text-[11px] text-[color:var(--lx-gold)] tracking-[0.06em]"
        >
          See all
        </Link>
      </div>

      {/* Horizontal scroll */}
      <div className="flex gap-3 overflow-x-auto scrollbar-none -mx-4 px-4 pb-2 snap-x snap-mandatory">
        {listings.map((listing) => (
          <Link
            key={listing.id}
            href={`/listing/${listing.slug}`}
            className={cn(
              "group flex-shrink-0 snap-start relative overflow-hidden rounded-[22px]",
              "border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)]",
              "shadow-[0_12px_40px_rgba(0,0,0,0.50)]",
              "w-[230px] h-[300px]",
            )}
          >
            <Media
              src={listing.images[0]}
              alt={listing.title}
              className="absolute inset-0"
              sizes="230px"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.80)] via-[rgba(0,0,0,0.20)] to-transparent" />

            <div className="relative z-[2] flex h-full flex-col justify-end p-4">
              {listing.featured && (
                <div className="mb-2">
                  <Chip tone="gold">Featured</Chip>
                </div>
              )}
              <div className="text-[11px] tracking-[0.16em] uppercase text-[color:var(--lx-faint)] mb-1">
                {listing.category.replace("-", " ")}
              </div>
              <div className="text-[14px] leading-snug text-[color:var(--lx-text)] line-clamp-2">
                {listing.title}
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[12px] text-[color:var(--lx-gold)]">
                  {money(listing.price)}
                  <span className="text-[color:var(--lx-faint)]">
                    {" "}/ {listing.pricingType}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[color:var(--lx-faint)] group-hover:text-[color:var(--lx-text)] transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
