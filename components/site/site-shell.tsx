"use client";

import { PageTransition } from "@/components/motion/page-transition";
import { MobileBottomNav } from "@/components/mobile/bottom-nav";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { cn } from "@/lib/utils";

export function SiteShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-h-full flex flex-col", className)}>
      <Navbar />
      {/* Extra top padding on mobile since the floating navbar has less height presence */}
      <main className="flex-1 pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>
      {/* Footer hidden on mobile — bottom nav handles navigation */}
      <div className="hidden md:block">
        <Footer />
      </div>
      <MobileBottomNav />
    </div>
  );
}

