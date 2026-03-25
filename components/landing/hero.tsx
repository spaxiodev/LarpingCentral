"use client";

import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CATEGORIES, CITIES } from "@/lib/mock-data";

export function LandingHero() {
  const [city, setCity] = React.useState<string>("miami");
  const [category, setCategory] = React.useState<string>("exotic-cars");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_20%_10%,rgba(215,195,154,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_620px_at_80%_14%,rgba(12,22,52,0.34),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_700px_at_55%_92%,rgba(15,59,51,0.28),transparent_62%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.08)] to-[rgba(0,0,0,0.72)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-10 md:px-6 md:pt-20 md:pb-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.04)] px-3 py-1 text-xs text-[color:var(--lx-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--lx-gold)] shadow-[0_0_18px_rgba(215,195,154,0.40)]" />
                Curated for standout moments — content, events, and brand visuals
              </div>

              <h1 className="mt-6 font-[family-name:var(--font-display)] text-[42px] leading-[0.98] tracking-[-0.01em] md:text-[66px]">
                Rent the extraordinary.
              </h1>
              <p className="mt-5 text-[15px] leading-relaxed md:text-[17px] text-[color:var(--lx-muted)]">
                Discover luxury vehicles, stays, accessories, and creator-ready experiences curated for premium content and unforgettable occasions.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button href="/discover" variant="primary" size="lg">
                  Explore Listings <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/concierge" variant="metal" size="lg">
                  Book Concierge
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <div className="lx-noise relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_240px_at_30%_0%,rgba(215,195,154,0.16),transparent_60%)]" />
                <div className="relative grid gap-3 p-4 md:grid-cols-[0.9fr_1.1fr_auto] md:items-center md:gap-4 md:p-5">
                  <div>
                    <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      City
                    </div>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={cn(
                        "mt-2 w-full rounded-[16px] border px-3 py-3 text-[15px]",
                        "bg-[rgba(0,0,0,0.25)] border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)]",
                        "outline-none focus:border-[rgba(215,195,154,0.35)]",
                      )}
                    >
                      {CITIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Category
                    </div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={cn(
                        "mt-2 w-full rounded-[16px] border px-3 py-3 text-[15px]",
                        "bg-[rgba(0,0,0,0.25)] border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)]",
                        "outline-none focus:border-[rgba(215,195,154,0.35)]",
                      )}
                    >
                      {CATEGORIES.filter((c) => c.key !== "packages").map((c) => (
                        <option key={c.key} value={c.key}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex md:justify-end">
                    <Link
                      href={`/discover?city=${encodeURIComponent(city)}&category=${encodeURIComponent(category)}`}
                      className={cn(
                        "inline-flex h-12 w-full md:w-auto items-center justify-center gap-2 rounded-[16px] border px-4 text-sm",
                        "bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.12)] text-[color:var(--lx-text)]",
                        "hover:bg-[rgba(255,255,255,0.09)] transition-colors",
                      )}
                    >
                      <Search className="h-4 w-4 text-[color:var(--lx-gold)]" />
                      Search
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[32px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_30px_90px_rgba(0,0,0,0.60)]">
              <div className="absolute inset-0 bg-[radial-gradient(800px_400px_at_60%_10%,rgba(215,195,154,0.18),transparent_60%)]" />
              <div className="relative px-6 py-7 md:px-8 md:py-9">
                <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-faint)]">
                  Today’s spotlight
                </div>
                <div className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight">
                  Cinematic packages that film beautifully.
                </div>
                <p className="mt-3 text-sm text-[color:var(--lx-muted)]">
                  Bundles built for creators and brands — streamlined planning,
                  premium pacing, and intentional scenes.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    { title: "CEO Editorial Package", note: "Penthouse + arrival + macro detail set" },
                    { title: "Night Drive Supercar Experience", note: "Reels-first capture plan + location timing" },
                    { title: "Penthouse + Photographer Bundle", note: "Minimal luxury set + editorial stills" },
                  ].map((x) => (
                    <div
                      key={x.title}
                      className="rounded-[18px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-4 py-3"
                    >
                      <div className="text-sm text-[color:var(--lx-text)]">{x.title}</div>
                      <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{x.note}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <Button href="/discover?tab=packages" variant="metal" size="md" className="w-full">
                    View packages <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[rgba(215,195,154,0.16)] blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

