import { Skeleton } from "@/components/ui/skeleton";
import { uiText } from "@/lib/data";

/**
 * Same wrappers and sizes as EpisodeDetailSection, and a full screen tall, so nothing
 * moves when the episode arrives. The other pages are prebuilt and prefetched: a skeleton
 * there would only delay content that is already in the HTML.
 */
export function EpisodeDetailSkeleton() {
  return (
    <div role="status" className="min-h-svh">
      <span className="sr-only">{uiText.loading}</span>
      <div className="shell pt-8 pb-24 sm:pt-12">
        <Skeleton className="h-7 w-24" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
          <Skeleton className="aspect-video rounded-2xl" />
          <div>
            <Skeleton className="h-5 w-32" />
            <Skeleton className="mt-4 h-14 w-full max-w-sm" />
            <Skeleton className="mt-6 h-6 w-full" />
            <Skeleton className="mt-9 h-14 w-52 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
