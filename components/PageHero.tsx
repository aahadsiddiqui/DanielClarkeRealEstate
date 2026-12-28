"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitText, EASE_OUT } from "@/components/motion";
import { useIntroDone } from "@/lib/intro";

/** Inner-page header: eyebrow, split headline, lede, drifting gold roofline. */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden px-4 pb-20 pt-40 sm:px-6 md:pb-28 md:pt-48 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.16),transparent_60%)]" />
      <Roofline />

      <motion.div style={{ y, opacity: fade }} className="relative mx-auto max-w-5xl text-center">
        <motion.span
          className="eyebrow justify-center"
          initial={{ opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
        >
          {eyebrow}
        </motion.span>
        <SplitText
          as="h1"
          onLoad
          delay={0.2}
          text={title}
          className="mt-6 font-display text-5xl leading-[1.02] text-bone sm:text-6xl md:text-8xl"
        />
        {lede && (
          <motion.p
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.6 }}
          >
            {lede}
          </motion.p>
        )}
        {children}
      </motion.div>
    </section>
  );
}

/** A thin gold roof outline, echoing the logo, that draws itself in. */
export function Roofline({ className = "" }: { className?: string }) {
  const introDone = useIntroDone();
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none absolute left-1/2 top-24 w-[140%] max-w-[1400px] -translate-x-1/2 opacity-[0.18] md:w-full ${className}`}
    >
      <motion.path
        d="M40 390 L600 30 L1160 390"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        animate={introDone ? { pathLength: 1 } : {}}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.g
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
        fill="#D4AF37"
      >
        <rect x="578" y="150" width="20" height="20" />
        <rect x="602" y="150" width="20" height="20" />
        <rect x="578" y="174" width="20" height="20" />
        <rect x="602" y="174" width="20" height="20" />
      </motion.g>
    </svg>
  );
}
