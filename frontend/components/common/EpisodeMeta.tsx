"use client";

import { Clock, Eye } from "lucide-react";
import { episodesText } from "@/lib/data";
import { toBn } from "@/lib/format";
import type { Episode } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";

/** Episode number, duration, and a mark if the visitor already opened it. */
export function EpisodeMeta({ episode, className }: { episode: Episode; className?: string }) {
  const watched = useAppSelector((state) => state.player.watchedSlugs.includes(episode.slug));

  return (
    // Heading font: the digit ১ in Hind Siliguri is too small to read.
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1 font-heading text-muted-foreground",
        className,
      )}
    >
      <span className="font-medium text-moon">
        {episodesText.episodeLabel} {toBn(episode.number)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="size-4" aria-hidden />
        {toBn(episode.durationMinutes)} {episodesText.minutesLabel}
      </span>
      {watched && (
        <span className="inline-flex items-center gap-1.5">
          <Eye className="size-4" aria-hidden />
          {episodesText.watched}
        </span>
      )}
    </p>
  );
}
