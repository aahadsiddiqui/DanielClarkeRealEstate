"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useIntroDone } from "@/lib/intro";
import { Magnetic } from "@/components/fx";
import { EASE_OUT } from "@/components/motion";

/*
 * Scroll-scrubbed fly-in: 193 frames of the Higgsfield film (above the clouds,
 * past the CN Tower, between the towers, into the Wellington St office, to Daniel)
 * drawn on a pinned canvas. Scroll position picks the frame.
 */
const FRAME_COUNT = 193;
const framePath = (size: "lg" | "sm", i: number) => `/film/${size}/${String(i).padStart(3, "0")}.webp`;

// Where each chapter sits in the scroll (0–1), matched to what is on screen
const CHAPTERS = [
  { id: "welcome", label: "Welcome", range: [0, 0.12] },
  { id: "gta", label: "Toronto & GTA", range: [0.15, 0.3] },
  { id: "market", label: "The Market", range: [0.33, 0.46] },
  { id: "services", label: "Services", range: [0.49, 0.65] },
  { id: "office", label: "The Office", range: [0.68, 0.8] },
  { id: "daniel", label: "Meet Daniel", range: [0.84, 1] },
] as const;

const AREAS = ["Toronto", "Mississauga", "Brampton", "Vaughan", "Markham", "Richmond Hill", "Oakville", "Burlington", "Pickering", "Ajax", "Whitby", "Oshawa", "King City", "Kleinburg"];

