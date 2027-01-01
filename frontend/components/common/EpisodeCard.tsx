"use client";

import { EpisodeMeta } from "@/components/common/EpisodeMeta";
import { EpisodeStatusBadge } from "@/components/common/EpisodeStatusBadge";
import { NightImage } from "@/components/common/NightImage";
import { WatchButton } from "@/components/common/WatchButton";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { Episode } from "@/lib/types";
import { useAppDispatch } from "@/store/hooks";
import { openEpisode } from "@/store/episodesSlice";

/** The dialog returns focus to this element when it closes. */
export const episodeTriggerId = (slug: string) => `episode-trigger-${slug}`;

export function EpisodeCard({ episode }: { episode: Episode }) {
  const dispatch = useAppDispatch();

  return (
    <Card className="group relative h-full gap-0 py-0 text-base transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_60px_-18px_var(--moon)] hover:ring-moon/45 has-[h3_button:focus-visible]:ring-3 has-[h3_button:focus-visible]:ring-ring">
      <div className="relative aspect-video overflow-hidden">
        <NightImage
          src={episode.posterUrl}
          alt=""
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-700 ease-out group-hover:scale-105"
          overlayClassName="bg-linear-to-t from-card via-night/10 to-night/20"
        />
        <EpisodeStatusBadge status={episode.status} className="absolute top-3 left-3" />
      </div>
      <CardContent className="flex flex-1 flex-col px-5 pt-2 pb-5">
        <EpisodeMeta episode={episode} className="text-sm" />
        <CardTitle className="mt-1 text-2xl font-bold">
          <h3>
            {/* The ::after covers the card, so a click anywhere opens the details. */}
            <button
              id={episodeTriggerId(episode.slug)}
              type="button"
              aria-haspopup="dialog"
              onClick={() => dispatch(openEpisode(episode.slug))}
              className="cursor-pointer text-left outline-none after:absolute after:inset-0"
            >
              {episode.title}
            </button>
          </h3>
        </CardTitle>
        <p className="mt-1.5 mb-5 text-muted-foreground">{episode.hook}</p>
        <WatchButton episode={episode} className="relative z-10 mt-auto self-start" />
      </CardContent>
    </Card>
  );
}
