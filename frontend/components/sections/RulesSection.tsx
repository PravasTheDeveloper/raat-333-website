import { SectionHeading } from "@/components/common/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { rulesText } from "@/lib/data";
import { toBn } from "@/lib/format";
import type { Rule } from "@/lib/types";

export function RulesSection({ rules }: { rules: Rule[] }) {
  return (
    <section
      id="rules"
      aria-labelledby="rules-title"
      className="relative overflow-hidden bg-night py-20 sm:py-28"
    >
      <div
        className="lantern-glow absolute -top-40 -right-40 size-[42rem] opacity-80"
        aria-hidden
      />
      <div className="shell relative">
        <SectionHeading id="rules-title" title={rulesText.title} subtitle={rulesText.subtitle} />
        <Stagger as="ol" className="mt-10 border-t">
          {rules.map((rule) => (
            <StaggerItem
              as="li"
              key={rule.number}
              className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-b py-7 sm:grid-cols-[7rem_1fr] sm:py-9 lg:grid-cols-[7rem_1.25fr_1fr] lg:gap-x-8"
            >
              <span
                className="font-heading text-6xl leading-none font-extrabold text-primary sm:text-8xl"
                aria-hidden
              >
                {toBn(rule.number)}
              </span>
              <h3 className="font-heading text-3xl leading-snug font-bold sm:text-4xl">
                {rule.title}
              </h3>
              <p className="col-start-2 mt-2 max-w-prose text-lg text-muted-foreground lg:col-start-3 lg:mt-0">
                {rule.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
