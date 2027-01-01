import Image from "next/image";
import { LockKeyhole } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Poster of an unreleased episode. Only a 32px copy is ever requested and the browser
 * stretches it: a free blur, a few hundred bytes, and the real artwork stays secret.
 */
export function LockedPoster({ src, className }: { src: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-card", className)}>
      <Image src={src} alt="" width={32} height={18} quality={70} className="size-full scale-110 object-cover" />
      {siteConfig.demoImageTint && (
        <div className="absolute inset-0 bg-[oklch(0.2_0.085_262/.42)]" />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,oklch(0.1_0.02_264/.82))]" />
      <div className="absolute inset-0 grid place-items-center" aria-hidden>
        <span className="surface grid size-14 place-items-center rounded-full bg-night/50 text-moon">
          <LockKeyhole className="size-5" strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
}
