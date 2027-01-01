"use client";

import { useEffect, useState } from "react";

/**
 * True once the page has loaded, is on the screen, and the browser is idle.
 * For decoration that must never delay the page.
 */
export function useAfterLoad() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let observer: PerformanceObserver | undefined;
    let cancelIdle = () => {};
    const show = () => setReady(true);

    const whenIdle = () => {
      if ("requestIdleCallback" in window) {
        const id = requestIdleCallback(show, { timeout: 1500 });
        cancelIdle = () => cancelIdleCallback(id);
      } else {
        const id = setTimeout(show, 300);
        cancelIdle = () => clearTimeout(id);
      }
    };

    // A slow phone can be "idle" before it has painted anything, so wait for the browser to
    // report the first paint.
    const whenPainted = () => {
      if (!PerformanceObserver.supportedEntryTypes?.includes("paint")) return whenIdle();
      observer = new PerformanceObserver((list) => {
        if (!list.getEntriesByName("first-contentful-paint").length) return;
        observer?.disconnect();
        whenIdle();
      });
      observer.observe({ type: "paint", buffered: true });
    };

    if (document.readyState === "complete") whenPainted();
    else window.addEventListener("load", whenPainted, { once: true });

    return () => {
      window.removeEventListener("load", whenPainted);
      observer?.disconnect();
      cancelIdle();
    };
  }, []);

  return ready;
}
