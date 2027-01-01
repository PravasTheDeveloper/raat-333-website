import { BellRing, CirclePlay } from "lucide-react";
import { FacebookButton } from "@/components/common/FacebookButton";
import { WatchLink } from "@/components/episodes/WatchLink";
import { Button } from "@/components/ui/button";
import { episodesText } from "@/lib/data";
import type { Episode } from "@/lib/types";

/** Main button of an episode: watch it, or follow the page to hear when it opens. */
export function EpisodeActions({
  episode,
  size = "touch",
}: {
  episode: Episode;
  size?: "touch" | "cta";
}) {
  if (episode.status === "upcoming") {
    return <FacebookButton label={episodesText.notify} icon={<BellRing aria-hidden />} size={size} />;
  }
  return (
    <Button asChild size={size}>
      <WatchLink slug={episode.slug} href={episode.watchUrl} context={episode.title}>
        <CirclePlay aria-hidden />
        {episodesText.watch}
      </WatchLink>
    </Button>
  );
}
