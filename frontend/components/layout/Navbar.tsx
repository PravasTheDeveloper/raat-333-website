import Link from "next/link";
import { FacebookButton } from "@/components/common/FacebookButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { navLinks, siteConfig, uiText } from "@/lib/data";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-moon/8 bg-background/65 backdrop-blur-md">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          prefetch
          aria-label={uiText.homeLink}
          className="rounded-sm font-heading text-2xl leading-none font-bold tracking-[-0.02em] outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label={uiText.mainNav} className="hidden md:block">
          <NavLinks links={navLinks} />
        </nav>
        <FacebookButton
          label={uiText.followFacebook}
          variant="glass"
          className="hidden md:inline-flex"
        />
        <MobileMenu />
      </div>
    </header>
  );
}
