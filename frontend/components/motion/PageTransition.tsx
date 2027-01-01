"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Stays false on the server and for the first page, so the initial HTML is visible at once.
let hasLoaded = false;

/** Fades a page in after client-side navigation. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasLoaded);

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
