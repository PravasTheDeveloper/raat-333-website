import type { Metadata } from "next";
import { WetGround } from "@/components/atmosphere/WetGround";
import { PageTransition } from "@/components/motion/PageTransition";
import { CharactersSection } from "@/components/sections/CharactersSection";
import { EpisodesSection } from "@/components/sections/EpisodesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { RulesSection } from "@/components/sections/RulesSection";
import { getCharacters, getEpisodes, getFaqs, getRules } from "@/lib/api";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [episodes, characters, rules, faqs] = await Promise.all([
    getEpisodes(),
    getCharacters(),
    getRules(),
    getFaqs(),
  ]);

  return (
    <PageTransition>
      <HeroSection />
      <WetGround />
      <EpisodesSection episodes={episodes} />
      <CharactersSection characters={characters} />
      <RulesSection rules={rules} />
      <FaqSection faqs={faqs} />
      <NewsletterSection />
    </PageTransition>
  );
}
