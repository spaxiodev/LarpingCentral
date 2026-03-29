import { notFound } from "next/navigation";

import { ListingMosaic } from "@/components/listings/listing-mosaic";
import { Media } from "@/components/media/media";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { CATEGORIES, CITIES, LISTINGS, PACKAGES } from "@/lib/mock-data";

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = CITIES.find((c) => c.slug === slug);
  if (!city) return notFound();

  const cityListings = LISTINGS.filter((l) => l.city === city.slug);
  const featured = cityListings.filter((l) => l.featured).slice(0, 7);
  const creators = cityListings.filter((l) => l.category === "creators").slice(0, 6);
  const packages = PACKAGES.filter((p) => p.city === city.slug).slice(0, 6);

  const availableCategoryKeys = new Set(cityListings.map((l) => l.category));
  const availableCats = CATEGORIES.filter((c) => availableCategoryKeys.has(c.key) && c.key !== "packages");

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Media src={city.heroImage} alt={city.name} className="absolute inset-0" priority sizes="100vw" />
          <div className="absolute inset-0 bg-[radial-gradient(1000px_420px_at_22%_0%,rgba(215,195,154,0.18),transparent_62%)]" />
        </div>

        <Container className="relative pt-10 md:pt-14 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              City
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[0.98]">
              {city.name}
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)] max-w-2xl">
              {city.shortVibe} Explore listings, creators, and packages curated for premium visuals.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {city.vibeTags.map((t) => (
                <Chip key={t} tone="gold">
                  {t.replace("-", " ")}
                </Chip>
              ))}
              <Chip>{city.country}</Chip>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/discover?city=${city.slug}`} variant="primary" size="lg">
                Browse {city.name}
              </Button>
              <Button href="/concierge" variant="metal" size="lg">
                Book concierge
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="mt-12 md:mt-16">
        <SectionHeader
          eyebrow="Available categories"
          title="Choose your scene."
          description="Each option is selected for clean visuals, premium pacing, and creator-friendly logistics."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {availableCats.map((c) => (
            <Button
              key={c.key}
              href={`/discover?city=${city.slug}&category=${c.key}`}
              variant="metal"
              size="sm"
            >
              {c.label}
            </Button>
          ))}
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Featured experiences"
          title={`Top picks in ${city.name}.`}
          description="A selection designed to photograph beautifully — curated, cinematic, and ready to book."
        />
        <div className="mt-8">
          <ListingMosaic items={(featured.length ? featured : cityListings).slice(0, 7)} />
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Recommended packages"
          title="Ready-made itineraries."
          description="Bundles that align settings, timing, and creator support for premium visuals."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {packages.map((p) => (
            <a
              key={p.id}
              href={`/package/${p.slug}`}
              className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[360px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.images[0]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.12)] via-[rgba(0,0,0,0.24)] to-[rgba(0,0,0,0.72)]" />
              <div className="relative z-[2] flex h-full flex-col justify-end p-6">
                <div className="flex flex-wrap gap-2">
                  <Chip tone="gold">Curated</Chip>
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
              </div>
            </a>
          ))}
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Local creators"
          title="Photographers & videographers."
          description="Build a full scene with operators who understand premium pacing and clean frames."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {creators.map((c) => (
            <a
              key={c.id}
              href={`/listing/${c.slug}`}
              className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[320px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.images[0]} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.12)] via-[rgba(0,0,0,0.24)] to-[rgba(0,0,0,0.72)]" />
              <div className="relative z-[2] flex h-full flex-col justify-end p-6">
                <Chip tone="gold">Creator</Chip>
                <div className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight">
                  {c.title}
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  From {money(c.price)}{" "}
                  <span className="text-[color:var(--lx-faint)]">• package</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
}

