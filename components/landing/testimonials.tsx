import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

const quotes = [
  {
    name: "Creative Director",
    city: "Los Angeles",
    quote:
      "Larping Central feels like a concierge for visuals. Every pick was clean, brand-forward, and camera-ready.",
  },
  {
    name: "Founder",
    city: "New York",
    quote:
      "The experience was tailored without being flashy. Premium pacing, clear details, and a polished outcome.",
  },
  {
    name: "Content Creator",
    city: "Miami",
    quote:
      "The bundles are genuinely useful — you can build a whole weekend of scenes without chaos.",
  },
];

export function Testimonials({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3 md:gap-5", className)}>
      {quotes.map((q) => (
        <div
          key={q.name}
          className="lx-noise relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6 shadow-[0_26px_70px_rgba(0,0,0,0.50)]"
        >
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_220px_at_30%_0%,rgba(215,195,154,0.14),transparent_60%)]" />
          <div className="relative">
            <div className="flex items-center gap-1 text-[color:var(--lx-gold)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--lx-text)]">
              “{q.quote}”
            </p>
            <div className="mt-5 text-sm text-[color:var(--lx-muted)]">
              {q.name} <span className="text-[color:var(--lx-faint)]">•</span>{" "}
              {q.city}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

