"use client";

import { Compass, Heart, House, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Home", icon: House },
  { href: "/discover", label: "Explore", icon: Compass },
  { href: "/concierge", label: "Book", icon: Heart },
  { href: "/dashboard", label: "Profile", icon: User },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "fixed bottom-0 inset-x-0 z-50 md:hidden",
        "border-t border-[rgba(255,255,255,0.10)]",
        "bg-[rgba(7,7,10,0.92)] backdrop-blur-2xl",
        "pb-[max(env(safe-area-inset-bottom),6px)]",
        "shadow-[0_-12px_40px_rgba(0,0,0,0.60)]",
      )}
    >
      <div className="flex items-center justify-around px-2 pt-2 pb-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "flex flex-col items-center gap-1 min-w-[60px] px-3 py-1.5 rounded-2xl transition-colors",
                isActive
                  ? "text-[color:var(--lx-gold)]"
                  : "text-[color:var(--lx-faint)]",
              )}
            >
              <Icon
                className={cn(
                  "h-[22px] w-[22px]",
                  isActive &&
                    "drop-shadow-[0_0_8px_rgba(215,195,154,0.55)]",
                )}
              />
              <span className="text-[10px] font-medium tracking-[0.04em]">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
