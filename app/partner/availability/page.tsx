"use client";

import { motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Minus, Plus, Sparkles } from "lucide-react";
import * as React from "react";

import { Field, Input, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

type DayCell = {
  key: string;
  date: Date;
  inMonth: boolean;
};

function startOfMonth(d: Date) {
  const x = new Date(d);
  x.setDate(1);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addMonths(d: Date, n: number) {
  const x = new Date(d);
  x.setMonth(x.getMonth() + n);
  return x;
}

function fmtKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function monthGrid(month: Date): DayCell[] {
  const start = startOfMonth(month);
  const startWeekday = (start.getDay() + 6) % 7; // monday=0
  const first = new Date(start);
  first.setDate(first.getDate() - startWeekday);

  const days: DayCell[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(first);
    d.setDate(first.getDate() + i);
    days.push({
      key: fmtKey(d),
      date: d,
      inMonth: d.getMonth() === start.getMonth(),
    });
  }
  return days;
}

type DayState = {
  blocked?: boolean;
  priceOverride?: number;
  note?: string;
};

export default function PartnerAvailabilityPage() {
  const [cursor, setCursor] = React.useState(() => startOfMonth(new Date()));
  const [selected, setSelected] = React.useState<string | null>(null);
  const [map, setMap] = React.useState<Record<string, DayState>>(() => ({
    [fmtKey(new Date())]: { blocked: false },
  }));

  const grid = React.useMemo(() => monthGrid(cursor), [cursor]);
  const selectedState = selected ? map[selected] : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Availability"
        title="Calendar control, built for premium pacing."
        description="Block dates, set custom pricing, and leave internal notes. This is a UI-first calendar placeholder designed for future persisted availability rules."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">Bulk tools</Chip>
            <Chip>Custom pricing</Chip>
            <Chip>Notes</Chip>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Surface className="p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-[14px] border border-white/10 bg-white/5 p-2">
                <CalendarDays className="h-4 w-4 text-[color:var(--lx-gold)]" />
              </div>
              <div>
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Month view
                </div>
                <div className="text-sm text-[color:var(--lx-text)]">
                  {cursor.toLocaleString(undefined, { month: "long", year: "numeric" })}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="metal" size="sm" onClick={() => setCursor((d) => addMonths(d, -1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button type="button" variant="metal" size="sm" onClick={() => setCursor(() => startOfMonth(new Date()))}>
                Today
              </Button>
              <Button type="button" variant="metal" size="sm" onClick={() => setCursor((d) => addMonths(d, 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div
                key={d}
                className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)] px-2"
              >
                {d}
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-7 gap-2">
            {grid.map((cell) => {
              const key = cell.key;
              const st = map[key];
              const isSelected = selected === key;
              const blocked = !!st?.blocked;
              const hasPrice = typeof st?.priceOverride === "number";
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={cn(
                    "relative h-16 rounded-[16px] border px-2 py-2 text-left transition-[border,background] overflow-hidden",
                    cell.inMonth ? "bg-white/5" : "bg-black/20",
                    blocked ? "border-[rgba(255,90,90,0.35)]" : "border-white/10",
                    isSelected ? "ring-2 ring-[rgba(215,195,154,0.22)]" : "",
                    "hover:bg-white/7",
                  )}
                >
                  <div className={cn("text-xs", cell.inMonth ? "text-[color:var(--lx-text)]" : "text-white/35")}>
                    {cell.date.getDate()}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {blocked ? <StatusBadge label="Blocked" tone="red" /> : null}
                    {hasPrice ? <StatusBadge label="Price" tone="gold" /> : null}
                  </div>
                  {st?.note ? (
                    <div className="absolute inset-x-2 bottom-2 truncate text-[11px] text-[color:var(--lx-muted)]">
                      {st.note}
                    </div>
                  ) : null}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, rgba(215,195,154,0.18), transparent 60%)",
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[color:var(--lx-muted)]">
              Tip: select a date to block it, add a note, or set a price override.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="metal"
                size="sm"
                onClick={() => {
                  if (!selected) return;
                  setMap((m) => ({ ...m, [selected]: { ...(m[selected] ?? {}), blocked: true } }));
                }}
              >
                <Minus className="h-4 w-4" />
                Block
              </Button>
              <Button
                type="button"
                variant="metal"
                size="sm"
                onClick={() => {
                  if (!selected) return;
                  setMap((m) => ({ ...m, [selected]: { ...(m[selected] ?? {}), blocked: false } }));
                }}
              >
                <Plus className="h-4 w-4" />
                Unblock
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={() => {}}>
                Bulk update
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Surface>

        <Surface className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Date controls
              </div>
              <div className="mt-2 text-lg text-[color:var(--lx-text)]">
                {selected ? new Date(selected).toLocaleDateString() : "Select a date"}
              </div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Notes are internal. Pricing overrides are per-date placeholders for future persisted rules.
              </div>
            </div>
            {selectedState?.blocked ? <StatusBadge label="Blocked" tone="red" /> : <StatusBadge label="Available" tone="emerald" />}
          </div>

          <div className="mt-6 space-y-5">
            <Field label="Custom price override (optional)">
              <Input
                disabled={!selected}
                inputMode="numeric"
                value={selected ? String(selectedState?.priceOverride ?? "") : ""}
                onChange={(e) => {
                  if (!selected) return;
                  const v = e.target.value.trim();
                  setMap((m) => ({
                    ...m,
                    [selected]: { ...(m[selected] ?? {}), priceOverride: v ? Number(v) : undefined },
                  }));
                }}
                placeholder="e.g., 520"
              />
            </Field>
            <Field label="Internal note" hint="For ops + concierge coordination">
              <Textarea
                disabled={!selected}
                value={selected ? (selectedState?.note ?? "") : ""}
                onChange={(e) => {
                  if (!selected) return;
                  setMap((m) => ({ ...m, [selected]: { ...(m[selected] ?? {}), note: e.target.value } }));
                }}
                placeholder="e.g., Maintenance window, crew unavailable, events require pre-approval…"
              />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="primary"
                disabled={!selected}
                onClick={() => {}}
              >
                Save (mock)
              </Button>
              <Button
                type="button"
                variant="metal"
                disabled={!selected}
                onClick={() => {
                  if (!selected) return;
                  setMap((m) => {
                    const next = { ...m };
                    delete next[selected];
                    return next;
                  });
                }}
              >
                Clear overrides
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mt-8 rounded-[18px] border border-white/10 bg-white/5 px-4 py-4"
          >
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Upcoming: listing-scoped calendars
            </div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)] leading-relaxed">
              This calendar will support per-listing availability rules, inventory units, blackout windows, and sync adapters.
            </div>
          </motion.div>
        </Surface>
      </div>
    </div>
  );
}

