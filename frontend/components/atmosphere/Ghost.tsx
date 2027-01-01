"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { GhostWalker } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Seconds the head takes to turn. */
const TURN = 1.1;

/** Turns the path of a walker into keyframes: where it is, and when it looks at the viewer. */
function choreograph({ path, speed, rest }: GhostWalker) {
  const walk: { time: number; x: number; fade: number; easing: string }[] = [];
  const look: { time: number; opacity: number }[] = [{ time: 0, opacity: 0 }];
  let time = 0;

  path.forEach((point, index) => {
    const previous = path[index - 1];
    if (previous) time += Math.abs(point.x - previous.x) / speed;
    const next = path[index + 1];
    const { x, fade, look: pause = 0 } = point;

    // Slows down before a pause and starts gently after one.
    const leaving = next?.look ? "cubic-bezier(.33,.33,.6,1)" : "linear";
    if (pause) {
      walk.push({ time, x, fade, easing: "linear" });
      look.push({ time, opacity: 0 }, { time: time + TURN, opacity: 1 });
      time += pause;
      look.push({ time: time - TURN, opacity: 1 }, { time, opacity: 0 });
      walk.push({ time, x, fade, easing: next?.look ? "ease-in-out" : "cubic-bezier(.4,0,.67,.67)" });
    } else {
      walk.push({ time, x, fade, easing: leaving });
    }
  });

  const total = time + rest;
  const last = walk[walk.length - 1];
  return {
    duration: total * 1000,
    walk: [...walk, { ...last, time: total }].map(({ time, x, fade, easing }) => ({
      offset: time / total,
      transform: `translate3d(${x}vw, 0, 0)`,
      opacity: fade,
      easing,
    })),
    look: [...look, { time: total, opacity: 0 }].map(({ time, opacity }) => ({
      offset: time / total,
      opacity,
    })),
  };
}

/**
 * One image, drawn twice: the upper half stays steady and the lower half sways from the
 * waist. Any transparent picture gets moving cloth this way, without separate artwork.
 */
function Pose({ src, width, height }: { src: string; width: number; height: number }) {
  return ["ghost-upper", "ghost-cloth"].map((part) => (
    <Image
      key={part}
      src={src}
      alt=""
      width={width}
      height={height}
      sizes="240px"
      quality={70}
      loading="eager"
      fetchPriority="low"
      draggable={false}
      className={cn("absolute inset-0 size-full max-w-none", part)}
    />
  ));
}

export function Ghost({ walker, onReady }: { walker: GhostWalker; onReady: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const walking = useRef<HTMLDivElement>(null);
  const looking = useRef<HTMLDivElement>(null);
  const { imageUrl, lookImageUrl, width, height, size, bottom, gait, path } = walker;

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let animations: Animation[] = [];
    let cancelled = false;

    // Invisible until its pictures are decoded, so it never pops in half-drawn.
    const pictures = [...element.querySelectorAll("img")].map((image) => image.decode());
    Promise.all(pictures).then(
      () => {
        if (cancelled) return;
        const { duration, walk, look } = choreograph(walker);
        const timing = { duration, delay: walker.delay * 1000, iterations: Infinity };
        animations = [element.animate(walk, timing)];
        if (looking.current && walking.current) {
          const away = look.map((frame) => ({ ...frame, opacity: 1 - frame.opacity }));
          animations.push(looking.current.animate(look, timing));
          animations.push(walking.current.animate(away, timing));
        }
        onReady();
      },
      // A missing picture only means no ghost.
      () => {},
    );

    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [walker, onReady]);

  // Artwork faces right; mirror it for a walk to the left.
  const mirrored = path[path.length - 1].x < path[0].x;

  return (
    <div
      ref={track}
      className="absolute left-0 opacity-0"
      style={{ height: `${size}svh`, aspectRatio: `${width} / ${height}`, bottom: `${bottom}%` }}
    >
      <div className={cn("size-full", mirrored && "-scale-x-100")}>
        <div className={cn("relative size-full", gait === "step" ? "ghost-step" : "ghost-glide")}>
          <div ref={walking} className="absolute inset-0">
            <Pose src={imageUrl} width={width} height={height} />
          </div>
          {lookImageUrl && (
            <div ref={looking} className="absolute inset-0 opacity-0">
              <Pose src={lookImageUrl} width={width} height={height} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
