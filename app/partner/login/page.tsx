"use client";

import { motion } from "framer-motion";
import { ChevronRight, Lock, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";

import { Field, Input, Select } from "@/components/shared/field";
import { Surface } from "@/components/shared/surface";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { VENDORS } from "@/lib/vendor-mock-data";

export default function PartnerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("partners@noirdrive.co");
  const [password, setPassword] = React.useState("••••••••");
  const [vendorId, setVendorId] = React.useState(VENDORS[0]?.id ?? "");

  return (
    <div className="lx-noise">
      <Container className="py-12 md:py-20">
        <div className="mx-auto max-w-5xl grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Surface className="overflow-hidden">
              <div className="px-7 py-10 md:px-10 md:py-14">
                <div className="flex items-center gap-2">
                  <StatusBadge label="Partner access" tone="gold" />
                  <StatusBadge label="Mock auth" tone="blue" />
                </div>
                <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-[1.06]">
                  Sign in to your vendor portal.
                </h1>
                <p className="mt-3 max-w-xl text-sm md:text-[15px] leading-relaxed text-[color:var(--lx-muted)]">
                  Manage listings, availability, inquiries, packages, and billing with a concierge-grade operations panel.
                  Built for legitimate premium rentals and creator services — brand-safe by design.
                </p>

                <form
                  className="mt-8 space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    try {
                      localStorage.setItem("lc_vendor_id", vendorId);
                    } catch {
                      // ignore
                    }
                    router.push("/partner/dashboard");
                  }}
                >
                  <Field label="Vendor (mock)">
                    <Select value={vendorId} onChange={(e) => setVendorId(e.target.value)}>
                      {VENDORS.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.businessName}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Email">
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </Field>
                  <Field label="Password" hint="Mock only">
                    <Input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </Field>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <Button type="submit" variant="primary">
                      Continue
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button href="/partner/apply" variant="metal">
                      Apply to join
                    </Button>
                  </div>
                </form>
              </div>
            </Surface>
          </motion.div>

          <div className="lg:pt-1">
            <Surface className="p-7 md:p-9">
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-[14px] border border-white/10 bg-white/5 p-2">
                  <Lock className="h-4 w-4 text-[color:var(--lx-gold)]" />
                </div>
                <div>
                  <div className="text-sm text-[color:var(--lx-text)]">Security posture (MVP)</div>
                  <div className="mt-1 text-sm leading-relaxed text-[color:var(--lx-muted)]">
                    This is a UI-only sign-in. The page is structured for future Supabase auth integration: vendor-scoped
                    sessions, role-aware routing, and a clean separation of partner vs admin shells.
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { t: "Commission clarity", d: "See booking subtotal → platform commission → vendor payout." },
                  { t: "Premium upgrades", d: "Plans, featured placement, verified badge, concierge priority." },
                  { t: "Operational polish", d: "Inquiry CRM feel, availability controls, listing quality checks." },
                ].map((x) => (
                  <div key={x.t} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-sm text-[color:var(--lx-text)]">{x.t}</div>
                    <div className="mt-1 text-xs leading-relaxed text-[color:var(--lx-muted)]">{x.d}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-[18px] border border-[rgba(215,195,154,0.20)] bg-[rgba(215,195,154,0.06)] px-4 py-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-[color:var(--lx-gold)]" />
                <div className="text-xs leading-relaxed text-[color:var(--lx-muted)]">
                  Marketplace positioning stays centered on legitimate rentals, premium experiences, and creator services. No
                  deception, no fake income claims, no impersonation.
                </div>
              </div>
            </Surface>
          </div>
        </div>
      </Container>
    </div>
  );
}

