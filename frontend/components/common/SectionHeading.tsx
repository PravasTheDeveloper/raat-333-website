import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
  /** Use h1 when the section opens a page. */
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  id,
  title,
  subtitle,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <Heading
        id={id}
        className={cn(
          "font-heading leading-[1.25] font-bold",
          Heading === "h1" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl",
        )}
      >
        {title}
      </Heading>
      {subtitle && <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>}
    </Reveal>
  );
}
