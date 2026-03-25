"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Mail, MessageSquare, ShieldCheck, XCircle } from "lucide-react";
import * as React from "react";

import { Field, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { VENDOR_APPLICATIONS } from "@/lib/vendor-mock-data";
import { VENDOR_CATEGORY_LABEL, type VendorApplication, type VendorApplicationStatus } from "@/lib/vendor-types";

type Filter = "all" | VendorApplicationStatus;

const segments: Array<{ key: Filter; label: string }> = [
  { key: "all", label: "All" },
  { key: "submitted", label: "Submitted" },
  { key: "in_review", label: "In review" },
  { key: "needs_info", label: "Needs info" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

function toneFor(status: VendorApplicationStatus): Parameters<typeof StatusBadge>[0]["tone"] {
  if (status === "approved") return "emerald";
  if (status === "rejected") return "red";
  if (status === "needs_info") return "amber";
  if (status === "in_review") return "blue";
  return "neutral";
}

export default function AdminApplicationsPage() {
  const [filter, setFilter] = React.useState<Filter>("in_review");
  const [activeId, setActiveId] = React.useState(VENDOR_APPLICATIONS[0]?.id ?? "");
  const [notes, setNotes] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);

  const filtered = VENDOR_APPLICATIONS.filter((a) => (filter === "all" ? true : a.status === filter));
  const active = filtered.find((a) => a.id === activeId) ?? filtered[0] ?? VENDOR_APPLICATIONS[0];

  React.useEffect(() => {
    if (!filtered.some((x) => x.id === activeId) && filtered[0]?.id) setActiveId(filtered[0].id);
  }, [activeId, filtered]);

  function act(app: VendorApplication, next: VendorApplicationStatus) {
    app.status = next;
    setToast(next === "approved" ? "Application approved (mock)." : next === "rejected" ? "Application rejected (mock)." : "Request sent (mock).");
    setTimeout(() => setToast(null), 2500);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Admin · Applications"
        title="Curate the operator network."
        description="Review partner applications, request more info, and approve only legitimate premium providers. Tags and notes help standardize decisions."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{VENDOR_APPLICATIONS.filter((a) => a.status === "in_review").length} in review</Chip>
            <Chip>{VENDOR_APPLICATIONS.filter((a) => a.status === "needs_info").length} needs info</Chip>
          </div>
        }
      />

      <Surface className="p-5 md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SegmentedControl value={filter} onChange={setFilter} segments={segments} />
          <div className="text-xs text-[color:var(--lx-muted)]">
            Approvals should confirm licensing/insurance and brand-safe, legitimate operations.
          </div>
        </div>
      </Surface>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <Surface className="p-3 md:p-4">
          <div className="px-3 pt-3">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Queue
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {filtered.length === 0 ? (
              <div className="px-3 pb-3 text-sm text-[color:var(--lx-muted)]">No applications in this filter.</div>
            ) : (
              filtered.map((a) => {
                const isActive = a.id === active?.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setActiveId(a.id)}
                    className={cn(
                      "w-full rounded-[18px] border px-4 py-3 text-left transition-[background,border] bg-white/5",
                      isActive
                        ? "border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)]"
                        : "border-white/10 hover:bg-white/7",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm text-[color:var(--lx-text)]">{a.businessName}</div>
                        <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                          {a.city}
                          {a.region ? `, ${a.region}` : ""} · {a.categories.map((c) => VENDOR_CATEGORY_LABEL[c]).join(" · ")}
                        </div>
                      </div>
                      <StatusBadge label={a.status.replaceAll("_", " ")} tone={toneFor(a.status)} />
                    </div>
                    <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                      Submitted {new Date(a.submittedAt).toLocaleDateString()}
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
                    Application preview
                  </div>
                  <div className="mt-2 text-xl text-[color:var(--lx-text)]">{active.businessName}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {active.email}
                    </span>
                    <span className="opacity-50">·</span>
                    <span>{active.phone}</span>
                    <span className="opacity-50">·</span>
                    <span>
                      {active.city}
                      {active.region ? `, ${active.region}` : ""}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge label={active.status.replaceAll("_", " ")} tone={toneFor(active.status)} />
                  <Button type="button" variant="primary" size="sm" onClick={() => act(active, "approved")}>
                    <CheckCircle2 className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button type="button" variant="metal" size="sm" onClick={() => act(active, "needs_info")}>
                    Request info
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => act(active, "rejected")}>
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Categories
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-text)]">
                    {active.categories.map((c) => VENDOR_CATEGORY_LABEL[c]).join(" · ")}
                  </div>
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Inventory
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-text)]">{active.inventorySize ?? "—"}</div>
                  <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{active.priceRange ?? ""}</div>
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Years in business
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-text)]">
                    {typeof active.yearsInBusiness === "number" ? `${active.yearsInBusiness} years` : "—"}
                  </div>
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Compliance
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <StatusBadge label={active.insured ? "Insured" : "No insurance"} tone={active.insured ? "emerald" : "red"} />
                    <StatusBadge
                      label={active.licensingConfirmed ? "Licensing confirmed" : "Licensing pending"}
                      tone={active.licensingConfirmed ? "emerald" : "amber"}
                    />
                  </div>
                </div>
              </div>

              <Surface className="p-5 md:p-6" tone="glass">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[color:var(--lx-gold)]" />
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">Application details</div>
                    <div className="mt-2 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                      {active.additionalDetails ?? "—"}
                    </div>
                  </div>
                </div>
              </Surface>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Notes
                    </div>
                    <MessageSquare className="h-4 w-4 text-[color:var(--lx-muted)]" />
                  </div>
                  <div className="mt-3">
                    <Field label="Internal notes" hint="Not visible to the applicant">
                      <Textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Quality signals, missing docs, placement potential, brand safety notes…"
                      />
                    </Field>
                  </div>
                  <div className="mt-3">
                    <Button type="button" variant="metal" size="sm" onClick={() => setToast("Notes saved (mock).")}>
                      Save notes
                    </Button>
                  </div>
                </Surface>

                <Surface className="p-5 md:p-6" tone="glass">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                    Request more info
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)] leading-relaxed">
                    Ask for documentation or clarifications (insurance, licensing, inventory proof). Keep messaging centered on
                    legitimate operations.
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button type="button" variant="primary" size="sm" onClick={() => act(active, "needs_info")}>
                      Send request (mock)
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={() => {}}>
                      Template (placeholder)
                    </Button>
                  </div>
                </Surface>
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
            <div className="text-sm text-[color:var(--lx-muted)]">Select an application to review.</div>
          )}
        </Surface>
      </div>
    </div>
  );
}

