import { WatchedMark } from "@/components/episodes/WatchedMark";
import { episodesText } from "@/lib/data";
import { formatReleaseDay, toBn } from "@/lib/format";
import type { Episode } from "@/lib/types";
import { cn } from "@/lib/utils";

/** "পর্ব ১ · ৬ মিনিট" when published, "পর্ব ২ · ১ জানুয়ারি" while upcoming. */
export function EpisodeMeta({ episode, className }: { episode: Episode; className?: string }) {
  const upcoming = episode.status === "upcoming";

  return (
    <p className={cn("type-meta flex flex-wrap items-center gap-x-3", className)}>
      <span className="text-moon">
        {episodesText.episodeLabel} {toBn(episode.number)}
      </span>
      <span className="size-1 rounded-full bg-current opacity-50" aria-hidden />
      {upcoming ? (
        <span>
          {episode.releaseAt ? (
            <time dateTime={episode.releaseAt}>{formatReleaseDay(episode.releaseAt)}</time>
          ) : (
            episodesText.dateUnknown
          )}
        </span>
      ) : (
        <span>
          {toBn(episode.durationMinutes)} {episodesText.minutesLabel}
        </span>
      )}
      {!upcoming && <WatchedMark slug={episode.slug} label={episodesText.watched} />}
    </p>
  );
}
