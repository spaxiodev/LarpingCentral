"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageSquare, Search, Star, XCircle } from "lucide-react";
import * as React from "react";

import { Field, Input, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { INQUIRIES, LISTINGS, PACKAGES } from "@/lib/vendor-mock-data";
import type { Inquiry, InquiryStatus } from "@/lib/vendor-types";

type FilterKey = "all" | "new" | "replied" | "confirmed" | "declined" | "high_value";

const filterSegments: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "replied", label: "Replied" },
  { key: "confirmed", label: "Confirmed" },
  { key: "declined", label: "Declined" },
  { key: "high_value", label: "High value" },
];

function toneForStatus(s: InquiryStatus): Parameters<typeof StatusBadge>[0]["tone"] {
  if (s === "new") return "amber";
  if (s === "confirmed") return "emerald";
  if (s === "declined") return "red";
  if (s === "high_value") return "gold";
  if (s === "follow_up") return "blue";
  return "neutral";
}

function linkedTitle(i: Inquiry) {
  if (i.listingId) return LISTINGS.find((l) => l.id === i.listingId)?.title ?? "Listing";
  if (i.packageId) return PACKAGES.find((p) => p.id === i.packageId)?.title ?? "Package";
  return "Inquiry";
}

export default function PartnerInquiriesPage() {
  const vendorId = "vendor-noir-drive";
  const all = React.useMemo(() => INQUIRIES.filter((x) => x.vendorId === vendorId), []);

  const [filter, setFilter] = React.useState<FilterKey>("new");
  const [q, setQ] = React.useState("");
  const [activeId, setActiveId] = React.useState(all[0]?.id ?? "");
  const [composer, setComposer] = React.useState("");
  const [note, setNote] = React.useState("");

  const filtered = all.filter((i) => {
    if (filter !== "all" && i.status !== filter) return false;
    if (!q.trim()) return true;
    const hay = `${i.customerName} ${i.customerEmail} ${i.city} ${i.message} ${linkedTitle(i)}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });

  const active = filtered.find((x) => x.id === activeId) ?? filtered[0] ?? all[0];

  React.useEffect(() => {
    if (!filtered.some((x) => x.id === activeId) && filtered[0]?.id) setActiveId(filtered[0].id);
  }, [activeId, filtered]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Inquiries"
        title="A luxury CRM inbox."
        description="Filters, threaded messages, internal notes, and fast status controls — designed for premium operators and brand-safe bookings."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{all.length} total</Chip>
            <Chip>{all.filter((i) => i.status === "new").length} new</Chip>
            <Chip>{all.filter((i) => i.status === "high_value").length} high value</Chip>
          </div>
        }
      />

      <Surface className="p-5 md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SegmentedControl value={filter} onChange={setFilter} segments={filterSegments} />
          <div className="relative w-full md:w-[380px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, city, listing, message…"
              className="h-11 w-full rounded-[14px] border border-white/10 bg-white/5 pl-10 pr-3 text-sm text-[color:var(--lx-text)] outline-none placeholder:text-white/35 focus:border-[rgba(215,195,154,0.35)]"
            />
          </div>
        </div>
      </Surface>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <Surface className="p-3 md:p-4">
          <div className="px-3 pt-3">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Inquiry list
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {filtered.length === 0 ? (
              <div className="px-3 pb-3 text-sm text-[color:var(--lx-muted)]">No inquiries in this filter.</div>
            ) : (
              filtered.map((i) => {
                const activeRow = i.id === active?.id;
                return (
                  <button
                    key={i.id}
                    type="button"
                    onClick={() => setActiveId(i.id)}
                    className={cn(
                      "w-full rounded-[18px] border px-4 py-3 text-left transition-[background,border] bg-white/5",
                      activeRow
                        ? "border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)]"
                        : "border-white/10 hover:bg-white/7",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm text-[color:var(--lx-text)]">{i.customerName}</div>
                        <div className="mt-1 truncate text-xs text-[color:var(--lx-muted)]">
                          {linkedTitle(i)}
                        </div>
                      </div>
                      <StatusBadge label={i.status.replaceAll("_", " ")} tone={toneForStatus(i.status)} />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                      <span>{i.city}</span>
                      <span className="opacity-50">·</span>
                      <span>{new Date(i.createdAt).toLocaleDateString()}</span>
                      {typeof i.budget === "number" ? (
                        <>
                          <span className="opacity-50">·</span>
                          <span>${i.budget.toLocaleString()} budget</span>
                        </>
                      ) : null}
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-[color:var(--lx-muted)] line-clamp-2">
                      {i.message}
                    </div>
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
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Inquiry detail
                  </div>
                  <div className="mt-2 text-xl text-[color:var(--lx-text)]">{active.customerName}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {active.customerEmail}
                    </span>
                    <span className="opacity-50">·</span>
                    <span>{active.city}</span>
                    <span className="opacity-50">·</span>
                    <span>
                      {new Date(active.dates.start).toLocaleDateString()} —{" "}
                      {new Date(active.dates.end).toLocaleDateString()}
                      {active.dates.flexible ? " (flexible)" : ""}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge label={active.status.replaceAll("_", " ")} tone={toneForStatus(active.status)} />
                  <Button
                    type="button"
                    variant="metal"
                    size="sm"
                    onClick={() => {
                      // mock: bump to follow_up
                      active.status = "follow_up";
                    }}
                  >
                    Follow-up
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      active.status = "confirmed";
                    }}
                  >
                    Confirmed
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      active.status = "declined";
                    }}
                  >
                    <XCircle className="h-4 w-4" />
                    Decline
                  </Button>
                </div>
              </div>

              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Linked listing / package
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">{linkedTitle(active)}</div>
                <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                  Purpose: {active.purpose.replaceAll("_", " ")}{" "}
                  {typeof active.budget === "number" ? `· Budget: $${active.budget.toLocaleString()}` : ""}
                </div>
              </div>

              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Message thread
                  </div>
                  {active.status === "high_value" ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[color:var(--lx-gold)]">
                      <Star className="h-4 w-4" />
                      High value
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 space-y-3">
                  {active.thread.map((m) => {
                    const vendor = m.author === "vendor";
                    return (
                      <div
                        key={m.id}
                        className={cn(
                          "max-w-[88%] rounded-[18px] border px-4 py-3",
                          vendor
                            ? "ml-auto border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)]"
                            : "border-white/10 bg-white/5",
                        )}
                      >
                        <div className="text-xs text-[color:var(--lx-muted)]">
                          {vendor ? "Vendor" : "Customer"} · {new Date(m.createdAt).toLocaleString()}
                        </div>
                        <div className="mt-2 text-sm leading-relaxed text-[color:var(--lx-text)]">{m.body}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Internal notes
                  </div>
                  <div className="mt-3">
                    <Textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Private notes for your team and concierge pacing."
                    />
                  </div>
                  <div className="mt-3">
                    <Button type="button" variant="metal" size="sm" onClick={() => {}}>
                      Save notes (mock)
                    </Button>
                  </div>
                </Surface>

                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Response composer
                    </div>
                    <MessageSquare className="h-4 w-4 text-[color:var(--lx-muted)]" />
                  </div>
                  <div className="mt-3">
                    <Field label="Message" hint="Keep it concise, premium, logistics-forward">
                      <Textarea
                        value={composer}
                        onChange={(e) => setComposer(e.target.value)}
                        placeholder="Thanks — we can accommodate your window. Share crew size + call sheet, and we’ll confirm timing and handoff details."
                      />
                    </Field>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => {
                        if (!composer.trim()) return;
                        active.thread.push({
                          id: `msg-${Math.random().toString(16).slice(2)}`,
                          author: "vendor",
                          body: composer.trim(),
                          createdAt: new Date().toISOString(),
                        });
                        setComposer("");
                      }}
                    >
                      Send reply (mock)
                    </Button>
                    <Button
                      type="button"
                      variant="metal"
                      onClick={() => {
                        active.status = active.status === "replied" ? "follow_up" : "replied";
                      }}
                    >
                      Mark replied
                    </Button>
                  </div>
                </Surface>
              </div>

              <AnimatePresence>
                {active.status === "confirmed" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="rounded-[18px] border border-[rgba(15,59,51,0.60)] bg-[rgba(15,59,51,0.20)] px-4 py-3 text-sm text-[rgba(210,255,244,0.86)]"
                  >
                    Confirmed (mock). In production this would generate a Booking, compute commission, and schedule payouts.
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-sm text-[color:var(--lx-muted)]">Select an inquiry to view details.</div>
          )}
        </Surface>
      </div>
    </div>
  );
}

