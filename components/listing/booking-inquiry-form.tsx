"use client";

import { motion } from "framer-motion";
import { Calendar, Mail, MessageSquare, Phone, Sparkles } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BookingInquiryForm({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div
      className={cn(
        "lx-noise relative overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.10)]",
        "bg-[rgba(255,255,255,0.03)] backdrop-blur-xl shadow-[0_26px_80px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_240px_at_30%_0%,rgba(215,195,154,0.16),transparent_62%)]" />

      <div className="relative p-5 md:p-6">
        <div className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
          <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
          Inquiry
        </div>
        <div className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight">
          Reserve this experience
        </div>
        <p className="mt-2 text-sm text-[color:var(--lx-muted)]">
          Share the basics — we’ll confirm availability and finalize details.
        </p>

        <form
          className="mt-5 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Date(s)
            </span>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--lx-faint)]" />
              <input
                required
                placeholder="Preferred date or range"
                className={cn(
                  "h-12 w-full rounded-[16px] border bg-[rgba(0,0,0,0.22)] pl-10 pr-3 text-sm",
                  "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                  "focus:border-[rgba(215,195,154,0.35)]",
                )}
              />
            </div>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Budget
            </span>
            <input
              placeholder="e.g. $2,500/day"
              className={cn(
                "h-12 w-full rounded-[16px] border bg-[rgba(0,0,0,0.22)] px-3 text-sm",
                "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                "focus:border-[rgba(215,195,154,0.35)]",
              )}
            />
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Purpose
            </span>
            <select
              className={cn(
                "h-12 w-full rounded-[16px] border bg-[rgba(0,0,0,0.22)] px-3 text-sm",
                "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                "focus:border-[rgba(215,195,154,0.35)]",
              )}
              defaultValue="content-shoot"
            >
              <option value="content-shoot">Content shoot</option>
              <option value="brand-shoot">Brand shoot</option>
              <option value="proposal">Proposal</option>
              <option value="birthday">Birthday</option>
              <option value="weekend-escape">Weekend escape</option>
              <option value="music-video">Music video</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Message
            </span>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-[color:var(--lx-faint)]" />
              <textarea
                rows={4}
                placeholder={`Tell us what you’re creating (e.g. brand campaign, editorial stills, proposal moment).`}
                className={cn(
                  "w-full resize-none rounded-[16px] border bg-[rgba(0,0,0,0.22)] pl-10 pr-3 py-3 text-sm",
                  "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                  "focus:border-[rgba(215,195,154,0.35)]",
                )}
              />
            </div>
          </label>

          <label className="grid gap-2">
            <span className="text-xs tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Preferred contact
            </span>
            <div className="grid gap-2 md:grid-cols-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--lx-faint)]" />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className={cn(
                    "h-12 w-full rounded-[16px] border bg-[rgba(0,0,0,0.22)] pl-10 pr-3 text-sm",
                    "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                    "focus:border-[rgba(215,195,154,0.35)]",
                  )}
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--lx-faint)]" />
                <input
                  placeholder="Phone (optional)"
                  className={cn(
                    "h-12 w-full rounded-[16px] border bg-[rgba(0,0,0,0.22)] pl-10 pr-3 text-sm",
                    "border-[rgba(255,255,255,0.10)] text-[color:var(--lx-text)] outline-none",
                    "focus:border-[rgba(215,195,154,0.35)]",
                  )}
                />
              </div>
            </div>
          </label>

          <div className="mt-2">
            <Button type="submit" variant="primary" size="lg" className="w-full">
              Send inquiry
            </Button>
            <div className="mt-3 text-xs text-[color:var(--lx-faint)]">
              You’re requesting availability for{" "}
              <span className="text-[color:var(--lx-gold)]">{title}</span>. This
              MVP demo does not process payments.
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="mt-4 rounded-[18px] border border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.08)] px-4 py-3 text-sm text-[color:var(--lx-text)]"
              >
                Request received. A concierge will respond with timing, options,
                and any location notes.
              </motion.div>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}

