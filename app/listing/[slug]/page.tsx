import { notFound } from "next/navigation";

import { BookingInquiryForm } from "@/components/listing/booking-inquiry-form";
import { ImmersiveGallery } from "@/components/listing/immersive-gallery";
import { SimilarRow } from "@/components/listing/similar-row";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { LISTINGS, listingBySlug, PACKAGES } from "@/lib/mock-data";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ slug: l.slug }));
}

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default async function ListingDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = listingBySlug(slug);
  if (!listing) return notFound();

  const similar = LISTINGS.filter(
    (l) => l.slug !== listing.slug && (l.city === listing.city || l.category === listing.category),
  ).slice(0, 8);

  const upsells = PACKAGES.filter((p) => p.city === listing.city).slice(0, 3);

  return (
    <div>
      <Container className="pt-10 md:pt-14">
        <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-start">
          <div>
            <div className="flex flex-wrap gap-2">
              {listing.featured ? <Chip tone="gold">Featured</Chip> : null}
              <Chip>{listing.city.replace("-", " ")}</Chip>
              <Chip>{listing.category.replace("-", " ")}</Chip>
              {listing.vibeTags.slice(0, 2).map((t) => (
                <Chip key={t}>{t.replace("-", " ")}</Chip>
              ))}
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-[1.02]">
              {listing.title}
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)] max-w-2xl">
              {listing.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-4">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Price
                </div>
                <div className="mt-2 text-xl text-[color:var(--lx-text)]">
                  {money(listing.price)}{" "}
                  <span className="text-sm text-[color:var(--lx-faint)]">
                    / {listing.pricingType}
                  </span>
                </div>
              </div>
              <div className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-4">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Rating
                </div>
                <div className="mt-2 text-xl text-[color:var(--lx-text)]">
                  {listing.rating.toFixed(1)}{" "}
                  <span className="text-sm text-[color:var(--lx-faint)]">
                    • {listing.reviewCount} reviews
                  </span>
                </div>
              </div>
              <div className="rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-4">
                <div className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Provider
                </div>
                <div className="mt-2 text-xl text-[color:var(--lx-text)]">
                  {listing.providerName}
                </div>
              </div>
            </div>

            <div className="mt-7">
              <ImmersiveGallery images={listing.images} title={listing.title} />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
                <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Specifications
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[color:var(--lx-muted)]">
                  {listing.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[rgba(215,195,154,0.55)]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
                <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Best for
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {listing.bestFor.map((t) => (
                    <Chip key={t} tone="gold">
                      {t.replace("-", " ")}
                    </Chip>
                  ))}
                </div>
                <div className="mt-6 text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Content-friendly notes
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                  This listing is positioned for real rentals and real experiences. We
                  encourage brand-safe, truthful content — focused on aesthetics,
                  scenes, and special moments.
                </p>
              </div>
            </div>

            <div className="mt-12 rounded-[28px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6">
              <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Add-ons
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {listing.addOns.map((a) => (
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

            {upsells.length ? (
              <div className="mt-14">
                <SectionHeader
                  eyebrow="Optional packages"
                  title="Want a complete scene?"
                  description="Upgrade to a curated package in the same city — built to film beautifully."
                />
                <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
                  {upsells.map((p) => (
                    <a
                      key={p.id}
                      href={`/package/${p.slug}`}
                      className="group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_26px_80px_rgba(0,0,0,0.55)] min-h-[320px]"
                    >
                      <div className="absolute inset-0">
                        {/* simple image */}
                        <div className="absolute inset-0">
                          <div className="absolute inset-0 opacity-80">
                            {/* Use next/image via Media */}
                          </div>
                        </div>
                      </div>
                      <div className="absolute inset-0">
                        {/* Media */}
                      </div>
                      {/* inline Media to avoid extra component import */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.12)] via-[rgba(0,0,0,0.24)] to-[rgba(0,0,0,0.72)]" />
                      <div className="relative z-[2] flex h-full flex-col justify-end p-6">
                        <div className="flex flex-wrap gap-2">
                          <Chip tone="gold">Curated</Chip>
                          {p.vibeTags.slice(0, 2).map((t) => (
                            <Chip key={t}>{t.replace("-", " ")}</Chip>
                          ))}
                        </div>
                        <div className="mt-4 font-[family-name:var(--font-display)] text-xl leading-tight">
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
              </div>
            ) : null}

            {similar.length ? (
              <div className="mt-14">
                <SectionHeader
                  eyebrow="Similar listings"
                  title="More options with the same energy."
                  description="Same city or category — curated to keep the aesthetic consistent."
                />
                <div className="mt-7">
                  <SimilarRow items={similar} />
                </div>
              </div>
            ) : null}
          </div>

          <div className="md:sticky md:top-24">
            <BookingInquiryForm title={listing.title} />
          </div>
        </div>
      </Container>
    </div>
  );
}

