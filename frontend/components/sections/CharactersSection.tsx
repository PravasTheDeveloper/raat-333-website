"use client";

import { AnimatePresence, motion } from "framer-motion";
import { NightImage } from "@/components/common/NightImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { charactersText } from "@/lib/data";
import type { Character } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectCharacter } from "@/store/uiSlice";

interface CharactersSectionProps {
  characters: Character[];
  headingAs?: "h1" | "h2";
}

export function CharactersSection({ characters, headingAs }: CharactersSectionProps) {
  const selectedId = useAppSelector((state) => state.ui.selectedCharacterId);
  const dispatch = useAppDispatch();
  const selected = characters.find((item) => item.id === selectedId) ?? characters[0];

  if (!selected) return null;

  return (
    <section id="characters" aria-labelledby="characters-title" className="bg-night py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="characters-title"
          as={headingAs}
          title={charactersText.title}
          subtitle={charactersText.subtitle}
        />

        <Reveal className="mt-10">
          <Tabs
            value={selected.id}
            onValueChange={(id) => dispatch(selectCharacter(id))}
            className="gap-8"
          >
            <TabsList
              aria-label={charactersText.selectorLabel}
              className="grid h-auto w-full grid-cols-4 gap-2 bg-transparent p-0 group-data-horizontal/tabs:h-auto lg:grid-cols-8"
            >
              {characters.map((character) => {
                const active = character.id === selected.id;
                return (
                  <TabsTrigger
                    key={character.id}
                    value={character.id}
                    className="h-auto cursor-pointer flex-col gap-2 rounded-xl px-1 py-3 text-base dark:data-active:border-primary/40 dark:data-active:bg-primary/10"
                  >
                    <Avatar
                      className={cn(
                        "size-14 ring-2 transition-all duration-500 sm:size-18",
                        active ? "ring-primary" : "ring-moon/20",
                      )}
                    >
                      <span className="absolute inset-0 overflow-hidden rounded-full">
                        <NightImage
                          src={character.portraitUrl}
                          alt=""
                          sizes="72px"
                          overlayClassName=""
                        />
                      </span>
                    </Avatar>
                    {character.name}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            <TabsContent value={selected.id} className="rounded-2xl text-base focus-visible:ring-3 focus-visible:ring-ring/70">
              <div className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
                <div className="relative aspect-4/5 max-h-[36rem] w-full overflow-hidden rounded-2xl">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={selected.id}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <NightImage
                        src={selected.portraitUrl}
                        alt={selected.name}
                        sizes="(min-width: 1280px) 480px, (min-width: 768px) 42vw, 100vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="font-heading text-4xl leading-tight font-bold sm:text-5xl">
                      {selected.name}
                    </h3>
                    <p className="text-lg text-moon">{selected.role}</p>
                    <blockquote className="mt-6 font-heading text-2xl leading-normal font-medium text-balance text-primary sm:text-3xl">
                      “{selected.quote}”
                    </blockquote>
                    <p className="mt-5 max-w-prose text-lg text-muted-foreground">
                      {selected.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TabsContent>
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
