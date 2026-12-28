"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { EASE_OUT, Reveal, SplitText } from "@/components/motion";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

const RANGES = [
    { range: "Below 650", rating: "Poor", impact: "Significantly higher rates, very limited options", from: 300, to: 649, color: "#c9604f" },
    { range: "650-699", rating: "Fair", impact: "Higher rates, limited lender options", from: 650, to: 699, color: "#d9a441" },
    { range: "700-759", rating: "Good", impact: "Competitive rates, good lender options", from: 700, to: 759, color: "#a9c36f" },
    { range: "760+", rating: "Excellent", impact: "Best rates available, widest lender options", from: 760, to: 900, color: "#6fbf8a" },
];

const TIPS = [
    "Pay all bills on time - payment history is the most important factor",
    "Keep credit utilization below 30% of your available credit",
    "Avoid applying for new credit in the 6 months before your mortgage application",
    "Review your credit report for errors and dispute any inaccuracies",
    "Maintain a mix of credit types (credit cards, loans) with a long history",
];

const LENDERS = [
    ["A-Lenders (Banks)", "Require 680+ for best rates."],
    ["B-Lenders", "Flexible with scores below 600, but higher rates."],
    ["Private Lenders", "Focus on equity over credit score."],
];

const MIN = 300;
const MAX = 900;
const START = 760;
const TICKS = Array.from({ length: 101 }, (_, i) => MIN + i * 6);
const rangeOf = (score: number) => RANGES.findIndex((r) => score <= r.to);
const pct = (score: number) => ((score - MIN) / (MAX - MIN)) * 100;
// Rounded so the server and browser print identical coordinates
const polar = (score: number, r: number) => {
    const a = Math.PI - (pct(score) / 100) * Math.PI;
    return [200 + r * Math.cos(a), 200 - r * Math.sin(a)].map((n) => Math.round(n * 100) / 100);
};

export default function CreditScoreSection() {
    return (
        <>
            <Hero />
            <Requirements />
            <Lenders />
            <Tips />
        </>
    );
}

