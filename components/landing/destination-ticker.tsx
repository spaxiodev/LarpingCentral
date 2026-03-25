"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { CITIES } from "@/lib/mock-data";

export function DestinationTicker({ className }: { className?: string }) {
  const items = [...CITIES, ...CITIES];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)]",
        className,
      )}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_200px_at_30%_0%,rgba(215,195,154,0.14),transparent_62%)]" />
      <div className="relative flex items-center gap-3 px-5 py-3">
        <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-faint)]">
          Featured destinations
        </div>
        <div className="h-px flex-1 bg-[rgba(255,255,255,0.10)]" />
      </div>

      <div className="relative pb-4">
        <motion.div
          className="flex gap-3 px-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, ease: "linear", repeat: Infinity }}
        >
          {items.map((c, idx) => (
            <Link
              key={`${c.slug}-${idx}`}
              href={`/city/${c.slug}`}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm",
                "border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] text-[color:var(--lx-muted)]",
                "hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)] transition-colors",
              )}
            >
              {c.name}
              <span className="ml-2 text-[color:var(--lx-faint)]">•</span>
              <span className="ml-2 text-xs text-[color:var(--lx-faint)]">
                {c.shortVibe}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

