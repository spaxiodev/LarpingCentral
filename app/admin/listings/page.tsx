"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Eye, ShieldCheck, Sparkles, XCircle } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Field, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { LISTINGS, VENDORS } from "@/lib/vendor-mock-data";
import { VENDOR_CATEGORY_LABEL, type Listing, type ListingStatus } from "@/lib/vendor-types";

type Filter = "all" | ListingStatus;

const segments: Array<{ key: Filter; label: string }> = [
  { key: "all", label: "All" },
  { key: "pending_review", label: "Pending" },
  { key: "active", label: "Active" },
  { key: "paused", label: "Paused" },
  { key: "draft", label: "Draft" },
  { key: "archived", label: "Archived" },
  { key: "rejected", label: "Rejected" },
];

function toneFor(status: ListingStatus): Parameters<typeof StatusBadge>[0]["tone"] {
  if (status === "active") return "emerald";
  if (status === "pending_review") return "blue";
  if (status === "paused") return "amber";
  if (status === "rejected") return "red";
  return "neutral";
}

function qualityScorePlaceholder(l: Listing) {
  const base = 62;
  const hasImages = l.images.length >= 3 ? 10 : 4;
  const hasPolicies = l.cancellationTerms ? 6 : 2;
  const hasNotes = l.insuranceNotes ? 6 : 2;
  return Math.min(96, base + hasImages + hasPolicies + hasNotes + (l.featuredRequested ? 4 : 0));
}

