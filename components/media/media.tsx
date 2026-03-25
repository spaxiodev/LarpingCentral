import Image from "next/image";

import { cn } from "@/lib/utils";

export function Media({
  src,
  alt,
  className,
  priority,
  fill = true,
  overlay = true,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  overlay?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
      {overlay ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.10)] via-[rgba(0,0,0,0.20)] to-[rgba(0,0,0,0.62)]" />
      ) : null}
    </div>
  );
}

