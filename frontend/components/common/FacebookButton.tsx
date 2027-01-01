import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, uiText } from "@/lib/data";

interface FacebookButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "asChild" | "children" | "onClick"> {
  label: string;
  href?: string;
  /** Read after the label, for example the episode title. */
  context?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

/** Every call to action on the site goes through this link to Facebook. */
export function FacebookButton({
  label,
  href = siteConfig.facebookUrl,
  context,
  icon,
  onClick,
  size = "touch",
  ...props
}: FacebookButtonProps) {
  return (
    <Button asChild size={size} {...props}>
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {icon}
        {label}
        <span className="sr-only">
          {context ? `: ${context} ` : " "}
          {uiText.opensNewTab}
        </span>
        {!icon && <ArrowUpRight aria-hidden />}
      </a>
    </Button>
  );
}
