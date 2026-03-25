"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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

export function ListingTile({
  listing,
  size = "md",
  className,
}: {
  listing: Listing;
  size?: "sm" | "md" | "lg" | "tall" | "wide";
  className?: string;
}) {
  const dims =
    size === "lg"
      ? "min-h-[520px]"
      : size === "tall"
        ? "min-h-[560px]"
        : size === "wide"
          ? "min-h-[340px]"
          : size === "sm"
            ? "min-h-[280px]"
            : "min-h-[360px]";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={cn(
        "group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)]",
        "shadow-[0_26px_70px_rgba(0,0,0,0.55)]",
        dims,
        className,
      )}
    >
      <Link href={`/listing/${listing.slug}`} className="absolute inset-0 z-[2]">
        <span className="sr-only">{listing.title}</span>
      </Link>

      <Media
        src={listing.images[0]}
        alt={listing.title}
        className="absolute inset-0"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[radial-gradient(900px_260px_at_50%_-40%,rgba(215,195,154,0.22),transparent_60%)]" />

      <div className="relative z-[3] flex h-full flex-col justify-end p-5 md:p-6">
        <div className="flex flex-wrap gap-2">
          {listing.featured ? <Chip tone="gold">Featured</Chip> : null}
          <Chip>{listing.city.replace("-", " ")}</Chip>
          {listing.vibeTags.slice(0, 2).map((t) => (
            <Chip key={t}>{t.replace("-", " ")}</Chip>
          ))}
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              {listing.category.replace("-", " ")}
            </div>
            <div className="mt-2 text-lg md:text-xl leading-snug text-[color:var(--lx-text)]">
              {listing.title}
            </div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
              {money(listing.price)}{" "}
              <span className="text-[color:var(--lx-faint)]">/ {listing.pricingType}</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-center h-10 w-10 rounded-[14px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.25)] backdrop-blur-md">
            <ArrowUpRight className="h-5 w-5 text-[color:var(--lx-text)] opacity-85 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

