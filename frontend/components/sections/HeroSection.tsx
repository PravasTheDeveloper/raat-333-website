import { ArrowDown, CirclePlay } from "lucide-react";
import { HeroAtmosphere } from "@/components/atmosphere/HeroAtmosphere";
import { FacebookButton } from "@/components/common/FacebookButton";
import { FlipCountdown } from "@/components/common/FlipCountdown";
import { MoonGlow } from "@/components/common/MoonGlow";
import { NightImage } from "@/components/common/NightImage";
import { Magnetic } from "@/components/motion/Magnetic";
import { countdownUnits, ghostWalkers, heroText, siteConfig } from "@/lib/data";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;
/** How far a layer lags behind the page while the hero scrolls away. */
const drift = (distance: string) => ({ "--drift": distance }) as React.CSSProperties;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative -mt-18 flex min-h-svh flex-col overflow-hidden bg-night"
    >
      {/* Far to near: photo, moon, fog. */}
      <div className="drift-with-scroll absolute inset-0" style={drift("18svh")} aria-hidden>
        <NightImage
          src={siteConfig.heroUrl}
          alt=""
          sizes="100vw"
          priority
          quality={35}
          overlayClassName="bg-[radial-gradient(ellipse_at_50%_28%,transparent_10%,var(--night)_78%)] opacity-90"
        />
      </div>
      <div
        className="drift-with-scroll absolute inset-x-0 -top-[8svh] flex justify-center"
        style={drift("26svh")}
        aria-hidden
      >
        <MoonGlow className="size-[min(78svh,135vw)] shrink-0" />
      </div>
      <div className="absolute inset-x-0 bottom-[10%] h-[58%]" aria-hidden>
        <div className="fog-bank fog-drift-slow inset-y-0" />
        <div className="fog-bank fog-drift inset-y-0 top-1/4 opacity-70 max-md:hidden" />
      </div>
      <HeroAtmosphere walkers={ghostWalkers} />
      <div className="film-grain" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background via-background/70 to-transparent"
        aria-hidden
      />

      <div className="shell relative flex flex-1 flex-col items-center justify-end pt-[22svh] pb-10 text-center">
        <h1
          id="hero-title"
          className="rise-in font-heading text-[clamp(4.75rem,min(18vw,24svh),15rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-shadow-[0_-1px_2px_oklch(0.97_0.02_247/.55),0_6px_60px_var(--night)] md:text-shadow-[0_-1px_2px_oklch(0.97_0.02_247/.55),0_0_44px_oklch(0.85_0.03_247/.28),0_6px_60px_var(--night)]"
        >
          {siteConfig.name}
        </h1>
        <p
          className="rise-in mt-3 font-heading text-2xl font-medium text-moon sm:text-3xl"
          style={delay(120)}
        >
          {siteConfig.tagline}
        </p>
        <div className="rise-in mt-9" style={delay(240)}>
          <Magnetic>
            <FacebookButton label={heroText.cta} size="cta" icon={<CirclePlay aria-hidden />} />
          </Magnetic>
        </div>
      </div>

      <div className="shell rise-in relative pb-6" style={delay(360)}>
        <div className="flex flex-col items-center gap-5 border-t pt-6 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="font-medium">{heroText.countdownTitle}</p>
            <p className="type-meta text-sm">{heroText.countdownNote}</p>
          </div>
          <div className="lantern-glow">
            <FlipCountdown
              schedule={siteConfig.schedule}
              units={countdownUnits}
              label={heroText.countdownTitle}
            />
          </div>
          <a
            href="#episodes"
            className="link-line hidden items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            {heroText.scrollHint}
            <ArrowDown className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
