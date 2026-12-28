"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  animate,
  MotionValue,
} from "framer-motion";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts children into place the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  x = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers its direct <StaggerItem> children as the group enters view. */
export function Stagger({
  children,
  className,
  gap = 0.1,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 36 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Heading whose words rise out of a mask one after another.
 * Wrap words in *asterisks* to render them in gold foil.
 * `onLoad` animates after the logo intro instead of on scroll.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  onLoad = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const introDone = useIntroDone();
  const play = onLoad ? introDone : inView && introDone;

  const words = text.split(" ");
  let foil = false;

  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((raw, i) => {
        const starts = raw.startsWith("*");
        const ends = raw.endsWith("*") || raw.endsWith("*,") || raw.endsWith("*.");
        if (starts) foil = true;
        const isFoil = foil;
        if (ends) foil = false;
        const word = raw.replace(/\*/g, "");
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.34em] align-top -mb-[0.34em]">
            <motion.span
              className={cn("inline-block", isFoil && "text-foil italic")}
              initial={{ y: "140%" }}
              animate={play ? { y: "0%" } : { y: "140%" }}
              transition={{ duration: 1, ease: EASE_OUT, delay: delay + i * 0.06 }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </Tag>
  );
}

/** Paragraph whose words brighten as it scrolls through the viewport. */
export function ScrollHighlight({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <HighlightWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </HighlightWord>
      ))}
    </p>
  );
}

function HighlightWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const isGold = children.startsWith("*");
  return (
    <motion.span style={{ opacity }} className={cn("inline", isGold && "text-gold")}>
      {children.replace(/\*/g, "")}{" "}
    </motion.span>
  );
}

/** Counts up to a value like "12,200+" when it enters view. Keeps prefix/suffix. */
export function Counter({ value, className, duration = 2 }: { value: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const introDone = useIntroDone();
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const suffix = match?.[3] ?? "";
  const valid = !!match;
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView || !introDone || !valid) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString("en-US")),
    });
    return () => controls.stop();
  }, [inView, introDone, target, duration, valid]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/** Moves children vertically at a different speed from the scroll. */
export function Parallax({
  children,
  className,
  speed = 0.2,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 300, -speed * 300]);
  const smooth = useSpring(y, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: speed ? smooth : 0 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Endless horizontal ticker. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)}>
      <div className="flex shrink-0 animate-marquee items-center gap-10 whitespace-nowrap pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{item}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Card with a gold spotlight that follows the cursor. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(212,175,55,0.14), transparent 70%)`;
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-200);
        my.set(-200);
      }}
      className={cn("group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] transition-colors duration-500 hover:border-gold/30", className)}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Section title block: eyebrow, split heading, optional lede. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  center = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal y={16}>
          <span className={cn("eyebrow", center && "justify-center")}>{eyebrow}</span>
        </Reveal>
      )}
      <SplitText text={title} className="mt-5 font-display text-4xl leading-[1.05] text-bone md:text-6xl" />
      {lede && (
        <Reveal delay={0.2} y={20}>
          <p className={cn("mt-6 text-lg leading-relaxed text-white/55", center && "mx-auto max-w-2xl")}>{lede}</p>
        </Reveal>
      )}
    </div>
  );
}
