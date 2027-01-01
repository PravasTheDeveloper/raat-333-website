import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReleaseCountdown } from "@/components/common/Countdown";
import { NightImage } from "@/components/common/NightImage";
import { EpisodeActions } from "@/components/episodes/EpisodeActions";
import { EpisodeMeta } from "@/components/episodes/EpisodeMeta";
import { LockedPoster } from "@/components/episodes/LockedPoster";
import { Reveal } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { countdownUnits, episodesText, episodeStatusLabels } from "@/lib/data";
import type { Character, Episode } from "@/lib/types";
import { cn } from "@/lib/utils";

interface EpisodeDetailSectionProps {
  episode: Episode;
  cast: Character[];
  previous?: Episode;
  next?: Episode;
}

export function EpisodeDetailSection({ episode, cast, previous, next }: EpisodeDetailSectionProps) {
  const upcoming = episode.status === "upcoming";

  return (
    <article className="shell pt-8 pb-24 sm:pt-12 lg:pb-32">
      <Link
        href="/episodes"
        prefetch
        className="link-line inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {episodesText.backToAll}
      </Link>

      <header className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
        {upcoming ? (
          <LockedPoster src={episode.posterUrl} className="surface aspect-video rounded-2xl" />
        ) : (
          <div className="surface relative aspect-video overflow-hidden rounded-2xl">
            <NightImage
              src={episode.posterUrl}
              alt=""
              sizes="(min-width: 1280px) 624px, (min-width: 1024px) 54vw, 92vw"
              priority
            />
          </div>
        )}
        <div>
          {upcoming && (
            <Badge className="mb-4 h-7 bg-moon/10 px-3 text-sm font-normal text-moon">
              {episodeStatusLabels.upcoming}
            </Badge>
          )}
          <EpisodeMeta episode={episode} />
          <h1 className="type-section mt-1">{episode.title}</h1>
          <p className="type-lead mt-4">{episode.hook}</p>
          {upcoming && episode.releaseAt && (
            <ReleaseCountdown
              releaseAt={episode.releaseAt}
              daysUnit={countdownUnits.days}
              doneLabel={episodesText.anyMoment}
              className="mt-7 text-4xl leading-tight"
            />
          )}
          <div className="mt-8">
            <EpisodeActions episode={episode} size="cta" />
          </div>
        </div>
      </header>

      {upcoming ? (
        <div className="mt-16 border-t pt-10 sm:mt-24">
          <p className="type-lead max-w-prose">{episodesText.lockedNote}</p>
        </div>
      ) : (
        <div className="mt-16 grid gap-14 border-t pt-14 sm:mt-24 sm:pt-20 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.02em]">
              {episodesText.story}
            </h2>
            <div className="type-lead mt-5 max-w-prose space-y-5">
              {episode.synopsis.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          {cast.length > 0 && (
            <Reveal index={1}>
              <h2 className="font-heading text-3xl font-bold tracking-[-0.02em]">
                {episodesText.cast}
              </h2>
              <ul className="mt-3 divide-y">
                {cast.map((character) => (
                  <li key={character.id} className="flex items-center gap-5 py-4">
                    <Avatar className="size-14">
                      <span className="absolute inset-0 overflow-hidden rounded-full">
                        <NightImage src={character.portraitUrl} alt="" sizes="56px" />
                      </span>
                    </Avatar>
                    <div>
                      <p className="text-lg leading-snug font-semibold">{character.name}</p>
                      <p className="text-muted-foreground">{character.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      )}

      <nav
        aria-label={episodesText.title}
        className="mt-16 grid gap-6 border-t pt-10 sm:mt-24 sm:grid-cols-2"
      >
        {previous && (
          <EpisodeLink episode={previous} label={episodesText.previous} direction="previous" />
        )}
        {next && <EpisodeLink episode={next} label={episodesText.next} direction="next" />}
      </nav>
    </article>
  );
}

function EpisodeLink({
  episode,
  label,
  direction,
}: {
  episode: Episode;
  label: string;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  const Icon = isNext ? ArrowRight : ArrowLeft;

  return (
    <Link
      href={`/episodes/${episode.slug}`}
      prefetch
      className={cn(
        "group flex items-center gap-5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring",
        isNext && "flex-row-reverse text-right sm:col-start-2",
      )}
    >
      <Icon
        className={cn(
          "size-6 shrink-0 text-primary transition-transform duration-500 ease-(--ease-out-soft)",
          isNext ? "group-hover:translate-x-1.5" : "group-hover:-translate-x-1.5",
        )}
        aria-hidden
      />
      <span>
        <span className="block text-muted-foreground">{label}</span>
        <span className="type-card block">{episode.title}</span>
      </span>
    </Link>
  );
}
