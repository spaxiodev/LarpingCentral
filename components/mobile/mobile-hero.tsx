"use client";

import { motion } from "framer-motion";
import { Car, MapPin, Search, Ship, Sparkles, Watch, Zap } from "lucide-react";
import { Home as HomeIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { CITIES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const QUICK_CATEGORIES = [
  { key: "villas", label: "Stays", icon: HomeIcon },
  { key: "exotic-cars", label: "Cars", icon: Car },
  { key: "watches", label: "Watches", icon: Watch },
  { key: "yachts", label: "Yachts", icon: Ship },
  { key: "jets", label: "Jets", icon: Zap },
] as const;

export function MobileHero() {
  const [city, setCity] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<string>("");

  const params = new URLSearchParams();
  if (city) params.set("city", city);
  if (activeCategory) params.set("category", activeCategory);
  const searchHref = `/discover${params.toString() ? `?${params}` : ""}`;

  return (
    <section className="relative px-4 pt-8 pb-6 md:hidden overflow-hidden">
      {/* Ambient gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(700px_420px_at_50%_-10%,rgba(215,195,154,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(500px_300px_at_80%_90%,rgba(15,59,51,0.22),transparent_65%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Logo pill */}
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[12px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)]">
            <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[13px] tracking-[0.10em] uppercase text-[color:var(--lx-text)]">
            Larping Central
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-[family-name:var(--font-display)] text-[32px] leading-[1.08] tracking-[-0.01em]">
          Where are you going?
        </h1>
        <p className="mt-2 text-sm text-[color:var(--lx-muted)] leading-relaxed">
          Luxury stays, cars, watches, yachts — book it all in one place.
        </p>

        {/* City selector */}
        <div className="mt-5 relative">
          <MapPin className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[color:var(--lx-gold)]" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={cn(
              "h-14 w-full appearance-none rounded-[20px] border pl-[48px] pr-4 text-[15px]",
              "bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.12)] text-[color:var(--lx-text)]",
              "outline-none focus:border-[rgba(215,195,154,0.40)] transition-colors",
              "shadow-[0_4px_24px_rgba(0,0,0,0.35)]",
            )}
          >
            <option value="">Choose a city…</option>
            {CITIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          {/* Dropdown arrow */}
          <svg
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--lx-faint)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Category pills */}
        <div className="mt-5">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--lx-faint)] mb-3">
            What do you want?
          </p>
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 snap-x snap-mandatory">
            {QUICK_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() =>
                    setActiveCategory(isActive ? "" : cat.key)
                  }
                  className={cn(
                    "flex-shrink-0 snap-start flex flex-col items-center gap-2 rounded-[18px] border px-4 py-3 transition-all min-w-[72px]",
                    isActive
                      ? "border-[rgba(215,195,154,0.45)] bg-[rgba(215,195,154,0.12)] text-[color:var(--lx-gold)]"
                      : "border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.04)] text-[color:var(--lx-muted)]",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[11px] font-medium whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search CTA */}
        <Link
          href={searchHref}
          className={cn(
            "mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-[20px]",
            "bg-[color:var(--lx-gold)] text-[#07070a] font-semibold text-[15px]",
            "shadow-[0_8px_32px_rgba(215,195,154,0.28)] active:opacity-90 transition-opacity",
          )}
        >
          <Search className="h-5 w-5" />
          Search Luxury Rentals
        </Link>
      </motion.div>
    </section>
  );
}
