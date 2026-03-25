"use client";

import * as React from "react";

import { ListingEditor } from "@/components/partner/listing-editor";
import { LISTINGS } from "@/lib/vendor-mock-data";

export default function PartnerListingNewPage() {
  const vendorId = "vendor-noir-drive";
  const template = LISTINGS.find((l) => l.vendorId === vendorId) ?? LISTINGS[0]!;

  return <ListingEditor mode="create" initialTemplate={template} />;
}

