"use client";

import { motion } from "framer-motion";
import { Bookmark, CalendarDays, Mail, MessageSquare, User } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "saved", label: "Saved", icon: Bookmark },
  { key: "inquiries", label: "Inquiries", icon: Mail },
  { key: "bookings", label: "Bookings", icon: CalendarDays },
  { key: "messages", label: "Messages", icon: MessageSquare },
  { key: "profile", label: "Profile", icon: User },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function DashboardPage() {
  const [tab, setTab] = React.useState<TabKey>("saved");

  return (
    <div>
      <Container className="pt-10 md:pt-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              Dashboard (MVP UI)
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-[1.02]">
              Your saved scenes & requests.
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)] max-w-2xl">
              This is a UI-only MVP placeholder for future Supabase auth, saved listings,
              messages, and bookings.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Chip tone="gold">Auth-ready structure</Chip>
              <Chip>Messaging-ready</Chip>
              <Chip>Bookings-ready</Chip>
            </div>
          </div>

          <div className="flex gap-2">
            <Button href="/discover" variant="metal">
              Browse
            </Button>
            <Button href="/concierge" variant="primary">
              Concierge
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-[280px_1fr] md:gap-5">
          <aside className="lx-noise relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-3 md:p-4 shadow-[0_22px_70px_rgba(0,0,0,0.50)]">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_220px_at_20%_0%,rgba(215,195,154,0.14),transparent_60%)]" />
            <div className="relative grid gap-2">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = tab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={cn(
                      "flex items-center gap-3 rounded-[18px] border px-4 py-3 text-sm transition-colors text-left",
                      active
                        ? "border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                        : "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.16)] text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                    )}
                  >
                    <Icon className={cn("h-4 w-4", active ? "text-[color:var(--lx-gold)]" : "text-[color:var(--lx-faint)]")} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6 md:p-8 shadow-[0_26px_80px_rgba(0,0,0,0.55)]">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_240px_at_30%_0%,rgba(215,195,154,0.14),transparent_62%)]" />
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-faint)]">
                {tabs.find((t) => t.key === tab)?.label}
              </div>
              <div className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight">
                {tab === "saved"
                  ? "Saved listings"
                  : tab === "inquiries"
                    ? "Inquiries"
                    : tab === "bookings"
                      ? "Bookings"
                      : tab === "messages"
                        ? "Messages"
                        : "Profile"}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--lx-muted)] max-w-2xl">
                {tab === "saved"
                  ? "Save listings to build future scenes and compare options by city, vibe, and occasion."
                  : tab === "inquiries"
                    ? "Track concierge and listing inquiries — status, responses, and next steps."
                    : tab === "bookings"
                      ? "A future home for confirmed reservations, dates, and add-ons."
                      : tab === "messages"
                        ? "A future messaging hub for providers, creators, and concierge coordination."
                        : "A future profile for preferences, saved vibes, and default booking details."}
              </p>

              <div className="mt-6 rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] p-6">
                <div className="text-sm text-[color:var(--lx-text)]">
                  Luxury-feeling empty state
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  Connect Supabase auth later to populate this area with real data.
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="/discover" variant="metal">
                    Browse listings
                  </Button>
                  <Button href="/concierge" variant="primary">
                    Book concierge
                  </Button>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </Container>
    </div>
  );
}

