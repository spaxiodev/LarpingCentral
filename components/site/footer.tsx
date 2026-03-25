import Link from "next/link";

import { cn } from "@/lib/utils";

const columns: Array<{
  title: string;
  links: Array<{ label: string; href: string }>;
}> = [
  {
    title: "Explore",
    links: [
      { label: "Discover", href: "/discover" },
      { label: "Packages", href: "/discover?tab=packages" },
      { label: "Cities", href: "/city/miami" },
      { label: "Concierge", href: "/concierge" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/concierge" },
      { label: "Dashboard (MVP)", href: "/dashboard" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Exotic Cars", href: "/discover?category=exotic-cars" },
      { label: "Villas & Penthouses", href: "/discover?category=villas" },
      { label: "Luxury Watches", href: "/discover?category=watches" },
      { label: "Yachts", href: "/discover?category=yachts" },
      { label: "Jet Sets", href: "/discover?category=jets" },
      { label: "Creators", href: "/discover?category=creators" },
    ],
  },
];

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("mt-20 md:mt-28", className)}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] backdrop-blur-xl">
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[rgba(215,195,154,0.10)] via-transparent to-[rgba(0,0,0,0.55)]" />
          <div className="relative grid gap-10 px-6 py-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:px-10 md:py-12">
            <div>
              <div className="font-[family-name:var(--font-display)] text-[18px] tracking-[0.12em] uppercase">
                Larping Central
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[color:var(--lx-muted)]">
                An all‑in‑one marketplace for luxury rentals and creator-ready
                experiences — curated for standout moments, premium content, and
                unforgettable events.
              </p>
              <p className="mt-4 text-xs text-[color:var(--lx-faint)]">
                Larping Central is designed for real rentals and real experiences.
                We do not support deception or misleading claims.
              </p>
            </div>

            {columns.map((c) => (
              <div key={c.title}>
                <div className="text-sm text-[color:var(--lx-text)]">{c.title}</div>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="relative border-t border-[rgba(255,255,255,0.08)] px-6 py-4 md:px-10 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="text-xs text-[color:var(--lx-faint)]">
              © {new Date().getFullYear()} Larping Central. All rights reserved.
            </div>
            <div className="text-xs text-[color:var(--lx-faint)]">
              Built for creators, brands, and special occasions.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

