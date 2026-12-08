"use client";

import React from "react";
import { motion } from "framer-motion";

// Track whether the app has already hydrated once so the very first SSR paint
// renders immediately at opacity: 1 (zero LCP penalty), while client-side route
// transitions between / and /work/[slug] glide smoothly.
let hasHydratedOnce = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldAnimate = hasHydratedOnce;

  React.useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
