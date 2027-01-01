"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EpisodeCard } from "@/components/common/EpisodeCard";
import { EpisodeDialog } from "@/components/common/EpisodeDialog";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { episodeFilters, episodesText } from "@/lib/data";
import type { Episode, EpisodeFilter } from "@/lib/types";
import { setFilter } from "@/store/episodesSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface EpisodesSectionProps {
  episodes: Episode[];
  headingAs?: "h1" | "h2";
}

export function EpisodesSection({ episodes, headingAs }: EpisodesSectionProps) {
  const filter = useAppSelector((state) => state.episodes.filter);
  const dispatch = useAppDispatch();
  const visible = episodes.filter((episode) => filter === "all" || episode.status === filter);

  return (
    <section id="episodes" aria-labelledby="episodes-title" className="shell py-20 sm:py-28">
      <Tabs
        value={filter}
        onValueChange={(value) => dispatch(setFilter(value as EpisodeFilter))}
        className="gap-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="episodes-title"
            as={headingAs}
            title={episodesText.title}
            subtitle={episodesText.subtitle}
          />
          <TabsList
            aria-label={episodesText.filterLabel}
            className="shrink-0 rounded-full p-1 group-data-horizontal/tabs:h-12"
          >
            {episodeFilters.map((option) => (
              <TabsTrigger
                key={option.value}
                value={option.value}
                className="rounded-full px-5 text-base dark:data-active:border-transparent dark:data-active:bg-primary dark:data-active:text-primary-foreground"
              >
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={filter} className="text-base">
          {visible.length === 0 ? (
            <p className="py-16 text-center text-lg text-muted-foreground">{episodesText.empty}</p>
          ) : (
            <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((episode, index) => (
                  <motion.li
                    key={episode.slug}
                    data-reveal
                    layout
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                        delay: (index % 3) * 0.08,
                      },
                    }}
                    viewport={{ once: true, amount: 0.15 }}
                    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                    transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
                  >
                    <EpisodeCard episode={episode} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </TabsContent>
      </Tabs>
      <EpisodeDialog episodes={episodes} />
    </section>
  );
}
