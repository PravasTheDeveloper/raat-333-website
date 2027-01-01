"use client";

import { useSyncExternalStore } from "react";

interface DailySchedule {
  hour: number;
  minute: number;
  utcOffsetMinutes: number;
}

export interface Countdown {
  hours: number;
  minutes: number;
  seconds: number;
}

const DAY = 24 * 60 * 60;

/** Seconds left until the next daily release, in any visitor's time zone. */
export function secondsUntilNext(
  nowSeconds: number,
  { hour, minute, utcOffsetMinutes }: DailySchedule,
): number {
  const secondsIntoLocalDay = (nowSeconds + utcOffsetMinutes * 60) % DAY;
  const release = hour * 3600 + minute * 60;
  return (release - secondsIntoLocalDay + DAY) % DAY || DAY;
}

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 250);
  return () => clearInterval(id);
}

/** Returns null while server-rendering, because the server's clock is not the visitor's. */
export function useCountdown(schedule: DailySchedule): Countdown | null {
  const now = useSyncExternalStore<number | null>(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  if (now === null) return null;

  const left = secondsUntilNext(now, schedule);
  return {
    hours: Math.floor(left / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  };
}
