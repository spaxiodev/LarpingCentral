"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Gem, House, Plane, Sailboat, User, Car } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

const items = [
  {
    key: "exotic-cars",
    title: "Exotic Cars",
    note: "Night drives, hero reels, editorial stills.",
    icon: Car,
    href: "/discover?category=exotic-cars",
    className: "md:col-span-2",
  },
  {
    key: "villas",
    title: "Villas & Penthouses",
    note: "Set design at scale — daylight to late night.",
    icon: House,
    href: "/discover?category=villas",
    className: "md:row-span-2",
  },
  {
    key: "watches",
    title: "Luxury Watches",
    note: "Macro-ready pieces and detail sequences.",
    icon: Gem,
    href: "/discover?category=watches",
    className: "",
  },
  {
    key: "yachts",
    title: "Yachts",
    note: "Golden hour decks and coastal pacing.",
    icon: Sailboat,
    href: "/discover?category=yachts",
    className: "",
  },
  {
    key: "jets",
    title: "Jet Sets",
    note: "Aviation-inspired editorial environments.",
    icon: Plane,
    href: "/discover?category=jets",
    className: "md:col-span-2",
  },
  {
    key: "creators",
    title: "Creators",
    note: "Photographers, videographers, full teams.",
    icon: User,
    href: "/discover?category=creators",
    className: "",
  },
  {
    key: "packages",
    title: "Curated Packages",
    note: "Bundled experiences that film beautifully.",
    icon: Camera,
    href: "/discover?tab=packages",
    className: "",
  },
];

export function CategoryShowcase() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5 [grid-auto-flow:dense]">
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <motion.div
            key={it.key}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className={cn(
              "group relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)]",
              "bg-[rgba(255,255,255,0.03)] shadow-[0_24px_70px_rgba(0,0,0,0.55)]",
              "min-h-[220px] md:min-h-[260px]",
              it.className,
            )}
          >
            <Link href={it.href} className="absolute inset-0 z-[2]">
              <span className="sr-only">{it.title}</span>
            </Link>

            <div className="absolute inset-0 bg-[radial-gradient(900px_260px_at_20%_0%,rgba(215,195,154,0.18),transparent_60%)] opacity-60 group-hover:opacity-90 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,255,255,0.04)] via-transparent to-[rgba(0,0,0,0.55)]" />

            <div className="relative z-[3] flex h-full flex-col justify-between p-5 md:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.22)] backdrop-blur-md">
                  <Icon className="h-5 w-5 text-[color:var(--lx-gold)]" />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.20)] opacity-70 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div>
                <div className="font-[family-name:var(--font-display)] text-2xl leading-tight">
                  {it.title}
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  {it.note}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

