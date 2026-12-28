"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useSpring, useTransform } from "framer-motion";
import { DollarSign, Percent, Calendar, Wallet, ArrowUpRight } from "lucide-react";
import { EASE_OUT, Reveal, SplitText } from "@/components/motion";
import BalanceChart from "@/components/BalanceChart";
import { useIntroDone } from "@/lib/intro";
import { mortgage } from "@/lib/mortgage";

const money = (n: number) => "$" + (isFinite(n) ? Math.max(0, n) : 0).toLocaleString("en-US", { maximumFractionDigits: 0 });

/** Number that glides to its new value instead of jumping. */
function AnimatedMoney({ value, className }: { value: number; className?: string }) {
    const spring = useSpring(isFinite(value) ? value : 0, { stiffness: 90, damping: 20 });
    const text = useTransform(spring, (v) => money(v));
    useEffect(() => {
        spring.set(isFinite(value) && !isNaN(value) ? value : 0);
    }, [value, spring]);
    return <motion.span className={className}>{text}</motion.span>;
}

function Field({
    icon: Icon,
    label,
    value,
    onChange,
    min,
    max,
    step,
    id,
}: {
    icon: typeof DollarSign;
    label: string;
    value: number;
    onChange: (v: number) => void;
    min: number;
    max: number;
    step: number;
    id: string;
}) {
    const fill = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
    return (
        <div>
            <div className="mb-3 flex items-center justify-between gap-4">
                <label htmlFor={id} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50">
                    <Icon className="h-4 w-4 text-gold" />
                    {label}
                </label>
                <input
                    id={id}
                    type="number"
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-36 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-right font-medium tabular-nums text-bone transition-colors focus:border-gold/60 focus:outline-none"
                />
            </div>
            <input
                type="range"
                aria-label={label}
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="gold-range w-full"
                style={{ ["--fill" as string]: `${fill}%` }}
            />
        </div>
    );
}

