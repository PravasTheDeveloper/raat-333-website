import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { ComingSoonCard } from "@/components/episodes/ComingSoonCard";
import { EpisodeBrowser } from "@/components/episodes/EpisodeBrowser";
import { EpisodeCard } from "@/components/episodes/EpisodeCard";
import { EpisodeDialogHost } from "@/components/episodes/EpisodeDialogHost";
import { PageTransition } from "@/components/motion/PageTransition";
import { getEpisodes } from "@/lib/api";
import { episodeFilters, episodesText } from "@/lib/data";
import { forDialog, groupEpisodes } from "@/lib/episodes";

export const metadata: Metadata = {
  title: episodesText.pageTitle,
  description: episodesText.subtitle,
  alternates: { canonical: "/episodes" },
};

export default async function EpisodesPage() {
  const episodes = await getEpisodes();
  const { published, upcoming } = groupEpisodes(episodes);

  return (
    <PageTransition>
      <PageHeader title={episodesText.pageTitle} subtitle={episodesText.pageSubtitle} />
      <section aria-label={episodesText.pageTitle} className="shell pb-28 lg:pb-36">
        <EpisodeBrowser
          filters={episodeFilters}
          text={episodesText}
          items={[...published, ...upcoming].map((episode) => ({
            slug: episode.slug,
            status: episode.status,
            card:
              episode.status === "upcoming" ? (
                <ComingSoonCard episode={episode} />
              ) : (
                <EpisodeCard
                  episode={episode}
                  sizes="(min-width: 1280px) 358px, (min-width: 640px) 46vw, 92vw"
                />
              ),
          }))}
        />
      </section>
      <EpisodeDialogHost episodes={forDialog(episodes)} />
    </PageTransition>
  );
}
