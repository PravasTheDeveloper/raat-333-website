"use client";

import { useState } from "react";
import { NightImage } from "@/components/common/NightImage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Character } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectCharacter } from "@/store/uiSlice";

interface CharacterSelectorProps {
  characters: Character[];
  label: string;
}

export function CharacterSelector({ characters, label }: CharacterSelectorProps) {
  const selectedId = useAppSelector((state) => state.ui.selectedCharacterId);
  const dispatch = useAppDispatch();
  const selected = characters.find((item) => item.id === selectedId) ?? characters[0];
  // A portrait starts loading when its name is hovered or focused, so it is ready on click.
  const [requested, setRequested] = useState<string[]>([]);
  const request = (id: string) =>
    setRequested((ids) => (ids.includes(id) ? ids : [...ids, id]));

  return (
    <Tabs
      value={selected.id}
      onValueChange={(id) => {
        request(selected.id);
        request(id);
        dispatch(selectCharacter(id));
      }}
      className="grid gap-10 md:grid-cols-[5fr_7fr] md:gap-14 lg:gap-20"
    >
      <div className="surface relative aspect-4/5 overflow-hidden rounded-2xl">
        {characters
          .filter((item) => item.id === selected.id || requested.includes(item.id))
          .map((item) => (
            <div
              key={item.id}
              aria-hidden={item.id !== selected.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-(--ease-out-soft)",
                item.id === selected.id ? "opacity-100" : "opacity-0",
              )}
            >
              <NightImage
                src={item.portraitUrl}
                alt={item.name}
                sizes="(min-width: 1280px) 450px, (min-width: 768px) 38vw, 92vw"
                overlayClassName="bg-linear-to-t from-night/60 to-transparent to-45%"
              />
            </div>
          ))}
      </div>

      <div className="flex min-w-0 flex-col md:py-4">
        <TabsList
          variant="line"
          aria-label={label}
          className="h-auto w-full flex-wrap justify-start gap-x-7 gap-y-2 p-0 group-data-horizontal/tabs:h-auto"
        >
          {characters.map((character) => (
            <TabsTrigger
              key={character.id}
              value={character.id}
              onPointerEnter={() => request(character.id)}
              onFocus={() => request(character.id)}
              className="h-10 flex-none cursor-pointer px-0 text-lg font-normal group-data-horizontal/tabs:after:bottom-0 after:bg-primary"
            >
              {character.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Sized for the longest text, so switching never moves the page. */}
        <TabsContent
          value={selected.id}
          className="mt-10 min-h-[24rem] rounded-md text-base focus-visible:ring-3 focus-visible:ring-ring md:mt-auto md:min-h-[21rem] md:flex-none"
        >
          <div key={selected.id} className="swap-in">
            <p className="text-moon">{selected.role}</p>
            <h3 className="type-section mt-1">{selected.name}</h3>
            <blockquote className="mt-6 font-heading text-2xl leading-[1.5] font-medium text-balance sm:text-[1.75rem]">
              “{selected.quote}”
            </blockquote>
            <p className="type-lead mt-5 max-w-prose">{selected.description}</p>
          </div>
        </TabsContent>
      </div>
    </Tabs>
  );
}
