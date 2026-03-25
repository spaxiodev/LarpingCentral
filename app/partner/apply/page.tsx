"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import * as React from "react";

import { Field, Input, Select, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Chip } from "@/components/ui/chip";
import { VENDOR_CATEGORY_LABEL, type VendorCategory } from "@/lib/vendor-types";

const CATEGORIES: VendorCategory[] = [
  "exotic-cars",
  "watches",
  "villas",
  "yachts",
  "aviation",
  "creators",
  "packages",
];

type FormState = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  cityRegion: string;
  website: string;
  instagram: string;
  categoriesOffered: VendorCategory[];
  inventorySize: string;
  priceRange: string;
  years: string;
  insured: boolean;
  licensed: boolean;
  details: string;
};

const initial: FormState = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  cityRegion: "",
  website: "",
  instagram: "",
  categoriesOffered: [],
  inventorySize: "",
  priceRange: "",
  years: "",
  insured: true,
  licensed: true,
  details: "",
};

function TogglePill({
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
      className="group flex w-full items-center justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3 text-left transition-[border,background] hover:bg-white/7"
    >
      <div className="min-w-0">
        <div className="text-sm text-[color:var(--lx-text)]">{label}</div>
        {hint ? <div className="mt-1 text-xs text-[color:var(--lx-muted)]">{hint}</div> : null}
      </div>
      <span
        aria-hidden
        className={
          "relative h-6 w-11 rounded-full border transition-colors " +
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

export default function PartnerApplyPage() {
  const [state, setState] = React.useState<FormState>(initial);
  const [submitted, setSubmitted] = React.useState(false);

  function toggleCategory(cat: VendorCategory) {
    setState((s) => {
      const exists = s.categoriesOffered.includes(cat);
      return {
        ...s,
        categoriesOffered: exists ? s.categoriesOffered.filter((c) => c !== cat) : [...s.categoriesOffered, cat],
      };
    });
  }

  if (submitted) {
    return (
      <Container className="py-10 md:py-16">
        <Surface className="overflow-hidden">
          <div className="px-6 py-10 md:px-10 md:py-14">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2">
                  <StatusBadge label="Application received" tone="gold" />
                  <StatusBadge label="Under review" tone="blue" />
                </div>
                <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.06]">
                  Thank you — we’ll review your application with care.
                </h1>
                <p className="mt-3 max-w-2xl text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
                  Larping Central is curated for legitimate premium operators: real rentals, real experiences, and brand‑safe
                  creator services. If we need anything else, we’ll reach out by email.
                </p>
              </div>
              <CheckCircle2 className="hidden md:block h-10 w-10 text-[color:var(--lx-gold)]" />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">
                  Typical timeline
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">1–3 business days</div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  Fast approvals for complete documentation.
                </div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">What we check</div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">Safety, legitimacy, presentation</div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  Insurance/licensing confirmation and listing quality.
                </div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-[11px] tracking-[0.22em] uppercase text-[color:var(--lx-faint)]">Next step</div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">Vendor portal access</div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  On approval, you’ll receive a private sign‑in link.
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <Button href="/partner/login" variant="primary">
                Continue to vendor login
              </Button>
              <Button href="/" variant="metal">
                Back to marketplace
              </Button>
            </div>
          </div>
        </Surface>
      </Container>
    );
  }

  return (
    <div className="lx-noise">
      <Container className="py-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <PageHeader
                eyebrow="Partner application"
                title="Designed for premium operators."
                description="Join a curated marketplace for legitimate luxury rentals, premium experiences, and creator services. Build listings, manage availability, and handle inquiries with concierge-grade precision."
              />
            </motion.div>

            <div className="mt-7 flex flex-wrap gap-2">
              <Chip tone="gold">Commission-first model</Chip>
              <Chip>Optional subscription plans</Chip>
              <Chip>Featured placement tools</Chip>
              <Chip>Premium analytics (plan-based)</Chip>
            </div>

            <div className="mt-10 space-y-5">
              <Surface className="p-6 md:p-8">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 text-[color:var(--lx-gold)]" />
                  <div>
                    <div className="text-sm text-[color:var(--lx-text)]">Who Larping Central is for</div>
                    <div className="mt-2 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                      Licensed rental operators, verified hosts, and professional creator service providers offering real inventory
                      and real experiences for bookings, events, and brand shoots.
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCategory(c)}
                      className={
                        "rounded-[16px] border px-3 py-2.5 text-left text-sm transition-[border,background,color] " +
                        (state.categoriesOffered.includes(c)
                          ? "border-[rgba(215,195,154,0.30)] bg-[rgba(215,195,154,0.10)] text-[color:var(--lx-text)]"
                          : "border-white/10 bg-white/5 text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)] hover:bg-white/7")
                      }
                    >
                      {VENDOR_CATEGORY_LABEL[c]}
                    </button>
                  ))}
                </div>
              </Surface>

              <Surface className="p-6 md:p-8">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field label="Business name">
                      <Input
                        required
                        value={state.businessName}
                        onChange={(e) => setState((s) => ({ ...s, businessName: e.target.value }))}
                        placeholder="e.g., Noir Drive Collective"
                      />
                    </Field>
                    <Field label="Contact name">
                      <Input
                        required
                        value={state.contactName}
                        onChange={(e) => setState((s) => ({ ...s, contactName: e.target.value }))}
                        placeholder="First + last"
                      />
                    </Field>
                    <Field label="Email">
                      <Input
                        required
                        type="email"
                        value={state.email}
                        onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="you@company.com"
                      />
                    </Field>
                    <Field label="Phone">
                      <Input
                        required
                        value={state.phone}
                        onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
                        placeholder="+1 (___) ___‑____"
                      />
                    </Field>
                    <Field label="City / region">
                      <Input
                        required
                        value={state.cityRegion}
                        onChange={(e) => setState((s) => ({ ...s, cityRegion: e.target.value }))}
                        placeholder="Miami, FL"
                      />
                    </Field>
                    <Field label="Website or Instagram">
                      <Input
                        value={state.website}
                        onChange={(e) => setState((s) => ({ ...s, website: e.target.value }))}
                        placeholder="https://…"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Field label="Categories offered" hint="Select above">
                      <Select disabled value={state.categoriesOffered.length ? "selected" : ""}>
                        <option value="">
                          {state.categoriesOffered.length
                            ? `${state.categoriesOffered.length} selected`
                            : "Choose categories above"}
                        </option>
                        <option value="selected">Selected</option>
                      </Select>
                    </Field>
                    <Field label="Fleet / inventory size">
                      <Input
                        value={state.inventorySize}
                        onChange={(e) => setState((s) => ({ ...s, inventorySize: e.target.value }))}
                        placeholder="e.g., 12 vehicles"
                      />
                    </Field>
                    <Field label="Price range">
                      <Input
                        value={state.priceRange}
                        onChange={(e) => setState((s) => ({ ...s, priceRange: e.target.value }))}
                        placeholder="e.g., $350–$900 / hour"
                      />
                    </Field>
                    <Field label="Years in operation">
                      <Input
                        inputMode="numeric"
                        value={state.years}
                        onChange={(e) => setState((s) => ({ ...s, years: e.target.value }))}
                        placeholder="e.g., 6"
                      />
                    </Field>
                    <Field label="Instagram (optional)">
                      <Input
                        value={state.instagram}
                        onChange={(e) => setState((s) => ({ ...s, instagram: e.target.value }))}
                        placeholder="https://instagram.com/…"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <TogglePill
                      checked={state.insured}
                      onChange={(v) => setState((s) => ({ ...s, insured: v }))}
                      label="Insurance confirmation"
                      hint="You can provide proof during onboarding."
                    />
                    <TogglePill
                      checked={state.licensed}
                      onChange={(v) => setState((s) => ({ ...s, licensed: v }))}
                      label="Licensing / compliance confirmation"
                      hint="We only support legitimate, brand-safe operations."
                    />
                  </div>

                  <Field
                    label="Additional details"
                    hint="Operations, constraints, handoff flow, production-friendly notes"
                  >
                    <Textarea
                      value={state.details}
                      onChange={(e) => setState((s) => ({ ...s, details: e.target.value }))}
                      placeholder="Tell us what you offer and how you run bookings with premium pacing."
                    />
                  </Field>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="text-xs text-[color:var(--lx-muted)]">
                      By applying, you confirm your business operates legitimately and does not promote fraud, deception, or
                      impersonation content.
                    </div>
                    <Button variant="primary" type="submit">
                      Submit application
                    </Button>
                  </div>
                </form>
              </Surface>
            </div>
          </div>

          <div className="lg:pt-2">
            <Surface className="p-6 md:p-8 sticky top-20">
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Benefits
              </div>
              <div className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-[1.08]">
                Curated exposure for standout inventory.
              </div>
              <div className="mt-3 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                Tools built for luxury providers: listing control, availability management, inquiry handling, promoted placement,
                premium analytics, and clear commission/payout breakdowns.
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { t: "Commission-based bookings", d: "Pay only when you receive confirmed bookings." },
                  { t: "Subscription upgrades (optional)", d: "Verified badge eligibility, more slots, premium analytics." },
                  { t: "Visibility controls", d: "Featured placement, city page priority, concierge lead routing." },
                  { t: "Brand-safe marketplace", d: "We keep messaging centered on legitimate rentals and experiences." },
                ].map((b) => (
                  <div key={b.t} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-sm text-[color:var(--lx-text)]">{b.t}</div>
                    <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">{b.d}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <Button href="/partner/login" variant="metal" size="sm">
                  Existing partner? Sign in
                </Button>
              </div>
            </Surface>
          </div>
        </div>
      </Container>
    </div>
  );
}

