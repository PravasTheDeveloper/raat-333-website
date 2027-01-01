import { Play } from "lucide-react";
import { NightImage } from "@/components/common/NightImage";
import { EpisodeMeta } from "@/components/episodes/EpisodeMeta";
import { EpisodeTrigger } from "@/components/episodes/EpisodeTrigger";
import { WatchLink } from "@/components/episodes/WatchLink";
import { Card } from "@/components/ui/card";
import { episodesText } from "@/lib/data";
import type { Episode } from "@/lib/types";

/** A published episode. Server-rendered; only the title button and watch link use JavaScript. */
export function EpisodeCard({ episode, sizes }: { episode: Episode; sizes: string }) {
  return (
    <Card className="lift surface group h-full gap-0 overflow-visible rounded-2xl bg-transparent py-0 text-base ring-0">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl">
        <NightImage
          src={episode.posterUrl}
          alt=""
          sizes={sizes}
          className="transition-transform duration-1000 ease-(--ease-out-soft) group-hover:scale-[1.04]"
          overlayClassName="bg-linear-to-t from-night/70 to-transparent to-50%"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <EpisodeMeta episode={episode} />
        <h3 className="type-card mt-1">
          <EpisodeTrigger slug={episode.slug}>{episode.title}</EpisodeTrigger>
        </h3>
        <p className="mt-2 mb-6 text-muted-foreground">{episode.hook}</p>
        <WatchLink
          slug={episode.slug}
          href={episode.watchUrl}
          context={episode.title}
          className="link-line relative z-10 mt-auto inline-flex items-center gap-2 self-start font-semibold text-primary"
        >
          <Play className="size-4 fill-current" aria-hidden />
          {episodesText.watch}
        </WatchLink>
      </div>
    </Card>
  );
}
