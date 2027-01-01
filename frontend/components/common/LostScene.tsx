import { MoonClock } from "@/components/common/MoonClock";

interface LostSceneProps {
  code?: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

/** Foggy full-screen message, shared by the 404 and error pages. */
export function LostScene({ code, title, description, children }: LostSceneProps) {
  return (
    <section className="relative -mt-16 flex min-h-svh items-center overflow-hidden bg-night">
      <MoonClock className="absolute -top-10 -right-24 w-80 opacity-80 sm:top-4 sm:right-[6%] sm:w-md" />
      <div className="fog-bank bottom-0 h-[55%] opacity-55" aria-hidden />
      <div className="fog-bank fog-bank-near -bottom-24 h-72 opacity-60" aria-hidden />
      <div className="shell relative pt-40 pb-20">
        {code && (
          <p className="font-heading text-8xl leading-[1.1] font-extrabold text-primary sm:text-9xl">
            {code}
          </p>
        )}
        <h1 className="mt-2 font-heading text-4xl leading-[1.25] font-bold sm:text-6xl">{title}</h1>
        <p className="mt-3 max-w-lg text-lg text-foreground/85">{description}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
