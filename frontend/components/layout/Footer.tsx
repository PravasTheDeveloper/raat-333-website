import Link from "next/link";
import { footerText, navLinks, siteConfig, uiText } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-moon/8 bg-night">
      <div className="fog-bank bottom-0 h-4/5 opacity-30" aria-hidden />
      <div className="shell relative pt-16 pb-10 sm:pt-20">
        <p className="font-heading text-[clamp(2rem,4vw,3rem)] leading-[1.25] font-bold tracking-[-0.02em]">
          {footerText.warning}
        </p>
        <p className="type-lead mt-1">{footerText.warningNote}</p>

        <div className="mt-12 flex flex-col gap-8 border-t pt-8 text-muted-foreground md:flex-row md:items-center md:justify-between">
          <nav aria-label={uiText.footerNav}>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-line inline-block transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line inline-block text-foreground"
                >
                  {siteConfig.handle}
                  <span className="sr-only"> {uiText.opensNewTab}</span>
                </a>
              </li>
            </ul>
          </nav>
          <p className="text-sm">{footerText.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
