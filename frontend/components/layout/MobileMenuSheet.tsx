"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { FacebookButton } from "@/components/common/FacebookButton";
import { MENU_BUTTON_ID } from "@/components/layout/MobileMenu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { navLinks, siteConfig, uiText } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileMenuOpen } from "@/store/uiSlice";

export default function MobileMenuSheet() {
  const segment = useSelectedLayoutSegment();
  const open = useAppSelector((state) => state.ui.mobileMenuOpen);
  const dispatch = useAppDispatch();

  return (
    <Sheet open={open} onOpenChange={(next) => dispatch(setMobileMenuOpen(next))}>
      <SheetContent
        className="w-[min(85vw,22rem)] gap-0 bg-popover px-7 py-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById(MENU_BUTTON_ID)?.focus();
        }}
      >
        <SheetHeader className="p-0">
          <SheetTitle className="text-2xl leading-none font-bold">{siteConfig.name}</SheetTitle>
          <SheetDescription className="sr-only">{uiText.menuDescription}</SheetDescription>
        </SheetHeader>
        <nav aria-label={uiText.menuTitle} className="mt-12">
          <ul className="space-y-2">
            {navLinks.map((link, index) => {
              const active = link.segment === segment;
              return (
                <li
                  key={link.href}
                  className="swap-in"
                  style={{ "--delay": `${80 + index * 50}ms` } as React.CSSProperties}
                >
                  <Link
                    href={link.href}
                    prefetch
                    aria-current={active ? "page" : undefined}
                    onClick={() => dispatch(setMobileMenuOpen(false))}
                    className={cn(
                      "block rounded-md py-2 font-heading text-3xl font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <FacebookButton label={uiText.followFacebook} variant="glass" className="mt-auto w-full" />
      </SheetContent>
    </Sheet>
  );
}
