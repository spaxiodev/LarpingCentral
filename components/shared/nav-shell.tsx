"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { cn } from "@/lib/utils";

export type NavItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
};

export function NavShell({
  title,
  subtitle,
  nav,
  children,
  topbarLeft,
  topbarRight,
}: {
  title: string;
  subtitle?: string;
  nav: NavItem[];
  children: React.ReactNode;
  topbarLeft?: React.ReactNode;
  topbarRight?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-full grid grid-cols-1 lg:grid-cols-[280px_1fr]">
      <aside className="hidden lg:block border-r border-white/10 bg-[rgba(0,0,0,0.38)]">
        <div className="px-6 pt-7 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                {title}
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl leading-tight">
                {subtitle ?? "Operations Panel"}
              </div>
            </div>
            <div
              aria-hidden
              className="mt-1 h-10 w-10 rounded-[14px] border border-[rgba(215,195,154,0.25)] bg-[rgba(215,195,154,0.08)] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>

        <nav className="px-3 pb-6">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-[16px] px-3 py-2.5 text-sm transition-[background,border,color,transform] border",
                  active
                    ? "border-[rgba(215,195,154,0.22)] bg-[rgba(215,195,154,0.08)] text-[color:var(--lx-text)] shadow-[0_18px_46px_rgba(0,0,0,0.35)]"
                    : "border-transparent text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-white/5 hover:border-white/10",
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className={cn("opacity-80 group-hover:opacity-100", active ? "opacity-100" : "")}>
                    {item.icon}
                  </span>
                  <span className="tracking-[0.02em]">{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-[color:var(--lx-muted)]">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="px-6 pb-8">
          <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
              Concierge-grade controls
            </div>
            <div className="mt-2 text-sm text-[color:var(--lx-muted)] leading-relaxed">
              Built for legitimate premium rentals, creator services, and bookings — clean, brand-safe operations.
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(0,0,0,0.42)] backdrop-blur">
          <div className="mx-auto max-w-[1400px] px-4 md:px-6">
            <div className="h-14 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                {topbarLeft ?? (
                  <div className="min-w-0">
                    <div className="truncate text-sm text-[color:var(--lx-text)]">{subtitle ?? title}</div>
                    <div className="truncate text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                      Precision tools · premium pacing
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">{topbarRight}</div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-6 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

