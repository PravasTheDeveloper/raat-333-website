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
  /** Release time with the Dhaka offset, e.g. "2027-01-01T21:00:00+06:00". Used while upcoming. */
  releaseAt?: string;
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
