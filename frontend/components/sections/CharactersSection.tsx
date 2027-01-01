import { CharacterSelector } from "@/components/common/CharacterSelector";
import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/motion/Reveal";
import { charactersText } from "@/lib/data";
import type { Character } from "@/lib/types";

export function CharactersSection({ characters }: { characters: Character[] }) {
  if (characters.length === 0) return null;

  return (
    <Section
      id="characters"
      title={charactersText.title}
      subtitle={charactersText.subtitle}
      className="bg-night"
    >
      <Reveal>
        <CharacterSelector characters={characters} label={charactersText.selectorLabel} />
      </Reveal>
    </Section>
  );
}
