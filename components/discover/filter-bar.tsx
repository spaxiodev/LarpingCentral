"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CATEGORIES, CITIES } from "@/lib/mock-data";
import type { CategoryKey, OccasionTag, VibeTag } from "@/lib/types";

const vibes: Array<{ key: VibeTag; label: string }> = [
  { key: "modern", label: "Modern" },
  { key: "executive", label: "Executive" },
  { key: "nightlife", label: "Nightlife" },
  { key: "coastal", label: "Coastal" },
  { key: "editorial", label: "Editorial" },
  { key: "minimalist-luxury", label: "Minimal luxury" },
];

const occasions: Array<{ key: OccasionTag; label: string }> = [
  { key: "content-shoot", label: "Content shoot" },
  { key: "proposal", label: "Proposal" },
  { key: "birthday", label: "Birthday" },
  { key: "weekend-escape", label: "Weekend escape" },
  { key: "brand-shoot", label: "Brand shoot" },
  { key: "music-video", label: "Music video" },
];

function setParams(
  params: ReadonlyURLSearchParams,
  patch: Record<string, string | null | undefined>,
) {
  const next = new URLSearchParams(params.toString());
  for (const [k, v] of Object.entries(patch)) {
    if (!v) next.delete(k);
    else next.set(k, v);
  }
  return next;
}

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const tab = sp.get("tab") ?? "listings";
  const city = sp.get("city") ?? "";
  const category = (sp.get("category") ?? "") as CategoryKey | "";
  const vibe = (sp.get("vibe") ?? "") as VibeTag | "";
  const occasion = (sp.get("occasion") ?? "") as OccasionTag | "";
  const sort = sp.get("sort") ?? "featured";

  const push = (patch: Record<string, string | null | undefined>) => {
    const next = setParams(sp, patch);
    router.push(`${pathname}?${next.toString()}`);
  };

  return (
    <div className="lx-noise relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_240px_at_30%_0%,rgba(215,195,154,0.14),transparent_62%)]" />

      <div className="relative flex flex-col gap-4 p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { k: "listings", label: "Listings" },
              { k: "packages", label: "Packages" },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => push({ tab: t.k })}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  tab === t.k
                    ? "border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                    : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-[color:var(--lx-faint)]">
            <SlidersHorizontal className="h-4 w-4" />
            Refine your scene
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-5 md:gap-4">
          <div className="md:col-span-2">
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              City
            </div>
            <select
              value={city}
              onChange={(e) => push({ city: e.target.value || null })}
              className={cn(
                "mt-2 w-full rounded-[16px] border px-3 py-3 text-[15px]",
                "bg-[rgba(0,0,0,0.22)] border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)]",
                "outline-none focus:border-[rgba(215,195,154,0.35)]",
              )}
            >
              <option value="">All cities</option>
              {CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Category
            </div>
            <select
              value={category}
              onChange={(e) => push({ category: e.target.value || null })}
              className={cn(
                "mt-2 w-full rounded-[16px] border px-3 py-3 text-[15px]",
                "bg-[rgba(0,0,0,0.22)] border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)]",
                "outline-none focus:border-[rgba(215,195,154,0.35)]",
              )}
            >
              <option value="">All categories</option>
              {CATEGORIES.filter((c) => c.key !== "packages").map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Sort
            </div>
            <select
              value={sort}
              onChange={(e) => push({ sort: e.target.value })}
              className={cn(
                "mt-2 w-full rounded-[16px] border px-3 py-3 text-[15px]",
                "bg-[rgba(0,0,0,0.22)] border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)]",
                "outline-none focus:border-[rgba(215,195,154,0.35)]",
              )}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low → high</option>
              <option value="price-desc">Price: high → low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Vibe
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => push({ vibe: null })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  vibe === ""
                    ? "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                    : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                )}
              >
                Any
              </motion.button>
              {vibes.map((v) => (
                <motion.button
                  key={v.key}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => push({ vibe: v.key })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs transition-colors",
                    vibe === v.key
                      ? "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                      : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                  )}
                >
                  {v.label}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Occasion
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => push({ occasion: null })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  occasion === ""
                    ? "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                    : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                )}
              >
                Any
              </motion.button>
              {occasions.map((o) => (
                <motion.button
                  key={o.key}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => push({ occasion: o.key })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs transition-colors",
                    occasion === o.key
                      ? "border-[rgba(215,195,154,0.35)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                      : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                  )}
                >
                  {o.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-xs text-[color:var(--lx-faint)]">
            <span>Tip:</span>
            <span>
              Use <span className="text-[color:var(--lx-gold)]">Packages</span>{" "}
              for ready-made scenes with creator support.
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              router.push(
                `${pathname}?${setParams(sp, {
                  city: null,
                  category: null,
                  vibe: null,
                  occasion: null,
                  sort: "featured",
                  tab,
                }).toString()}`,
              )
            }
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

