"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ChevronDown, CirclePlay } from "lucide-react";
import { FacebookButton } from "@/components/common/FacebookButton";
import { FlipCountdown } from "@/components/common/FlipCountdown";
import { MoonClock } from "@/components/common/MoonClock";
import { NightImage } from "@/components/common/NightImage";
import { Button } from "@/components/ui/button";
import { heroText, siteConfig } from "@/lib/data";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const depth = reduceMotion ? 0 : 1;

  // Far layers move with the page more slowly than near ones.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", `${depth * 24}%`]);
  const moonY = useTransform(scrollYProgress, [0, 1], [0, depth * 260]);
  const farFogY = useTransform(scrollYProgress, [0, 1], [0, depth * 110]);
  const nearFogY = useTransform(scrollYProgress, [0, 1], [0, depth * -90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, depth * 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 1 - depth]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative -mt-16 flex min-h-svh flex-col overflow-hidden bg-night"
    >
      <motion.div className="absolute inset-0" style={{ y: photoY }} aria-hidden>
        <NightImage
          src={siteConfig.heroUrl}
          alt=""
          sizes="100vw"
          preload
          overlayClassName="bg-linear-to-t from-night via-night/45 to-night/70"
        />
      </motion.div>

      <motion.div
        style={{ y: moonY }}
        className="absolute -top-2 -right-20 w-76 sm:-right-10 sm:w-md lg:top-4 lg:right-[4%] lg:w-[min(40vw,36rem)]"
      >
        <MoonClock className="w-full" />
      </motion.div>

      <motion.div style={{ y: farFogY }} className="absolute inset-x-0 bottom-[8%] h-[52%]" aria-hidden>
        <div className="fog-bank inset-y-0 opacity-75" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="shell relative mt-auto pt-52 pb-20 sm:pt-64"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <motion.h1
              data-reveal
              id="hero-title"
              variants={rise}
              className="font-heading text-[clamp(4.25rem,15vw,11.5rem)] leading-[1.1] font-extrabold whitespace-nowrap text-shadow-[0_4px_40px_rgb(5_10_25/.75)]"
            >
              {siteConfig.name}
            </motion.h1>
            <motion.p
              data-reveal
              variants={rise}
              className="font-heading text-2xl font-medium text-primary sm:text-4xl"
            >
              {siteConfig.tagline}
            </motion.p>
            <motion.div data-reveal variants={rise} className="mt-7 flex flex-wrap gap-3">
              <FacebookButton
                label={heroText.primaryCta}
                size="cta"
                icon={<CirclePlay aria-hidden />}
                className="shadow-[0_0_44px_-8px_var(--primary)] transition-shadow duration-500 hover:shadow-[0_0_64px_-4px_var(--primary)]"
              />
              <Button asChild size="cta" variant="glass">
                <a href="#episodes">{heroText.secondaryCta}</a>
              </Button>
            </motion.div>
          </div>
          <motion.div data-reveal variants={rise}>
            <FlipCountdown />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: nearFogY }}
        className="pointer-events-none absolute inset-x-0 -bottom-20 h-80"
        aria-hidden
      >
        <div className="fog-bank fog-bank-near inset-y-0 opacity-80" />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent"
        aria-hidden
      />

      <a
        href="#episodes"
        className="focus-glow absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
      >
        {heroText.scrollHint}
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </a>
    </section>
  );
}
