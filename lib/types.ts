export type PricingType = "hour" | "day" | "package";

export type CategoryKey =
  | "exotic-cars"
  | "watches"
  | "villas"
  | "yachts"
  | "jets"
  | "creators"
  | "packages";

export type VibeTag =
  | "modern"
  | "executive"
  | "nightlife"
  | "coastal"
  | "editorial"
  | "minimalist-luxury";

export type OccasionTag =
  | "content-shoot"
  | "proposal"
  | "birthday"
  | "weekend-escape"
  | "brand-shoot"
  | "music-video";

export type CitySlug =
  | "miami"
  | "los-angeles"
  | "dubai"
  | "montreal"
  | "toronto"
  | "new-york"
  | "las-vegas";

export type BestForTag =
  | "hero-reels"
  | "editorial-stills"
  | "brand-campaigns"
  | "proposal-moments"
  | "music-video-sets"
  | "night-drive"
  | "weekend-escape"
  | "press-day";

export type AddOn = {
  title: string;
  price: number;
  description: string;
};

export type Listing = {
  id: string;
  title: string;
  slug: string;
  category: CategoryKey;
  city: CitySlug;
  country: string;
  price: number;
  pricingType: PricingType;
  images: string[];
  description: string;
  vibeTags: VibeTag[];
  bestFor: BestForTag[];
  features: string[];
  addOns: AddOn[];
  providerName: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  available: boolean;
  packageEligible: boolean;
  occasionTags: OccasionTag[];
};

export type CuratedPackage = {
  id: string;
  title: string;
  slug: string;
  city: CitySlug;
  country: string;
  priceEstimate: number;
  images: string[];
  description: string;
  vibeTags: VibeTag[];
  occasionTags: OccasionTag[];
  whatsIncluded: string[];
  sampleItinerary: Array<{ time: string; detail: string }>;
  optionalUpgrades: AddOn[];
  featured: boolean;
};

export type City = {
  slug: CitySlug;
  name: string;
  country: string;
  heroImage: string;
  shortVibe: string;
  vibeTags: VibeTag[];
};

