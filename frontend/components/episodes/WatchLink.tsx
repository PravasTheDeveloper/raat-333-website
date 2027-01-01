"use client";

import { uiText } from "@/lib/ui-text";
import { useAppDispatch } from "@/store/hooks";
import { watchEpisode } from "@/store/playerSlice";

interface WatchLinkProps extends Omit<React.ComponentProps<"a">, "href" | "target" | "rel"> {
  slug: string;
  href: string;
  /** Read after the visible label, so links in a list can be told apart. */
  context: string;
}

/** Opens the episode on Facebook and remembers that it was opened. */
export function WatchLink({ slug, href, context, children, ...props }: WatchLinkProps) {
  const dispatch = useAppDispatch();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={() => dispatch(watchEpisode(slug))}
    >
      {children}
      <span className="sr-only">
        : {context} {uiText.opensNewTab}
      </span>
    </a>
  );
}
