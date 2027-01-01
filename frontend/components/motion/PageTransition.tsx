"use client";

import { useEffect, useState } from "react";

// False on the server and for the first page, so the initial HTML is never hidden.
let hasLoaded = false;

/** Fades a page in after client-side navigation. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasLoaded);

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return <div className={animate ? "swap-in" : undefined}>{children}</div>;
}
