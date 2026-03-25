"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Field, Input, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { LISTINGS, PACKAGES } from "@/lib/vendor-mock-data";
import type { Package as Pkg } from "@/lib/vendor-types";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function Card({ pkg, onSelect }: { pkg: Pkg; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full overflow-hidden rounded-[20px] border border-white/10 bg-white/5 text-left shadow-[0_18px_44px_rgba(0,0,0,0.34)] hover:bg-white/7 transition-colors"
    >
      <div className="relative h-36">
        {pkg.featureImage ? (
          <Image src={pkg.featureImage} alt={pkg.title} fill className="object-cover opacity-90" />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(900px_240px_at_30%_-20%,rgba(215,195,154,0.22),transparent_55%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/0" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-sm text-[color:var(--lx-text)]">{pkg.title}</div>
            <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{pkg.city}</div>
          </div>
          <StatusBadge label={pkg.visible ? "Visible" : "Hidden"} tone={pkg.visible ? "emerald" : "neutral"} />
        </div>
      </div>
      <div className="p-4">
        <div className="text-xs text-[color:var(--lx-muted)] line-clamp-2">{pkg.mood}</div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="text-sm text-[color:var(--lx-text)]">{money(pkg.priceEstimate)} est.</div>
          <div className="text-xs text-[color:var(--lx-muted)]">{pkg.includedListingIds.length} included</div>
        </div>
      </div>
    </button>
  );
}

export default function PartnerPackagesPage() {
  const vendorId = "vendor-noir-drive";
  const pkgs = React.useMemo(() => PACKAGES.filter((p) => p.vendorId === vendorId), []);
  const vendorListings = React.useMemo(() => LISTINGS.filter((l) => l.vendorId === vendorId), []);

  const [activeId, setActiveId] = React.useState(pkgs[0]?.id ?? "");
  const active = pkgs.find((p) => p.id === activeId) ?? pkgs[0];

  const [title, setTitle] = React.useState(active?.title ?? "");
  const [mood, setMood] = React.useState(active?.mood ?? "");
  const [city, setCity] = React.useState(active?.city ?? "Miami");
  const [included, setIncluded] = React.useState<string[]>(active?.includedListingIds ?? []);
  const [itinerary, setItinerary] = React.useState(
    (active?.sampleItinerary ?? []).map((x) => `${x.time} — ${x.detail}`).join("\n"),
  );
  const [priceEstimate, setPriceEstimate] = React.useState(String(active?.priceEstimate ?? 0));
  const [visible, setVisible] = React.useState<boolean>(active?.visible ?? true);

  React.useEffect(() => {
    if (!active) return;
    setTitle(active.title);
    setMood(active.mood);
    setCity(active.city);
    setIncluded(active.includedListingIds);
    setItinerary(active.sampleItinerary.map((x) => `${x.time} — ${x.detail}`).join("\n"));
    setPriceEstimate(String(active.priceEstimate));
    setVisible(active.visible);
  }, [active?.id]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Packages"
        title="Bundle experiences with editorial cohesion."
        description="Build curated packages across listings and services — designed for brand shoots, content sequences, and premium pacing."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="primary" onClick={() => {}}>
              <Plus className="h-4 w-4" />
              New package
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Surface className="p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Your packages
            </div>
            <Chip tone="gold">{pkgs.length} total</Chip>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-1">
            {pkgs.map((p) => (
              <div key={p.id} className={cn(p.id === activeId ? "ring-2 ring-[rgba(215,195,154,0.22)] rounded-[20px]" : "")}>
                <Card pkg={p} onSelect={() => setActiveId(p.id)} />
              </div>
            ))}
          </div>
        </Surface>

        <Surface className="p-6 md:p-8">
          {active ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Package builder
                  </div>
                  <div className="mt-2 text-xl text-[color:var(--lx-text)]">{active.title}</div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                    Choose included listings/services, define mood, itinerary, and pricing — then control visibility.
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge label={visible ? "Visible" : "Hidden"} tone={visible ? "emerald" : "neutral"} />
                  <Button type="button" variant="metal" size="sm" onClick={() => setVisible((v) => !v)}>
                    Toggle visibility
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Title">
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                </Field>
                <Field label="City">
                  <Input value={city} onChange={(e) => setCity(e.target.value)} />
                </Field>
              </div>
              <Field label="Mood / vibe" hint="A concise description of the experience">
                <Textarea value={mood} onChange={(e) => setMood(e.target.value)} />
              </Field>

              <Field label="Included listings/services">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                  {vendorListings.map((l) => {
                    const checked = included.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => {
                          setIncluded((s) => (checked ? s.filter((x) => x !== l.id) : [...s, l.id]));
                        }}
                        className={cn(
                          "rounded-[16px] border px-4 py-3 text-left transition-[border,background] bg-white/5",
                          checked
                            ? "border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.10)]"
                            : "border-white/10 hover:bg-white/7",
                        )}
                      >
                        <div className="text-sm text-[color:var(--lx-text)]">{l.title}</div>
                        <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{l.city}</div>
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Sample itinerary" hint="One line per step">
                <Textarea
                  value={itinerary}
                  onChange={(e) => setItinerary(e.target.value)}
                  placeholder="8:15 PM — Detail macros + garage frames\n9:05 PM — Rolling sequences + city reflections"
                />
              </Field>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Price estimate">
                  <Input inputMode="numeric" value={priceEstimate} onChange={(e) => setPriceEstimate(e.target.value)} />
                </Field>
                <Surface className="p-5" tone="glass">
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 text-[color:var(--lx-gold)]" />
                    <div>
                      <div className="text-sm text-[color:var(--lx-text)]">Upgrades (placeholder)</div>
                      <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                        Add upgrade tiers and concierge add-ons in a future structured editor.
                      </div>
                    </div>
                  </div>
                </Surface>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="primary" onClick={() => {}}>
                  Save package (mock)
                </Button>
                <Button type="button" variant="metal" onClick={() => {}}>
                  Preview public package
                </Button>
              </div>

              <AnimatePresence>
                {included.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-[color:var(--lx-muted)]"
                  >
                    Add at least one listing/service to make this package bookable.
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-sm text-[color:var(--lx-muted)]">Create your first package.</div>
          )}
        </Surface>
      </div>
    </div>
  );
}

