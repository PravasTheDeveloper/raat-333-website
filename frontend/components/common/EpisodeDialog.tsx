"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { episodeTriggerId } from "@/components/common/EpisodeCard";
import { EpisodeMeta } from "@/components/common/EpisodeMeta";
import { EpisodeStatusBadge } from "@/components/common/EpisodeStatusBadge";
import { NightImage } from "@/components/common/NightImage";
import { WatchButton } from "@/components/common/WatchButton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { episodesText } from "@/lib/data";
import type { Episode } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeEpisode } from "@/store/episodesSlice";

export function EpisodeDialog({ episodes }: { episodes: Episode[] }) {
  const { activeSlug, dialogOpen } = useAppSelector((state) => state.episodes);
  const dispatch = useAppDispatch();
  const episode = episodes.find((item) => item.slug === activeSlug);

  if (!episode) return null;

  return (
    <Dialog open={dialogOpen} onOpenChange={(open) => !open && dispatch(closeEpisode())}>
      <DialogContent
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto p-0 text-base duration-300 sm:max-w-2xl [&>[data-slot=dialog-close]]:size-10 [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-background/70"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById(episodeTriggerId(episode.slug))?.focus();
        }}
      >
        <div className="relative aspect-video">
          <NightImage
            src={episode.posterUrl}
            alt=""
            sizes="(min-width: 672px) 672px, 100vw"
            overlayClassName="bg-linear-to-t from-popover via-night/10 to-night/20"
          />
          <EpisodeStatusBadge status={episode.status} className="absolute top-4 left-4" />
        </div>
        <div className="px-5 pt-1 pb-6 sm:px-8 sm:pb-8">
          <EpisodeMeta episode={episode} />
          <DialogTitle className="mt-1 text-3xl leading-snug font-bold sm:text-4xl">
            {episode.title}
          </DialogTitle>
          <DialogDescription className="mt-1 text-lg text-primary">{episode.hook}</DialogDescription>
          <div className="mt-4 space-y-3">
            {episode.synopsis.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <WatchButton episode={episode} />
            <Button asChild size="touch" variant="ghost">
              <Link href={`/episodes/${episode.slug}`} onClick={() => dispatch(closeEpisode())}>
                {episodesText.details}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
