"use client";

import { type Countdown as Time, useCountdownTo } from "@/hooks/useCountdown";
import { toBn } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Fixed-width digits: the row keeps its size from the server HTML through every tick. */
function Digits({ value }: { value: number | undefined }) {
  const text = value === undefined ? "––" : toBn(value, 2);
  return (
    <span className="inline-flex">
      {[...text].map((digit, index) => (
        <span key={index} className="inline-block w-[0.68em] text-center">
          {/* A new key replays the small entrance when this digit changes. */}
          <span key={digit} className="tick inline-block">
            {digit}
          </span>
        </span>
      ))}
    </span>
  );
}

/** One-line countdown to an episode's release. */
export function ReleaseCountdown({
  releaseAt,
  daysUnit,
  doneLabel,
  label,
  className,
}: {
  releaseAt: string;
  daysUnit: string;
  doneLabel: string;
  /** Small line above the numbers; hidden once the time has passed. */
  label?: string;
  className?: string;
}) {
  const time: Time | null = useCountdownTo(releaseAt);

  return (
    <span className={cn("block font-heading font-semibold whitespace-nowrap", className)}>
      {label && (
        <span
          className={cn(
            "block font-sans text-sm font-normal text-muted-foreground",
            time?.done && "invisible",
          )}
        >
          {label}
        </span>
      )}
      {time?.done ? (
        doneLabel
      ) : (
        <span role="timer" className="inline-flex items-baseline">
          {time !== null && time.days > 0 && (
            <span className="mr-[0.4em]">
              {toBn(time.days)} {daysUnit}
            </span>
          )}
          <Digits value={time?.hours} />
          <span className="opacity-50">:</span>
          <Digits value={time?.minutes} />
          <span className="opacity-50">:</span>
          <Digits value={time?.seconds} />
        </span>
      )}
    </span>
  );
}
