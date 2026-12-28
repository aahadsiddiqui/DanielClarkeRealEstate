"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { EASE_OUT, Reveal, SplitText } from "@/components/motion";
import { AWARDS } from "@/lib/awards";

// Round-cut stone seen from above: an octagonal table, a crown and a girdle.
const ring = (r: number, offset = 0) =>
  Array.from({ length: 8 }, (_, i) => {
    const a = ((i + offset) / 8) * Math.PI * 2 - Math.PI / 2;
    return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map((n) => Math.round(n * 100) / 100);
  });
const TABLE = ring(72, 0.5);
const CROWN = ring(122);
const GIRDLE = ring(168, 0.5);
const pts = (...p: number[][]) => p.map((q) => q.join(",")).join(" ");
const at = (a: number[][], i: number) => a[(i + 8) % 8];

const FACETS = [
  ...CROWN.map((c, i) => ({ d: pts(at(TABLE, i - 1), c, at(TABLE, i)), k: i, tone: 1 })),
  ...TABLE.map((t, i) => ({ d: pts(t, at(CROWN, i), GIRDLE[i], at(CROWN, i + 1)), k: i + 0.5, tone: 2 })),
  ...CROWN.map((c, i) => ({ d: pts(c, at(GIRDLE, i - 1), at(GIRDLE, i)), k: i, tone: 3 })),
];
const REDS = ["#e0475f", "#b81f3d", "#8a1029", "#5e0a1c"];

export function Ruby({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [-50, 50]), { stiffness: 60, damping: 20 });

  return (
    <div ref={ref} className={className}>
    <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label="A cut ruby">
      <motion.g style={{ rotate, transformOrigin: "200px 200px" }}>
        {FACETS.map((f, i) => (
          <motion.polygon
            key={i}
            points={f.d}
            fill={REDS[(Math.floor(f.k * 3) + f.tone) % 4]}
            stroke="#f1d98c"
            strokeOpacity={0.35}
            strokeWidth={0.7}
            style={{ transformOrigin: "200px 200px" }}
            initial={{ opacity: 0, scale: 1.7, rotate: 40 }}
            animate={seen ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.03 * i }}
          />
        ))}
        <motion.polygon
          points={pts(...TABLE)}
          fill="#c92a48"
          stroke="#f1d98c"
          strokeOpacity={0.5}
          initial={{ opacity: 0 }}
          animate={seen ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        />
        {/* light travelling round the facets */}
        {FACETS.slice(0, 16).map((f, i) => (
          <motion.polygon
            key={`g${i}`}
            points={f.d}
            fill="#ffe9ec"
            initial={{ opacity: 0 }}
            animate={seen ? { opacity: [0, 0.5, 0] } : {}}
            transition={{ duration: 1.4, delay: 1.6 + f.k * 0.32, repeat: Infinity, repeatDelay: 2.6 }}
          />
        ))}
      </motion.g>
    </svg>
    </div>
  );
}

export default function Awards({ className = "" }: { className?: string }) {
  return (
    <section id="awards" className={`relative overflow-hidden px-4 py-28 sm:px-6 md:py-36 lg:px-8 ${className}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-[380px] lg:col-span-5">
          <div className="absolute inset-[10%] rounded-full bg-[#b81f3d]/30 blur-[90px]" />
          <Ruby className="relative w-full" />
        </div>
        <div className="lg:col-span-7">
          <SplitText text="2x *award winning* Toronto & GTA Realtor®" className="font-display text-4xl leading-[1.05] text-bone md:text-6xl" />
          <ul className="mt-12">
            {AWARDS.map((a, i) => (
              <li key={a.title} className="relative py-6">
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-gold/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1.2, ease: EASE_OUT, delay: i * 0.12 }}
                />
                <Reveal y={24} delay={0.1 + i * 0.12}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span className="font-display text-3xl text-bone md:text-4xl">{a.title}</span>
                    <span className="text-white/60">{a.by}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