export default function AdminListingsReviewPage() {
  const [filter, setFilter] = React.useState<Filter>("pending_review");
  const [activeId, setActiveId] = React.useState(LISTINGS[0]?.id ?? "");
  const [notes, setNotes] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);

  const filtered = LISTINGS.filter((l) => (filter === "all" ? true : l.status === filter));
  const active = filtered.find((l) => l.id === activeId) ?? filtered[0] ?? LISTINGS[0];

  React.useEffect(() => {
    if (!filtered.some((x) => x.id === activeId) && filtered[0]?.id) setActiveId(filtered[0].id);
  }, [activeId, filtered]);

  function act(l: Listing, next: ListingStatus) {
    l.status = next;
    setToast(next === "active" ? "Listing published (mock)." : next === "rejected" ? "Listing rejected (mock)." : "Updated (mock).");
    setTimeout(() => setToast(null), 2500);
  }

  const pending = LISTINGS.filter((l) => l.status === "pending_review").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin · Listings"
        title="Review quality, legitimacy, and presentation."
        description="Moderate listings, apply a quality score placeholder, and manage featured placement. This workflow is designed for future validations and structured moderation."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{pending} pending</Chip>
            <Chip>{LISTINGS.filter((l) => l.featured).length} featured</Chip>
            <Chip>{LISTINGS.length} total</Chip>
          </div>
        }
      />

      <Surface className="p-5 md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SegmentedControl value={filter} onChange={setFilter} segments={segments} />
          <div className="text-xs text-[color:var(--lx-muted)]">
            Approvals confirm legitimate rental/service positioning and brand-safe copy.
          </div>
        </div>
      </Surface>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <Surface className="p-3 md:p-4">
          <div className="px-3 pt-3">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              All listings
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {filtered.length === 0 ? (
              <div className="px-3 pb-3 text-sm text-[color:var(--lx-muted)]">No listings in this filter.</div>
            ) : (
              filtered.map((l) => {
                const isActive = l.id === active?.id;
                const vendor = VENDORS.find((v) => v.id === l.vendorId);
                const score = qualityScorePlaceholder(l);
                const missing: string[] = [];
                if (l.images.length < 3) missing.push("Images");
                if (!l.cancellationTerms) missing.push("Cancellation");
                if (!l.insuranceNotes) missing.push("Requirements");
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActiveId(l.id)}
                    className={cn(
                      "w-full rounded-[18px] border px-4 py-3 text-left transition-[background,border] bg-white/5",
                      isActive
                        ? "border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)]"
                        : "border-white/10 hover:bg-white/7",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm text-[color:var(--lx-text)]">{l.title}</div>
                        <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                          {vendor?.businessName ?? "Vendor"} · {l.city} · {VENDOR_CATEGORY_LABEL[l.category]}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <StatusBadge label={l.status.replaceAll("_", " ")} tone={toneFor(l.status)} />
                        <StatusBadge label={`QS ${score}`} tone={score >= 85 ? "emerald" : score >= 72 ? "amber" : "red"} />
                      </div>
                    </div>
                    {missing.length ? (
                      <div className="mt-2 text-xs text-[rgba(255,232,200,0.92)]">
                        Missing: {missing.join(" · ")}
                      </div>
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </Surface>

        <Surface className="p-6 md:p-8">
          {active ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Listing preview
                  </div>
                  <div className="mt-2 truncate text-xl text-[color:var(--lx-text)]">{active.title}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                    <span>{active.city}</span>
                    <span className="opacity-50">·</span>
                    <span>{VENDOR_CATEGORY_LABEL[active.category]}</span>
                    <span className="opacity-50">·</span>
                    <span>Vendor: {VENDORS.find((v) => v.id === active.vendorId)?.businessName ?? active.vendorId}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {active.featured ? <StatusBadge label="Featured" tone="gold" /> : null}
                  {active.featuredRequested ? <StatusBadge label="Featured requested" tone="amber" /> : null}
                  <StatusBadge label={active.status.replaceAll("_", " ")} tone={toneFor(active.status)} />
                  <Button type="button" variant="primary" size="sm" onClick={() => act(active, "active")}>
                    <CheckCircle2 className="h-4 w-4" />
                    Publish
                  </Button>
                  <Button type="button" variant="metal" size="sm" onClick={() => act(active, "paused")}>
                    Pause
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => act(active, "rejected")}>
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-white/5">
                  {active.images[0] ? (
                    <Image src={active.images[0]} alt={active.title} fill className="object-cover opacity-90" />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(900px_240px_at_30%_-20%,rgba(215,195,154,0.22),transparent_55%)]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/0" />
                </div>
                <div className="space-y-3">
                  <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Quality score (placeholder)
                    </div>
                    <div className="mt-2 text-lg text-[color:var(--lx-text)]">{qualityScorePlaceholder(active)}/100</div>
                    <div className="mt-2 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                      Future: schema completeness, image quality checks, policy clarity, and legitimacy signals.
                    </div>
                  </div>
                  <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Featured placement
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant={active.featured ? "metal" : "primary"}
                        size="sm"
                        onClick={() => {
                          active.featured = true;
                          setToast("Featured enabled (mock).");
                          setTimeout(() => setToast(null), 2500);
                        }}
                      >
                        <Sparkles className="h-4 w-4" />
                        Feature
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          active.featured = false;
                          setToast("Featured removed (mock).");
                          setTimeout(() => setToast(null), 2500);
                        }}
                      >
                        Unfeature
                      </Button>
                    </div>
                    <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                      Featured inventory is curated. Consider conversion + brand safety.
                    </div>
                  </div>
                </div>
              </div>

              <Surface className="p-5 md:p-6" tone="glass">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[color:var(--lx-gold)]" />
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">Copy review</div>
                    <div className="mt-2 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                      {active.description}
                    </div>
                  </div>
                </div>
              </Surface>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Missing fields
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)] leading-relaxed">
                    {!active.cancellationTerms ? "Add cancellation terms. " : ""}
                    {!active.insuranceNotes ? "Add insurance/requirements notes. " : ""}
                    {active.images.length < 3 ? "Add at least 3 gallery images. " : ""}
                    {active.cancellationTerms && active.insuranceNotes && active.images.length >= 3
                      ? "No missing fields detected (placeholder checks)."
                      : ""}
                  </div>
                </Surface>
                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Moderation notes
                  </div>
                  <div className="mt-3">
                    <Field label="Internal notes" hint="Not visible to vendors">
                      <Textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Brand safety, legitimacy notes, quality suggestions…"
                      />
                    </Field>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button type="button" variant="metal" size="sm" onClick={() => setToast("Notes saved (mock).")}>
                      Save notes
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={() => {}}>
                      Message vendor (placeholder)
                    </Button>
                  </div>
                </Surface>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button href={`/listing/${active.slug}`} variant="metal" size="sm">
                  <Eye className="h-4 w-4" />
                  View public page
                </Button>
              </div>

              <AnimatePresence>
                {toast ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="rounded-[18px] border border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)] px-4 py-3 text-sm text-[color:var(--lx-text)]"
                  >
                    {toast}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-sm text-[color:var(--lx-muted)]">Select a listing to review.</div>
          )}
        </Surface>
      </div>
    </div>
  );
}

