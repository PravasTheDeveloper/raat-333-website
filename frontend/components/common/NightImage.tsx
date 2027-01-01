import Image from "next/image";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

interface NightImageProps {
  src: string;
  alt: string;
  /** Rendered width at each breakpoint, so the browser downloads the right size. */
  sizes: string;
  className?: string;
  /** Dark gradient on top of the photo. */
  overlayClassName?: string;
  /** Only for the one image that fills the first screen. */
  priority?: boolean;
  /** Use 35 for photos behind heavy overlays, where the loss is invisible. */
  quality?: 35 | 70;
}

/** Fills its (relative, sized) parent with an image in the night look of the site. */
export function NightImage({
  src,
  alt,
  sizes,
  className,
  overlayClassName,
  priority = false,
  quality = 70,
}: NightImageProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-card">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        placeholder="blur"
        blurDataURL={siteConfig.blurDataUrl}
        className={cn("object-cover", className)}
      />
      {siteConfig.demoImageTint && <div className="absolute inset-0 bg-[oklch(0.2_0.085_262/.42)]" />}
      {overlayClassName && <div className={cn("absolute inset-0", overlayClassName)} />}
    </div>
  );
}
