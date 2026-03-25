"use client";

import { PageTransition } from "@/components/motion/page-transition";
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
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}

