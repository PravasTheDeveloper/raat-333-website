"use client";

import { LostScene } from "@/components/common/LostScene";
import { Button } from "@/components/ui/button";
import { errorText } from "@/lib/ui-text";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <LostScene title={errorText.title} description={errorText.description}>
      <Button size="cta" onClick={reset}>
        {errorText.retry}
      </Button>
    </LostScene>
  );
}
