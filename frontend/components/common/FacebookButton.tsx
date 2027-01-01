import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, uiText } from "@/lib/data";

interface FacebookButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "asChild" | "children" | "onClick"> {
  label: string;
  icon?: React.ReactNode;
}

/** General call to action: opens the series' Facebook page. */
export function FacebookButton({ label, icon, size = "touch", ...props }: FacebookButtonProps) {
  return (
    <Button asChild size={size} {...props}>
      <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer">
        {icon}
        {label}
        <span className="sr-only"> {uiText.opensNewTab}</span>
        {!icon && <ArrowUpRight aria-hidden />}
      </a>
    </Button>
  );
}
