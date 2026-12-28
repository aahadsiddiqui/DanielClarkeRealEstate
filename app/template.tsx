"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { isIntroDone } from "@/lib/intro";

// Re-mounts on every route change. After the first load, a roof-shaped
// curtain lifts off the new page; the logo intro covers the first one.
export default function Template({ children }: { children: React.ReactNode }) {
  const [curtain, setCurtain] = useState(isIntroDone);
  return (
    <MotionConfig reducedMotion="user">
      {curtain && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[130vh]"
          initial={{ y: "0%" }}
          animate={{ y: "-101%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => setCurtain(false)}
        >
          <svg viewBox="0 0 100 130" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0 0H100V130L50 104L0 130Z" fill="#0c0b09" />
            <path d="M0 130L50 104L100 130" fill="none" stroke="#D4AF37" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
        </motion.div>
      )}
      {children}
    </MotionConfig>
  );
}
