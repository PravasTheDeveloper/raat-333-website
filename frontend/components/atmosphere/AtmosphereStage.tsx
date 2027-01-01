"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { Ghost } from "@/components/atmosphere/Ghost";
import type { AtmosphereLevel } from "@/components/atmosphere/HeroAtmosphere";
import type { GhostWalker } from "@/lib/types";

interface AtmosphereStageProps {
  level: AtmosphereLevel;
  walkers: GhostWalker[];
}

/** Ghosts, near fog and rain. Everything runs on the compositor and stops when unseen. */
export default function AtmosphereStage({ level, walkers }: AtmosphereStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useRef(true);

  const sync = useCallback(() => {
    const run = inView.current && !document.hidden;
    stage.current?.getAnimations({ subtree: true }).forEach((animation) => {
      if (animation.playState === "finished") return;
      if (run) animation.play();
      else animation.pause();
    });
  }, []);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      sync();
    });
    observer.observe(stage.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [sync]);

  const cast = useMemo(() => {
    if (level === "full") return walkers;
    if (level === "lite") return walkers.slice(0, 1);
    return walkers
      .filter((walker) => walker.mobile)
      .slice(0, 1)
      .map((walker) => ({ ...walker, ...walker.mobile }));
  }, [level, walkers]);

  return (
    <div ref={stage} className="atmosphere" aria-hidden>
      {level !== "mobile" && <div className="moon-bleed" />}
      {cast.map((walker) => (
        <Ghost key={walker.id} walker={walker} onReady={sync} />
      ))}
      {level !== "mobile" && <div className="fog-bank fog-near" />}
      {level === "full" && (
        <div className="rain">
          <div className="rain-far" />
          <div className="rain-near" />
        </div>
      )}
    </div>
  );
}
