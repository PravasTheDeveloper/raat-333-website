import { MoonGlow } from "@/components/common/MoonGlow";

interface LostSceneProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

/** Foggy full-screen message, shared by the 404 and error pages. */
export function LostScene({ title, description, children }: LostSceneProps) {
  return (
    <section className="relative -mt-18 flex min-h-svh flex-col items-center justify-end overflow-hidden bg-night pb-[14svh] text-center">
      <div className="absolute inset-x-0 top-[3svh] flex justify-center" aria-hidden>
        <MoonGlow className="size-[min(80svh,125vw)] shrink-0" />
      </div>
      <div className="fog-bank fog-drift-slow bottom-0 h-3/5" aria-hidden />
      <div className="film-grain" aria-hidden />
      <div className="shell relative pt-[42svh]">
        <h1 className="type-page">{title}</h1>
        <p className="type-lead mx-auto mt-4 max-w-lg">{description}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">{children}</div>
      </div>
    </section>
  );
}
