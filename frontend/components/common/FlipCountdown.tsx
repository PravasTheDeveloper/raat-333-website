"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { useCountdown } from "@/hooks/useCountdown";
import { heroText, siteConfig } from "@/lib/data";
import { toBn } from "@/lib/format";
import { cn } from "@/lib/utils";

const CARD = "h-20 w-[5.25rem] sm:h-24 sm:w-26";

/** One half of a split-flap card, showing the top or bottom of the number. */
function Half({ value, side }: { value: string; side: "top" | "bottom" }) {
  return (
    <span
      className={cn(
        "absolute inset-x-0 block h-1/2 overflow-hidden bg-secondary",
        side === "top"
          ? "top-0 rounded-t-xl border-b border-night"
          : "bottom-0 rounded-b-xl brightness-90",
      )}
    >
      <span
        className={cn(
          "absolute inset-x-0 flex h-[200%] items-center justify-center font-heading text-5xl leading-none font-bold text-foreground tabular-nums sm:text-6xl",
          side === "top" ? "top-0" : "bottom-0",
        )}
      >
        {value}
      </span>
    </span>
  );
}

function FlipCard({ value }: { value: string }) {
  const [shown, setShown] = useState({ current: value, previous: value });
  if (shown.current !== value) {
    setShown({ current: value, previous: shown.current });
  }
  const { current, previous } = shown;

  return (
    <span className={cn("relative block perspective-[420px]", CARD)}>
      <Half value={current} side="top" />
      <Half value={previous} side="bottom" />
      {current !== previous && (
        <span key={current} className="absolute inset-0 block transform-3d">
          <motion.span
            className="absolute inset-0 block origin-center backface-hidden"
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.26, ease: "easeIn" }}
          >
            <Half value={previous} side="top" />
          </motion.span>
          <motion.span
            className="absolute inset-0 block origin-center backface-hidden"
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.26 }}
          >
            <Half value={current} side="bottom" />
          </motion.span>
        </span>
      )}
    </span>
  );
}

export function FlipCountdown() {
  const countdown = useCountdown(siteConfig.schedule);
  const { hours, minutes, seconds } = heroText.countdownUnits;
  const units = [
    { key: "hours", label: hours, value: countdown?.hours },
    { key: "minutes", label: minutes, value: countdown?.minutes },
    { key: "seconds", label: seconds, value: countdown?.seconds },
  ];
  const spoken = countdown
    ? `${heroText.countdownTitle}: ${toBn(countdown.hours)} ${hours} ${toBn(countdown.minutes)} ${minutes}`
    : heroText.countdownTitle;

  return (
    <div>
      <p className="mb-3 text-lg font-medium">{heroText.countdownTitle}</p>
      <div role="timer" aria-label={spoken}>
        <div className="flex gap-3" aria-hidden>
          {units.map((unit) => (
            <div key={unit.key} className="text-center">
              {unit.value === undefined ? (
                <Skeleton className={cn("rounded-xl", CARD)} />
              ) : (
                <FlipCard value={toBn(unit.value, 2)} />
              )}
              <span className="mt-1.5 block text-sm text-muted-foreground">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{heroText.countdownNote}</p>
    </div>
  );
}
