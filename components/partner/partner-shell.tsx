"use client";

import {
  BarChart3,
  CalendarDays,
  CircleDollarSign,
  Inbox,
  LayoutGrid,
  Package,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { NavShell, type NavItem } from "@/components/shared/nav-shell";
import { Button } from "@/components/ui/button";

const nav: NavItem[] = [
  { href: "/partner/dashboard", label: "Overview", icon: <LayoutGrid className="h-4 w-4" /> },
  { href: "/partner/listings", label: "Listings", icon: <Sparkles className="h-4 w-4" /> },
  { href: "/partner/availability", label: "Availability", icon: <CalendarDays className="h-4 w-4" /> },
  { href: "/partner/inquiries", label: "Inquiries", icon: <Inbox className="h-4 w-4" />, badge: "3" },
  { href: "/partner/packages", label: "Packages", icon: <Package className="h-4 w-4" /> },
  { href: "/partner/analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { href: "/partner/billing", label: "Billing & Plans", icon: <CircleDollarSign className="h-4 w-4" /> },
  { href: "/partner/profile", label: "Vendor Profile", icon: <ShieldCheck className="h-4 w-4" /> },
];

export function PartnerShell({ children }: { children: React.ReactNode }) {
  return (
    <NavShell
      title="Partners"
      subtitle="Vendor Portal"
      nav={nav}
      topbarRight={
        <>
          <Button href="/partner/listings/new" variant="primary" size="sm">
            Create listing
          </Button>
          <Button href="/partner/profile" variant="ghost" size="sm" className="hidden md:inline-flex">
            <Settings className="h-4 w-4" />
            Profile
          </Button>
        </>
      }
    >
      {children}
    </NavShell>
  );
}

