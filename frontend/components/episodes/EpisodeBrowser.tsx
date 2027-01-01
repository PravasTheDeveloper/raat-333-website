"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { EpisodeFilter, EpisodeStatus } from "@/lib/types";
import { setFilter, showMoreEpisodes } from "@/store/episodesSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface EpisodeBrowserProps {
  /** Cards arrive already rendered by the server; this only decides which ones to show. */
  items: { slug: string; status: EpisodeStatus; card: React.ReactNode }[];
  filters: { value: EpisodeFilter; label: string }[];
  text: { filterLabel: string; empty: string; showMore: string };
}

export function EpisodeBrowser({ items, filters, text }: EpisodeBrowserProps) {
  const { filter, visibleCount } = useAppSelector((state) => state.episodes);
  const dispatch = useAppDispatch();
  const matching = items.filter((item) => filter === "all" || item.status === filter);
  const shown = matching.slice(0, visibleCount);

  return (
    <Tabs
      value={filter}
      onValueChange={(value) => dispatch(setFilter(value as EpisodeFilter))}
      className="gap-10"
    >
      <TabsList
        variant="line"
        aria-label={text.filterLabel}
        className="w-full justify-start gap-8 border-b p-0 group-data-horizontal/tabs:h-12"
      >
        {filters.map((option) => (
          <TabsTrigger
            key={option.value}
            value={option.value}
            className="h-full flex-none cursor-pointer px-0 text-lg font-normal group-data-horizontal/tabs:after:bottom-[-1px] after:bg-primary"
          >
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value={filter} className="text-base">
        {shown.length === 0 ? (
          <p className="type-lead py-20 text-center">{text.empty}</p>
        ) : (
          <ul key={filter} className="swap-in grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {shown.map((item) => (
              <li key={item.slug}>{item.card}</li>
            ))}
          </ul>
        )}
        {shown.length < matching.length && (
          <div className="mt-14 text-center">
            <Button size="touch" variant="glass" onClick={() => dispatch(showMoreEpisodes())}>
              {text.showMore}
            </Button>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
