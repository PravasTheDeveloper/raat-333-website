import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { RulesSection } from "@/components/sections/RulesSection";
import { getFaqs, getRules } from "@/lib/api";
import { aboutText } from "@/lib/data";

export const metadata: Metadata = {
  title: aboutText.title,
  description: aboutText.subtitle,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [rules, faqs] = await Promise.all([getRules(), getFaqs()]);

  return (
    <PageTransition>
      <AboutSection />
      <RulesSection rules={rules} />
      <FaqSection faqs={faqs} />
    </PageTransition>
  );
}
