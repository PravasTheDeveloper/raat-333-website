import { NewsletterForm } from "@/components/common/NewsletterForm";
import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/motion/Reveal";
import { newsletterText } from "@/lib/data";

export function NewsletterSection() {
  return (
    <Section
      id="newsletter"
      title={newsletterText.title}
      subtitle={newsletterText.subtitle}
      layout="split"
    >
      <Reveal className="lg:pt-4">
        <NewsletterForm />
      </Reveal>
    </Section>
  );
}
