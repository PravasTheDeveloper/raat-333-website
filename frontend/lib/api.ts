/**
 * Data access layer. Pages call these functions; components only get props.
 *
 * Without NEXT_PUBLIC_API_URL the local content in lib/data.ts is returned.
 * With it, the same functions fetch from the API. Each endpoint must return the
 * matching type from lib/types.ts (see ../backend/README.md).
 */
import { cacheLife } from "next/cache";
import { API_URL } from "./config";
import * as local from "./data";
import type { Character, Episode, FaqItem, Ghost, Rule } from "./types";

async function load<T>(path: string, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API ${path} responded with ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getEpisodes(): Promise<Episode[]> {
  "use cache";
  cacheLife("minutes");
  return load("/episodes", local.episodes);
}

export async function getEpisode(slug: string): Promise<Episode | undefined> {
  return (await getEpisodes()).find((episode) => episode.slug === slug);
}

export async function getCharacters(): Promise<Character[]> {
  "use cache";
  cacheLife("minutes");
  return load("/characters", local.characters);
}

export async function getGhosts(): Promise<Ghost[]> {
  "use cache";
  cacheLife("minutes");
  return load("/ghosts", local.ghosts);
}

export async function getRules(): Promise<Rule[]> {
  "use cache";
  cacheLife("minutes");
  return load("/rules", local.rules);
}

export async function getFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheLife("minutes");
  return load("/faqs", local.faqs);
}
