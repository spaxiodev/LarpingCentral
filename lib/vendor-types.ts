export type ID = string;

export type VendorCategory =
  | "exotic-cars"
  | "watches"
  | "villas"
  | "yachts"
  | "aviation"
  | "creators"
  | "packages";

export const VENDOR_CATEGORY_LABEL: Record<VendorCategory, string> = {
  "exotic-cars": "Exotic Cars",
  watches: "Luxury Watches",
  villas: "Villas & Penthouses",
  yachts: "Yachts",
  aviation: "Aviation Experiences",
  creators: "Creators & Shoots",
  packages: "Curated Packages",
};

export type VendorPlanTier = "starter" | "pro" | "elite";

export type Vendor = {
  id: ID;
  businessName: string;
  slug: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  categories: VendorCategory[];
  verified: boolean;
  plan: VendorPlanTier;
  commissionRate: number; // 0.18 = 18%
  responseTime: {
    avgMinutes: number;
    label: string;
  };
  activeListings: number;
  totalBookings: number;
  totalRevenue: number;
  joinedAt: string; // ISO
};

export type VendorApplicationStatus =
  | "submitted"
  | "in_review"
  | "needs_info"
  | "approved"
  | "rejected";

export type VendorApplication = {
  id: ID;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  region?: string;
  categories: VendorCategory[];
  website?: string;
  instagram?: string;
  inventorySize?: string;
  priceRange?: string;
  yearsInBusiness?: number;
  insured: boolean;
  licensingConfirmed: boolean;
  additionalDetails?: string;
  status: VendorApplicationStatus;
  submittedAt: string; // ISO
};

export type ListingStatus = "draft" | "pending_review" | "active" | "paused" | "archived" | "rejected";

export type PricingType = "hour" | "day" | "package" | "custom";

export type ListingBase = {
  id: ID;
  vendorId: ID;
  title: string;
  slug: string;
  category: VendorCategory;
  city: string;
  country: string;
  neighborhood?: string;
  pricingAmount: number;
  pricingType: PricingType;
  deposit?: number;
  description: string;
  vibeTags: string[];
  bestForTags: string[];
  features: string[];
  addOns: Array<{ title: string; price: number; description?: string }>;
  availabilityRules?: string;
  images: string[];
  providerNotes?: string;
  cancellationTerms?: string;
  insuranceNotes?: string;
  chauffeurIncluded?: boolean;
  deliveryAvailable?: boolean;
  packageEligible?: boolean;
  featuredRequested?: boolean;
  featured?: boolean;
  status: ListingStatus;
  stats: {
    views30d: number;
    inquiries30d: number;
    bookings30d: number;
  };
  updatedAt: string; // ISO
};

export type ExoticCarDetails = {
  make: string;
  model: string;
  year: number;
  exteriorColor?: string;
  interiorColor?: string;
  horsepower?: number;
  transmission?: "automatic" | "manual" | "semi_auto";
  mileageLimit?: string;
  chauffeurOption?: boolean;
};

export type WatchDetails = {
  brand: string;
  model: string;
  condition?: "new" | "excellent" | "very_good" | "good";
  sizeMm?: number;
  material?: string;
  rentalTerm?: string;
};

export type VillaDetails = {
  bedrooms?: number;
  bathrooms?: number;
  guests?: number;
  amenities?: string[];
  pool?: boolean;
  skyline?: boolean;
  filmingAllowed?: boolean;
  eventsAllowed?: boolean;
};

export type YachtDetails = {
  lengthFt?: number;
  guestCapacity?: number;
  crewIncluded?: boolean;
  departureMarina?: string;
  sunsetPackageAvailable?: boolean;
};

export type AviationDetails = {
  aircraftType?: string;
  staticSetOrCharterPartner?: "static_set" | "charter_partner";
  location?: string;
  photoAccessRules?: string;
};

export type CreatorDetails = {
  role?: "photographer" | "videographer" | "drone" | "editor" | "team";
  capabilities?: string[];
  turnaroundTime?: string;
  styleTags?: string[];
  packageSupport?: boolean;
};