export default function FilmHero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const current = useRef(0);
  const introDone = useIntroDone();
  const [loaded, setLoaded] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Draw the nearest loaded frame, cover-fitted to the canvas
  const draw = (target: number) => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let img: HTMLImageElement | null = null;
    for (let d = 0; d < FRAME_COUNT; d++) {
      const a = images.current[target - d];
      const b = images.current[target + d];
      if (a?.complete && a.naturalWidth) { img = a; break; }
      if (b?.complete && b.naturalWidth) { img = b; break; }
    }
    if (!img) return;
    const cw = c.width;
    const ch = c.height;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    // Daniel sits left of centre in the last frames; when the crop is narrow
    // (phones), pan toward him so he stays in shot.
    const t = Math.min(1, Math.max(0, (target - 140) / 25));
    const focusX = 0.5 - 0.2 * t;
    const x = Math.min(0, Math.max(cw - w, cw / 2 - focusX * w));
    ctx.drawImage(img, x, (ch - h) / 2, w, h);
  };

  // Size canvas to the screen
  useEffect(() => {
    const resize = () => {
      const c = canvas.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      draw(current.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load frames: first frame, then every 8th, then every 2nd, then the rest
  useEffect(() => {
    const size = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 1100 ? "lg" : "sm";
    const order: number[] = [];
    const seen = new Set<number>();
    for (const step of [FRAME_COUNT, 8, 2, 1]) {
      for (let i = 0; i < FRAME_COUNT; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
    }
    images.current = new Array(FRAME_COUNT).fill(null);
    let cancelled = false;
    let count = 0;
    let next = 0;
    const loadNext = () => {
      if (cancelled || next >= order.length) return;
      const i = order[next++];
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(size, i);
      img.onload = img.onerror = () => {
        if (cancelled) return;
        images.current[i] = img;
        count++;
        if (count % 6 === 0 || count === FRAME_COUNT) setLoaded(count);
        if (Math.abs(i - current.current) < 8 || i === 0) draw(current.current);
        loadNext();
      };
    };
    for (let k = 0; k < 6; k++) loadNext(); // six requests in flight
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const f = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(p * (FRAME_COUNT - 1))));
    if (f !== current.current) {
      current.current = f;
      requestAnimationFrame(() => draw(f));
    }
    const idx = CHAPTERS.findIndex((c) => p >= c.range[0] - 0.02 && p <= c.range[1] + 0.02);
    if (idx !== -1 && idx !== active) setActive(idx);
  });

  const zoom = useTransform(scrollYProgress, [0, 0.1], [1.08, 1]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={section} className="relative h-[750vh] bg-midnight" aria-label="Fly into Toronto with Daniel Clarke">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.canvas
          ref={canvas}
          className="absolute inset-0 h-full w-full"
          style={{ scale: zoom }}
          initial={{ opacity: 0 }}
          animate={{ opacity: introDone ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE_OUT }}
        />

        {/* legibility: soft vignette and a darker floor */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,5,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-midnight/80 to-transparent" />

        {/* Chapters */}
        <Welcome progress={scrollYProgress} introDone={introDone} />

        <Chapter progress={scrollYProgress} range={CHAPTERS[1].range} align="left">
          <p className="eyebrow">01 · Toronto &amp; the GTA</p>
          <h2 className="font-wide mt-5 text-4xl font-light uppercase leading-[0.95] text-bone md:text-7xl">
            Proudly serving
            <span className="block font-display text-[1.15em] normal-case italic text-foil [font-stretch:normal]">the Greater Toronto Area</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
            {AREAS.join(" · ")}
          </p>
        </Chapter>

        <Chapter progress={scrollYProgress} range={CHAPTERS[2].range} align="right">
          <p className="eyebrow">02 · Market Expertise</p>
          <h2 className="font-wide mt-5 text-4xl font-light uppercase leading-[0.95] text-bone md:text-7xl">
            Know the market
            <span className="block font-display text-[1.15em] normal-case italic text-foil [font-stretch:normal]">from every angle</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
            In-depth knowledge of Toronto and GTA market trends, pricing strategies, and investment opportunities, backed by a Bachelor of Commerce in Real
            Estate Management from TMU.
          </p>
        </Chapter>

        <Chapter progress={scrollYProgress} range={CHAPTERS[3].range} align="center">
          <p className="eyebrow justify-center">03 · My Services</p>
          <h2 className="font-wide mt-6 text-5xl font-light uppercase leading-[0.9] text-bone md:text-8xl">
            Buy<span className="text-gold">.</span> Sell<span className="text-gold">.</span>
            <br />
            Lease<span className="text-gold">.</span> Invest<span className="text-gold">.</span>
          </h2>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-5 text-left md:grid-cols-4">
            {[
              ["Buying", "Finding your dream home with expert guidance."],
              ["Selling", "Strategic marketing to get top dollar for your property."],
              ["Leasing", "Connecting tenants and landlords seamlessly."],
              ["Investing", "Building wealth through smart real estate opportunities."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-gold/40 pt-3">
                <p className="font-wide text-[11px] uppercase tracking-[0.2em] text-gold">{t}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/65 md:text-sm">{d}</p>
              </div>
            ))}
          </div>
        </Chapter>

        <Chapter progress={scrollYProgress} range={CHAPTERS[4].range} align="left">
          <p className="eyebrow">04 · 495 Wellington St W</p>
          <h2 className="font-wide mt-5 text-4xl font-light uppercase leading-[0.95] text-bone md:text-7xl">
            Royal LePage
            <span className="block font-display text-[1.15em] normal-case italic text-foil [font-stretch:normal]">Signature Realty</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
            A trusted representative of Royal LePage Signature Realty and The Realty Boutique Team, with 4 years behind the scenes on residential and commercial
            transactions before getting licensed.
          </p>
        </Chapter>

        <Chapter progress={scrollYProgress} range={CHAPTERS[5].range} align="right" hold>
          <p className="eyebrow">05 · Meet Daniel</p>
          <h2 className="font-wide mt-5 text-4xl font-light uppercase leading-[0.95] text-bone md:text-7xl">
            Daniel
            <span className="block font-display text-[1.2em] normal-case italic text-foil [font-stretch:normal]">Clarke</span>
          </h2>
          <p className="mt-6 hidden max-w-sm text-sm leading-relaxed text-white/75 sm:block md:text-base">
            Hello, my name is Daniel Clarke. I am passionate about helping clients navigate the real estate market with confidence to find their perfect home or
            investment.
          </p>
          <p className="mt-4 text-sm font-medium text-gold md:text-base">2026 Ruby Award · National Top 5%, Royal LePage</p>
          <p className="mt-4 text-sm text-white/70 sm:hidden">Sales Representative · Royal LePage Signature Realty</p>
          <div className="mt-6 flex justify-end gap-3 sm:mt-8">
            <Magnetic>
              <Link href="/contact" className="btn-gold">
                Let&apos;s Connect <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/about" className="btn-ghost backdrop-blur-sm">
                My Story
              </Link>
            </Magnetic>
          </div>
        </Chapter>

        {/* Chapter rail */}
        <motion.nav
          aria-hidden
          className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-4 md:flex lg:right-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: introDone ? 1 : 0 }}
          transition={{ delay: 1 }}
        >
          {CHAPTERS.map((c, i) => (
            <span key={c.id} className="flex items-center justify-end gap-3">
              <span
                className={`font-wide text-[9px] uppercase tracking-[0.25em] transition-all duration-500 ${
                  i === active ? "text-gold opacity-100" : "text-white/40 opacity-0"
                }`}
              >
                {c.label}
              </span>
              <span className={`h-px transition-all duration-500 ${i === active ? "w-10 bg-gold" : "w-4 bg-white/30"}`} />
            </span>
          ))}
        </motion.nav>

        {/* Progress + loading */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gold" />
        </div>
        {loaded < FRAME_COUNT && introDone && (
          <p className="font-wide absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.25em] text-white/30">
            Loading film {Math.round((loaded / FRAME_COUNT) * 100)}%
          </p>
        )}
      </div>
    </section>
  );
}

function Welcome({ progress, introDone }: { progress: MotionValue<number>; introDone: boolean }) {
  const opacity = useTransform(progress, [0, 0.09, 0.13], [1, 1, 0]);
  const y = useTransform(progress, [0, 0.13], [0, -120]);
  const blur = useTransform(progress, [0.06, 0.13], [0, 10]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const show = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: introDone ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: EASE_OUT, delay },
  });

  return (
    <motion.div style={{ opacity, y, filter }} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_center,rgba(5,5,5,0.75),transparent_100%)]" />
      <motion.p className="eyebrow relative justify-center" {...show(0.3)}>
        Toronto &amp; GTA · Sales Representative
      </motion.p>
      <motion.h1 className="relative mt-8" {...show(0.45)}>
        <span className="font-wide block text-sm font-light uppercase tracking-[0.5em] text-white/85 md:text-lg">Welcome to</span>
        <span className="mt-3 block font-display text-[17vw] italic leading-[0.9] text-bone drop-shadow-[0_8px_40px_rgba(0,0,0,0.6)] md:text-[10rem]">
          Daniel <span className="text-foil">Clarke</span>
        </span>
        <span className="font-wide mt-4 block text-sm font-light uppercase tracking-[0.6em] text-white/85 md:text-lg">Real Estate</span>
      </motion.h1>
      <motion.p className="relative mt-8 font-display text-xl italic text-gold md:text-2xl" {...show(0.7)}>
        Confidence. Luxury. Comfort.
      </motion.p>
      <motion.div className="absolute bottom-10 flex flex-col items-center gap-3" {...show(1.1)}>
        <span className="font-wide text-[9px] uppercase tracking-[0.4em] text-white/60">Scroll to fly in</span>
        <span className="relative flex h-12 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </motion.div>
  );
}

