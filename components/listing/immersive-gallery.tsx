"use client";

import { motion } from "framer-motion";
import * as React from "react";

import { Media } from "@/components/media/media";
import { cn } from "@/lib/utils";

export function ImmersiveGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = React.useState(0);

  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden rounded-[30px] border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.03)] shadow-[0_30px_90px_rgba(0,0,0,0.60)]">
        <motion.div
          key={images[active]}
          initial={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/10] md:aspect-[16/9]"
        >
          <Media
            src={images[active] ?? images[0]!}
            alt={title}
            className="absolute inset-0"
            priority
            sizes="(max-width: 768px) 100vw, 70vw"
          />
        </motion.div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.slice(0, 8).map((src, idx) => (
          <button
            key={src + idx}
            onClick={() => setActive(idx)}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-[18px] border",
              "h-20 w-28 md:h-24 md:w-36",
              idx === active
                ? "border-[rgba(215,195,154,0.45)]"
                : "border-[rgba(255,255,255,0.10)] opacity-80 hover:opacity-100",
            )}
            aria-label={`View image ${idx + 1}`}
          >
            <Media src={src} alt={`${title} ${idx + 1}`} className="absolute inset-0" overlay={false} sizes="160px" />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.55)]" />
          </button>
        ))}
      </div>
    </div>
  );
}

