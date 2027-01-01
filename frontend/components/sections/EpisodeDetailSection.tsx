import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EpisodeMeta } from "@/components/common/EpisodeMeta";
import { EpisodeStatusBadge } from "@/components/common/EpisodeStatusBadge";
import { NightImage } from "@/components/common/NightImage";
import { WatchButton } from "@/components/common/WatchButton";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/avatar";
import { episodesText } from "@/lib/data";
import type { Character, Episode } from "@/lib/types";
import { cn } from "@/lib/utils";

interface EpisodeDetailSectionProps {
  episode: Episode;
  cast: Character[];
  previous?: Episode;
  next?: Episode;
}

export function EpisodeDetailSection({
  episode,
  cast,
  previous,
  next,
}: EpisodeDetailSectionProps) {
  return (
    <article>
      <header className="relative -mt-16 flex min-h-[78svh] flex-col justify-end overflow-hidden bg-night">
        <NightImage
          src={episode.posterUrl}
          alt=""
          sizes="100vw"
          preload
          overlayClassName="bg-linear-to-t from-background via-background/45 to-night/40"
        />
        <div className="fog-bank -bottom-10 h-72 opacity-45" aria-hidden />
        <div className="shell relative pt-32 pb-12">
          <Link
            href="/episodes"
            className="focus-glow inline-flex items-center gap-2 py-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {episodesText.backToAll}
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <EpisodeStatusBadge status={episode.status} />
            <EpisodeMeta episode={episode} />
          </div>
          <h1 className="mt-4 font-heading text-[clamp(2.75rem,8vw,6rem)] leading-[1.2] font-extrabold">
            {episode.title}
          </h1>
          <p className="max-w-2xl font-heading text-xl font-medium text-primary sm:text-2xl">
            {episode.hook}
          </p>
          <WatchButton episode={episode} size="cta" className="mt-7" />
        </div>
      </header>

      <div className="shell grid gap-14 py-16 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold">{episodesText.story}</h2>
          <div className="mt-4 max-w-prose space-y-4 text-xl leading-relaxed">
            {episode.synopsis.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {episode.status === "upcoming" && (
            <p className="mt-6 text-lg text-muted-foreground">{episodesText.upcomingNote}</p>
          )}
        </Reveal>

        {cast.length > 0 && (
          <div>
            <h2 className="font-heading text-3xl font-bold">{episodesText.cast}</h2>
            <Stagger as="ul" className="mt-4 divide-y">
              {cast.map((character) => (
                <StaggerItem as="li" key={character.id} className="flex items-center gap-4 py-4">
                  <Avatar className="size-16 ring-2 ring-moon/20">
                    <span className="absolute inset-0 overflow-hidden rounded-full">
                      <NightImage
                        src={character.portraitUrl}
                        alt=""
                        sizes="72px"
                        overlayClassName=""
                      />
                    </span>
                  </Avatar>
                  <div>
                    <p className="text-lg font-semibold">{character.name}</p>
                    <p className="text-muted-foreground">{character.role}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
      </div>

      <nav aria-label={episodesText.title} className="shell grid gap-4 pb-20 sm:grid-cols-2">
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
      className={cn(
        "group flex items-center gap-4 rounded-2xl bg-card p-5 ring-1 ring-border transition-shadow duration-500 outline-none hover:shadow-[0_18px_60px_-24px_var(--moon)] hover:ring-moon/45 focus-visible:ring-3 focus-visible:ring-ring sm:p-6",
        isNext && "flex-row-reverse text-right sm:col-start-2",
      )}
    >
      <Icon
        className={cn(
          "size-6 shrink-0 text-primary transition-transform duration-500",
          isNext ? "group-hover:translate-x-1.5" : "group-hover:-translate-x-1.5",
        )}
        aria-hidden
      />
      <span>
        <span className="block text-muted-foreground">{label}</span>
        <span className="block font-heading text-2xl font-bold">{episode.title}</span>
      </span>
    </Link>
  );
}
