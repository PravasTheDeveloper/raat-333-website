import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/motion/Reveal";
import { rulesText } from "@/lib/data";
import { toBn } from "@/lib/format";
import type { Rule } from "@/lib/types";

export function RulesSection({ rules }: { rules: Rule[] }) {
  return (
    <Section id="rules" title={rulesText.title} subtitle={rulesText.subtitle} layout="split">
      <ol className="divide-y border-y">
        {rules.map((rule, index) => (
          <Reveal
            as="li"
            key={rule.number}
            index={index}
            className="grid grid-cols-[2.5rem_1fr] gap-x-5 py-9 sm:grid-cols-[4rem_1fr] sm:py-11"
          >
            <span
              className="font-heading text-4xl leading-[1.3] font-semibold text-primary sm:text-5xl sm:leading-none"
              aria-hidden
            >
              {toBn(rule.number)}
            </span>
            <div>
              <h3 className="font-heading text-[1.75rem] leading-[1.3] font-semibold tracking-[-0.01em] sm:text-4xl">
                {rule.title}
              </h3>
              <p className="type-lead mt-3 max-w-prose">{rule.description}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
