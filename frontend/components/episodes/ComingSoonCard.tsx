import { BellRing } from "lucide-react";
import { ReleaseCountdown } from "@/components/common/Countdown";
import { EpisodeMeta } from "@/components/episodes/EpisodeMeta";
import { EpisodeTrigger } from "@/components/episodes/EpisodeTrigger";
import { LockedPoster } from "@/components/episodes/LockedPoster";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { countdownUnits, episodesText, episodeStatusLabels, siteConfig, uiText } from "@/lib/data";
import type { Episode } from "@/lib/types";

/** A locked episode: blurred poster, release date and a live countdown. */
export function ComingSoonCard({ episode }: { episode: Episode }) {
  return (
    <Card className="lift surface h-full gap-0 overflow-visible rounded-2xl bg-transparent py-0 text-base ring-0">
      <div className="relative">
        <LockedPoster src={episode.posterUrl} className="aspect-video rounded-t-2xl" />
        <Badge className="absolute top-4 left-4 h-7 bg-night/65 px-3 text-sm font-normal text-moon">
          {episodeStatusLabels.upcoming}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <EpisodeMeta episode={episode} />
        <h3 className="type-card mt-1">
          <EpisodeTrigger slug={episode.slug}>{episode.title}</EpisodeTrigger>
        </h3>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-6">
          {episode.releaseAt && (
            <ReleaseCountdown
              releaseAt={episode.releaseAt}
              label={episodesText.opensIn}
              daysUnit={countdownUnits.days}
              doneLabel={episodesText.anyMoment}
              className="text-xl leading-normal"
            />
          )}
          <a
            href={siteConfig.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line relative z-10 inline-flex items-center gap-2 text-moon"
          >
            <BellRing className="size-4" aria-hidden />
            {episodesText.notify}
            <span className="sr-only">
              : {episode.title} {uiText.opensNewTab}
            </span>
          </a>
        </div>
      </div>
    </Card>
  );
}
