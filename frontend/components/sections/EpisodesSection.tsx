import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/common/Section";
import { ComingSoonCard } from "@/components/episodes/ComingSoonCard";
import { EpisodeCard } from "@/components/episodes/EpisodeCard";
import { EpisodeDialogHost } from "@/components/episodes/EpisodeDialogHost";
import { Reveal } from "@/components/motion/Reveal";
import { episodesText } from "@/lib/data";
import { forDialog, groupEpisodes } from "@/lib/episodes";
import type { Episode } from "@/lib/types";

const LATEST = 2;
const NEXT = 3;

/** Home page: the newest episodes large, then the next ones still locked. */
export function EpisodesSection({ episodes }: { episodes: Episode[] }) {
  const { published, upcoming } = groupEpisodes(episodes);

  return (
    <Section
      id="episodes"
      title={episodesText.title}
      subtitle={episodesText.subtitle}
      action={
        <Link
          href="/episodes"
          prefetch
          className="link-line inline-flex items-center gap-2 text-moon"
        >
          {episodesText.seeAll}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      }
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {published.slice(0, LATEST).map((episode, index) => (
          <Reveal as="li" key={episode.slug} index={index}>
            <EpisodeCard
              episode={episode}
              sizes="(min-width: 1280px) 552px, (min-width: 768px) 46vw, 92vw"
            />
          </Reveal>
        ))}
      </ul>

      {upcoming.length > 0 && (
        <>
          <Reveal className="mt-20 mb-10 sm:mt-28">
            <h3 className="font-heading text-3xl leading-[1.25] font-bold tracking-[-0.02em]">
              {episodesText.upcomingTitle}
            </h3>
            <p className="type-lead mt-2">{episodesText.upcomingSubtitle}</p>
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {upcoming.slice(0, NEXT).map((episode, index) => (
              <Reveal as="li" key={episode.slug} index={index}>
                <ComingSoonCard episode={episode} />
              </Reveal>
            ))}
          </ul>
        </>
      )}
      <EpisodeDialogHost episodes={forDialog(episodes)} />
    </Section>
  );
}
