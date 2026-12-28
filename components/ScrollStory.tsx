"use client";

import { ReactNode, useRef, useState } from "react";
import { motion, MotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Sticky artwork on one side, steps scrolling past on the other.
 * The artwork receives smoothed 0-1 progress plus the index of the active step.
 */
export default function ScrollStory({
  count,
  art,
  step,
  idPrefix,
  className,
}: {
  count: number;
  art: (progress: MotionValue<number>, active: number) => ReactNode;
  step: (index: number, active: boolean) => ReactNode;
  idPrefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.62", "end 0.62"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(count - 1, Math.max(0, Math.floor(v * count))));
  });

  return (
    <div className={cn("mx-auto grid max-w-7xl lg:grid-cols-2 lg:gap-16", className)}>
      <div className="sticky top-0 z-10 h-[46svh] self-start bg-gradient-to-b from-midnight from-90% to-transparent pb-4 pt-20 lg:h-screen lg:bg-none lg:py-24">
        {art(smooth, active)}
      </div>
      <ol ref={ref}>
        {Array.from({ length: count }, (_, i) => (
          <li
            key={i}
            id={idPrefix ? `${idPrefix}-${i + 1}` : undefined}
            className="flex min-h-[54svh] scroll-mt-[46svh] items-start pt-8 lg:min-h-[85vh] lg:scroll-mt-0 lg:items-center lg:pt-0"
          >
            <motion.div
              className="w-full"
              initial={false}
              animate={{ opacity: active === i ? 1 : 0.22, x: active === i ? 0 : 16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {step(i, active === i)}
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
