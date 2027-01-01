import type { MetadataRoute } from "next";
import { getEpisodes } from "@/lib/api";
import { navLinks, siteConfig } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const episodes = await getEpisodes();
  const paths = [
    ...navLinks.map((link) => link.href),
    ...episodes.map((episode) => `/episodes/${episode.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