function Chapter({
  progress,
  range,
  align,
  hold = false,
  children,
}: {
  progress: MotionValue<number>;
  range: readonly [number, number];
  align: "left" | "right" | "center";
  hold?: boolean;
  children: ReactNode;
}) {
  const [a, b] = range;
  const fadeIn = a + (b - a) * 0.22;
  const fadeOut = b - (b - a) * 0.22;
  const opacity = useTransform(progress, hold ? [a, fadeIn] : [a, fadeIn, fadeOut, b], hold ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, hold ? [a, fadeIn] : [a, fadeIn, fadeOut, b], hold ? [80, 0] : [80, 0, 0, -80]);
  const pointer = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  const pos =
    align === "center"
      ? "items-center justify-center text-center"
      : align === "right"
        ? "items-end justify-end text-right md:items-center md:pr-36 lg:pr-48"
        : "items-end justify-start md:items-center";

  const shade =
    align === "center"
      ? "bg-[radial-gradient(ellipse_70%_60%_at_center,rgba(5,5,5,0.8),transparent_100%)]"
      : align === "right"
        ? "bg-gradient-to-t from-midnight via-midnight/60 to-transparent md:bg-gradient-to-l md:from-midnight/90 md:via-midnight/50"
        : "bg-gradient-to-t from-midnight via-midnight/60 to-transparent md:bg-gradient-to-r md:from-midnight/90 md:via-midnight/50";

  return (
    <>
      <motion.div style={{ opacity }} className={`pointer-events-none absolute inset-0 ${shade}`} />
      <motion.div style={{ opacity, y, pointerEvents: pointer }} className={`absolute inset-0 flex px-5 pb-24 pt-28 sm:px-10 lg:px-20 ${pos}`}>
        <div className={`[text-shadow:0_2px_24px_rgba(0,0,0,0.6)] ${align === "center" ? "w-full" : `max-w-2xl ${align === "right" ? "flex flex-col items-end" : ""}`}`}>
          {children}
        </div>
      </motion.div>
    </>
  );
}
