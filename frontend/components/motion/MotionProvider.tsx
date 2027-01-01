"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () => import("./features").then((module) => module.default);

/**
 * LazyMotion keeps the animation engine out of the first download. Use `m` from
 * "framer-motion/m" in components; `motion` would pull the full engine back in.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
