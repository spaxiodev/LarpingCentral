"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { FilterBar } from "@/components/discover/filter-bar";
import { ListingMosaic } from "@/components/listings/listing-mosaic";
import { Media } from "@/components/media/media";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PACKAGES, LISTINGS, CITIES } from "@/lib/mock-data";
import type { CategoryKey, CitySlug, OccasionTag, VibeTag } from "@/lib/types";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function DiscoverPage() {
  const sp = useSearchParams();

  const tab = sp.get("tab") ?? "listings";
  const city = sp.get("city") ?? "";
  const category = (sp.get("category") as CategoryKey | null) ?? "";
  const vibe = (sp.get("vibe") as VibeTag | null) ?? "";
  const occasion = (sp.get("occasion") as OccasionTag | null) ?? "";
  const sort = sp.get("sort") ?? "featured";

  const heroCity = city
    ? CITIES.find((c) => c.slug === (city as CitySlug))
    : undefined;

  const listings = useMemo(() => {
    const filtered = LISTINGS.filter((l) => {
      if (city && l.city !== city) return false;
      if (category && l.category !== category) return false;
      if (vibe && !l.vibeTags.includes(vibe as VibeTag)) return false;
      if (occasion && !l.occasionTags.includes(occasion as OccasionTag)) return false;
      return true;
    });

    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
    else filtered.sort((a, b) => Number(b.featured) - Number(a.featured));

    return filtered;
  }, [city, category, vibe, occasion, sort]);

  const packages = useMemo(() => {
    return PACKAGES.filter((p) => {
      if (city && p.city !== city) return false;
      if (vibe && !p.vibeTags.includes(vibe as VibeTag)) return false;
      if (occasion && !p.occasionTags.includes(occasion as OccasionTag)) return false;
      return true;
    });
  }, [city, vibe, occasion]);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_650px_at_22%_0%,rgba(215,195,154,0.18),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.12)] to-[rgba(0,0,0,0.72)]" />
        </div>

        <Container className="relative pt-10 md:pt-14 pb-10 md:pb-14">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Discover
              </div>
              <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-[1.03]">
                A marketplace curated like an editorial.
              </h1>
              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)] max-w-xl">
                Browse luxury rentals and creator-ready experiences by city, vibe,
                and occasion — designed for premium visuals and real bookings.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Chip tone="gold">Creator-ready</Chip>
                <Chip>Brand-safe</Chip>
                <Chip>Concierge support</Chip>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[210px]">
              <Media
                src={
                  heroCity?.heroImage ??
                  "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=2400&q=80"
                }
                alt={heroCity?.name ?? "Larping Central discover"}
                className="absolute inset-0"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="relative z-[2] p-6">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  {heroCity ? `Now browsing` : `Start with a city`}
                </div>
                <div className="mt-3 font-[family-name:var(--font-display)] text-2xl">
                  {heroCity ? heroCity.name : "Choose a destination"}
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)] max-w-sm">
                  {heroCity
                    ? heroCity.shortVibe
                    : "Miami, LA, Dubai, Montreal, Toronto, New York, Las Vegas."}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 md:mt-9">
            <FilterBar />
          </div>
        </Container>
      </section>

      <Container className="mt-12 md:mt-16">
        {tab === "packages" ? (
          <>
            <SectionHeader
              eyebrow="Curated packages"
              title="Scenes, bundled — built to film beautifully."
              description="Packages combine settings, vehicles, and creator support into cohesive timelines."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
              {packages.map((p) => (
                <Link
                  key={p.id}
                  href={`/package/${p.slug}`}
                  className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[420px]"
                >
                  <Media src={p.images[0]} alt={p.title} className="absolute inset-0" sizes="(max-width: 768px) 100vw, 33vw" />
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

            {packages.length === 0 ? (
              <div className="mt-10 rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-8 text-center">
                <div className="font-[family-name:var(--font-display)] text-2xl">
                  Nothing matching that scene — yet.
                </div>
                <p className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  Try a different city or vibe, or let concierge curate a shortlist.
                </p>
                <div className="mt-5 flex justify-center">
                  <Button href="/concierge" variant="primary">
                    Book concierge
                  </Button>
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <SectionHeader
              eyebrow="Marketplace"
              title="Listings with premium pacing and clean aesthetics."
              description="Tiles are mixed intentionally — wide, tall, and standard — like a magazine layout."
            />
            <div className="mt-8">
              <ListingMosaic items={listings.slice(0, 21)} />
            </div>

            {listings.length === 0 ? (
              <div className="mt-10 rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-8 text-center">
                <div className="font-[family-name:var(--font-display)] text-2xl">
                  No listings match that frame.
                </div>
                <p className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  Loosen a filter, or use concierge for a tailored shortlist.
                </p>
                <div className="mt-5 flex justify-center">
                  <Button href="/concierge" variant="primary">
                    Book concierge
                  </Button>
                </div>
              </div>
            ) : null}
          </>
        )}
      </Container>

      <Container className="mt-16 md:mt-24">
        <div className="lx-noise relative overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6 md:p-10">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_260px_at_30%_0%,rgba(215,195,154,0.16),transparent_60%)]" />
          <div className="relative grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Concierge
              </div>
              <div className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.05]">
                Prefer a tailored shortlist?
              </div>
              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
                Tell us your city, dates, vibe, and budget. We'll curate options
                designed to look premium on camera — and work smoothly in real life.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Button href="/concierge" variant="primary" size="lg" className="w-full md:w-auto">
                Book concierge
              </Button>
              <Button href="/about" variant="metal" size="lg" className="w-full md:w-auto">
                How Larping Central curates
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
