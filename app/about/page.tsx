import { Media } from "@/components/media/media";
import { ConciergeBanner } from "@/components/landing/concierge-banner";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Media
            src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=2400&q=80"
            alt="Larping Central"
            className="absolute inset-0"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[radial-gradient(1100px_520px_at_22%_0%,rgba(215,195,154,0.18),transparent_62%)]" />
        </div>

        <Container className="relative pt-10 md:pt-14 pb-14 md:pb-16">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              About
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[0.98]">
              A curated marketplace for premium scenes.
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
              Larping Central brings luxury rentals and creator-ready experiences
              into one cinematic marketplace — designed for brands, creators,
              celebrations, and special moments.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip tone="gold">Brand-forward</Chip>
              <Chip>Creator-ready</Chip>
              <Chip>Concierge supported</Chip>
            </div>
          </div>
        </Container>
      </section>

      <Container className="mt-14 md:mt-20">
        <SectionHeader
          eyebrow="Positioning"
          title="Luxury — without deception."
          description="Larping Central is not for fraud, impersonation, or misleading claims. The platform is intentionally positioned for real rentals and real experiences — focused on aesthetics, content creation, events, and premium moments."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Curated, not cluttered",
              desc: "We prioritize premium options that photograph well: clean lines, controlled lighting, and intentional backdrops.",
            },
            {
              title: "Built for production flow",
              desc: "Add-ons, timing guidance, and creator partnerships — so you can shoot with confidence and keep the pace clean.",
            },
            {
              title: "Concierge-level service",
              desc: "If you’d rather not hunt, tell us your city, dates, vibe, and budget — we’ll curate a shortlist.",
            },
          ].map((b) => (
            <div
              key={b.title}
              className="relative overflow-hidden rounded-[26px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] p-6 shadow-[0_22px_70px_rgba(0,0,0,0.50)]"
            >
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(900px_220px_at_20%_0%,rgba(215,195,154,0.14),transparent_60%)]" />
              <div className="relative">
                <div className="font-[family-name:var(--font-display)] text-2xl leading-tight">
                  {b.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <ConciergeBanner />
      </Container>
    </div>
  );
}

