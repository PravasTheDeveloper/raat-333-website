import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  /** Link shown opposite the title. */
  action?: React.ReactNode;
  /** stack: header above the content. split: header beside it, for text-led sections. */
  layout?: "stack" | "split";
  children: React.ReactNode;
  className?: string;
}

/** Every section uses this, so headers, widths and vertical rhythm always match. */
export function Section({
  id,
  title,
  subtitle,
  action,
  layout = "stack",
  children,
  className,
}: SectionProps) {
  const split = layout === "split";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative py-20 sm:py-28 lg:py-36", className)}
    >
      <div
        className={cn(
          "shell relative",
          split && "grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-20",
        )}
      >
        <Reveal
          className={cn(
            "flex flex-wrap items-end justify-between gap-x-10 gap-y-5",
            split ? "lg:sticky lg:top-32" : "mb-12 sm:mb-16",
          )}
        >
          <div className="max-w-xl">
            <h2 id={`${id}-title`} className="type-section">
              {title}
            </h2>
            {subtitle && <p className="type-lead mt-4">{subtitle}</p>}
          </div>
          {action}
        </Reveal>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
