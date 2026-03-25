import type {
  AdminAlert,
  AnalyticsSnapshot,
  Booking,
  ID,
  Inquiry,
  Invoice,
  Listing,
  Package,
  SubscriptionPlan,
  Vendor,
  VendorApplication,
  VendorCategory,
} from "@/lib/vendor-types";

function iso(d: Date) {
  return d.toISOString();
}

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function addDays(from: Date, n: number) {
  const d = new Date(from);
  d.setDate(d.getDate() + n);
  return d;
}

function img(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "plan-starter",
    name: "Starter",
    tier: "starter",
    monthlyPrice: 0,
    listingLimit: 3,
    analyticsAccess: "basic",
    featuredCredits: 0,
    verifiedBadgeEligible: false,
    conciergePriority: false,
    supportLevel: "standard",
    placement: "standard",
  },
  {
    id: "plan-pro",
    name: "Pro",
    tier: "pro",
    monthlyPrice: 249,
    listingLimit: 10,
    analyticsAccess: "premium",
    featuredCredits: 2,
    verifiedBadgeEligible: true,
    conciergePriority: true,
    supportLevel: "priority",
    placement: "enhanced",
  },
  {
    id: "plan-elite",
    name: "Elite",
    tier: "elite",
    monthlyPrice: 790,
    listingLimit: 30,
    analyticsAccess: "premium",
    featuredCredits: 8,
    verifiedBadgeEligible: true,
    conciergePriority: true,
    supportLevel: "white_glove",
    placement: "top_opportunities",
  },
];

export const VENDORS: Vendor[] = [
  {
    id: "vendor-noir-drive",
    businessName: "Noir Drive Collective",
    slug: "noir-drive-collective",
    contactName: "Amelia Grant",
    email: "partners@noirdrive.co",
    phone: "+1 (305) 555-0182",
    city: "Miami",
    country: "United States",
    categories: ["exotic-cars", "packages"],
    verified: true,
    plan: "pro",
    commissionRate: 0.18,
    responseTime: { avgMinutes: 42, label: "Avg. 42 min" },
    activeListings: 6,
    totalBookings: 148,
    totalRevenue: 268_420,
    joinedAt: iso(daysAgo(420)),
  },
  {
    id: "vendor-aurum-stays",
    businessName: "Aurum Stays",
    slug: "aurum-stays",
    contactName: "Sofia Malik",
    email: "ops@aurumstays.com",
    phone: "+1 (212) 555-0104",
    city: "New York",
    country: "United States",
    categories: ["villas", "packages"],
    verified: false,
    plan: "starter",
    commissionRate: 0.20,
    responseTime: { avgMinutes: 110, label: "Avg. 1h 50m" },
    activeListings: 2,
    totalBookings: 31,
    totalRevenue: 78_900,
    joinedAt: iso(daysAgo(160)),
  },
  {
    id: "vendor-studio-meridian",
    businessName: "Studio Meridian",
    slug: "studio-meridian",
    contactName: "Ethan Cole",
    email: "hello@studiomeridian.co",
    phone: "+1 (646) 555-0131",
    city: "New York",
    country: "United States",
    categories: ["creators", "packages"],
    verified: true,
    plan: "elite",
    commissionRate: 0.16,
    responseTime: { avgMinutes: 28, label: "Avg. 28 min" },
    activeListings: 4,
    totalBookings: 212,
    totalRevenue: 312_550,
    joinedAt: iso(daysAgo(690)),
  },
];

