import { Camera, Film, Gem, Heart, Megaphone, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  {
    title: "Creator-ready logistics",
    desc: "Clean handoffs, shoot-friendly timing, and add-ons built for capture.",
    icon: Camera,
  },
  {
    title: "Brand-forward aesthetics",
    desc: "Editorial settings, premium surfaces, and intentionally curated backdrops.",
    icon: Sparkles,
  },
  {
    title: "Special occasions, elevated",
    desc: "Proposals, birthdays, and celebrations — tailored to look effortless on camera.",
    icon: Heart,
  },
  {
    title: "Music video moments",
    desc: "Nightlife energy, skyline depth, and cinematic pacing with the right set pieces.",
    icon: Film,
  },
  {
    title: "Product & accessory focus",
    desc: "Macro-friendly watch and detail sequences that read premium without noise.",
    icon: Gem,
  },
  {
    title: "Campaign support",
    desc: "Shortlists, bundles, and concierge planning for polished brand deliverables.",
    icon: Megaphone,
  },
];

export function CuratedForContent({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3 md:gap-5", className)}>
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <div
            key={it.title}
            className="relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6 shadow-[0_22px_70px_rgba(0,0,0,0.50)]"
          >
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_220px_at_20%_0%,rgba(215,195,154,0.14),transparent_60%)]" />
            <div className="relative">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[rgba(255,255,255,0.12)] bg-[rgba(0,0,0,0.22)]">
                <Icon className="h-5 w-5 text-[color:var(--lx-gold)]" />
              </div>
              <div className="mt-4 font-[family-name:var(--font-display)] text-xl leading-tight">
                {it.title}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                {it.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

