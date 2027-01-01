"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { FacebookButton } from "@/components/common/FacebookButton";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, siteConfig, uiText } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileMenuOpen } from "@/store/uiSlice";

function Wordmark() {
  return (
    <Link
      href="/"
      aria-label={uiText.homeLink}
      className="focus-glow font-heading text-2xl leading-none font-extrabold text-primary"
    >
      {siteConfig.name}
    </Link>
  );
}

export function Navbar() {
  const segment = useSelectedLayoutSegment();
  const menuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/60 backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Wordmark />

        <nav aria-label={uiText.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = link.segment === segment;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative isolate block rounded-full px-4 py-1.5 font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/70",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-moon/15 ring-1 ring-moon/25"
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <FacebookButton label={uiText.followFacebook} className="hidden h-10 md:inline-flex" />

        <Sheet open={menuOpen} onOpenChange={(open) => dispatch(setMobileMenuOpen(open))}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-touch"
              className="md:hidden"
              aria-label={uiText.openMenu}
            >
              <Menu className="size-6" aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-popover/90 backdrop-blur-xl">
            <SheetHeader className="p-6 pb-0">
              <SheetTitle className="font-heading text-2xl font-extrabold text-primary">
                {siteConfig.name}
              </SheetTitle>
              <SheetDescription className="sr-only">{uiText.menuDescription}</SheetDescription>
            </SheetHeader>
            <nav aria-label={uiText.menuTitle} className="px-3">
              <ul>
                {navLinks.map((link, index) => {
                  const active = link.segment === segment;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.05, duration: 0.45 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => dispatch(setMobileMenuOpen(false))}
                        className={cn(
                          "block rounded-lg px-3 py-3 text-xl font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/70",
                          active ? "bg-moon/15 text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-auto p-6">
              <FacebookButton label={uiText.followFacebook} className="w-full" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
