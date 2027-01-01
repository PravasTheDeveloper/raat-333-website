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

/** One stop on a ghost's walk. */
export interface GhostStep {
  /** Left edge of the ghost, in % of the screen width. Below 0 or above 100 is off-screen. */
  x: number;
  /** 0 is lost in the fog, 1 is fully visible. */
  fade: number;
  /** Seconds to stand here and look at the viewer. */
  look?: number;
}

/** A ghost that drifts through the hero. Change these in data.ts; no component edits needed. */
export interface GhostWalker {
  id: string;
  /** Transparent WebP or PNG, side view, facing right. Mirrored when the path goes left. */
  imageUrl: string;
  /** Same size and position, facing the viewer. Without it the ghost only pauses. */
  lookImageUrl?: string;
  /** Pixel size of the image files. */
  width: number;
  height: number;
  /** Height on screen, in % of the screen height. */
  size: number;
  /** Height of the feet above the bottom of the hero, in %. */
  bottom: number;
  path: GhostStep[];
  /** % of the screen width per second. 2 is a slow drift. */
  speed: number;
  /** Seconds before it first appears, and seconds it stays away between walks. */
  delay: number;
  rest: number;
  /** glide: floats. step: small walking steps. */
  gait: "glide" | "step";
  /** Phones show only the first ghost that has this, with these changes. */
  mobile?: Partial<Pick<GhostWalker, "size" | "bottom" | "path" | "speed">>;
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