export const VENDOR_APPLICATIONS: VendorApplication[] = [
  {
    id: "app-001",
    businessName: "Harbor Atelier Charters",
    contactName: "Nina Laurent",
    email: "nina@harboratelier.com",
    phone: "+1 (917) 555-0175",
    city: "New York",
    region: "NY",
    categories: ["yachts"],
    website: "https://harboratelier.com",
    instagram: "https://instagram.com/harboratelier",
    inventorySize: "3 vessels",
    priceRange: "$1,250–$3,500 / hour",
    yearsInBusiness: 6,
    insured: true,
    licensingConfirmed: true,
    additionalDetails:
      "We specialize in editorial pacing, discreet crew, and clean decks for brand shoots and premium proposals.",
    status: "in_review",
    submittedAt: iso(daysAgo(2)),
  },
  {
    id: "app-002",
    businessName: "Gilt Timehouse",
    contactName: "Marcus Reed",
    email: "partnerships@gilttimehouse.com",
    phone: "+1 (305) 555-0147",
    city: "Miami",
    categories: ["watches"],
    website: "https://gilttimehouse.com",
    instagram: "https://instagram.com/gilttimehouse",
    inventorySize: "20+ pieces",
    priceRange: "$95–$380 / day",
    yearsInBusiness: 4,
    insured: true,
    licensingConfirmed: true,
    status: "needs_info",
    additionalDetails:
      "We can provide insured handoff and presentation cases. Requesting guidance on required documentation upload.",
    submittedAt: iso(daysAgo(6)),
  },
  {
    id: "app-003",
    businessName: "Pearl District Motors",
    contactName: "Omar Al-Farsi",
    email: "ops@pearldistrictmotors.ae",
    phone: "+971 55 555 0109",
    city: "Dubai",
    categories: ["exotic-cars"],
    website: "https://pearldistrictmotors.ae",
    instagram: "https://instagram.com/pearldistrictmotors",
    inventorySize: "12 vehicles",
    priceRange: "$280–$920 / hour",
    yearsInBusiness: 9,
    insured: true,
    licensingConfirmed: true,
    status: "approved",
    submittedAt: iso(daysAgo(18)),
  },
];

const VIBE = {
  noir: ["nightlife", "editorial", "modern"],
  executive: ["executive", "minimalist-luxury", "editorial"],
  coastal: ["coastal", "editorial", "minimalist-luxury"],
};

const BEST_FOR = {
  reels: ["hero-reels", "night-drive", "music-video-sets"],
  editorial: ["editorial-stills", "brand-campaigns", "press-day"],
  proposals: ["proposal-moments", "golden-hour", "quiet-luxury"],
};

