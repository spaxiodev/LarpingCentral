import { notFound } from "next/navigation";

import { ImmersiveGallery } from "@/components/listing/immersive-gallery";
import { BookingInquiryForm } from "@/components/listing/booking-inquiry-form";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { packageBySlug, PACKAGES, LISTINGS } from "@/lib/mock-data";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default async function PackageDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = packageBySlug(slug);
  if (!pkg) return notFound();

  const cityListings = LISTINGS.filter((l) => l.city === pkg.city).slice(0, 6);
  const otherPackages = PACKAGES.filter((p) => p.slug !== pkg.slug && p.city === pkg.city).slice(0, 3);

  return (
    <div>
      <Container className="pt-10 md:pt-14">
        <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-start">
          <div>
            <div className="flex flex-wrap gap-2">
              <Chip tone="gold">Curated Package</Chip>
              <Chip>{pkg.city.replace("-", " ")}</Chip>
              {pkg.vibeTags.slice(0, 2).map((t) => (
                <Chip key={t}>{t.replace("-", " ")}</Chip>
              ))}
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-[1.02]">
              {pkg.title}
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)] max-w-2xl">
              {pkg.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-4">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Price estimate
                </div>
                <div className="mt-2 text-xl text-[color:var(--lx-text)]">
                  From {money(pkg.priceEstimate)}
                </div>
              </div>
              <div className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-4 md:col-span-2">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Mood
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {pkg.vibeTags.map((t) => (
                    <Chip key={t} tone="gold">
                      {t.replace("-", " ")}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7">
              <ImmersiveGallery images={pkg.images} title={pkg.title} />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
                <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  What’s included
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[color:var(--lx-muted)]">
                  {pkg.whatsIncluded.map((w) => (
                    <li key={w} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[rgba(215,195,154,0.55)]" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
                <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Sample itinerary
                </div>
                <div className="mt-4 grid gap-3">
                  {pkg.sampleItinerary.map((s) => (
                    <div
                      key={s.time}
                      className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] p-4"
                    >
                      <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                        {s.time}
                      </div>
                      <div className="mt-2 text-sm text-[color:var(--lx-text)]">
                        {s.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-[28px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
              <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Optional upgrades
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {pkg.optionalUpgrades.map((a) => (
                  <div
                    key={a.title}
                    className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] p-4"
                  >
                    <div className="text-sm text-[color:var(--lx-text)]">{a.title}</div>
                    <div className="mt-1 text-xs text-[color:var(--lx-faint)]">
                      {money(a.price)}
                    </div>
                    <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                      {a.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <SectionHeader
                eyebrow="Pairings"
                title={`Build around ${pkg.city.replace("-", " ")}.`}
                description="Add a few extra options from the same city — keep the aesthetic consistent."
              />
              <div className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
                {cityListings.map((l) => (
                  <a
                    key={l.id}
                    href={`/listing/${l.slug}`}
                    className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[280px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.images[0]} alt={l.title} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.12)] via-[rgba(0,0,0,0.24)] to-[rgba(0,0,0,0.72)]" />
                    <div className="relative z-[2] flex h-full flex-col justify-end p-5">
                      <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                        {l.category.replace("-", " ")}
                      </div>
                      <div className="mt-2 font-[family-name:var(--font-display)] text-xl leading-tight">
                        {l.title}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {otherPackages.length ? (
              <div className="mt-14">
                <SectionHeader
                  eyebrow="More packages"
                  title="Alternate itineraries."
                  description="Different pacing, same premium energy."
                />
                <div className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
                  {otherPackages.map((p) => (
                    <a
                      key={p.id}
                      href={`/package/${p.slug}`}
                      className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[280px]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.images[0]} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.12)] via-[rgba(0,0,0,0.24)] to-[rgba(0,0,0,0.72)]" />
                      <div className="relative z-[2] flex h-full flex-col justify-end p-5">
                        <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                          Curated package
                        </div>
                        <div className="mt-2 font-[family-name:var(--font-display)] text-xl leading-tight">
                          {p.title}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="md:sticky md:top-24">
            <BookingInquiryForm title={pkg.title} />
          </div>
        </div>
      </Container>
    </div>
  );
}

