"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type Segment<T extends string> = { key: T; label: string };

export function SegmentedControl<T extends string>({
  value,
  onChange,
  segments,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  segments: Array<Segment<T>>;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 shadow-[0_14px_34px_rgba(0,0,0,0.30)]",
        className,
      )}
    >
      {segments.map((s) => {
        const active = s.key === value;
        return (
          <button
            key={s.key}
            type="button"
            onClick={() => onChange(s.key)}
            className={cn(
              "relative h-9 rounded-full px-3 text-xs tracking-[0.18em] uppercase transition-colors",
              active ? "text-black" : "text-[color:var(--lx-muted)] hover:text-[color:var(--lx-text)]",
            )}
          >
            {active ? (
              <span
                aria-hidden
                className="absolute inset-0 rounded-full border border-[rgba(215,195,154,0.38)] bg-[color:var(--lx-gold)] shadow-[0_16px_40px_rgba(215,195,154,0.18)]"
              />
            ) : null}
            <span className="relative z-[1]">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}

