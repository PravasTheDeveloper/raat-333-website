"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReleaseCountdown } from "@/components/common/Countdown";
import { NightImage } from "@/components/common/NightImage";
import { EpisodeActions } from "@/components/episodes/EpisodeActions";
import { EpisodeMeta } from "@/components/episodes/EpisodeMeta";
import { episodeTriggerId } from "@/components/episodes/EpisodeTrigger";
import { LockedPoster } from "@/components/episodes/LockedPoster";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { countdownUnits, episodesText } from "@/lib/data";
import type { Episode } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeEpisode } from "@/store/episodesSlice";

export default function EpisodeDialog({ episode }: { episode: Episode }) {
  const open = useAppSelector((state) => state.episodes.dialogOpen);
  const dispatch = useAppDispatch();
  const upcoming = episode.status === "upcoming";

  return (
    <Dialog open={open} onOpenChange={(next) => !next && dispatch(closeEpisode())}>
      <DialogContent
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-2xl p-0 text-base duration-300 sm:max-w-2xl [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:right-3 [&>[data-slot=dialog-close]]:size-11 [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-night/70"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById(episodeTriggerId(episode.slug))?.focus();
        }}
      >
        {upcoming ? (
          <LockedPoster src={episode.posterUrl} className="aspect-video" />
        ) : (
          <div className="relative aspect-video">
            <NightImage
              src={episode.posterUrl}
              alt=""
              sizes="(min-width: 672px) 672px, 100vw"
              overlayClassName="bg-linear-to-t from-popover to-transparent to-60%"
            />
          </div>
        )}
        <div className="p-6 sm:p-9">
          <EpisodeMeta episode={episode} />
          <DialogTitle className="mt-1 text-3xl leading-[1.25] font-bold tracking-[-0.02em] sm:text-4xl">
            {episode.title}
          </DialogTitle>
          <DialogDescription className="mt-3 text-lg leading-[1.75] text-moon">
            {episode.hook}
          </DialogDescription>
          {upcoming ? (
            <>
              {episode.releaseAt && (
                <ReleaseCountdown
                  releaseAt={episode.releaseAt}
                  daysUnit={countdownUnits.days}
                  doneLabel={episodesText.anyMoment}
                  className="mt-6 text-3xl"
                />
              )}
              <p className="mt-4 text-muted-foreground">{episodesText.lockedNote}</p>
            </>
          ) : (
            <p className="mt-4 text-muted-foreground">{episode.synopsis[0]}</p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <EpisodeActions episode={episode} />
            <Button asChild size="touch" variant="ghost">
              <Link
                href={`/episodes/${episode.slug}`}
                prefetch
                onClick={() => dispatch(closeEpisode())}
              >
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
