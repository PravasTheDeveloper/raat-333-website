import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { EpisodesSection } from "@/components/sections/EpisodesSection";
import { getEpisodes } from "@/lib/api";
import { episodesText } from "@/lib/data";

export const metadata: Metadata = {
  title: episodesText.title,
  description: episodesText.subtitle,
  alternates: { canonical: "/episodes" },
};

export default async function EpisodesPage() {
  const episodes = await getEpisodes();

  return (
    <PageTransition>
      <EpisodesSection episodes={episodes} headingAs="h1" />
    </PageTransition>
  );
}
