"use client";

import { BadgeCheck, Building2, Clock, Globe, Image as ImageIcon, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Field, Input, Textarea } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { VENDORS } from "@/lib/vendor-mock-data";

export default function PartnerProfilePage() {
  const vendor = VENDORS[0]!;
  const [about, setAbout] = React.useState(
    "We operate premium rentals and creator-friendly logistics with a brand-safe, legitimate booking flow.",
  );
  const [serviceArea, setServiceArea] = React.useState(`${vendor.city} + surrounding regions`);
  const [website, setWebsite] = React.useState("https://noirdrive.co");
  const [instagram, setInstagram] = React.useState("https://instagram.com/noirdrivecollective");
  const [response, setResponse] = React.useState(vendor.responseTime.label);
  const [insuranceVerified, setInsuranceVerified] = React.useState(vendor.verified);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Vendor profile"
        title="Your public identity and ops signals."
        description="Control your brand presentation, contact routing, and verification placeholders — structured for future document verification and team management."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="gold">{vendor.businessName}</Chip>
            <Chip>{vendor.city}</Chip>
            {vendor.verified ? <Chip tone="gold">Verified</Chip> : <Chip>Verification pending</Chip>}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Surface className="overflow-hidden">
          <div className="relative h-40 md:h-48">
            <div className="absolute inset-0 bg-[radial-gradient(900px_240px_at_30%_-20%,rgba(215,195,154,0.24),transparent_55%),radial-gradient(900px_240px_at_80%_-10%,rgba(12,22,52,0.30),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0" />
            <div className="absolute left-6 bottom-6 right-6 flex items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-[18px] border border-[rgba(215,195,154,0.25)] bg-[rgba(215,195,154,0.08)] shadow-[0_20px_60px_rgba(0,0,0,0.40)]">
                  <Image
                    src="https://images.unsplash.com/photo-1542315192-1f61a44f6c2c?auto=format&fit=crop&w=300&q=80"
                    alt="Logo"
                    fill
                    className="object-cover opacity-85"
                  />
                </div>
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                    Vendor profile
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-2xl leading-[1.06]">
                    {vendor.businessName}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge label={insuranceVerified ? "Insurance verified" : "Insurance pending"} tone={insuranceVerified ? "emerald" : "amber"} />
                <StatusBadge label="Luxury verified (placeholder)" tone="gold" />
              </div>
            </div>
          </div>
          <div className="px-6 py-6 md:px-8 md:py-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="inline-flex items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                  <Building2 className="h-4 w-4" />
                  Business
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">{vendor.slug}</div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="inline-flex items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                  <Clock className="h-4 w-4" />
                  Response time
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">{response}</div>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                <div className="inline-flex items-center gap-2 text-xs text-[color:var(--lx-muted)]">
                  <ShieldCheck className="h-4 w-4" />
                  Verified status
                </div>
                <div className="mt-2 text-sm text-[color:var(--lx-text)]">{vendor.verified ? "Verified" : "Pending"}</div>
              </div>
            </div>
          </div>
        </Surface>

        <Surface className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.24em] uppercase text-[color:var(--lx-gold)]">
                Edit profile
              </div>
              <div className="mt-2 text-lg text-[color:var(--lx-text)]">Brand-safe, premium presentation.</div>
              <div className="mt-2 text-sm text-[color:var(--lx-muted)]">
                Keep copy centered on real rentals and real services. Avoid deceptive or impersonation positioning.
              </div>
            </div>
            <Button type="button" variant="primary" size="sm" onClick={() => {}}>
              Save (mock)
            </Button>
          </div>

          <div className="mt-6 space-y-5">
            <Field label="Business name">
              <Input defaultValue={vendor.businessName} />
            </Field>
            <Field label="About">
              <Textarea value={about} onChange={(e) => setAbout(e.target.value)} />
            </Field>
            <Field label="Service area">
              <Input value={serviceArea} onChange={(e) => setServiceArea(e.target.value)} />
            </Field>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="Contact email">
                <Input defaultValue={vendor.email} />
              </Field>
              <Field label="Contact phone">
                <Input defaultValue={vendor.phone} />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="Website">
                <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
              </Field>
              <Field label="Instagram">
                <Input value={instagram} onChange={(e) => setInstagram(e.target.value)} />
              </Field>
            </div>

            <Surface className="p-5" tone="glass">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                  <ImageIcon className="h-4 w-4 text-[color:var(--lx-gold)]" />
                </div>
                <div>
                  <div className="text-sm text-[color:var(--lx-text)]">Media (placeholder)</div>
                  <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                    Banner image and gallery uploads will plug into storage later.
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" variant="metal" size="sm">
                  Upload banner
                </Button>
                <Button type="button" variant="ghost" size="sm">
                  Manage gallery
                </Button>
              </div>
            </Surface>

            <Surface className="p-5" tone="glass">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                  <Users className="h-4 w-4 text-[color:var(--lx-gold)]" />
                </div>
                <div>
                  <div className="text-sm text-[color:var(--lx-text)]">Team members (placeholder)</div>
                  <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                    Add staff accounts, roles, and response routing in a future iteration.
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" variant="metal" size="sm">
                  Invite teammate
                </Button>
              </div>
            </Surface>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Surface className="p-5" tone="glass">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                    <ShieldCheck className="h-4 w-4 text-[color:var(--lx-gold)]" />
                    Insurance verified
                  </div>
                  <button
                    type="button"
                    onClick={() => setInsuranceVerified((v) => !v)}
                    className="rounded-[14px] border border-white/10 bg-white/5 px-3 py-2 text-xs text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)]"
                  >
                    Toggle (mock)
                  </button>
                </div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  Documentation verification will be handled during onboarding.
                </div>
              </Surface>
              <Surface className="p-5" tone="glass">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm text-[color:var(--lx-text)]">
                    <BadgeCheck className="h-4 w-4 text-[color:var(--lx-gold)]" />
                    Luxury verified badge
                  </div>
                  <StatusBadge label="Placeholder" tone="gold" />
                </div>
                <div className="mt-2 text-xs text-[color:var(--lx-muted)]">
                  Curated badge: eligible by plan + quality review.
                </div>
              </Surface>
            </div>

            <Surface className="p-5" tone="glass">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-[14px] border border-white/10 bg-white/5 p-2">
                  <Globe className="h-4 w-4 text-[color:var(--lx-gold)]" />
                </div>
                <div>
                  <div className="text-sm text-[color:var(--lx-text)]">Public profile routing (placeholder)</div>
                  <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                    Vendors will have public pages showing verified status, response time, and curated inventory.
                  </div>
                </div>
              </div>
            </Surface>
          </div>
        </Surface>
      </div>
    </div>
  );
}

