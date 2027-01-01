import Link from "next/link";
import { FacebookButton } from "@/components/common/FacebookButton";
import { Reveal } from "@/components/motion/Reveal";
import { Separator } from "@/components/ui/separator";
import { footerText, navLinks, siteConfig, uiText } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night pt-20 pb-10">
      <div className="fog-bank top-0 h-80 opacity-20" aria-hidden />
      <div className="shell relative">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-heading text-[clamp(3rem,11vw,8rem)] leading-[1.2] font-extrabold text-primary">
              {footerText.warning}
            </p>
            <p className="text-lg text-muted-foreground">{footerText.warningNote}</p>
          </div>
          <FacebookButton label={siteConfig.handle} variant="glass" className="md:mb-2" />
        </Reveal>

        <Separator className="my-10" />

        <div className="flex flex-col gap-6 text-muted-foreground md:flex-row md:items-center md:justify-between">
          <nav aria-label={uiText.footerNav}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-glow inline-block py-1 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>{footerText.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
