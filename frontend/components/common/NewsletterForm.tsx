"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterText } from "@/lib/ui-text";
import { subscribeToNewsletter } from "@/lib/newsletter";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Downloaded when the visitor starts using the form.
const loadToaster = () => import("@/components/ui/sonner").then((module) => module.Toaster);
const Toaster = dynamic(loadToaster, { ssr: false });

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [started, setStarted] = useState(false);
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
    setStarted(true);
    const [{ toast }] = await Promise.all([import("sonner"), loadToaster()]);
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
    <form onSubmit={handleSubmit} onFocus={() => setStarted(true)} noValidate>
      <label htmlFor="newsletter-email" className="mb-3 block">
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
          className="h-14 rounded-full px-6 text-lg md:text-lg dark:bg-moon/5"
        />
        <Button type="submit" size="cta" aria-disabled={sending}>
          {sending && <LoaderCircle className="animate-spin" aria-hidden />}
          {sending ? newsletterText.submitting : newsletterText.submit}
        </Button>
      </div>
      <p id="newsletter-error" role="alert" className="mt-3 min-h-7 text-destructive">
        {invalid && newsletterText.invalid}
      </p>
      {started && <Toaster theme="dark" position="bottom-center" />}
    </form>
  );
}
