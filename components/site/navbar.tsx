"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks: Array<{ href: string; label: string }> = [
  { href: "/discover", label: "Discover" },
  { href: "/discover?tab=packages", label: "Packages" },
  { href: "/city/miami", label: "Cities" },
  { href: "/concierge", label: "Concierge" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 80], [0, 1]);
  const y = useTransform(scrollY, [0, 80], [12, 0]);

  return (
    <>
      <div className="h-16 md:h-20" aria-hidden />
      <motion.header
        style={{ opacity, y }}
        className="fixed inset-x-0 top-0 z-50 px-3 md:px-6"
      >
        <div className="mx-auto max-w-7xl">
          <div
            className={cn(
              "lx-noise relative mt-3 md:mt-4 rounded-[18px] border",
              "bg-[rgba(8,8,11,0.62)] border-[rgba(255,255,255,0.10)]",
              "backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.45)]",
            )}
          >
            <div className="absolute inset-0 rounded-[18px] pointer-events-none bg-gradient-to-b from-[rgba(255,255,255,0.08)] to-transparent" />

            <div className="relative flex items-center justify-between px-4 py-3 md:px-5 md:py-4">
              <Link href="/" className="group flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[14px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)]">
                  <Sparkles className="h-[18px] w-[18px] text-[color:var(--lx-gold)]" />
                </span>
                <div className="leading-none">
                  <div className="font-[family-name:var(--font-display)] text-[15px] tracking-[0.08em] uppercase text-[color:var(--lx-text)]">
                    Larping Central
                  </div>
                  <div className="hidden sm:block text-xs text-[color:var(--lx-muted)] -mt-0.5">
                    Curated rentals & creator-ready experiences
                  </div>
                </div>
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((l) => {
                  const active =
                    (l.href === "/discover" && pathname === "/discover") ||
                    (l.href === "/about" && pathname === "/about") ||
                    (l.href === "/concierge" && pathname === "/concierge") ||
                    (l.href.startsWith("/city") && pathname.startsWith("/city"));
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={cn(
                        "px-3 py-2 rounded-[12px] text-sm transition-colors",
                        active
                          ? "text-[color:var(--lx-text)] bg-[rgba(255,255,255,0.08)]"
                          : "text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-[rgba(255,255,255,0.06)]",
                      )}
                    >
                      {l.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <Button
                  href="/dashboard"
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex"
                >
                  Sign In
                </Button>
                <Button href="/discover" variant="metal" size="sm">
                  <Compass className="h-4 w-4" />
                  Explore
                </Button>
                <Button href="/concierge" variant="primary" size="sm">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  );
}

