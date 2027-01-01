export type EpisodeStatus = "published" | "upcoming";
export type EpisodeFilter = "all" | EpisodeStatus;

export interface Episode {
  number: number;
  slug: string;
  title: string;
  hook: string;
  synopsis: string[];
  durationMinutes: number;
  status: EpisodeStatus;
  /** 16:9 */
  posterUrl: string;
  watchUrl: string;
  characterIds: string[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  quote: string;
  description: string;
  /** 4:5 */
  portraitUrl: string;
}

export interface Ghost {
  id: string;
  name: string;
  haunt: string;
  description: string;
  sign: string;
  /** 1:1 */
  imageUrl: string;
}

export interface Rule {
  number: number;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
  /** First URL segment of the page; null is the home page. */
  segment: string | null;
}
