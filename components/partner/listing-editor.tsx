"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BadgeCheck, Camera, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Field, Input, Select, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import { VENDOR_CATEGORY_LABEL, type Listing, type PricingType, type VendorCategory } from "@/lib/vendor-types";

type Mode = "create" | "edit";

type EditorProps =
  | { mode: "create"; initialTemplate: Listing }
  | { mode: "edit"; listing: Listing };

type ToggleKey =
  | "chauffeurIncluded"
  | "deliveryAvailable"
  | "packageEligible"
  | "featuredRequested";

const PRICING_TYPES: Array<{ key: PricingType; label: string }> = [
  { key: "hour", label: "Hour" },
  { key: "day", label: "Day" },
  { key: "package", label: "Package" },
  { key: "custom", label: "Custom" },
];

function toSlug(v: string) {
  return v
    .trim()
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function PillToggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full items-start justify-between gap-3 rounded-[16px] border px-4 py-3 text-left transition-[border,background] bg-white/5",
        checked ? "border-[rgba(215,195,154,0.30)]" : "border-white/10 hover:bg-white/7",
      )}
    >
      <div className="min-w-0">
        <div className="text-sm text-[color:var(--lx-text)]">{label}</div>
        {hint ? <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{hint}</div> : null}
      </div>
      <span
        aria-hidden
        className={
          "relative mt-1 h-6 w-11 rounded-full border transition-colors " +
          (checked
            ? "border-[rgba(215,195,154,0.38)] bg-[rgba(215,195,154,0.90)]"
            : "border-white/12 bg-white/10")
        }
      >
        <span
          className={
            "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full shadow-[0_10px_22px_rgba(0,0,0,0.35)] transition-transform " +
            (checked ? "translate-x-5 bg-black" : "translate-x-1 bg-white/70")
          }
        />
      </span>
    </button>
  );
}

function MediaUploaderPlaceholder() {
  return (
    <div className="rounded-[20px] border border-dashed border-white/14 bg-white/4 px-5 py-7">
      <div className="flex flex-col items-center text-center">
        <div className="rounded-[16px] border border-white/10 bg-white/5 p-3">
          <Camera className="h-5 w-5 text-[color:var(--lx-gold)]" />
        </div>
        <div className="mt-3 text-sm text-[color:var(--lx-text)]">Gallery upload (placeholder)</div>
        <div className="mt-1 max-w-md text-xs leading-relaxed text-[color:var(--lx-muted)]">
          This is UI-only for now. Future Supabase storage integration can slot in here (drag & drop, ordering, and
          moderated assets).
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="metal" size="sm" type="button">
            Add images
          </Button>
          <Button variant="ghost" size="sm" type="button">
            Manage order
          </Button>
        </div>
      </div>
    </div>
  );
}

