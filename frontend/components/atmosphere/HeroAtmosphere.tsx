"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useAfterLoad } from "@/hooks/useAfterLoad";
import type { GhostWalker } from "@/lib/types";

const AtmosphereStage = dynamic(() => import("./AtmosphereStage"), { ssr: false });

/** full: everything. lite: one ghost, no rain. mobile: one ghost and no extra fog or rain. */
export type AtmosphereLevel = "full" | "lite" | "mobile";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PHONE = "(max-width: 767px)";

/** Null means no moving effects at all. */
function pickLevel(): AtmosphereLevel | null {
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (matchMedia(REDUCED_MOTION).matches || device.connection?.saveData) return null;
  if (matchMedia(PHONE).matches) return "mobile";
  const lowEnd = device.hardwareConcurrency < 4 || (device.deviceMemory ?? 8) < 4;
  return lowEnd ? "lite" : "full";
}

function subscribe(onChange: () => void) {
  const queries = [matchMedia(REDUCED_MOTION), matchMedia(PHONE)];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

/** Decides what this device can handle, then downloads the effects once the page is idle. */
export function HeroAtmosphere({ walkers }: { walkers: GhostWalker[] }) {
  const ready = useAfterLoad();
  const level = useSyncExternalStore(subscribe, pickLevel, () => null);

  return ready && level && <AtmosphereStage key={level} level={level} walkers={walkers} />;
}
