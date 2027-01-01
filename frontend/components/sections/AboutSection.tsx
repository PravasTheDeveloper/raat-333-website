import { FacebookButton } from "@/components/common/FacebookButton";
import { NightImage } from "@/components/common/NightImage";
import { PageHeader } from "@/components/common/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { aboutText, siteConfig } from "@/lib/data";

export function AboutSection() {
  return (
    <>
      <PageHeader title={aboutText.title} subtitle={aboutText.subtitle} />
      <div className="shell pb-20 sm:pb-28 lg:pb-36">
        <div className="surface relative aspect-4/3 overflow-hidden rounded-2xl sm:aspect-21/9">
          <NightImage
            src={siteConfig.aboutImageUrl}
            alt={aboutText.imageAlt}
            sizes="(min-width: 1280px) 1136px, 92vw"
            priority
            overlayClassName="bg-linear-to-t from-night/70 to-transparent"
          />
        </div>
        <div className="divide-y">
          {aboutText.sections.map((section) => (
            <Reveal
              key={section.heading}
              className="grid gap-5 py-14 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-20"
            >
              <h2 className="font-heading text-3xl leading-[1.25] font-bold tracking-[-0.02em] sm:text-4xl">
                {section.heading}
              </h2>
              <div className="type-lead max-w-prose space-y-5">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <FacebookButton label={aboutText.cta} size="cta" />
      </div>
    </>
  );
}
