"use client";

import { loadEpisodeDialog } from "@/components/episodes/EpisodeDialogHost";
import { useAppDispatch } from "@/store/hooks";
import { openEpisode } from "@/store/episodesSlice";

/** The dialog returns focus to this element when it closes. */
export const episodeTriggerId = (slug: string) => `episode-trigger-${slug}`;

/** Title button that covers its whole card. Hovering fetches the dialog ahead of the click. */
export function EpisodeTrigger({ slug, children }: { slug: string; children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  return (
    <button
      id={episodeTriggerId(slug)}
      type="button"
      data-card-trigger
      aria-haspopup="dialog"
      onPointerEnter={() => void loadEpisodeDialog()}
      onFocus={() => void loadEpisodeDialog()}
      onClick={() => dispatch(openEpisode(slug))}
      className="cursor-pointer text-left outline-none after:absolute after:inset-0"
    >
      {children}
    </button>
  );
}
