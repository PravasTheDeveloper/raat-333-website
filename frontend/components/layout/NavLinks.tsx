"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { NavLink } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Full prefetch, so the next page is already in the browser when a link is clicked. */
export function NavLinks({ links }: { links: NavLink[] }) {
  const segment = useSelectedLayoutSegment();

  return (
    <ul className="flex items-center gap-9">
      {links.map((link) => {
        const active = link.segment === segment;
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch
              aria-current={active ? "page" : undefined}
              className={cn(
                "link-line block py-1 font-medium transition-colors after:bg-primary",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
