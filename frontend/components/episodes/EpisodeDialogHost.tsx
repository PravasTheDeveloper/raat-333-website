"use client";

import dynamic from "next/dynamic";
import type { Episode } from "@/lib/types";
import { useAppSelector } from "@/store/hooks";

export const loadEpisodeDialog = () => import("./EpisodeDialog");
const EpisodeDialog = dynamic(loadEpisodeDialog, { ssr: false });

/** Costs nothing until the first episode is opened. */
export function EpisodeDialogHost({ episodes }: { episodes: Episode[] }) {
  const activeSlug = useAppSelector((state) => state.episodes.activeSlug);
  const episode = episodes.find((item) => item.slug === activeSlug);

  return episode ? <EpisodeDialog episode={episode} /> : null;
}
