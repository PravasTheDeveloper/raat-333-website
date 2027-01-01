import type { Metadata } from "next";
import { CharacterSelector } from "@/components/common/CharacterSelector";
import { PageHeader } from "@/components/common/PageHeader";
import { PageTransition } from "@/components/motion/PageTransition";
import { RulesSection } from "@/components/sections/RulesSection";
import { getCharacters, getRules } from "@/lib/api";
import { charactersText } from "@/lib/data";

export const metadata: Metadata = {
  title: charactersText.title,
  description: charactersText.subtitle,
  alternates: { canonical: "/characters" },
};

export default async function CharactersPage() {
  const [characters, rules] = await Promise.all([getCharacters(), getRules()]);

  return (
    <PageTransition>
      <PageHeader title={charactersText.title} subtitle={charactersText.subtitle} />
      {characters.length > 0 && (
        <section aria-label={charactersText.title} className="shell pb-20 sm:pb-28 lg:pb-36">
          <CharacterSelector characters={characters} label={charactersText.selectorLabel} />
        </section>
      )}
      <div className="bg-night">
        <RulesSection rules={rules} />
      </div>
    </PageTransition>
  );
}
