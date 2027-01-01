import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqText } from "@/lib/data";
import type { FaqItem } from "@/lib/types";

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <Section
      id="faq"
      title={faqText.title}
      subtitle={faqText.subtitle}
      layout="split"
      className="bg-night"
    >
      <Reveal>
        <Accordion type="single" collapsible className="border-y">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="cursor-pointer items-center gap-6 rounded-md py-6 font-heading text-xl font-medium hover:text-primary hover:no-underline sm:text-2xl **:data-[slot=accordion-trigger-icon]:size-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="type-lead max-w-prose pb-7">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
