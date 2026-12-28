"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileSearch, Home, DollarSign, Users, Clock, ArrowUpRight } from "lucide-react";
import GetStartedModal from "@/components/GetStartedModal";
import ScrollStory from "@/components/ScrollStory";
import FlawedHouse from "@/components/art/FlawedHouse";
import { Magnetic } from "@/components/fx";
import { EASE_OUT, Reveal, SplitText } from "@/components/motion";
import { useIntroDone } from "@/lib/intro";

const MISTAKES = [
    {
        icon: FileSearch,
        title: "Skipping the Home Inspection",
        description: "Waiving inspections to make your offer more competitive can lead to discovering costly repairs after purchase. Always invest in a thorough inspection to avoid unexpected expenses.",
        cost: "Potential $10,000-$50,000+ in hidden repairs",
    },
    {
        icon: DollarSign,
        title: "Not Getting Pre-Approved",
        description: "Shopping for homes without mortgage pre-approval wastes time and can lead to disappointment. You might fall in love with a property you can't afford or miss out on your dream home.",
        cost: "Lost opportunities and wasted time",
    },
    {
        icon: Home,
        title: "Ignoring Future Resale Value",
        description: "Buying based solely on current needs without considering resale potential can make it difficult to sell later. Think about location, schools, and neighborhood trends.",
        cost: "Difficulty selling or 10-20% lower resale value",
    },
    {
        icon: Users,
        title: "Working Without a Realtor",
        description: "Attempting to navigate the complex real estate market alone can result in overpaying, missing red flags, or legal issues. An experienced realtor provides invaluable guidance and negotiation skills.",
        cost: "Overpaying by 3-5% or legal complications",
    },
    {
        icon: Clock,
        title: "Rushing the Decision",
        description: "Making hasty decisions due to market pressure or emotional attachment can lead to buyer's remorse. Take time to research, compare properties, and ensure the home meets your needs.",
        cost: "Buyer's remorse and potential financial strain",
    },
];

export default function CostlyMistakes() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const introDone = useIntroDone();

    return (
        <>
            <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 md:pt-44 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-end">
                    <div>
                        <SplitText as="h1" onLoad delay={0.2} text="5 Costly Mistakes *to Avoid*" className="font-display text-6xl leading-[0.98] text-bone md:text-8xl" />
                        <motion.p
                            className="mt-8 max-w-xl text-lg leading-relaxed text-white/65"
                            initial={{ opacity: 0, y: 20 }}
                            animate={introDone ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.6 }}
                        >
                            Learn from common pitfalls that can cost buyers thousands of dollars and significant stress. Avoid these mistakes to ensure a smooth
                            home-buying experience.
                        </motion.p>
                    </div>
                    {/* Each mistake is crossed off in turn; the list doubles as a jump menu */}
                    <ol>
                        {MISTAKES.map((m, i) => (
                            <motion.li
                                key={m.title}
                                initial={{ opacity: 0, x: 40 }}
                                animate={introDone ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.5 + i * 0.1 }}
                            >
                                <a href={`#mistake-${i + 1}`} className="group flex items-center gap-5 py-3 text-xl text-white/70 transition-colors hover:text-bone md:text-2xl">
                                    <m.icon className="h-5 w-5 shrink-0 text-gold" />
                                    <span className="relative">
                                        {m.title}
                                        <motion.span
                                            aria-hidden
                                            className="absolute -inset-x-1 top-[55%] h-[2px] origin-left bg-[#dd6b59]"
                                            initial={{ scaleX: 0 }}
                                            animate={introDone ? { scaleX: 1 } : {}}
                                            transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.4 + i * 0.22 }}
                                        />
                                    </span>
                                </a>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="costly-mistakes" className="px-4 sm:px-6 lg:px-8">
                <ScrollStory
                    count={MISTAKES.length}
                    idPrefix="mistake"
                    art={(_, active) => <FlawedHouse active={active} className="mx-auto h-full w-full max-w-[560px]" />}
                    step={(i) => (
                        <>
                            <p className="font-display text-2xl text-gold">
                                {i + 1} <span className="text-white/45">of {MISTAKES.length}</span>
                            </p>
                            <h2 className="mt-4 font-display text-4xl leading-tight text-bone md:text-6xl">{MISTAKES[i].title}</h2>
                            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65">{MISTAKES[i].description}</p>
                            <p className="mt-7 max-w-lg text-white/55">
                                Potential impact
                                <span className="mt-1 block font-display text-2xl leading-snug text-[#eb8877]">{MISTAKES[i].cost}</span>
                            </p>
                        </>
                    )}
                />
            </section>

            <section className="bg-gold text-midnight">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.3fr_1fr] md:py-28 lg:px-8">
                    <Reveal>
                        <h2 className="font-display text-5xl leading-none md:text-7xl">
                            Need Expert <em>Guidance?</em>
                        </h2>
                        <p className="mt-6 max-w-md text-lg">Let me help you navigate the home-buying process and avoid these costly mistakes.</p>
                        <Magnetic className="mt-9">
                            <button onClick={() => setIsModalOpen(true)} className="btn-gold !bg-midnight !text-gold">
                                Get Started <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </Magnetic>
                    </Reveal>
                    <Reveal delay={0.15} className="rounded-3xl bg-midnight p-8">
                        <FlawedHouse active={-1} className="w-full" />
                    </Reveal>
                </div>
            </section>

            <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
