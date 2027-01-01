"use client";

import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useDailyCountdown } from "@/hooks/useCountdown";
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

/** The top half of the old number falls, then the bottom half of the new one lands. */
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
          <span className="flip-out absolute inset-0 block backface-hidden">
            <Half value={previous} side="top" />
          </span>
          <span className="flip-in absolute inset-0 block backface-hidden">
            <Half value={current} side="bottom" />
          </span>
        </span>
      )}
    </span>
  );
}

interface FlipCountdownProps {
  schedule: { hour: number; minute: number; utcOffsetMinutes: number };
  units: { hours: string; minutes: string; seconds: string };
  label: string;
}

/** Split-flap clock counting down to the daily release. */
export function FlipCountdown({ schedule, units, label }: FlipCountdownProps) {
  const time = useDailyCountdown(schedule);
  const cards = [
    { unit: units.hours, value: time?.hours },
    { unit: units.minutes, value: time?.minutes },
    { unit: units.seconds, value: time?.seconds },
  ];
  const spoken = time
    ? `${label}: ${toBn(time.hours)} ${units.hours} ${toBn(time.minutes)} ${units.minutes}`
    : label;

  return (
    <div role="timer" aria-label={spoken}>
      <div className="flex gap-3" aria-hidden>
        {cards.map(({ unit, value }) => (
          <div key={unit} className="text-center">
            {value === undefined ? (
              <Skeleton className={cn("rounded-xl", CARD)} />
            ) : (
              <FlipCard value={toBn(value, 2)} />
            )}
            <span className="mt-1.5 block text-sm text-muted-foreground">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
