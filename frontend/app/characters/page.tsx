import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { CharactersSection } from "@/components/sections/CharactersSection";
import { GhostsSection } from "@/components/sections/GhostsSection";
import { getCharacters, getGhosts } from "@/lib/api";
import { charactersText } from "@/lib/data";

export const metadata: Metadata = {
  title: charactersText.title,
  description: charactersText.subtitle,
  alternates: { canonical: "/characters" },
};

export default async function CharactersPage() {
  const [characters, ghosts] = await Promise.all([getCharacters(), getGhosts()]);

  return (
    <PageTransition>
      <CharactersSection characters={characters} headingAs="h1" />
      <GhostsSection ghosts={ghosts} />
    </PageTransition>
  );
}
