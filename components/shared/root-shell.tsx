"use client";

import { usePathname } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";
import { PartnerShell } from "@/components/partner/partner-shell";
import { SiteShell } from "@/components/site/site-shell";

export function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/partner")) return <PartnerShell>{children}</PartnerShell>;
  if (pathname.startsWith("/admin")) return <AdminShell>{children}</AdminShell>;

  return <SiteShell>{children}</SiteShell>;
}

