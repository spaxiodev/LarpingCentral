"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Copy, Eye, Filter, Pause, Sparkles, SquarePen, Star, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { SegmentedControl } from "@/components/shared/segmented-control";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { LISTINGS } from "@/lib/vendor-mock-data";
import { VENDOR_CATEGORY_LABEL, type Listing, type ListingStatus, type VendorCategory } from "@/lib/vendor-types";

type ViewMode = "grid" | "list";

const STATUS_LABEL: Record<ListingStatus, { label: string; tone: Parameters<typeof StatusBadge>[0]["tone"] }> = {
  draft: { label: "Draft", tone: "neutral" },
  pending_review: { label: "Pending", tone: "blue" },
  active: { label: "Active", tone: "emerald" },
  paused: { label: "Paused", tone: "amber" },
  archived: { label: "Archived", tone: "neutral" },
  rejected: { label: "Rejected", tone: "red" },
};

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function ListingThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative overflow-hidden rounded-[16px] border border-white/10 bg-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(700px_200px_at_30%_-20%,rgba(215,195,154,0.18),transparent_55%)]" />
      <Image
        src={src}
        alt={alt}
        width={860}
        height={560}
        className="relative h-28 w-full object-cover opacity-90 md:h-32"
      />
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-[14px] border border-white/10 bg-white/5 px-3 py-2 text-xs text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-white/7 transition-colors"
    >
      {icon}
      <span className="tracking-[0.12em] uppercase">{label}</span>
    </button>
  );
}

function ListingGridCard({ item }: { item: Listing }) {
  const status = STATUS_LABEL[item.status];
  return (
    <motion.div layout className="rounded-[20px] border border-white/10 bg-white/5 p-4 shadow-[0_18px_44px_rgba(0,0,0,0.34)]">
      <ListingThumb src={item.images[0] ?? ""} alt={item.title} />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm text-[color:var(--lx-text)]">{item.title}</div>
          <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
            {item.city} · {VENDOR_CATEGORY_LABEL[item.category]}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {item.featured ? <StatusBadge label="Featured" tone="gold" /> : null}
          <StatusBadge label={status.label} tone={status.tone} />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">From</div>
          <div className="mt-1 text-sm text-[color:var(--lx-text)]">
            {money(item.pricingAmount)} / {item.pricingType}
          </div>
        </div>
        <div className="text-xs text-[color:var(--lx-muted)]">
          {item.stats.views30d.toLocaleString()} views · {item.stats.inquiries30d} inquiries · {item.stats.bookings30d} bookings
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button href={`/partner/listings/${item.id}/edit`} variant="primary" size="sm">
          <SquarePen className="h-4 w-4" />
          Edit
        </Button>
        <Button href={`/listing/${item.slug}`} variant="metal" size="sm">
          <Eye className="h-4 w-4" />
          Public
        </Button>
        <ActionButton icon={<Sparkles className="h-4 w-4" />} label="Promote" onClick={() => {}} />
        <ActionButton icon={<Copy className="h-4 w-4" />} label="Duplicate" onClick={() => {}} />
      </div>
    </motion.div>
  );
}

function ListingListRow({ item }: { item: Listing }) {
  const status = STATUS_LABEL[item.status];
  return (
    <motion.div
      layout
      className="grid grid-cols-1 gap-4 rounded-[20px] border border-white/10 bg-white/5 p-4 md:grid-cols-[140px_1fr_auto] md:items-center"
    >
      <ListingThumb src={item.images[0] ?? ""} alt={item.title} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-0 truncate text-sm text-[color:var(--lx-text)]">{item.title}</div>
          {item.featured ? <StatusBadge label="Featured" tone="gold" /> : null}
          <StatusBadge label={status.label} tone={status.tone} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[color:var(--lx-muted)]">
          <span>{VENDOR_CATEGORY_LABEL[item.category]}</span>
          <span className="opacity-50">·</span>
          <span>{item.city}</span>
          <span className="opacity-50">·</span>
          <span>
            {money(item.pricingAmount)} / {item.pricingType}
          </span>
          <span className="opacity-50">·</span>
          <span>
            {item.stats.views30d.toLocaleString()} views · {item.stats.inquiries30d} inquiries · {item.stats.bookings30d} bookings
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:justify-end">
        <Button href={`/partner/listings/${item.id}/edit`} variant="primary" size="sm">
          Edit
        </Button>
        <ActionButton icon={<Copy className="h-4 w-4" />} label="Duplicate" onClick={() => {}} />
        <ActionButton icon={<Pause className="h-4 w-4" />} label="Pause" onClick={() => {}} />
        <ActionButton icon={<Trash2 className="h-4 w-4" />} label="Archive" onClick={() => {}} />
      </div>
    </motion.div>
  );
}

