"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CATEGORIES, CITIES } from "@/lib/mock-data";

export function ConciergeForm({ className }: { className?: string }) {
  const [sent, setSent] = React.useState(false);

  return (
    <div
      className={cn(
        "lx-noise relative overflow-hidden rounded-[30px] border border-[rgba(255,255,255,0.10)]",
        "bg-[rgba(255,255,255,0.03)] backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.60)]",
        className,
      )}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_240px_at_25%_0%,rgba(215,195,154,0.18),transparent_62%)]" />

      <div className="relative p-6 md:p-10">
        <div className="flex items-center gap-2 text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
          <Sparkles className="h-4 w-4" />
          Concierge inquiry
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              What are you looking for?
            </span>
            <input
              required
              placeholder="e.g. villa + supercar + photographer"
              className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              City
            </span>
            <select className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]">
              {CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Dates
            </span>
            <input
              required
              placeholder="Preferred date or range"
              className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Budget
            </span>
            <input
              placeholder="e.g. $3,000–$7,000"
              className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Categories
            </span>
            <div className="grid gap-2 rounded-[20px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] p-4 md:grid-cols-2">
              {CATEGORIES.filter((c) => c.key !== "packages").map((c) => (
                <label key={c.key} className="flex items-center gap-2 text-sm text-[color:var(--lx-muted)]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[color:var(--lx-gold)]"
                    defaultChecked={c.key === "exotic-cars" || c.key === "villas"}
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Event purpose
            </span>
            <select className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]">
              <option value="content-shoot">Content shoot</option>
              <option value="brand-shoot">Brand shoot</option>
              <option value="proposal">Proposal</option>
              <option value="birthday">Birthday</option>
              <option value="weekend-escape">Weekend escape</option>
              <option value="music-video">Music video</option>
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 md:col-span-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Message
            </span>
            <textarea
              rows={5}
              placeholder="Describe the vibe, style references, must-haves, and any location notes. We’ll curate a shortlist that films beautifully."
              className="w-full resize-none rounded-[20px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-4 py-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Preferred contact method
            </span>
            <select className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]">
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="text">Text</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Email
            </span>
            <input
              required
              type="email"
              placeholder="you@brand.com"
              className="h-12 w-full rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.22)] px-3 text-sm outline-none focus:border-[rgba(215,195,154,0.35)]"
            />
          </label>
        </div>

        <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-[color:var(--lx-faint)]">
            This MVP demo does not process payments. It demonstrates the concierge flow UI.
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setSent(true)}
            type="button"
          >
            Send inquiry
          </Button>
        </div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            className="mt-6 rounded-[22px] border border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.08)] px-5 py-4 text-sm text-[color:var(--lx-text)]"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[color:var(--lx-gold)]" />
              Request received. You’ll get a tailored shortlist with timing and options.
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

