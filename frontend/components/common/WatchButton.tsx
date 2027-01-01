"use client";

import { BellRing, CirclePlay } from "lucide-react";
import { FacebookButton } from "@/components/common/FacebookButton";
import { episodesText } from "@/lib/data";
import type { Episode } from "@/lib/types";
import { useAppDispatch } from "@/store/hooks";
import { watchEpisode } from "@/store/playerSlice";

interface WatchButtonProps {
  episode: Episode;
  size?: React.ComponentProps<typeof FacebookButton>["size"];
  className?: string;
}

/** Watch link for a published episode, follow link for an upcoming one. */
export function WatchButton({ episode, size, className }: WatchButtonProps) {
  const dispatch = useAppDispatch();
  const published = episode.status === "published";

  return (
    <FacebookButton
      href={episode.watchUrl}
      label={published ? episodesText.watch : episodesText.follow}
      context={episode.title}
      icon={published ? <CirclePlay aria-hidden /> : <BellRing aria-hidden />}
      variant={published ? "default" : "glass"}
      size={size}
      className={className}
      onClick={published ? () => dispatch(watchEpisode(episode.slug)) : undefined}
    />
  );
}
