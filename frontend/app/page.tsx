import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { CharactersSection } from "@/components/sections/CharactersSection";
import { EpisodesSection } from "@/components/sections/EpisodesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GhostsSection } from "@/components/sections/GhostsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { RulesSection } from "@/components/sections/RulesSection";
import { getCharacters, getEpisodes, getFaqs, getGhosts, getRules } from "@/lib/api";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [episodes, characters, ghosts, rules, faqs] = await Promise.all([
    getEpisodes(),
    getCharacters(),
    getGhosts(),
    getRules(),
    getFaqs(),
  ]);

  return (
    <PageTransition>
      <HeroSection />
      <EpisodesSection episodes={episodes} />
      <CharactersSection characters={characters} />
      <GhostsSection ghosts={ghosts} />
      <RulesSection rules={rules} />
      <FaqSection faqs={faqs} />
      <NewsletterSection />
    </PageTransition>
  );
}
