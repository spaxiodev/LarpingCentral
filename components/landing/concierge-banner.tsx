import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ConciergeBanner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "lx-noise relative overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.10)]",
        "bg-[rgba(255,255,255,0.03)] backdrop-blur-xl shadow-[0_26px_80px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_260px_at_25%_0%,rgba(215,195,154,0.18),transparent_60%)]" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[rgba(255,255,255,0.06)] via-transparent to-[rgba(0,0,0,0.55)]" />

      <div className="relative p-6 md:p-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.20)] px-3 py-1 text-xs text-[color:var(--lx-muted)]">
            <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
            Luxury concierge
          </div>
          <div className="mt-4 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.05]">
            Tell us the moment. We’ll curate the scene.
          </div>
          <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
            From supercars to penthouses to a full creator team — share your city,
            dates, vibe, and budget. We’ll respond with a tailored shortlist.
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <Button href="/concierge" variant="primary" size="lg" className="w-full md:w-auto">
            Book concierge <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/discover" variant="metal" size="lg" className="w-full md:w-auto">
            Browse marketplace
          </Button>
          <div className="text-xs text-[color:var(--lx-faint)] md:text-right">
            Premium experiences only. Brand-safe. Creator-ready.
          </div>
        </div>
      </div>
    </div>
  );
}