function CategorySpecificFields({ listing }: { listing: Listing }) {
  if (listing.category === "exotic-cars") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Make">
          <Input defaultValue={listing.details.make} placeholder="Lamborghini" />
        </Field>
        <Field label="Model">
          <Input defaultValue={listing.details.model} placeholder="Huracán EVO" />
        </Field>
        <Field label="Year">
          <Input defaultValue={String(listing.details.year)} inputMode="numeric" />
        </Field>
        <Field label="Exterior color">
          <Input defaultValue={listing.details.exteriorColor ?? ""} placeholder="Nero / Black" />
        </Field>
        <Field label="Interior color">
          <Input defaultValue={listing.details.interiorColor ?? ""} placeholder="Black / Ivory" />
        </Field>
        <Field label="Transmission">
          <Select defaultValue={listing.details.transmission ?? "automatic"}>
            <option value="automatic">Automatic</option>
            <option value="manual">Manual</option>
            <option value="semi_auto">Semi-auto</option>
          </Select>
        </Field>
        <Field label="Horsepower">
          <Input defaultValue={listing.details.horsepower ? String(listing.details.horsepower) : ""} placeholder="631" />
        </Field>
        <Field label="Mileage limit">
          <Input defaultValue={listing.details.mileageLimit ?? ""} placeholder="60 miles / 4 hours" />
        </Field>
        <Field label="Chauffeur option">
          <Select defaultValue={listing.details.chauffeurOption ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
      </div>
    );
  }

  if (listing.category === "watches") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Brand">
          <Input defaultValue={listing.details.brand} placeholder="Rolex" />
        </Field>
        <Field label="Model">
          <Input defaultValue={listing.details.model} placeholder="Day-Date" />
        </Field>
        <Field label="Material">
          <Input defaultValue={listing.details.material ?? ""} placeholder="Stainless steel" />
        </Field>
        <Field label="Condition">
          <Select defaultValue={listing.details.condition ?? "excellent"}>
            <option value="new">New</option>
            <option value="excellent">Excellent</option>
            <option value="very_good">Very good</option>
            <option value="good">Good</option>
          </Select>
        </Field>
        <Field label="Size (mm)">
          <Input defaultValue={listing.details.sizeMm ? String(listing.details.sizeMm) : ""} placeholder="40" />
        </Field>
        <Field label="Rental term">
          <Input defaultValue={listing.details.rentalTerm ?? ""} placeholder="Day rental / Weekend" />
        </Field>
      </div>
    );
  }

  if (listing.category === "villas") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Bedrooms">
          <Input defaultValue={listing.details.bedrooms ? String(listing.details.bedrooms) : ""} inputMode="numeric" />
        </Field>
        <Field label="Bathrooms">
          <Input defaultValue={listing.details.bathrooms ? String(listing.details.bathrooms) : ""} inputMode="numeric" />
        </Field>
        <Field label="Guests">
          <Input defaultValue={listing.details.guests ? String(listing.details.guests) : ""} inputMode="numeric" />
        </Field>
        <Field label="Pool">
          <Select defaultValue={listing.details.pool ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
        <Field label="Skyline">
          <Select defaultValue={listing.details.skyline ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
        <Field label="Filming allowed">
          <Select defaultValue={listing.details.filmingAllowed ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
        <Field label="Events allowed">
          <Select defaultValue={listing.details.eventsAllowed ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
      </div>
    );
  }

  if (listing.category === "yachts") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Length (ft)">
          <Input defaultValue={listing.details.lengthFt ? String(listing.details.lengthFt) : ""} placeholder="52" />
        </Field>
        <Field label="Guest capacity">
          <Input defaultValue={listing.details.guestCapacity ? String(listing.details.guestCapacity) : ""} placeholder="12" />
        </Field>
        <Field label="Crew included">
          <Select defaultValue={listing.details.crewIncluded ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
        <Field label="Departure marina">
          <Input defaultValue={listing.details.departureMarina ?? ""} placeholder="Miami Beach Marina" />
        </Field>
        <Field label="Sunset package available">
          <Select defaultValue={listing.details.sunsetPackageAvailable ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
      </div>
    );
  }

  if (listing.category === "aviation") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Aircraft type">
          <Input defaultValue={listing.details.aircraftType ?? ""} placeholder="Gulfstream-style interior" />
        </Field>
        <Field label="Static set or charter partner">
          <Select defaultValue={listing.details.staticSetOrCharterPartner ?? "static_set"}>
            <option value="static_set">Static set</option>
            <option value="charter_partner">Charter partner</option>
          </Select>
        </Field>
        <Field label="Airport / set location">
          <Input defaultValue={listing.details.location ?? ""} placeholder="Tarmac set location" />
        </Field>
        <Field label="Photo access rules">
          <Textarea defaultValue={listing.details.photoAccessRules ?? ""} placeholder="Access windows, restrictions, crew flow…" />
        </Field>
      </div>
    );
  }

  if (listing.category === "creators") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Field label="Role">
          <Select defaultValue={listing.details.role ?? "photographer"}>
            <option value="photographer">Photographer</option>
            <option value="videographer">Videographer</option>
            <option value="drone">Drone</option>
            <option value="editor">Editor</option>
            <option value="team">Team</option>
          </Select>
        </Field>
        <Field label="Turnaround time">
          <Input defaultValue={listing.details.turnaroundTime ?? ""} placeholder="48–72h selects, 7–10 days full" />
        </Field>
        <Field label="Package support">
          <Select defaultValue={listing.details.packageSupport ? "yes" : "no"}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </Select>
        </Field>
        <Field label="Capabilities">
          <Input defaultValue={(listing.details.capabilities ?? []).join(", ")} placeholder="editorial stills, video, drone…" />
        </Field>
        <Field label="Style tags">
          <Input defaultValue={(listing.details.styleTags ?? []).join(", ")} placeholder="clean flash, soft daylight…" />
        </Field>
      </div>
    );
  }

  return null;
}

