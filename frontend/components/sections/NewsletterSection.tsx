"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterText } from "@/lib/data";
import { subscribeToNewsletter } from "@/lib/newsletter";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!EMAIL.test(email.trim())) {
      setInvalid(true);
      document.getElementById("newsletter-email")?.focus();
      return;
    }
    setSending(true);
    try {
      await subscribeToNewsletter(email.trim());
      setEmail("");
      toast.success(newsletterText.successTitle, {
        description: newsletterText.successDescription,
      });
    } catch {
      toast.error(newsletterText.errorTitle, { description: newsletterText.errorDescription });
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        className="lantern-glow absolute top-1/2 left-1/2 h-[34rem] w-[60rem] max-w-[180vw] -translate-1/2"
        aria-hidden
      />
      <Reveal className="shell relative flex flex-col items-center text-center">
        <h2
          id="newsletter-title"
          className="font-heading text-4xl leading-[1.25] font-bold sm:text-5xl"
        >
          {newsletterText.title}
        </h2>
        <p className="mt-3 max-w-lg text-lg text-muted-foreground">{newsletterText.subtitle}</p>
        <form onSubmit={handleSubmit} noValidate className="mt-8 w-full max-w-lg">
          <label htmlFor="newsletter-email" className="mb-2 block text-left font-medium">
            {newsletterText.label}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              placeholder={newsletterText.placeholder}
              aria-invalid={invalid}
              aria-describedby={invalid ? "newsletter-error" : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                setInvalid(false);
              }}
              className="h-13 rounded-full px-6 text-lg md:text-lg dark:bg-background/70"
            />
            <Button type="submit" size="cta" aria-disabled={sending}>
              {sending && <LoaderCircle className="animate-spin" aria-hidden />}
              {sending ? newsletterText.submitting : newsletterText.submit}
            </Button>
          </div>
          <p id="newsletter-error" role="alert" className="mt-2 min-h-7 text-left text-destructive">
            {invalid && newsletterText.invalid}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
