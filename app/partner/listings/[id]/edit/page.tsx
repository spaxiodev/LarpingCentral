"use client";

import { useParams } from "next/navigation";
import * as React from "react";

import { ListingEditor } from "@/components/partner/listing-editor";
import { LISTINGS } from "@/lib/vendor-mock-data";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export default function PartnerListingEditPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const listing = LISTINGS.find((l) => l.id === id) ?? LISTINGS[0]!;

  return <ListingEditor mode="edit" listing={listing} />;
}