function Hero() {
    const introDone = useIntroDone();
    const reduce = useReducedMotion();
    const [score, setScore] = useState(MIN);
    const svg = useRef<SVGSVGElement>(null);
    const sweep = useRef<ReturnType<typeof animate> | null>(null);
    const value = useMotionValue(MIN);
    const needle = useSpring(value, { stiffness: 140, damping: 16 });
    const rotate = useTransform(needle, (v) => (pct(v) / 100) * 180 - 90);
    useMotionValueEvent(value, "change", (v) => setScore(Math.round(v)));

    // Opening sweep from 300 up to the start of "Excellent"
    useEffect(() => {
        if (!introDone) return;
        if (reduce) {
            value.set(START);
            return;
        }
        sweep.current = animate(value, START, { duration: 2.2, delay: 0.5, ease: [0.65, 0, 0.2, 1] });
        return () => sweep.current?.stop();
    }, [introDone, reduce, value]);

    const choose = (v: number) => {
        sweep.current?.stop();
        value.set(Math.min(MAX, Math.max(MIN, Math.round(v))));
    };
    const drag = (e: React.PointerEvent) => {
        if (!svg.current) return;
        const r = svg.current.getBoundingClientRect();
        const k = 400 / r.width;
        const x = (e.clientX - r.left) * k - 200;
        const y = Math.max(0, 200 - (e.clientY - r.top) * k);
        choose(MIN + (1 - Math.atan2(y, x) / Math.PI) * (MAX - MIN));
    };

    const active = rangeOf(score);
    const current = RANGES[active];

    return (
        <section id="credit-score" className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 md:pt-40 lg:px-8">
            <motion.div
                aria-hidden
                className="pointer-events-none absolute right-0 top-0 h-[80vh] w-[80vh] rounded-full opacity-[0.16] blur-[140px]"
                animate={{ backgroundColor: current.color }}
                transition={{ duration: 0.8 }}
            />
            <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                <div>
                    <SplitText as="h1" onLoad delay={0.2} text="Credit Score Impact *in Ontario*" className="font-display text-5xl leading-[0.98] text-bone sm:text-6xl xl:text-8xl" />
                    <motion.p
                        className="mt-8 max-w-lg text-lg leading-relaxed text-white/65"
                        initial={{ opacity: 0, y: 20 }}
                        animate={introDone ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.6 }}
                    >
                        Your credit score plays a crucial role in determining your mortgage rate and approval chances when buying property in Ontario.
                    </motion.p>
                </div>

                <div>
                    <svg
                        ref={svg}
                        viewBox="0 0 400 214"
                        className="w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
                        aria-hidden
                        onPointerDown={(e) => {
                            e.currentTarget.setPointerCapture(e.pointerId);
                            drag(e);
                        }}
                        onPointerMove={(e) => e.buttons && drag(e)}
                    >
                        <rect width="400" height="214" fill="transparent" />
                        {TICKS.map((t) => {
                            const on = t <= score;
                            const [x1, y1] = polar(t, 160);
                            const [x2, y2] = polar(t, 188);
                            return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="3" strokeLinecap="round" stroke={on ? RANGES[rangeOf(t)].color : "#ffffff"} strokeOpacity={on ? 1 : 0.13} style={{ transition: "stroke-opacity .25s" }} />;
                        })}
                        <motion.g style={{ rotate, transformOrigin: "200px 200px", transformBox: "view-box" as const }}>
                            <path d="M200 44L206 64H194Z" fill="#ede6d3" />
                        </motion.g>
                        <text x="200" y="168" textAnchor="middle" fontSize="88" className="fill-bone font-display">{score}</text>
                        <text x="200" y="202" textAnchor="middle" fontSize="20" fill={current.color} fontWeight="600">{current.rating}</text>
                    </svg>
                    <input
                        type="range"
                        aria-label="Credit score"
                        aria-valuetext={`${score}, ${current.rating}`}
                        min={MIN}
                        max={MAX}
                        value={score}
                        onChange={(e) => choose(Number(e.target.value))}
                        className="gold-range mt-8 w-full"
                        style={{ ["--fill" as string]: `${pct(score)}%` }}
                    />
                    <p className="mt-5 text-center text-white/55">Drag to explore the ranges</p>
                </div>
            </div>

            <div className="relative mx-auto mt-16 grid max-w-7xl gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {RANGES.map((r, i) => (
                    <button
                        key={r.range}
                        onClick={() => choose(i === 0 ? 600 : r.from)}
                        aria-pressed={active === i}
                        className={cn("relative flex flex-col justify-start overflow-hidden rounded-2xl p-6 text-left transition-colors duration-500", active === i ? "bg-white/[0.09]" : "bg-white/[0.03] hover:bg-white/[0.06]")}
                    >
                        {active === i && <motion.span layoutId="range-bar" className="absolute inset-x-0 top-0 h-1" animate={{ backgroundColor: r.color }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                        <span className="flex items-baseline justify-between gap-3">
                            <span className="font-display text-3xl text-bone">{r.range}</span>
                            <span style={{ color: r.color }}>{r.rating}</span>
                        </span>
                        <span className="mt-3 block leading-relaxed text-white/60">{r.impact}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}

function Requirements() {
    return (
        <section className="bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SplitText text="Minimum *Requirements*" className="font-display text-4xl text-bone md:text-6xl" />
                {/* 300-900 ruler with the two scores that matter */}
                <div className="relative mb-24 mt-40" role="img" aria-label="Scale from 300 to 900: 600 is the typical insured minimum, 680 and up is preferred for best rates">
                    <div className="h-1 rounded-full bg-white/10" />
                    <motion.div
                        className="absolute left-0 top-0 h-1 rounded-full bg-gold"
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${pct(680)}%` }}
                        viewport={{ once: true, margin: "-20% 0px" }}
                        transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
                    />
                    {[
                        { at: 600, label: "Insured minimum", side: "right-0 text-right", delay: 1.1 },
                        { at: 680, label: "Best rates", side: "left-0", delay: 1.5 },
                    ].map((m) => (
                        <div key={m.at} className="absolute top-0" style={{ left: `${pct(m.at)}%` }}>
                            <motion.span
                                className="absolute -top-20 left-0 h-[82px] w-px origin-bottom bg-gold"
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true, margin: "-20% 0px" }}
                                transition={{ duration: 0.6, ease: EASE_OUT, delay: m.delay }}
                            />
                            <motion.div
                                className={cn("absolute -top-28 whitespace-nowrap px-3", m.side)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-15% 0px" }}
                                transition={{ duration: 0.6, ease: EASE_OUT, delay: m.delay + 0.2 }}
                            >
                                <span className="block font-display text-5xl leading-none text-bone md:text-7xl">{m.at === 680 ? "680+" : m.at}</span>
                                <span className="mt-2 block text-sm text-white/60">{m.label}</span>
                            </motion.div>
                        </div>
                    ))}
                    <div className="mt-4 flex justify-between text-sm tabular-nums text-white/45">
                        <span>{MIN}</span>
                        <span>{MAX}</span>
                    </div>
                </div>
                <div className="grid gap-10 text-lg leading-relaxed text-white/65 md:grid-cols-2">
                    <Reveal>
                        <p>
                            Your credit score is one of the most important factors lenders consider when you&apos;re applying for a mortgage. In Ontario, understanding the
                            credit score ranges and what they mean can help you prepare for the home-buying process and potentially save you thousands of dollars in interest
                            over the life of your mortgage.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p>
                            In Canada, the minimum credit score required for an insured mortgage (less than 20% down payment) is typically{" "}
                            <span className="font-semibold text-gold">600</span>. However, many lenders prefer a score of <span className="font-semibold text-gold">680+</span>{" "}
                            for their best rates.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function Lenders() {
    return (
        <section className="px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-[1.5fr_1fr]">
                <div>
                    <SplitText text="Lender *Impact*" className="font-display text-4xl text-bone md:text-6xl" />
                    <dl className="mt-12">
                        {LENDERS.map(([k, v], i) => (
                            <div key={k} className="relative py-7">
                                <motion.span
                                    aria-hidden
                                    className="absolute inset-x-0 top-0 h-px origin-left bg-gold/40"
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true, margin: "-10% 0px" }}
                                    transition={{ duration: 1.2, ease: EASE_OUT, delay: i * 0.1 }}
                                />
                                <Reveal y={24} className="grid gap-2 sm:grid-cols-2 sm:gap-8">
                                    <dt className="font-display text-2xl text-gold md:text-3xl">{k}</dt>
                                    <dd className="text-lg text-white/65">{v}</dd>
                                </Reveal>
                            </div>
                        ))}
                    </dl>
                </div>
                <div>
                    <SplitText text="Credit *Bureaus*" className="font-display text-4xl text-bone" />
                    <Reveal delay={0.1}>
                        <p className="mt-10 text-lg leading-relaxed text-white/65">
                            Lenders in Ontario check your score with Canada&apos;s two main credit bureaus: <span className="font-medium text-bone">Equifax</span> and{" "}
                            <span className="font-medium text-bone">TransUnion</span>. It&apos;s a good idea to check both reports annually for accuracy.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function Tips() {
    const [done, setDone] = useState<number[]>([]);
    const toggle = (i: number) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
    return (
        <section className="bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-32">
                        <SplitText text="Improving Your *Credit Score*" className="font-display text-4xl leading-tight text-bone md:text-6xl" />
                        <p className="mt-6 text-lg text-white/60">Key strategies to boost your score before applying for a mortgage. Tick off what you already do.</p>
                        <div className="mt-10 flex items-end gap-2" aria-hidden>
                            {TIPS.map((_, i) => (
                                <motion.span key={i} className="w-10 rounded-t-md" initial={false} animate={{ height: 24 + i * 20, backgroundColor: i < done.length ? "#D4AF37" : "#2a2417" }} transition={{ type: "spring", stiffness: 200, damping: 20 }} />
                            ))}
                        </div>
                        <p className="mt-4 text-white/60" aria-live="polite">
                            {done.length} of {TIPS.length} done
                        </p>
                    </div>
                </div>
                <ul className="lg:col-span-7">
                    {TIPS.map((t, i) => {
                        const on = done.includes(i);
                        return (
                            <li key={t} className="border-b border-white/10">
                                <Reveal x={40} y={0}>
                                    <button role="checkbox" aria-checked={on} onClick={() => toggle(i)} className="group flex w-full items-start gap-6 py-8 text-left">
                                        <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" fill="none">
                                            <motion.circle cx="20" cy="20" r="18" stroke="#D4AF37" strokeWidth="1.5" initial={false} animate={{ fill: on ? "#D4AF37" : "#0c0b09" }} />
                                            <motion.path d="M12 21L18 27L29 14" stroke="#050505" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.35 }} />
                                        </svg>
                                        <span className={cn("pt-1 text-xl leading-relaxed transition-colors", on ? "text-gold" : "text-white/80 group-hover:text-bone")}>{t}</span>
                                    </button>
                                </Reveal>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
