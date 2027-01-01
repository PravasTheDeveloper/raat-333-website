import { SectionHeading } from "@/components/common/SectionHeading";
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
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="shell grid gap-8 py-20 sm:py-28 lg:grid-cols-[2fr_3fr] lg:gap-16"
    >
      <SectionHeading id="faq-title" title={faqText.title} subtitle={faqText.subtitle} />
      <Reveal>
        <Accordion type="single" collapsible>
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="cursor-pointer items-center gap-4 py-5 text-xl font-semibold hover:text-primary hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-prose pb-6 text-lg text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