export function ListingEditor(props: EditorProps) {
  const mode: Mode = props.mode;
  const base: Listing =
    props.mode === "edit"
      ? props.listing
      : ({
          ...props.initialTemplate,
          id: "draft-new",
          slug: toSlug(props.initialTemplate.title),
          title: "",
          status: "draft",
          featured: false,
          featuredRequested: false,
          stats: { views30d: 0, inquiries30d: 0, bookings30d: 0 },
        } as Listing);

  const [listing, setListing] = React.useState<Listing>(base);
  const [tab, setTab] = React.useState<"core" | "details" | "availability" | "policies">("core");
  const [saved, setSaved] = React.useState(false);

  const category = listing.category;

  const categories = Object.entries(VENDOR_CATEGORY_LABEL) as Array<[VendorCategory, string]>;

  function setToggle(key: ToggleKey, v: boolean) {
    setListing((s) => ({ ...s, [key]: v } as Listing));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/partner/listings"
          className="inline-flex items-center gap-2 text-sm text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to listings
        </Link>
        <div className="flex items-center gap-2">
          {listing.status === "pending_review" ? <StatusBadge label="Pending review" tone="blue" /> : null}
          {listing.featured ? <StatusBadge label="Featured" tone="gold" /> : null}
        </div>
      </div>

      <PageHeader
        eyebrow={mode === "create" ? "Create listing" : "Edit listing"}
        title={mode === "create" ? "Craft a premium listing." : "Polish and refine."}
        description="A category-aware editor built for luxury inventory and creator services. Structured for future storage, moderation, and Supabase-backed persistence."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="metal"
              onClick={() => {
                setSaved(false);
                setListing((s) => ({ ...s, status: "pending_review" } as Listing));
                setSaved(true);
              }}
            >
              Submit for review
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                setSaved(false);
                setTimeout(() => setSaved(true), 250);
              }}
            >
              Save draft
            </Button>
          </div>
        }
      />

      <AnimatePresence>
        {saved ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="rounded-[18px] border border-[rgba(15,59,51,0.60)] bg-[rgba(15,59,51,0.20)] px-4 py-3 text-sm text-[rgba(210,255,244,0.86)]"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Changes saved (mock).
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Surface className="p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{VENDOR_CATEGORY_LABEL[category]}</Chip>
            <Chip>{listing.city}</Chip>
            <Chip>{listing.pricingType}</Chip>
          </div>
          <SegmentedControl
            value={tab}
            onChange={setTab}
            segments={[
              { key: "core", label: "Core" },
              { key: "details", label: "Details" },
              { key: "availability", label: "Availability" },
              { key: "policies", label: "Policies" },
            ]}
          />
        </div>
      </Surface>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <Surface className="p-6 md:p-8">
            {tab === "core" ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field label="Title">
                    <Input
                      value={listing.title}
                      onChange={(e) =>
                        setListing((s) => ({ ...s, title: e.target.value, slug: toSlug(e.target.value) } as Listing))
                      }
                      placeholder="A name that reads like an editorial headline"
                      required
                    />
                  </Field>
                  <Field label="Slug" hint="Auto-generated, editable later">
                    <Input value={listing.slug} onChange={(e) => setListing((s) => ({ ...s, slug: e.target.value } as Listing))} />
                  </Field>
                  <Field label="Category">
                    <Select
                      value={listing.category}
                      onChange={(e) => setListing((s) => ({ ...s, category: e.target.value as VendorCategory } as Listing))}
                    >
                      {categories.map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="City">
                    <Input value={listing.city} onChange={(e) => setListing((s) => ({ ...s, city: e.target.value } as Listing))} />
                  </Field>
                  <Field label="Country">
                    <Input
                      value={listing.country}
                      onChange={(e) => setListing((s) => ({ ...s, country: e.target.value } as Listing))}
                    />
                  </Field>
                  <Field label="Neighborhood / area">
                    <Input
                      value={listing.neighborhood ?? ""}
                      onChange={(e) => setListing((s) => ({ ...s, neighborhood: e.target.value } as Listing))}
                      placeholder="Optional"
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Field label="Pricing amount">
                    <Input
                      inputMode="numeric"
                      value={String(listing.pricingAmount)}
                      onChange={(e) =>
                        setListing((s) => ({ ...s, pricingAmount: Number(e.target.value || 0) } as Listing))
                      }
                    />
                  </Field>
                  <Field label="Pricing type">
                    <Select
                      value={listing.pricingType}
                      onChange={(e) => setListing((s) => ({ ...s, pricingType: e.target.value as PricingType } as Listing))}
                    >
                      {PRICING_TYPES.map((p) => (
                        <option key={p.key} value={p.key}>
                          {p.label}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Deposit">
                    <Input
                      inputMode="numeric"
                      value={String(listing.deposit ?? 0)}
                      onChange={(e) => setListing((s) => ({ ...s, deposit: Number(e.target.value || 0) } as Listing))}
                      placeholder="0"
                    />
                  </Field>
                </div>

                <Field label="Description" hint="Concise, brand-safe, logistics-forward">
                  <Textarea
                    value={listing.description}
                    onChange={(e) => setListing((s) => ({ ...s, description: e.target.value } as Listing))}
                    placeholder="Describe the experience, constraints, and what makes it premium."
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field label="Vibe tags" hint="Comma-separated">
                    <Input
                      value={listing.vibeTags.join(", ")}
                      onChange={(e) =>
                        setListing((s) => ({ ...s, vibeTags: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) } as Listing))
                      }
                      placeholder="editorial, minimal luxury, nightlife"
                    />
                  </Field>
                  <Field label="Best for tags" hint="Comma-separated">
                    <Input
                      value={listing.bestForTags.join(", ")}
                      onChange={(e) =>
                        setListing((s) => ({ ...s, bestForTags: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) } as Listing))
                      }
                      placeholder="brand shoots, reels, proposals"
                    />
                  </Field>
                </div>
              </div>
            ) : tab === "details" ? (
              <div className="space-y-6">
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Category-specific fields
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                    These fields adapt per category. In future, they’ll be persisted and validated per schema.
                  </div>
                </div>
                <CategorySpecificFields listing={listing} />

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <PillToggle
                    checked={!!listing.packageEligible}
                    onChange={(v) => setToggle("packageEligible", v)}
                    label="Package eligible"
                    hint="Allow this listing to be included in bundled experiences."
                  />
                  <PillToggle
                    checked={!!listing.featuredRequested}
                    onChange={(v) => setToggle("featuredRequested", v)}
                    label="Request featured placement"
                    hint="Visibility tools are plan-based and curated."
                  />
                </div>

                <Field label="Features" hint="Comma-separated">
                  <Input
                    value={listing.features.join(", ")}
                    onChange={(e) =>
                      setListing((s) => ({ ...s, features: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) } as Listing))
                    }
                    placeholder="quiet cabin, discreet handoff, clean deck…"
                  />
                </Field>
                <Field label="Add-ons (placeholder)" hint="Structured editor in future">
                  <Textarea
                    defaultValue={listing.addOns.map((a) => `- ${a.title} (${a.price})`).join("\n")}
                    placeholder="- Rolling shot operator (350)\n- Neon garage access (220)"
                  />
                </Field>
              </div>
            ) : tab === "availability" ? (
              <div className="space-y-6">
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Availability rules
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                    Set booking windows, lead time, and constraints. Calendar controls live in the Availability section.
                  </div>
                </div>
                <Field label="Availability rules">
                  <Textarea
                    value={listing.availabilityRules ?? ""}
                    onChange={(e) => setListing((s) => ({ ...s, availabilityRules: e.target.value } as Listing))}
                    placeholder="e.g., 24h notice recommended. Events require pre-approval. Mileage limits per booking window."
                  />
                </Field>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <PillToggle
                    checked={!!listing.chauffeurIncluded}
                    onChange={(v) => setToggle("chauffeurIncluded", v)}
                    label="Chauffeur included"
                    hint="Mark included-by-default. Separate add-on is also possible."
                  />
                  <PillToggle
                    checked={!!listing.deliveryAvailable}
                    onChange={(v) => setToggle("deliveryAvailable", v)}
                    label="Delivery available"
                    hint="Supports concierge logistics and premium handoffs."
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Policies & requirements
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                    Clear policies reduce friction and protect premium operations.
                  </div>
                </div>
                <Field label="Cancellation terms">
                  <Textarea
                    value={listing.cancellationTerms ?? ""}
                    onChange={(e) => setListing((s) => ({ ...s, cancellationTerms: e.target.value } as Listing))}
                    placeholder="Refund window and timing constraints."
                  />
                </Field>
                <Field label="Insurance / requirements notes">
                  <Textarea
                    value={listing.insuranceNotes ?? ""}
                    onChange={(e) => setListing((s) => ({ ...s, insuranceNotes: e.target.value } as Listing))}
                    placeholder="Deposit, ID/license requirements, insurance notes."
                  />
                </Field>
                <Field label="Provider notes" hint="Internal / concierge-facing">
                  <Textarea
                    value={listing.providerNotes ?? ""}
                    onChange={(e) => setListing((s) => ({ ...s, providerNotes: e.target.value } as Listing))}
                    placeholder="Operational notes, access timing, brand-safe guidance."
                  />
                </Field>
              </div>
            )}
          </Surface>
        </div>

        <div className="space-y-5">
          <Surface className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">Preview</div>
                <div className="mt-2 text-lg text-[color:var(--lx-text)]">Listing presentation</div>
                <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                  A polished summary for operators. Public page preview uses existing marketplace routes.
                </div>
              </div>
              <StatusBadge label={mode === "create" ? "Draft" : "Live data"} tone={mode === "create" ? "neutral" : "blue"} />
            </div>

            <div className="mt-5 rounded-[20px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm text-[color:var(--lx-text)]">{listing.title || "Untitled listing"}</div>
                  <div className="mt-1 text-xs text-[color:var(--lx-muted)]">
                    {listing.city} · {VENDOR_CATEGORY_LABEL[category]}
                  </div>
                </div>
                {listing.featuredRequested ? <StatusBadge label="Featured request" tone="gold" /> : null}
              </div>
              <div className="mt-3 text-xs text-[color:var(--lx-muted)] line-clamp-4">
                {listing.description || "Add a concise, brand-safe description that highlights the experience and logistics."}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(listing.vibeTags || []).slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-[color:var(--lx-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                href={listing.slug ? `/listing/${listing.slug}` : "/partner/listings"}
                variant="metal"
                size="sm"
              >
                Public preview
              </Button>
              <Button href="/partner/listings" variant="ghost" size="sm">
                Back to inventory
              </Button>
            </div>
          </Surface>

          <Surface className="p-6 md:p-8">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                <Sparkles className="h-4 w-4 text-[color:var(--lx-gold)]" />
              </div>
              <div>
                <div className="text-sm text-[color:var(--lx-text)]">Visibility tooling</div>
                <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                  Featured placement and verified badges are curated. Plans unlock more slots, priority placement, and premium
                  analytics — while commission-only remains available.
                </div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3">
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-[color:var(--lx-text)]">Verified badge (placeholder)</div>
                  <BadgeCheck className="h-4 w-4 text-[color:var(--lx-gold)]" />
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                  Available on eligible plans after review.
                </div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-sm text-[color:var(--lx-text)]">City page priority</div>
                <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">
                  Premium placement for standout inventory and strong conversion.
                </div>
              </div>
            </div>
          </Surface>

          <Surface className="p-6 md:p-8">
            <MediaUploaderPlaceholder />
          </Surface>
        </div>
      </div>
    </div>
  );
}