export default function PartnerListingsPage() {
  const vendorId = "vendor-noir-drive";
  const all = React.useMemo(() => LISTINGS.filter((l) => l.vendorId === vendorId), []);

  const [view, setView] = React.useState<ViewMode>("grid");
  const [category, setCategory] = React.useState<VendorCategory | "all">("all");
  const [status, setStatus] = React.useState<ListingStatus | "all">("all");
  const [featuredOnly, setFeaturedOnly] = React.useState(false);
  const [packageEligibleOnly, setPackageEligibleOnly] = React.useState(false);
  const [city, setCity] = React.useState<string | "all">("all");

  const cities = React.useMemo(() => Array.from(new Set(all.map((l) => l.city))).sort(), [all]);

  const filtered = all.filter((l) => {
    if (category !== "all" && l.category !== category) return false;
    if (status !== "all" && l.status !== status) return false;
    if (featuredOnly && !l.featured) return false;
    if (packageEligibleOnly && !l.packageEligible) return false;
    if (city !== "all" && l.city !== city) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">Listings</div>
          <div className="mt-2 font-[family-name:var(--font-display)] text-3xl leading-[1.06]">
            Manage inventory with precision.
          </div>
          <div className="mt-3 text-sm text-[color:var(--lx-muted)]">
            Polished list/table hybrid controls, visual previews, and visibility tooling.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl<ViewMode>
            value={view}
            onChange={setView}
            segments={[
              { key: "grid", label: "Grid" },
              { key: "list", label: "List" },
            ]}
          />
          <Button href="/partner/listings/new" variant="primary">
            Create new listing
          </Button>
        </div>
      </div>

      <Surface className="p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{filtered.length} results</Chip>
            <Chip>{all.length} total</Chip>
          </div>
          <div className="flex items-center gap-2 text-xs text-[color:var(--lx-muted)]">
            <Filter className="h-4 w-4" />
            Filters
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
          <label className="xl:col-span-1">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">Category</div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as VendorCategory | "all")}
              className="mt-2 h-11 w-full rounded-[14px] border border-white/10 bg-white/5 px-3 text-sm text-[color:var(--lx-text)] outline-none focus:border-[rgba(215,195,154,0.35)]"
            >
              <option value="all">All</option>
              {Object.entries(VENDOR_CATEGORY_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="xl:col-span-1">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">City</div>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-2 h-11 w-full rounded-[14px] border border-white/10 bg-white/5 px-3 text-sm text-[color:var(--lx-text)] outline-none focus:border-[rgba(215,195,154,0.35)]"
            >
              <option value="all">All</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="xl:col-span-1">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">Status</div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ListingStatus | "all")}
              className="mt-2 h-11 w-full rounded-[14px] border border-white/10 bg-white/5 px-3 text-sm text-[color:var(--lx-text)] outline-none focus:border-[rgba(215,195,154,0.35)]"
            >
              <option value="all">All</option>
              {Object.entries(STATUS_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setFeaturedOnly((v) => !v)}
            className={cn(
              "xl:col-span-1 mt-6 h-11 w-full rounded-[14px] border px-3 text-sm transition-colors flex items-center justify-between",
              featuredOnly
                ? "border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                : "border-white/10 bg-white/5 text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)]",
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4" />
              Featured
            </span>
            {featuredOnly ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setPackageEligibleOnly((v) => !v)}
            className={cn(
              "xl:col-span-1 mt-6 h-11 w-full rounded-[14px] border px-3 text-sm transition-colors flex items-center justify-between",
              packageEligibleOnly
                ? "border-[rgba(15,59,51,0.60)] bg-[rgba(15,59,51,0.20)] text-[color:var(--lx-text)]"
                : "border-white/10 bg-white/5 text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)]",
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Package eligible
            </span>
            {packageEligibleOnly ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
          </button>
        </div>
      </Surface>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <Surface className="p-8 md:p-10">
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">No matches</div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-2xl">Refine filters or create a new listing.</div>
              <div className="mt-4">
                <Button href="/partner/listings/new" variant="primary">
                  Create listing
                </Button>
              </div>
            </Surface>
          </motion.div>
        ) : view === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((l) => (
              <ListingGridCard key={l.id} item={l} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {filtered.map((l) => (
              <ListingListRow key={l.id} item={l} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

