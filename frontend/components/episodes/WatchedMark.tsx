"use client";

import { Check } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

/** Shown once the visitor has opened the episode. */
export function WatchedMark({ slug, label }: { slug: string; label: string }) {
  const watched = useAppSelector((state) => state.player.watchedSlugs.includes(slug));
  if (!watched) return null;

  return (
    <span className="inline-flex items-center gap-1">
      <Check className="size-4" aria-hidden />
      {label}
    </span>
  );
}
