"use client";

import { ArrowUpRight, LockKeyhole, Sparkles } from "lucide-react";
import * as React from "react";

import { MetricBlock } from "@/components/shared/metric-block";
import { PageHeader } from "@/components/shared/page-header";
import { Sparkline } from "@/components/shared/sparkline";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { ANALYTICS, LISTINGS, SUBSCRIPTION_PLANS, VENDORS, planByTier } from "@/lib/vendor-mock-data";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function pct(n: number) {
  return `${Math.round(n * 100)}%`;
}

export default function PartnerAnalyticsPage() {
  const vendor = VENDORS[0]!;
  const plan = planByTier(vendor.plan) ?? SUBSCRIPTION_PLANS[0]!;
  const a = ANALYTICS.find((x) => x.vendorId === vendor.id) ?? ANALYTICS[0]!;

  const premiumLocked = plan.analyticsAccess !== "premium";

  const topListingRows = a.topListings.map((t) => ({
    ...t,
    img: LISTINGS.find((l) => l.id === t.listingId)?.images[0],
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics"
        title="Elegant performance visibility."
        description="Premium, operator-first metrics — views, inquiries, bookings, conversion, and promoted results. Structured for future event tracking and attribution."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{plan.name} plan</Chip>
            <Chip>{a.rangeLabel}</Chip>
            {premiumLocked ? <Chip>Premium analytics locked</Chip> : <Chip tone="gold">Premium analytics</Chip>}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricBlock label="Views" value={a.totals.views.toLocaleString()} delta={{ label: "+8%", tone: "up" }} />
        <MetricBlock label="Inquiries" value={a.totals.inquiries.toLocaleString()} delta={{ label: "+14%", tone: "up" }} />
        <MetricBlock label="Bookings" value={a.totals.bookings.toLocaleString()} delta={{ label: "+9%", tone: "up" }} />
        <MetricBlock label="Conversion" value={pct(a.totals.conversionRate)} delta={{ label: "Stable", tone: "flat" }} />
        <MetricBlock
          label="Estimated revenue"
          value={money(a.totals.estimatedRevenue)}
          delta={{ label: "+11%", tone: "up" }}
        />
        <MetricBlock label="Avg response" value={`${Math.round(a.totals.avgResponseMinutes)}m`} delta={{ label: "Good", tone: "up" }} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Surface className="p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Trends
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
                Demand pacing over time.
              </div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Minimal, cinematic sparklines — readable at a glance.
              </div>
            </div>
            <Button href="/partner/billing" variant="metal" size="sm">
              Plan settings
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Views
                  </div>
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">{a.totals.views.toLocaleString()}</div>
                </div>
                <Sparkline values={a.series.views} />
              </div>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Inquiries
                  </div>
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">{a.totals.inquiries.toLocaleString()}</div>
                </div>
                <Sparkline values={a.series.inquiries} stroke="rgba(210,230,255,0.86)" fill="rgba(12,22,52,0.28)" />
              </div>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Bookings
                  </div>
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">{a.totals.bookings.toLocaleString()}</div>
                </div>
                <Sparkline values={a.series.bookings} stroke="rgba(210,255,244,0.86)" fill="rgba(15,59,51,0.22)" />
              </div>
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                Best converting listings
              </div>
              <div className="text-xs text-[color:var(--lx-muted)]">Conversion · Bookings</div>
            </div>
            <div className="mt-3 space-y-2">
              {topListingRows.map((t) => (
                <div key={t.listingId} className="rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm text-[color:var(--lx-text)]">{t.title}</div>
                      <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                        {t.views.toLocaleString()} views · {t.inquiries.toLocaleString()} inquiries
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge label={pct(t.conversionRate)} tone="gold" />
                      <StatusBadge label={`${t.bookings} bookings`} tone="emerald" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Surface>

        <div className="space-y-5">
          <Surface className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Cities
                </div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">Where demand is concentrated.</div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  City performance and placement are key levers for premium operators.
                </div>
              </div>
              <StatusBadge label="Snapshot" tone="blue" />
            </div>
            <div className="mt-5 space-y-2">
              {a.topCities.map((c) => (
                <div key={c.city} className="rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm text-[color:var(--lx-text)]">{c.city}</div>
                    <div className="text-xs text-[color:var(--lx-muted)]">
                      {c.views.toLocaleString()} views · {c.inquiries} inquiries · {c.bookings} bookings
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Surface>

          <Surface className="p-6 md:p-8">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
              </div>
              <div>
                <div className="text-sm text-[color:var(--lx-text)]">Promoted listing results</div>
                <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                  See uplift from featured placements and city page priority. This supports commission-only, subscription, or both.
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              {premiumLocked ? (
                <div className="flex items-start gap-3">
                  <LockKeyhole className="mt-0.5 h-4 w-4 text-[color:var(--lx-gold)]" />
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">Premium analytics required</div>
                    <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                      Upgrade to unlock spend, uplift, and placement attribution for promoted inventory.
                    </div>
                    <div className="mt-3">
                      <Button href="/partner/billing" variant="primary" size="sm">
                        Upgrade to Pro
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[color:var(--lx-muted)]">Spend</span>
                    <span className="text-[color:var(--lx-text)]">{money(a.promotedResults?.spend ?? 0)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[color:var(--lx-muted)]">Views uplift</span>
                    <span className="text-[color:var(--lx-text)]">{pct(a.promotedResults?.upliftViewsPct ?? 0)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[color:var(--lx-muted)]">Inquiries uplift</span>
                    <span className="text-[color:var(--lx-text)]">{pct(a.promotedResults?.upliftInquiriesPct ?? 0)}</span>
                  </div>
                </div>
              )}
            </div>
          </Surface>
        </div>
      </div>
    </div>
  );
}