export const LISTINGS: Listing[] = [
  {
    id: "lst-ndc-001",
    vendorId: "vendor-noir-drive",
    title: "Lamborghini Huracán EVO — Night Drive Set",
    slug: "lamborghini-huracan-evo-night-drive-set",
    category: "exotic-cars",
    city: "Miami",
    country: "United States",
    neighborhood: "Design District",
    pricingAmount: 450,
    pricingType: "hour",
    deposit: 750,
    description:
      "A cinematic supercar setup designed for real rentals and real logistics — polished handoff, clean surfaces, and a smooth capture flow.",
    vibeTags: VIBE.noir,
    bestForTags: BEST_FOR.reels,
    features: ["Content-friendly pickup flow", "Optional chauffeur coordination", "Route timing suggestions"],
    addOns: [
      { title: "Rolling shot operator", price: 350, description: "Driver + capture assistant for 60–90 minutes." },
      { title: "Neon garage access", price: 220, description: "Curated backdrop with controlled lighting." },
    ],
    availabilityRules: "24h notice recommended. Mileage limits set per booking window.",
    images: [
      img("photo-1525609004556-c46c7d6cf023"),
      img("photo-1517520287167-4bbf64a00d66"),
      img("photo-1503376780353-7e6692767b70"),
    ],
    providerNotes: "We prioritize discreet handoffs and brand-safe operations. No misleading claims, no impersonation content.",
    cancellationTerms: "Full refund if cancelled 72h+ prior. Partial fees may apply within 72h.",
    insuranceNotes: "Valid license + deposit required. Insurance confirmation available on request.",
    chauffeurIncluded: false,
    deliveryAvailable: true,
    packageEligible: true,
    featuredRequested: true,
    featured: true,
    status: "active",
    stats: { views30d: 18_420, inquiries30d: 84, bookings30d: 12 },
    updatedAt: iso(daysAgo(1)),
    details: {
      make: "Lamborghini",
      model: "Huracán EVO",
      year: 2022,
      exteriorColor: "Nero / Black",
      interiorColor: "Black",
      horsepower: 631,
      transmission: "semi_auto",
      mileageLimit: "60 miles / 4 hours",
      chauffeurOption: true,
    },
  },
  {
    id: "lst-ndc-002",
    vendorId: "vendor-noir-drive",
    title: "Rolls‑Royce Cullinan — Executive Arrival",
    slug: "rolls-royce-cullinan-executive-arrival",
    category: "exotic-cars",
    city: "Miami",
    country: "United States",
    neighborhood: "Brickell",
    pricingAmount: 680,
    pricingType: "hour",
    deposit: 1200,
    description:
      "Discreet presence with a clean editorial read — ideal for arrivals, lobby scenes, and premium brand moments.",
    vibeTags: VIBE.executive,
    bestForTags: BEST_FOR.editorial,
    features: ["Chauffeur option", "Quiet cabin", "Black-label timing coordination"],
    addOns: [{ title: "Chauffeur (2 hours)", price: 240, description: "Black-glove driver with timeline support." }],
    images: [img("photo-1542362567-b07e54358753"), img("photo-1549924231-f129b911e442"), img("photo-1550355291-bbee04a92027")],
    packageEligible: true,
    featuredRequested: false,
    featured: true,
    status: "active",
    stats: { views30d: 12_140, inquiries30d: 41, bookings30d: 8 },
    updatedAt: iso(daysAgo(4)),
    details: {
      make: "Rolls‑Royce",
      model: "Cullinan",
      year: 2021,
      exteriorColor: "Black",
      interiorColor: "Black / Ivory",
      transmission: "automatic",
      mileageLimit: "80 miles / 4 hours",
      chauffeurOption: true,
    },
  },
  {
    id: "lst-as-001",
    vendorId: "vendor-aurum-stays",
    title: "Glass Penthouse — Skyline Edge",
    slug: "glass-penthouse-skyline-edge",
    category: "villas",
    city: "New York",
    country: "United States",
    neighborhood: "Midtown",
    pricingAmount: 2400,
    pricingType: "day",
    deposit: 1800,
    description:
      "Floor-to-ceiling glass, clean furniture, and negative space brands love. Built for editorial stills and premium interviews.",
    vibeTags: VIBE.executive,
    bestForTags: BEST_FOR.editorial,
    features: ["Natural light zones", "Quiet HVAC", "Wardrobe-friendly neutrals"],
    addOns: [
      { title: "Furniture restyle", price: 220, description: "Minor layout adjustments for a cleaner frame." },
      { title: "Production hold (2 hours)", price: 160, description: "Extra buffer for setup and teardown." },
    ],
    images: [img("photo-1505691723518-36a5ac3b2b9a"), img("photo-1502672260266-1c1ef2d93688"), img("photo-1522708323590-d24dbb6b0267")],
    packageEligible: true,
    featuredRequested: true,
    featured: false,
    status: "pending_review",
    stats: { views30d: 6_980, inquiries30d: 19, bookings30d: 3 },
    updatedAt: iso(daysAgo(2)),
    details: {
      bedrooms: 2,
      bathrooms: 2,
      guests: 6,
      amenities: ["elevator access", "floor-to-ceiling glass", "neutral palette"],
      pool: false,
      skyline: true,
      filmingAllowed: true,
      eventsAllowed: false,
    },
  },
  {
    id: "lst-sm-001",
    vendorId: "vendor-studio-meridian",
    title: "Editorial Photographer — Clean Flash + Natural",
    slug: "editorial-photographer-clean-flash-natural",
    category: "creators",
    city: "New York",
    country: "United States",
    neighborhood: "SoHo",
    pricingAmount: 650,
    pricingType: "package",
    deposit: 0,
    description:
      "A fashion-magazine approach: clean flash, intentional shadows, and premium retouch guidance for brand-safe deliverables.",
    vibeTags: VIBE.executive,
    bestForTags: BEST_FOR.editorial,
    features: ["Look development call", "Shot list alignment", "Delivery timeline included"],
    addOns: [{ title: "On-set assistant", price: 180, description: "Faster transitions + light shaping support." }],
    images: [img("photo-1519741497674-611481863552"), img("photo-1522083165195-3424ed129620"), img("photo-1500530855697-b586d89ba3ee")],
    packageEligible: true,
    featuredRequested: false,
    featured: true,
    status: "active",
    stats: { views30d: 9_240, inquiries30d: 56, bookings30d: 17 },
    updatedAt: iso(daysAgo(3)),
    details: {
      role: "photographer",
      capabilities: ["editorial stills", "brand portraits", "product detail"],
      turnaroundTime: "48–72h selects, 7–10 days full gallery",
      styleTags: ["clean flash", "soft daylight", "editorial contrast"],
      packageSupport: true,
    },
  },
];

