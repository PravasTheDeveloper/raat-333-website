import { Badge } from "@/components/ui/badge";
import { episodeStatusLabels } from "@/lib/data";
import type { EpisodeStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function EpisodeStatusBadge({
  status,
  className,
}: {
  status: EpisodeStatus;
  className?: string;
}) {
  return (
    <Badge
      className={cn(
        "h-7 px-3 text-sm",
        status === "upcoming" && "bg-background/75 text-moon ring-1 ring-moon/35 backdrop-blur-sm",
        className,
      )}
    >
      {episodeStatusLabels[status]}
    </Badge>
  );
}
