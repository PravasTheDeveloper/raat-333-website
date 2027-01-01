"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

interface NightImageProps {
  src: string;
  alt: string;
  /** Rendered width at each breakpoint, so the browser downloads the right size. */
  sizes: string;
  className?: string;
  /** Extra classes for the dark gradient on top of the photo. */
  overlayClassName?: string;
  preload?: boolean;
}

/** Fills its (relative, sized) parent with an image in the night look of the site. */
export function NightImage({
  src,
  alt,
  sizes,
  className,
  overlayClassName = "bg-linear-to-t from-night via-night/25 to-transparent",
  preload = false,
}: NightImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const tint = siteConfig.demoImageTint;

  return (
    <div className="absolute inset-0 isolate overflow-hidden bg-card">
      {failedSrc !== src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder="blur"
          blurDataURL={siteConfig.blurDataUrl}
          onError={() => setFailedSrc(src)}
          className={cn(
            "object-cover",
            tint && "brightness-[.62] contrast-[1.15] grayscale",
            className,
          )}
        />
      )}
      {tint && <div className="absolute inset-0 bg-[oklch(0.5_0.11_255)] mix-blend-color" />}
      <div className={cn("absolute inset-0", overlayClassName)} />
    </div>
  );
}
