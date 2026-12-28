"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { markIntroDone } from "@/lib/intro";

const EASE = [0.76, 0, 0.24, 1] as const;

// Logo layers, positioned as a % of the full logo (945 x 614 px source)
const LAYERS = {
  roof: { top: 0, height: 27.36 },
  dc: { top: 27.36, height: 37.95 },
  name: { top: 71.5, height: 14.33 },
  tagline: { top: 91.69, height: 8.31 },
};

export default function IntroLoader() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";

    const outAt = reduce ? 500 : 2900;
    const t1 = setTimeout(() => {
      setPhase("out");
      markIntroDone();
      document.documentElement.style.overflow = "";
    }, outAt);
    const t2 = setTimeout(() => setPhase("gone"), outAt + 1100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, [reduce]);

  if (phase === "gone") return null;

  const d = (s: number) => (reduce ? 0 : s);

  return (
    <motion.div
      aria-hidden
      className="intro-failsafe fixed inset-0 z-[100] flex items-center justify-center bg-midnight"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={phase === "out" ? { clipPath: "inset(0% 0% 100% 0%)" } : { clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: reduce ? 0.3 : 1, ease: EASE, delay: phase === "out" ? 0.15 : 0 }}
    >
      {/* soft glow behind the logo */}
      <motion.div
        className="pointer-events-none absolute h-[60vmin] w-[60vmin] rounded-full bg-gold/20 blur-[120px]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.9, 0.6], scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />

      <AnimatePresence>
        {phase === "in" && (
          <motion.div
            key="logo"
            className="relative w-[min(72vw,440px)]"
            style={{ aspectRatio: "945 / 614" }}
            exit={{ opacity: 0, scale: 0.94, y: -20, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Roof draws out from the centre */}
            <motion.div
              className="absolute inset-x-0"
              style={{ top: `${LAYERS.roof.top}%`, height: `${LAYERS.roof.height}%` }}
              initial={{ clipPath: "inset(0% 50% 0% 50%)", y: -18 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: d(0.2) }}
            >
              <Image src="/brand/logo-roof.png" alt="" fill priority sizes="440px" className="object-fill" />
            </motion.div>

            {/* DC monogram settles into focus */}
            <motion.div
              className="absolute inset-x-0"
              style={{ top: `${LAYERS.dc.top}%`, height: `${LAYERS.dc.height}%` }}
              initial={{ opacity: 0, scale: 1.18, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: d(0.55) }}
            >
              <Image src="/brand/logo-dc.png" alt="" fill priority sizes="440px" className="object-fill" />
            </motion.div>

            {/* Name wipes in left to right */}
            <motion.div
              className="absolute inset-x-0"
              style={{ top: `${LAYERS.name.top}%`, height: `${LAYERS.name.height}%` }}
              initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.9, ease: EASE, delay: d(1.15) }}
            >
              <Image src="/brand/logo-name.png" alt="" fill priority sizes="440px" className="object-fill" />
            </motion.div>

            {/* Tagline rises */}
            <motion.div
              className="absolute inset-x-0"
              style={{ top: `${LAYERS.tagline.top}%`, height: `${LAYERS.tagline.height}%` }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: d(1.6) }}
            >
              <Image src="/brand/logo-tagline.png" alt="" fill priority sizes="440px" className="object-fill" />
            </motion.div>

            {/* Light sweep across the gold foil, masked to the logo shape */}
            {!reduce && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                style={{
                  WebkitMaskImage: "url(/brand/logo-full.png)",
                  maskImage: "url(/brand/logo-full.png)",
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  backgroundImage:
                    "linear-gradient(105deg, transparent 35%, rgba(255,248,220,0.95) 50%, transparent 65%)",
                  backgroundSize: "250% 100%",
                }}
                initial={{ backgroundPosition: "130% 0" }}
                animate={{ backgroundPosition: "-30% 0" }}
                transition={{ duration: 1.1, ease: "easeInOut", delay: 1.85 }}
              />
            )}

            {/* Loading line */}
            <div className="absolute -bottom-12 left-1/2 h-px w-32 -translate-x-1/2 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ originX: 0 }}
                transition={{ duration: reduce ? 0.4 : 2.6, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