export const PACKAGES: Package[] = [
  {
    id: "pkg-ndc-001",
    vendorId: "vendor-noir-drive",
    title: "Night Drive + Reels Capture Package",
    mood: "Cinematic nightlife pacing with clean logistics.",
    vibeTags: ["nightlife", "editorial", "modern"],
    sampleItinerary: [
      { time: "8:15 PM", detail: "Detail macros + garage frames" },
      { time: "9:05 PM", detail: "Rolling sequences + city reflections" },
      { time: "10:10 PM", detail: "Final pull-up + hero frame" },
    ],
    includedListingIds: ["lst-ndc-001"],
    priceEstimate: 1850,
    upgrades: [{ title: "Second camera angle", price: 220, description: "Adds coverage and depth to the final edit." }],
    city: "Miami",
    featureImage: img("photo-1519681393784-d120267933ba"),
    visible: true,
    updatedAt: iso(daysAgo(5)),
  },
  {
    id: "pkg-sm-001",
    vendorId: "vendor-studio-meridian",
    title: "Executive Editorial Session",
    mood: "Tailored, brand-safe editorial for founders and teams.",
    vibeTags: ["executive", "minimalist-luxury", "editorial"],
    sampleItinerary: [
      { time: "10:00 AM", detail: "Portrait series + clean hero frames" },
      { time: "11:15 AM", detail: "Product detail sequence (optional)" },
      { time: "12:00 PM", detail: "Alternate looks + final selects review" },
    ],
    includedListingIds: ["lst-sm-001"],
    priceEstimate: 980,
    upgrades: [{ title: "Same-day selects", price: 180, description: "Priority edits delivered within 24 hours." }],
    city: "New York",
    featureImage: img("photo-1500530855697-b586d89ba3ee"),
    visible: true,
    updatedAt: iso(daysAgo(9)),
  },
];

export const INQUIRIES: Inquiry[] = [
  {
    id: "inq-1001",
    listingId: "lst-ndc-001",
    vendorId: "vendor-noir-drive",
    customerName: "Jordan Rivera",
    customerEmail: "jordan.r@example.com",
    city: "Miami",
    dates: { start: iso(addDays(new Date(), 5)), end: iso(addDays(new Date(), 5)), flexible: true },
    budget: 2400,
    purpose: "content",
    message:
      "Looking for a 2–3 hour window for a brand-safe reels shoot. Clean handoff, minimal waiting, and a suggested route would be ideal.",
    status: "new",
    createdAt: iso(daysAgo(0)),
    thread: [
      {
        id: "msg-1",
        author: "customer",
        body: "Looking for a 2–3 hour window for a brand-safe reels shoot. Clean handoff, minimal waiting, and a suggested route would be ideal.",
        createdAt: iso(daysAgo(0)),
      },
    ],
    internalNotes: "High intent. Offer rolling operator add-on.",
  },
  {
    id: "inq-1002",
    listingId: "lst-as-001",
    vendorId: "vendor-aurum-stays",
    customerName: "Priya Shah",
    customerEmail: "priya.s@example.com",
    city: "New York",
    dates: { start: iso(addDays(new Date(), 14)), end: iso(addDays(new Date(), 14)) },
    budget: 3800,
    purpose: "brand_shoot",
    message:
      "We need a clean penthouse for a 6-hour brand shoot. Filming allowed. We’ll be a small crew with a strict schedule.",
    status: "replied",
    createdAt: iso(daysAgo(3)),
    thread: [
      { id: "msg-1", author: "customer", body: "We need a clean penthouse for a 6-hour brand shoot.", createdAt: iso(daysAgo(3)) },
      {
        id: "msg-2",
        author: "vendor",
        body: "Confirmed filming is permitted. Share your crew size + call sheet, and we’ll align on access timing and a clean reset plan.",
        createdAt: iso(daysAgo(2)),
      },
    ],
  },
  {
    id: "inq-1003",
    packageId: "pkg-sm-001",
    vendorId: "vendor-studio-meridian",
    customerName: "Avery Kim",
    customerEmail: "avery.k@example.com",
    city: "New York",
    dates: { start: iso(addDays(new Date(), 9)), end: iso(addDays(new Date(), 9)) },
    budget: 1400,
    purpose: "brand_shoot",
    message:
      "Need founder portraits + a few product frames. We care about editorial feel and quick selects.",
    status: "high_value",
    createdAt: iso(daysAgo(1)),
    thread: [
      { id: "msg-1", author: "customer", body: "Need founder portraits + a few product frames.", createdAt: iso(daysAgo(1)) },
      {
        id: "msg-2",
        author: "vendor",
        body: "Perfect. Share 3 reference frames + wardrobe palette and I’ll propose a shot list and timing plan.",
        createdAt: iso(daysAgo(1)),
      },
    ],
    internalNotes: "Offer same-day selects upgrade.",
  },
];

