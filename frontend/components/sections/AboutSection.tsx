import { FacebookButton } from "@/components/common/FacebookButton";
import { NightImage } from "@/components/common/NightImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { aboutText, siteConfig } from "@/lib/data";

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="shell py-20 sm:py-28">
      <SectionHeading
        id="about-title"
        as="h1"
        title={aboutText.title}
        subtitle={aboutText.subtitle}
      />
      <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl lg:aspect-4/5">
            <NightImage
              src={siteConfig.aboutImageUrl}
              alt={aboutText.imageAlt}
              sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
              preload
            />
          </div>
        </Reveal>
        <div className="space-y-12">
          {aboutText.sections.map((section) => (
            <Reveal key={section.heading}>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">{section.heading}</h2>
              <div className="mt-3 max-w-prose space-y-4 text-xl leading-relaxed text-muted-foreground">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          ))}
          <Reveal>
            <FacebookButton label={aboutText.cta} size="cta" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
