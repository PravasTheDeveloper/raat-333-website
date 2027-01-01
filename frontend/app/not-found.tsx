import type { Metadata } from "next";
import Link from "next/link";
import { LostScene } from "@/components/common/LostScene";
import { Button } from "@/components/ui/button";
import { notFoundText } from "@/lib/data";

export const metadata: Metadata = { title: notFoundText.title };

export default function NotFound() {
  return (
    <LostScene
      code={notFoundText.code}
      title={notFoundText.title}
      description={notFoundText.description}
    >
      <Button asChild size="cta">
        <Link href="/">{notFoundText.home}</Link>
      </Button>
      <Button asChild size="cta" variant="glass">
        <Link href="/episodes">{notFoundText.episodes}</Link>
      </Button>
    </LostScene>
  );
}
