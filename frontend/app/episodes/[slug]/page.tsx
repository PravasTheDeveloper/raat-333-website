import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/PageTransition";
import { EpisodeDetailSection } from "@/components/sections/EpisodeDetailSection";
import { getCharacters, getEpisode, getEpisodes } from "@/lib/api";

export async function generateStaticParams() {
  const episodes = await getEpisodes();
  return episodes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/episodes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const episode = await getEpisode(slug);
  if (!episode) return {};

  return {
    title: episode.title,
    description: episode.hook,
    alternates: { canonical: `/episodes/${slug}` },
    openGraph: {
      title: episode.title,
      description: episode.hook,
      images: [{ url: episode.posterUrl, width: 1280, height: 720, alt: episode.title }],
    },
  };
}

export default async function EpisodePage({ params }: PageProps<"/episodes/[slug]">) {
  const { slug } = await params;
  const [episodes, characters] = await Promise.all([getEpisodes(), getCharacters()]);
  const index = episodes.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const episode = episodes[index];

  return (
    <PageTransition key={slug}>
      <EpisodeDetailSection
        episode={episode}
        cast={characters.filter((character) => episode.characterIds.includes(character.id))}
        previous={episodes[index - 1]}
        next={episodes[index + 1]}
      />
    </PageTransition>
  );
}
