import { ArrowUpRight, Bell, CheckCircle2, Clock, Sparkles } from "lucide-react";

import { MetricBlock } from "@/components/shared/metric-block";
import { PageHeader } from "@/components/shared/page-header";
import { Sparkline } from "@/components/shared/sparkline";
import { StatusBadge } from "@/components/shared/status-badge";
import { Surface } from "@/components/shared/surface";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import {
  ANALYTICS,
  INQUIRIES,
  LISTINGS,
  PAYOUTS,
  SUBSCRIPTION_PLANS,
  VENDORS,
  planByTier,
} from "@/lib/vendor-mock-data";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function pct(n: number) {
  return `${Math.round(n * 100)}%`;
}

export default function PartnerDashboardPage() {
  const vendor = VENDORS[0]!;
  const plan = planByTier(vendor.plan) ?? SUBSCRIPTION_PLANS[0]!;
  const listings = LISTINGS.filter((l) => l.vendorId === vendor.id);
  const inquiries = INQUIRIES.filter((i) => i.vendorId === vendor.id).slice(0, 4);
  const analytics = ANALYTICS.find((a) => a.vendorId === vendor.id) ?? ANALYTICS[0]!;
  const payout = PAYOUTS.find((p) => p.vendorId === vendor.id)?.current;

  const pending = listings.filter((l) => l.status === "pending_review").length;
  const paused = listings.filter((l) => l.status === "paused").length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Vendor overview"
        title="Operations at a glance."
        description="A premium control surface for listings, inquiry handling, availability, and visibility — designed for legitimate luxury providers."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{plan.name} plan</Chip>
            <Chip>{Math.round(vendor.commissionRate * 100)}% commission</Chip>
            {vendor.verified ? <Chip tone="gold">Verified</Chip> : <Chip>Verification pending</Chip>}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricBlock
          label="Active listings"
          value={`${listings.filter((l) => l.status === "active").length}`}
          delta={{ label: pending ? `${pending} pending` : "All live", tone: pending ? "flat" : "up" }}
          hint="Quality + legitimacy review keeps the marketplace clean."
        />
        <MetricBlock
          label="Inquiries (30d)"
          value={`${analytics.totals.inquiries}`}
          delta={{ label: "+14%", tone: "up" }}
          hint="New inbound leads across listings and packages."
        />
        <MetricBlock
          label="Confirmed bookings"
          value={`${analytics.totals.bookings}`}
          delta={{ label: "+9%", tone: "up" }}
          hint="Bookings that moved to confirmed in the selected range."
        />
        <MetricBlock
          label="Estimated revenue"
          value={money(analytics.totals.estimatedRevenue)}
          delta={{ label: "+11%", tone: "up" }}
          hint="Based on confirmed bookings + average order value."
        />
        <MetricBlock
          label="Conversion rate"
          value={pct(analytics.totals.conversionRate)}
          delta={{ label: "Stable", tone: "flat" }}
          hint="Bookings ÷ inquiries — optimized by response pacing."
        />
        <MetricBlock
          label="Avg response time"
          value={`${Math.round(analytics.totals.avgResponseMinutes)}m`}
          delta={{ label: "Top quartile", tone: "up" }}
          hint="Fast, thoughtful responses raise booking confidence."
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Surface className="p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Performance snapshot
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
                Demand trends and high-intent activity.
              </div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                {analytics.rangeLabel}. Premium analytics unlocks deeper attribution and placement insights.
              </div>
            </div>
            <Button href="/partner/analytics" variant="metal" size="sm">
              Open analytics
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
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">{analytics.totals.views.toLocaleString()}</div>
                </div>
                <Sparkline values={analytics.series.views} />
              </div>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Inquiries
                  </div>
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">
                    {analytics.totals.inquiries.toLocaleString()}
                  </div>
                </div>
                <Sparkline
                  values={analytics.series.inquiries}
                  stroke="rgba(210,230,255,0.86)"
                  fill="rgba(12,22,52,0.28)"
                />
              </div>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Bookings
                  </div>
                  <div className="mt-1 text-lg text-[color:var(--lx-text)]">
                    {analytics.totals.bookings.toLocaleString()}
                  </div>
                </div>
                <Sparkline
                  values={analytics.series.bookings}
                  stroke="rgba(210,255,244,0.86)"
                  fill="rgba(15,59,51,0.22)"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                Top listings
              </div>
              <div className="text-xs text-[color:var(--lx-muted)]">Views · Inquiries · Bookings</div>
            </div>
            <div className="mt-3 space-y-2">
              {analytics.topListings.map((t) => (
                <div
                  key={t.listingId}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm text-[color:var(--lx-text)]">{t.title}</div>
                    <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                      Conversion {pct(t.conversionRate)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[color:var(--lx-muted)]">
                    <span>{t.views.toLocaleString()}</span>
                    <span className="opacity-50">·</span>
                    <span>{t.inquiries.toLocaleString()}</span>
                    <span className="opacity-50">·</span>
                    <span className="text-[color:var(--lx-text)]">{t.bookings.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Surface>

        <div className="space-y-5">
          <Surface className="p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Plan & visibility
                </div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">
                  {plan.name} · {plan.listingLimit} listing slots
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  Featured credits: {plan.featuredCredits} · Analytics: {plan.analyticsAccess}
                </div>
              </div>
              <Button href="/partner/billing" variant="primary" size="sm">
                Upgrade
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-[16px] border border-white/10 bg-white/5 px-3 py-3">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Placement
                </div>
                <div className="mt-1 text-sm text-[color:var(--lx-text)]">{plan.placement.replaceAll("_", " ")}</div>
              </div>
              <div className="rounded-[16px] border border-white/10 bg-white/5 px-3 py-3">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Support
                </div>
                <div className="mt-1 text-sm text-[color:var(--lx-text)]">{plan.supportLevel.replaceAll("_", " ")}</div>
              </div>
            </div>
          </Surface>

          <Surface className="p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Payout summary
                </div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">
                  Next payout: {payout ? money(payout.nextPayoutAmount) : "—"}
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  {payout ? `Scheduled ${new Date(payout.nextPayoutDate).toLocaleDateString()}` : "Payout data pending."}
                </div>
              </div>
              <StatusBadge label={`${Math.round(vendor.commissionRate * 100)}% commission`} tone="gold" />
            </div>
            <div className="mt-5 rounded-[18px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-[color:var(--lx-muted)]">
              Subtotal → commission → payout is surfaced per booking. This keeps vendor economics transparent across
              commission-only and subscription tiers.
            </div>
            <div className="mt-4">
              <Button href="/partner/billing" variant="metal" size="sm">
                Billing & payouts
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </Surface>

          <Surface className="p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Alerts & tasks
                </div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">Keep ops clean and responsive.</div>
              </div>
              <Bell className="h-4 w-4 text-[color:var(--lx-muted)]" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                  <CheckCircle2 className="h-4 w-4 text-[color:var(--lx-gold)]" />
                  Unread inquiries
                </div>
                <StatusBadge label="3 new" tone="amber" />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                  <Clock className="h-4 w-4 text-[color:var(--lx-gold)]" />
                  Listings awaiting approval
                </div>
                <StatusBadge label={pending ? `${pending} pending` : "0"} tone={pending ? "blue" : "neutral"} />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                  <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
                  Visibility upgrade
                </div>
                <StatusBadge label={vendor.plan === "starter" ? "Recommended" : "Optional"} tone="gold" />
              </div>
              {paused ? (
                <div className="flex items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                  <div className="text-sm text-[color:var(--lx-text)]">Paused listings</div>
                  <StatusBadge label={`${paused}`} tone="neutral" />
                </div>
              ) : null}
            </div>
            <div className="mt-4 flex gap-2">
              <Button href="/partner/inquiries" variant="primary" size="sm">
                Open inquiries
              </Button>
              <Button href="/partner/listings" variant="metal" size="sm">
                Manage listings
              </Button>
            </div>
          </Surface>
        </div>
      </div>

      <Surface className="p-6 md:p-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              Recent inquiries
            </div>
            <div className="mt-2 text-lg text-[color:var(--lx-text)]">Respond with premium pacing.</div>
          </div>
          <Button href="/partner/inquiries" variant="metal" size="sm">
            View all
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {inquiries.map((inq) => (
            <div key={inq.id} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm text-[color:var(--lx-text)]">{inq.customerName}</div>
                  <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                    {inq.city} · {new Date(inq.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <StatusBadge
                  label={inq.status.replaceAll("_", " ")}
                  tone={inq.status === "new" ? "amber" : inq.status === "confirmed" ? "emerald" : "neutral"}
                />
              </div>
              <div className="mt-3 text-sm leading-relaxed text-[color:var(--lx-muted)] line-clamp-3">
                {inq.message}
              </div>
              <div className="mt-4 flex gap-2">
                <Button href="/partner/inquiries" variant="primary" size="sm">
                  Reply
                </Button>
                <Button href="/partner/inquiries" variant="ghost" size="sm">
                  View thread
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
}

