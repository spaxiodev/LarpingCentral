import { ArrowUpRight, Sparkles } from "lucide-react";

import { MetricBlock } from "@/components/shared/metric-block";
import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { ADMIN_ALERTS, ADMIN_MARKETPLACE_KPIS, LISTINGS, VENDOR_APPLICATIONS, VENDORS } from "@/lib/vendor-mock-data";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function AdminDashboardPage() {
  const k = ADMIN_MARKETPLACE_KPIS;
  const pendingApps = VENDOR_APPLICATIONS.filter((a) => ["submitted", "in_review", "needs_info"].includes(a.status));
  const pendingListings = LISTINGS.filter((l) => l.status === "pending_review");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Marketplace operations."
        description="Review applications, moderate listings, manage featured placement, and monitor marketplace KPIs — with premium pacing and clear controls."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{k.pendingApplications} pending applications</Chip>
            <Chip>{pendingListings.length} listings in review</Chip>
            <Chip>{k.featuredInventory} featured inventory</Chip>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricBlock label="Marketplace revenue (30d)" value={money(k.marketplaceRevenue30d)} delta={{ label: "+12%", tone: "up" }} />
        <MetricBlock label="Active vendors" value={String(k.activeVendors)} delta={{ label: "Stable", tone: "flat" }} />
        <MetricBlock label="Active listings" value={String(k.activeListings)} delta={{ label: "+4", tone: "up" }} />
        <MetricBlock label="Inquiry volume (30d)" value={String(k.inquiryVolume30d)} delta={{ label: "+9%", tone: "up" }} />
        <MetricBlock label="Featured inventory" value={String(k.featuredInventory)} delta={{ label: "Monitor", tone: "flat" }} />
        <MetricBlock label="Pending applications" value={String(k.pendingApplications)} delta={{ label: "Queue", tone: "flat" }} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1fr]">
        <Surface className="p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Review queue
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
                Applications and listing quality.
              </div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Curated approvals keep the platform centered on legitimate premium inventory and experiences.
              </div>
            </div>
            <div className="flex gap-2">
              <Button href="/admin/applications" variant="primary" size="sm">
                Review applications
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="/admin/listings" variant="metal" size="sm">
                Review listings
              </Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-[20px] border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                Pending applications
              </div>
              <div className="mt-2 text-lg text-[color:var(--lx-text)]">{pendingApps.length}</div>
              <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                Next: {pendingApps[0]?.businessName ?? "—"}
              </div>
            </div>
            <div className="rounded-[20px] border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                Listings awaiting review
              </div>
              <div className="mt-2 text-lg text-[color:var(--lx-text)]">{pendingListings.length}</div>
              <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                Next: {pendingListings[0]?.title ?? "—"}
              </div>
            </div>
          </div>
        </Surface>

        <Surface className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Alerts
              </div>
              <div className="mt-2 text-lg text-[color:var(--lx-text)]">Ops signals and follow-ups.</div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Monitoring featured inventory, queues, and marketplace health.
              </div>
            </div>
            <Button href="/admin/applications" variant="metal" size="sm">
              <Sparkles className="h-4 w-4" />
              Quick actions
            </Button>
          </div>

          <div className="mt-6 space-y-2">
            {ADMIN_ALERTS.map((a) => (
              <div key={a.id} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">{a.title}</div>
                    {a.description ? (
                      <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">{a.description}</div>
                    ) : null}
                  </div>
                  <StatusBadge
                    label={a.severity}
                    tone={a.severity === "critical" ? "red" : a.severity === "warning" ? "amber" : "blue"}
                  />
                </div>
                {a.href ? (
                  <div className="mt-3">
                    <Button href={a.href} variant="metal" size="sm">
                      Open
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Surface>
      </div>

      <Surface className="p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              Marketplace snapshot
            </div>
            <div className="mt-2 text-lg text-[color:var(--lx-text)]">City performance</div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
              Use this to guide city page priority and featured allocation.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{VENDORS.length} vendors</Chip>
            <Chip>{LISTINGS.length} listings</Chip>
          </div>
        </div>
        <div className="mt-5 space-y-2">
          {k.cityPerformance.map((c) => (
            <div key={c.city} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-[color:var(--lx-text)]">{c.city}</div>
                <div className="text-xs text-[color:var(--lx-muted)]">
                  {c.views.toLocaleString()} views · {c.inquiries} inquiries · {c.bookings} bookings
                </div>
              </div>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
}

