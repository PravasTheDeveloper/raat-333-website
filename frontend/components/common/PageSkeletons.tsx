import { Skeleton } from "@/components/ui/skeleton";
import { uiText } from "@/lib/data";

function SkeletonPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">{uiText.loading}</span>
      {children}
    </div>
  );
}

function HeadingSkeleton() {
  return (
    <>
      <Skeleton className="h-14 w-56" />
      <Skeleton className="mt-4 h-6 w-full max-w-md" />
    </>
  );
}

export function EpisodesSkeleton() {
  return (
    <SkeletonPage className="shell py-20 sm:py-28">
      <HeadingSkeleton />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-xl bg-card">
            <Skeleton className="aspect-video rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-7 w-3/4" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-11 w-36 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonPage>
  );
}

export function EpisodeDetailSkeleton() {
  return (
    <SkeletonPage>
      <div className="-mt-16 flex min-h-[78svh] flex-col justify-end bg-card">
        <div className="shell space-y-5 pt-32 pb-12">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-16 w-full max-w-lg" />
          <Skeleton className="h-7 w-full max-w-xl" />
          <Skeleton className="h-13 w-48 rounded-full" />
        </div>
      </div>
      <div className="shell space-y-4 py-16">
        <Skeleton className="h-9 w-36" />
        <Skeleton className="h-6 w-full max-w-prose" />
        <Skeleton className="h-6 w-full max-w-prose" />
        <Skeleton className="h-6 w-2/3 max-w-md" />
      </div>
    </SkeletonPage>
  );
}

export function CharactersSkeleton() {
  return (
    <SkeletonPage className="shell py-20 sm:py-28">
      <HeadingSkeleton />
      <div className="mt-10 grid grid-cols-4 gap-4 lg:grid-cols-8">
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="mx-auto size-14 rounded-full sm:size-18" />
        ))}
      </div>
      <div className="mt-10 grid items-center gap-8 md:grid-cols-[5fr_7fr] md:gap-14">
        <Skeleton className="aspect-4/5 max-h-[36rem] w-full rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-12 w-48" />
          <Skeleton className="h-8 w-full max-w-md" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-4/5" />
        </div>
      </div>
    </SkeletonPage>
  );
}

export function PageSkeleton() {
  return (
    <SkeletonPage className="shell min-h-[70svh] py-20 sm:py-28">
      <HeadingSkeleton />
      <Skeleton className="mt-12 h-80 w-full rounded-2xl" />
    </SkeletonPage>
  );
}
