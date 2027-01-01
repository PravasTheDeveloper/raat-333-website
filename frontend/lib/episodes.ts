import type { Episode } from "./types";

/** Released episodes newest first, then upcoming ones in the order they will open. */
export function groupEpisodes(episodes: Episode[]) {
  return {
    published: episodes
      .filter((episode) => episode.status === "published")
      .sort((a, b) => b.number - a.number),
    upcoming: episodes
      .filter((episode) => episode.status === "upcoming")
      .sort((a, b) => a.number - b.number),
  };
}

/**
 * What the details dialog needs in the browser: the first paragraph only, and nothing
 * of the story for episodes that are still locked.
 */
export function forDialog(episodes: Episode[]): Episode[] {
  return episodes.map((episode) => ({
    ...episode,
    synopsis: episode.status === "upcoming" ? [] : episode.synopsis.slice(0, 1),
  }));
}
