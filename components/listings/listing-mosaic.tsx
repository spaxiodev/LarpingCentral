import { ListingTile } from "@/components/listings/listing-tile";
import type { Listing } from "@/lib/types";

const pattern: Array<{ size: "wide" | "tall" | "md" | "sm" | "lg"; className: string }> = [
  { size: "wide", className: "md:col-span-2" },
  { size: "tall", className: "md:row-span-2" },
  { size: "md", className: "" },
  { size: "md", className: "" },
  { size: "lg", className: "md:col-span-2" },
  { size: "sm", className: "" },
  { size: "md", className: "" },
];

export function ListingMosaic({ items }: { items: Listing[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 [grid-auto-flow:dense]">
      {items.map((l, idx) => {
        const p = pattern[idx % pattern.length]!;
        return (
          <div key={l.id} className={p.className}>
            <ListingTile listing={l} size={p.size} />
          </div>
        );
      })}
    </div>
  );
}