export const BOOKINGS: Booking[] = [
  {
    id: "bk-9001",
    vendorId: "vendor-noir-drive",
    listingId: "lst-ndc-002",
    inquiryId: "inq-1001",
    status: "confirmed",
    startAt: iso(addDays(new Date(), 6)),
    endAt: iso(addDays(new Date(), 6)),
    subtotal: 2040,
    commissionAmount: 367.2,
    vendorPayout: 1672.8,
    createdAt: iso(daysAgo(1)),
  },
  {
    id: "bk-9002",
    vendorId: "vendor-studio-meridian",
    packageId: "pkg-sm-001",
    inquiryId: "inq-1003",
    status: "completed",
    startAt: iso(daysAgo(18)),
    endAt: iso(daysAgo(18)),
    subtotal: 980,
    commissionAmount: 156.8,
    vendorPayout: 823.2,
    createdAt: iso(daysAgo(20)),
  },
];

export const INVOICES: Invoice[] = [
  {
    id: "inv-2026-03-noir",
    vendorId: "vendor-noir-drive",
    periodLabel: "Mar 2026",
    status: "open",
    amount: 249 + 220,
    lineItems: [
      { label: "Pro plan — monthly", amount: 249 },
      { label: "Featured placement add-on (1 credit)", amount: 220 },
    ],
    issuedAt: iso(daysAgo(8)),
    dueAt: iso(addDays(daysAgo(8), 14)),
  },
  {
    id: "inv-2026-02-meridian",
    vendorId: "vendor-studio-meridian",
    periodLabel: "Feb 2026",
    status: "paid",
    amount: 790,
    lineItems: [{ label: "Elite plan — monthly", amount: 790 }],
    issuedAt: iso(daysAgo(38)),
  },
];

export const PAYOUTS: Array<{
  vendorId: ID;
  current: {
    commissionRate: number;
    totalCommissionsPaid: number;
    nextPayoutDate: string;
    nextPayoutAmount: number;
    payoutMethodLabel: string;
  };
  history: Array<{
    id: ID;
    status: "paid" | "failed";
    paidAt: string;
    amount: number;
    methodLabel: string;
  }>;
}> = [
  {
    vendorId: "vendor-noir-drive",
    current: {
      commissionRate: 0.18,
      totalCommissionsPaid: 18_220,
      nextPayoutDate: iso(addDays(new Date(), 3)),
      nextPayoutAmount: 4820,
      payoutMethodLabel: "Bank transfer (•••• 1042)",
    },
    history: [
      { id: "po-1", status: "paid", paidAt: iso(daysAgo(14)), amount: 6120, methodLabel: "Bank transfer (•••• 1042)" },
      { id: "po-2", status: "paid", paidAt: iso(daysAgo(28)), amount: 5740, methodLabel: "Bank transfer (•••• 1042)" },
    ],
  },
  {
    vendorId: "vendor-aurum-stays",
    current: {
      commissionRate: 0.2,
      totalCommissionsPaid: 3_180,
      nextPayoutDate: iso(addDays(new Date(), 5)),
      nextPayoutAmount: 1640,
      payoutMethodLabel: "Payout method (setup pending)",
    },
    history: [{ id: "po-3", status: "paid", paidAt: iso(daysAgo(21)), amount: 980, methodLabel: "Bank transfer (•••• 8803)" }],
  },
  {
    vendorId: "vendor-studio-meridian",
    current: {
      commissionRate: 0.16,
      totalCommissionsPaid: 22_610,
      nextPayoutDate: iso(addDays(new Date(), 2)),
      nextPayoutAmount: 3920,
      payoutMethodLabel: "Bank transfer (•••• 5512)",
    },
    history: [
      { id: "po-4", status: "paid", paidAt: iso(daysAgo(12)), amount: 4280, methodLabel: "Bank transfer (•••• 5512)" },
      { id: "po-5", status: "paid", paidAt: iso(daysAgo(26)), amount: 4010, methodLabel: "Bank transfer (•••• 5512)" },
    ],
  },
];