export default function MortgageCalculator() {
    const [purchasePrice, setPurchasePrice] = useState(500000);
    const [downPayment, setDownPayment] = useState(100000);
    const [interestRate, setInterestRate] = useState(5.5);
    const [amortization, setAmortization] = useState(25);
    const introDone = useIntroDone();

    const m = useMemo(() => mortgage(purchasePrice, downPayment, interestRate, amortization), [purchasePrice, downPayment, interestRate, amortization]);
    const downShare = purchasePrice > 0 ? Math.min(1, Math.max(0, downPayment / purchasePrice)) : 0;
    const principalShare = m.totalPaid > 0 ? m.loan / m.totalPaid : 1;
    const enter = (delay: number) => ({
        initial: { opacity: 0, y: 30 },
        animate: introDone ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.9, ease: EASE_OUT, delay },
    });

    return (
        <>
            <section id="mortgage-calculator" className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 md:pt-40 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                        <SplitText as="h1" onLoad delay={0.2} text="Mortgage *Calculator*" className="font-display text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.98] text-bone" />
                        <motion.p className="max-w-md text-lg leading-relaxed text-white/65 lg:pb-3" {...enter(0.5)}>
                            Calculate your estimated monthly mortgage payments and see how different factors affect your costs.
                        </motion.p>
                    </div>

                    <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-2 lg:gap-20">
                        <motion.div className="space-y-10 lg:py-4" {...enter(0.65)}>
                            <Field id="price" icon={DollarSign} label="Purchase Price" value={purchasePrice} onChange={setPurchasePrice} min={100000} max={2000000} step={10000} />
                            <Field id="down" icon={Wallet} label={`Down Payment (${(downShare * 100).toFixed(1)}%)`} value={downPayment} onChange={setDownPayment} min={0} max={Math.max(purchasePrice * 0.5, 5000)} step={5000} />
                            <Field id="rate" icon={Percent} label="Interest Rate (Annual)" value={interestRate} onChange={setInterestRate} min={2} max={10} step={0.1} />
                            <Field id="amort" icon={Calendar} label="Amortization (Years)" value={amortization} onChange={setAmortization} min={5} max={30} step={1} />
                        </motion.div>

                        <motion.div className="relative" {...enter(0.8)}>
                            <EquityHouse share={downShare} payment={m.payment} />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="bg-ink px-4 py-24 sm:px-6 md:py-32 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <SplitText text="Payment *Breakdown*" className="font-display text-4xl text-bone md:text-6xl" />
                    <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                        {[
                            ["Loan Amount", m.loan],
                            ["Total Interest", m.totalInterest],
                            ["Total Paid", m.totalPaid],
                        ].map(([label, value]) => (
                            <div key={label as string}>
                                <dt className="text-white/60">{label}</dt>
                                <dd><AnimatedMoney value={value as number} className="mt-1 block font-display text-4xl text-bone lg:text-5xl" /></dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-12 flex h-2 gap-[2px] overflow-hidden rounded-full" role="img" aria-label={`Of everything you pay, ${Math.round(principalShare * 100)}% is principal and ${Math.round((1 - principalShare) * 100)}% is interest`}>
                        <motion.span className="bg-gold" initial={false} animate={{ width: `${principalShare * 100}%` }} transition={{ type: "spring", stiffness: 90, damping: 20 }} />
                        <span className="flex-1 bg-[#8d8674]" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-white/65">
                        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-gold" /> Principal {Math.round(principalShare * 100)}%</span>
                        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#8d8674]" /> Interest {Math.round((1 - principalShare) * 100)}%</span>
                    </div>

                    <Reveal className="mt-20">
                        <BalanceChart balances={m.balances} years={m.years} />
                    </Reveal>

                    <div className="mt-20 flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
                        <p className="max-w-2xl leading-relaxed text-white/60">
                            <span className="font-medium text-gold">Note:</span> This calculator provides estimates only. Actual payments may vary based on property taxes,
                            insurance, and other factors. Contact me for a detailed mortgage analysis.
                        </p>
                        <Link href="/contact" className="btn-gold shrink-0">
                            Let&apos;s Connect <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

/** The house fills with gold to match the share you own on day one. */
function EquityHouse({ share, payment }: { share: number; payment: number }) {
    // Interior runs from the floor (y=378) to the peak (y=40)
    const level = useSpring(0, { stiffness: 50, damping: 11 });
    useEffect(() => level.set(share), [share, level]);
    const y = useTransform(level, (v) => 378 - v * 338);
    return (
        <div className="relative mx-auto max-w-[560px]">
            <svg viewBox="0 0 460 390" className="w-full" role="img" aria-label={`House ${Math.round(share * 100)}% filled, matching your down payment`}>
                <defs>
                    <clipPath id="equity-house"><path d="M230 40L400 168V378H60V168Z" /></clipPath>
                </defs>
                <path d="M60 168V378H400V168" fill="#0d0c0a" stroke="#D4AF37" strokeWidth="2" />
                <g clipPath="url(#equity-house)">
                    <motion.g style={{ y }}>
                        <motion.path
                            d="M-460 0Q-402 -13 -345 0T-230 0T-115 0T0 0T115 0T230 0T345 0T460 0V400H-460Z"
                            fill="#D4AF37"
                            fillOpacity={0.85}
                            animate={{ x: [0, 230] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.g>
                </g>
                <path d="M20 190L230 32L440 190" fill="none" stroke="#D4AF37" strokeWidth="9" />
                <path d="M336 110V54H366V132" fill="none" stroke="#D4AF37" strokeWidth="2" />
            </svg>
            <div className={`absolute inset-x-0 top-[31%] text-center transition-colors duration-500 ${share > 0.52 ? "text-midnight" : "text-bone"}`}>
                <p>Monthly Payment</p>
                <AnimatedMoney value={payment} className="mt-1 block font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-none" />
            </div>
        </div>
    );
}
