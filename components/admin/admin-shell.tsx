"use client";

import { BadgeCheck, ClipboardList, LayoutGrid, Sparkles } from "lucide-react";

import { NavShell, type NavItem } from "@/components/shared/nav-shell";
import { Button } from "@/components/ui/button";

const nav: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: <LayoutGrid className="h-4 w-4" /> },
  { href: "/admin/applications", label: "Applications", icon: <ClipboardList className="h-4 w-4" />, badge: "2" },
  { href: "/admin/listings", label: "Listings Review", icon: <Sparkles className="h-4 w-4" /> },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <NavShell
      title="Admin"
      subtitle="Marketplace Ops"
      nav={nav}
      topbarRight={
        <>
          <Button href="/admin/applications" variant="metal" size="sm">
            <BadgeCheck className="h-4 w-4" />
            Review queue
          </Button>
        </>
      }
    >
      {children}
    </NavShell>
  );
}

