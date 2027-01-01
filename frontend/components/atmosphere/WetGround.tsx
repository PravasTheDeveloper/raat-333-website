"use client";

import { useAfterLoad } from "@/hooks/useAfterLoad";

/**
 * Light on wet earth, just below the hero. It lies over the empty top of the next
 * section and takes no space of its own, so nothing moves when it fades in.
 */
export function WetGround() {
  const ready = useAfterLoad();

  return (
    <div className="relative h-0" aria-hidden>
      {ready && (
        <div className="wet-ground">
          <div className="wet-moon" />
          <div className="wet-lantern" />
        </div>
      )}
    </div>
  );
}
