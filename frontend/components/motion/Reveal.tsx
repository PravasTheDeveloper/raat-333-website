"use client";

import * as m from "framer-motion/m";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Position in a row or list; each step starts a little later. */
  index?: number;
  as?: "div" | "li";
}

/** Fades content up once as it scrolls into view. For content below the first screen. */
export function Reveal({ children, className, index = 0, as = "div" }: RevealProps) {
  const Component = m[as];
  return (
    <Component
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.09 }}
    >
      {children}
    </Component>
  );
}