export type Listing =
  | (ListingBase & { category: "exotic-cars"; details: ExoticCarDetails })
  | (ListingBase & { category: "watches"; details: WatchDetails })
  | (ListingBase & { category: "villas"; details: VillaDetails })
  | (ListingBase & { category: "yachts"; details: YachtDetails })
  | (ListingBase & { category: "aviation"; details: AviationDetails })
  | (ListingBase & { category: "creators"; details: CreatorDetails })
  | (ListingBase & { category: "packages"; details: Record<string, never> });

export type Package = {
  id: ID;
  vendorId: ID;
  title: string;
  mood: string;
  vibeTags: string[];
  sampleItinerary: Array<{ time: string; detail: string }>;
  includedListingIds: ID[];
  priceEstimate: number;
  upgrades: Array<{ title: string; price: number; description?: string }>;
  city: string;
  featureImage?: string;
  visible: boolean;
  updatedAt: string; // ISO
};

export type InquiryStatus = "new" | "replied" | "confirmed" | "declined" | "follow_up" | "high_value";

export type Inquiry = {
  id: ID;
  listingId?: ID;
  packageId?: ID;
  vendorId: ID;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  city: string;
  dates: { start: string; end: string; flexible?: boolean };
  budget?: number;
  purpose: "content" | "event" | "brand_shoot" | "proposal" | "travel" | "other";
  message: string;
  status: InquiryStatus;
  createdAt: string; // ISO
  thread: Array<{
    id: ID;
    author: "customer" | "vendor";
    body: string;
    createdAt: string; // ISO
  }>;
  internalNotes?: string;
};

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type Booking = {
  id: ID;
  vendorId: ID;
  listingId?: ID;
  packageId?: ID;
  inquiryId?: ID;
  status: BookingStatus;
  startAt: string; // ISO
  endAt: string; // ISO
  subtotal: number;
  commissionAmount: number;
  vendorPayout: number;
  createdAt: string; // ISO
};

export type SubscriptionPlan = {
  id: ID;
  name: "Starter" | "Pro" | "Elite";
  tier: VendorPlanTier;
  monthlyPrice: number;
  listingLimit: number;
  analyticsAccess: "basic" | "premium";
  featuredCredits: number;
  verifiedBadgeEligible: boolean;
  conciergePriority: boolean;
  supportLevel: "standard" | "priority" | "white_glove";
  placement: "standard" | "enhanced" | "top_opportunities";
};

export type Invoice = {
  id: ID;
  vendorId: ID;
  periodLabel: string; // "Mar 2026"
  status: "paid" | "open" | "void";
  amount: number;
  lineItems: Array<{ label: string; amount: number }>;
  issuedAt: string; // ISO
  dueAt?: string; // ISO
};

export type Payout = {
  id: ID;
  vendorId: ID;
  status: "scheduled" | "paid" | "failed";
  nextPayoutDate?: string; // ISO
  amount: number;
  bookings: Array<{ bookingId: ID; amount: number }>;
  paidAt?: string; // ISO
  methodLabel?: string; // "Bank transfer (•••• 1042)"
};

export type AnalyticsSnapshot = {
  vendorId: ID;
  rangeLabel: string; // "Last 30 days"
  totals: {
    views: number;
    inquiries: number;
    bookings: number;
    estimatedRevenue: number;
    conversionRate: number; // 0..1
    avgResponseMinutes: number;
  };
  series: {
    views: number[];
    inquiries: number[];
    bookings: number[];
  };
  topListings: Array<{
    listingId: ID;
    title: string;
    views: number;
    inquiries: number;
    bookings: number;
    conversionRate: number;
  }>;
  topCities: Array<{ city: string; views: number; inquiries: number; bookings: number }>;
  promotedResults?: {
    spend: number;
    upliftViewsPct: number;
    upliftInquiriesPct: number;
  };
};

export type AdminAlert = {
  id: ID;
  severity: "info" | "warning" | "critical";
  title: string;
  description?: string;
  createdAt: string; // ISO
  href?: string;
  contextTags?: string[];
};

