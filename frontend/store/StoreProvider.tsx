"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./index";
import { restoreWatched } from "./playerSlice";

const WATCHED_KEY = "raat333:watched";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    // Storage can be blocked or hold bad data; the site works without it.
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(WATCHED_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        store.dispatch(
          restoreWatched(saved.filter((slug): slug is string => typeof slug === "string")),
        );
      }
    } catch {}

    let previous = store.getState().player.watchedSlugs;
    return store.subscribe(() => {
      const current = store.getState().player.watchedSlugs;
      if (current === previous) return;
      previous = current;
      try {
        localStorage.setItem(WATCHED_KEY, JSON.stringify(current));
      } catch {}
    });
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
