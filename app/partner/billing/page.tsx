"use client";

import { ArrowUpRight, BadgeCheck, CreditCard, FileText, ShieldCheck, Sparkles } from "lucide-react";
import * as React from "react";

import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { INVOICES, PAYOUTS, SUBSCRIPTION_PLANS, VENDORS, planByTier } from "@/lib/vendor-mock-data";
import type { SubscriptionPlan } from "@/lib/vendor-types";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function PlanCard({
  plan,
  currentTier,
}: {
  plan: SubscriptionPlan;
  currentTier: SubscriptionPlan["tier"];
}) {
  const active = plan.tier === currentTier;
  const recommended = currentTier === "starter" && plan.tier === "pro";
  return (
    <div
      className={cn(
        "rounded-[22px] border bg-white/5 p-6 shadow-[0_18px_44px_rgba(0,0,0,0.34)]",
        active ? "border-[rgba(215,195,154,0.32)] bg-[rgba(215,195,154,0.08)]" : "border-white/10",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">{plan.name}</div>
          <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
            {plan.monthlyPrice === 0 ? "Commission-based" : `${money(plan.monthlyPrice)}/mo`}
          </div>
          <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
            {plan.listingLimit} listings · {plan.placement.replaceAll("_", " ")} placement
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {active ? <StatusBadge label="Current" tone="gold" /> : null}
          {recommended ? <StatusBadge label="Recommended" tone="emerald" /> : null}
        </div>
      </div>

      <div className="mt-5 space-y-2 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[color:var(--lx-muted)]">Analytics</span>
          <span className="text-[color:var(--lx-text)]">{plan.analyticsAccess}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[color:var(--lx-muted)]">Featured credits</span>
          <span className="text-[color:var(--lx-text)]">{plan.featuredCredits}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[color:var(--lx-muted)]">Verified badge</span>
          <span className="text-[color:var(--lx-text)]">{plan.verifiedBadgeEligible ? "Eligible" : "Not included"}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[color:var(--lx-muted)]">Concierge priority</span>
          <span className="text-[color:var(--lx-text)]">{plan.conciergePriority ? "Included" : "—"}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[color:var(--lx-muted)]">Support</span>
          <span className="text-[color:var(--lx-text)]">{plan.supportLevel.replaceAll("_", " ")}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {active ? (
          <Button type="button" variant="metal" size="sm" onClick={() => {}}>
            Manage plan
          </Button>
        ) : (
          <Button type="button" variant="primary" size="sm" onClick={() => {}}>
            Upgrade
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        )}
        <Button type="button" variant="ghost" size="sm" onClick={() => {}}>
          Compare
        </Button>
      </div>
    </div>
  );
}

export default function PartnerBillingPage() {
  const vendor = VENDORS[0]!;
  const plan = planByTier(vendor.plan) ?? SUBSCRIPTION_PLANS[0]!;
  const invoices = INVOICES.filter((i) => i.vendorId === vendor.id);
  const payout = PAYOUTS.find((p) => p.vendorId === vendor.id)?.current;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Billing & plans"
        title="Commission clarity, premium upgrades."
        description="Support commission-only vendors, subscription vendors, and hybrid subscription + commission models — with transparent payouts and invoice history."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{plan.name}</Chip>
            <Chip>{Math.round(vendor.commissionRate * 100)}% commission</Chip>
            <Chip>{plan.monthlyPrice === 0 ? "No monthly fee" : `${money(plan.monthlyPrice)}/mo`}</Chip>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Surface className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Plans
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
                Choose your operating model.
              </div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Commission-only remains available. Upgrades unlock visibility, verified badge eligibility, premium analytics, and concierge lead priority.
              </div>
            </div>
            <Button type="button" variant="metal" size="sm" onClick={() => {}}>
              <Sparkles className="h-4 w-4" />
              Premium visibility
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SUBSCRIPTION_PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} currentTier={vendor.plan} />
            ))}
          </div>
        </Surface>

        <div className="space-y-5">
          <Surface className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                  Commission & payout logic
                </div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">Transparent economics.</div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  Per booking: subtotal → platform commission → vendor payout. Subscription fees and placement add-ons appear on invoices.
                </div>
              </div>
              <StatusBadge label={`${Math.round(vendor.commissionRate * 100)}%`} tone="gold" />
            </div>

            <div className="mt-5 space-y-2">
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-[color:var(--lx-text)]">Next payout</div>
                  <div className="text-sm text-[color:var(--lx-text)]">
                    {payout ? money(payout.nextPayoutAmount) : "—"}
                  </div>
                </div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  {payout
                    ? `Scheduled ${new Date(payout.nextPayoutDate).toLocaleDateString()} · ${payout.payoutMethodLabel}`
                    : "Payout method placeholder."}
                </div>
              </div>

              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                    <CreditCard className="h-4 w-4 text-[color:var(--lx-gold)]" />
                    Featured placement add-ons
                  </div>
                  <StatusBadge label="Optional" tone="neutral" />
                </div>
                <div className="mt-2 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                  Featured credits, city priority, and concierge lead routing can be purchased or included by plan — with curated review.
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" variant="primary" size="sm" onClick={() => {}}>
                Set payout method
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button type="button" variant="metal" size="sm" onClick={() => {}}>
                View payout history
              </Button>
            </div>
          </Surface>

          <Surface className="p-6 md:p-8">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                <BadgeCheck className="h-4 w-4 text-[color:var(--lx-gold)]" />
              </div>
              <div>
                <div className="text-sm text-[color:var(--lx-text)]">Verified badge (placeholder)</div>
                <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                  Verified badges are curated and tied to plan eligibility plus documentation review.
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button type="button" variant="metal" size="sm" onClick={() => {}}>
                    <ShieldCheck className="h-4 w-4" />
                    Request verification
                  </Button>
                </div>
              </div>
            </div>
          </Surface>
        </div>
      </div>

      <Surface className="p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              Invoices
            </div>
            <div className="mt-2 text-lg text-[color:var(--lx-text)]">History and line items.</div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
              Subscription charges, placement add-ons, and other services appear here.
            </div>
          </div>
          <Button type="button" variant="metal" size="sm" onClick={() => {}}>
            <FileText className="h-4 w-4" />
            Export (placeholder)
          </Button>
        </div>

        <div className="mt-5 space-y-2">
          {invoices.length === 0 ? (
            <div className="text-sm text-[color:var(--lx-muted)]">No invoices yet.</div>
          ) : (
            invoices.map((inv) => (
              <div key={inv.id} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">{inv.periodLabel}</div>
                    <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                      Issued {new Date(inv.issuedAt).toLocaleDateString()}
                      {inv.dueAt ? ` · Due ${new Date(inv.dueAt).toLocaleDateString()}` : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge label={inv.status} tone={inv.status === "paid" ? "emerald" : inv.status === "open" ? "amber" : "neutral"} />
                    <div className="text-sm text-[color:var(--lx-text)]">{money(inv.amount)}</div>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-xs text-[color:var(--lx-muted)]">
                  {inv.lineItems.map((li) => (
                    <div key={li.label} className="flex items-center justify-between gap-3">
                      <span>{li.label}</span>
                      <span>{money(li.amount)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button type="button" variant="primary" size="sm" onClick={() => {}}>
                    Pay invoice (mock)
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => {}}>
                    View PDF (placeholder)
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Surface>
    </div>
  );
}

