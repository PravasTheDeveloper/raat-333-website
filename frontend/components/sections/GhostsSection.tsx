import { MapPin } from "lucide-react";
import { NightImage } from "@/components/common/NightImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { ghostsText } from "@/lib/data";
import type { Ghost } from "@/lib/types";

export function GhostsSection({ ghosts }: { ghosts: Ghost[] }) {
  return (
    <section id="ghosts" aria-labelledby="ghosts-title" className="shell py-20 sm:py-28">
      <SectionHeading id="ghosts-title" title={ghostsText.title} subtitle={ghostsText.subtitle} />
      <Stagger as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ghosts.map((ghost) => (
          <StaggerItem as="li" key={ghost.id}>
            <Card className="group h-full gap-0 py-0 text-base transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_60px_-18px_var(--moon)] hover:ring-moon/45">
              <div className="relative aspect-4/3 overflow-hidden sm:aspect-square">
                <NightImage
                  src={ghost.imageUrl}
                  alt=""
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                  overlayClassName="bg-linear-to-t from-card via-night/20 to-transparent"
                />
                <CardTitle className="absolute inset-x-5 bottom-1 text-3xl font-bold">
                  <h3>{ghost.name}</h3>
                </CardTitle>
              </div>
              <CardContent className="flex flex-1 flex-col px-5 pb-5">
                <p className="flex items-start gap-1.5 text-sm text-moon">
                  <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
                  {ghost.haunt}
                </p>
                <p className="mt-2 mb-4 text-muted-foreground">{ghost.description}</p>
                <p className="mt-auto border-t pt-3">
                  <span className="block text-sm text-primary">{ghostsText.signLabel}</span>
                  {ghost.sign}
                </p>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
