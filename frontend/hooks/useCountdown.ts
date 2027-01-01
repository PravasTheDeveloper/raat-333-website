"use client";

import { useSyncExternalStore } from "react";

interface DailySchedule {
  hour: number;
  minute: number;
  utcOffsetMinutes: number;
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

const DAY = 24 * 60 * 60;

// One timer for every countdown on the page, aligned to the start of each second.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;

function schedule() {
  timer = setTimeout(() => {
    listeners.forEach((notify) => notify());
    schedule();
  }, 1000 - (Date.now() % 1000));
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) schedule();
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) clearTimeout(timer);
  };
}

/** Current time in seconds; null while server-rendering, which has no visitor clock. */
function useNow(): number | null {
  return useSyncExternalStore<number | null>(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}

function split(left: number): Countdown {
  const seconds = Math.max(0, left);
  return {
    days: Math.floor(seconds / DAY),
    hours: Math.floor((seconds % DAY) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    done: left <= 0,
  };
}

/** Seconds left until the next daily release, in any visitor's time zone. */
export function secondsUntilNext(
  nowSeconds: number,
  { hour, minute, utcOffsetMinutes }: DailySchedule,
): number {
  const secondsIntoLocalDay = (nowSeconds + utcOffsetMinutes * 60) % DAY;
  const release = hour * 3600 + minute * 60;
  return (release - secondsIntoLocalDay + DAY) % DAY || DAY;
}

/** Counts down to the next daily release. */
export function useDailyCountdown(schedule: DailySchedule): Countdown | null {
  const now = useNow();
  return now === null ? null : split(secondsUntilNext(now, schedule));
}

/** Counts down to one moment, given as an ISO date. */
export function useCountdownTo(iso: string): Countdown | null {
  const now = useNow();
  return now === null ? null : split(Math.floor(Date.parse(iso) / 1000) - now);
}
