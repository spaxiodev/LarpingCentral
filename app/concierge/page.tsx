import { ConciergeForm } from "@/components/concierge/concierge-form";
import { Media } from "@/components/media/media";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export default function ConciergePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Media
            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80"
            alt="Concierge"
            className="absolute inset-0"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[radial-gradient(1100px_520px_at_22%_0%,rgba(215,195,154,0.18),transparent_62%)]" />
        </div>

        <Container className="relative pt-10 md:pt-14 pb-14 md:pb-16">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
              Concierge
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl md:text-6xl leading-[0.98]">
              A tailored shortlist — built for the final frame.
            </h1>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
              Share your city, dates, vibe, and budget. We’ll curate premium options
              for real rentals and real experiences — focused on aesthetics, content,
              and unforgettable occasions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Chip tone="gold">Brand-forward</Chip>
              <Chip>Creator-ready</Chip>
              <Chip>Premium pacing</Chip>
            </div>
          </div>
        </Container>
      </section>

      <Container className="mt-12 md:mt-16">
        <SectionHeader
          eyebrow="Inquiry"
          title="Tell us what you’re creating."
          description="The more context you share — vibe references, key moments, and must-haves — the better the shortlist."
        />
        <div className="mt-8">
          <ConciergeForm />
        </div>
      </Container>
    </div>
  );
}