export const ANALYTICS: AnalyticsSnapshot[] = [
  {
    vendorId: "vendor-noir-drive",
    rangeLabel: "Last 30 days",
    totals: {
      views: 48_120,
      inquiries: 214,
      bookings: 28,
      estimatedRevenue: 62_400,
      conversionRate: 28 / 214,
      avgResponseMinutes: 42,
    },
    series: {
      views: [920, 1120, 980, 1430, 1260, 1640, 1380, 1550, 1420, 1580, 1720, 1600, 1780, 1840],
      inquiries: [6, 7, 5, 10, 9, 12, 8, 11, 9, 12, 14, 11, 13, 15],
      bookings: [0, 1, 0, 2, 1, 2, 1, 2, 1, 1, 3, 2, 2, 3],
    },
    topListings: [
      {
        listingId: "lst-ndc-001",
        title: "Huracán EVO — Night Drive Set",
        views: 18_420,
        inquiries: 84,
        bookings: 12,
        conversionRate: 12 / 84,
      },
      {
        listingId: "lst-ndc-002",
        title: "Cullinan — Executive Arrival",
        views: 12_140,
        inquiries: 41,
        bookings: 8,
        conversionRate: 8 / 41,
      },
    ],
    topCities: [
      { city: "Miami", views: 31_220, inquiries: 148, bookings: 19 },
      { city: "Los Angeles", views: 9_840, inquiries: 38, bookings: 5 },
      { city: "New York", views: 7_060, inquiries: 28, bookings: 4 },
    ],
    promotedResults: { spend: 440, upliftViewsPct: 0.22, upliftInquiriesPct: 0.14 },
  },
  {
    vendorId: "vendor-aurum-stays",
    rangeLabel: "Last 30 days",
    totals: {
      views: 12_980,
      inquiries: 58,
      bookings: 6,
      estimatedRevenue: 18_900,
      conversionRate: 6 / 58,
      avgResponseMinutes: 110,
    },
    series: {
      views: [260, 340, 380, 420, 510, 430, 460, 520, 610, 760, 840, 720, 690, 780],
      inquiries: [1, 2, 2, 2, 3, 2, 2, 3, 3, 4, 5, 4, 4, 5],
      bookings: [0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1],
    },
    topListings: [
      {
        listingId: "lst-as-001",
        title: "Glass Penthouse — Skyline Edge",
        views: 6_980,
        inquiries: 19,
        bookings: 3,
        conversionRate: 3 / 19,
      },
    ],
    topCities: [{ city: "New York", views: 12_980, inquiries: 58, bookings: 6 }],
  },
];

export const ADMIN_ALERTS: AdminAlert[] = [
  {
    id: "aa-1",
    severity: "warning",
    title: "3 partner applications need review",
    description: "Two are missing documentation; one is ready for approval.",
    createdAt: iso(daysAgo(0)),
    href: "/admin/applications",
    contextTags: ["applications", "ops"],
  },
  {
    id: "aa-2",
    severity: "info",
    title: "Featured inventory running low in Miami",
    description: "Consider allocating 2 additional featured credits.",
    createdAt: iso(daysAgo(1)),
    href: "/admin/listings",
    contextTags: ["featured", "miami"],
  },
];

export const ADMIN_MARKETPLACE_KPIS = {
  marketplaceRevenue30d: 184_200,
  pendingApplications: VENDOR_APPLICATIONS.filter((a) => a.status === "submitted" || a.status === "in_review" || a.status === "needs_info").length,
  activeVendors: VENDORS.length,
  activeListings: LISTINGS.filter((l) => l.status === "active").length,
  inquiryVolume30d: INQUIRIES.length * 24,
  featuredInventory: LISTINGS.filter((l) => l.featured).length,
  cityPerformance: [
    { city: "Miami", views: 84_220, inquiries: 492, bookings: 64 },
    { city: "New York", views: 61_480, inquiries: 338, bookings: 52 },
    { city: "Los Angeles", views: 52_910, inquiries: 301, bookings: 44 },
    { city: "Dubai", views: 46_770, inquiries: 240, bookings: 39 },
  ],
};

export function vendorById(id: ID) {
  return VENDORS.find((v) => v.id === id);
}

export function listingById(id: ID) {
  return LISTINGS.find((l) => l.id === id);
}

export function packageById(id: ID) {
  return PACKAGES.find((p) => p.id === id);
}

export function planByTier(tier: SubscriptionPlan["tier"]) {
  return SUBSCRIPTION_PLANS.find((p) => p.tier === tier);
}

export function categoryLabel(key: VendorCategory) {
  return key
    .split("-")
    .map((w) => w.slice(0, 1).toUpperCase() + w.slice(1))
    .join(" ");
}

