import { CategoryShowcase } from "@/components/landing/category-showcase";
import { ConciergeBanner } from "@/components/landing/concierge-banner";
import { CuratedForContent } from "@/components/landing/curated-for-content";
import { DestinationTicker } from "@/components/landing/destination-ticker";
import { LandingHero } from "@/components/landing/hero";
import { PackageSpotlight } from "@/components/landing/package-spotlight";
import { Testimonials } from "@/components/landing/testimonials";
import { MobileCitiesRow } from "@/components/mobile/cities-row";
import { MobileFeaturedScroll } from "@/components/mobile/featured-scroll";
import { MobileHero } from "@/components/mobile/mobile-hero";
import { ListingMosaic } from "@/components/listings/listing-mosaic";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { LISTINGS } from "@/lib/mock-data";

export default function Home() {
  const featured = LISTINGS.filter((l) => l.featured).slice(0, 7);
  const mobileFeatured = LISTINGS.filter((l) => l.featured).slice(0, 8);

  return (
    <div>
      {/* Mobile-first experience */}
      <MobileHero />
      <MobileFeaturedScroll listings={mobileFeatured} title="Featured near you" />

      {/* Mobile cities quick-access */}
      <MobileCitiesRow />

      {/* Desktop hero — hidden on mobile */}
      <div className="hidden md:block">
        <LandingHero />
      </div>

      <Container className="mt-14 md:mt-20">
        <SectionHeader
          eyebrow="Browse the lifestyle"
          title="From supercars to penthouses — curated as a visual marketplace."
          description="Explore categories designed for creators, brands, and special occasions. Every option is selected to look premium on camera — clean surfaces, intentional backdrops, and smooth logistics."
        />
        <div className="mt-8 md:mt-10">
          <CategoryShowcase />
        </div>
      </Container>

      <Container className="mt-14 md:mt-20">
        <DestinationTicker />
      </Container>

      {/* Featured grid — desktop only (mobile gets the horizontal scroll above) */}
      <Container className="hidden md:block mt-14 md:mt-24">
        <SectionHeader
          eyebrow="Featured"
          title="High-impact picks — cinematic, polished, and ready to book."
          description="A rotating selection of listings that consistently photograph beautifully — from reflective city nights to clean daylight interiors."
        />
        <div className="mt-8 md:mt-10">
          <ListingMosaic items={featured} />
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Curated for content"
          title="Designed for creators, brands, and unforgettable occasions."
          description="Larping Central is built for real rentals and real experiences — curated around aesthetics, production flow, and premium pacing. No deception. No clout theater."
        />
        <div className="mt-8 md:mt-10">
          <CuratedForContent />
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Premium packages"
          title="Bundles that feel like a campaign — not a checklist."
          description="Packages combine settings, vehicles, and creator support into cohesive experiences designed to film beautifully."
        />
        <div className="mt-8 md:mt-10">
          <PackageSpotlight />
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <SectionHeader
          eyebrow="Social proof"
          title="Trusted for premium visuals."
          description="Tasteful, brand-forward feedback from teams who care about the final frame."
        />
        <div className="mt-8 md:mt-10">
          <Testimonials />
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <ConciergeBanner />
      </Container>
    </div>
  );
}
