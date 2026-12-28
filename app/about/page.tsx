"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { GraduationCap, Award, TrendingUp, Users, Heart, Star, CheckCircle, ArrowUpRight } from "lucide-react";
import { Reveal, SplitText, ScrollHighlight, Stagger, StaggerItem, Counter, SectionHeading, EASE_OUT } from "@/components/motion";
import { Magnetic } from "@/components/fx";
import { Roofline } from "@/components/PageHero";
import Awards from "@/components/Awards";
import ScrollStory from "@/components/ScrollStory";
import Tower from "@/components/art/Tower";
import GtaMap from "@/components/art/GtaMap";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

const STATS = [
    { value: "1+", label: "Years Experience" },
    { value: "50+", label: "Happy Clients" },
    { value: "10+", label: "Properties Sold" },
];

const TIMELINE = [
    { year: "2016", title: "The Beginning", description: "Discovered my passion for real estate at age 16" },
    { year: "2021", title: "University Graduate", description: "Earned Bachelor of Commerce in Real Estate Management from TMU (Ryerson)" },
    { year: "2021-2025", title: "Building Connections", description: "4 years networking and building valuable connections that shaped my future" },
    { year: "2025", title: "Licensed Sales Representative", description: "Completed licensing and began serving clients professionally" },
    { year: "2026", title: "Ruby Award", description: "Recognized by Royal LePage Signature Realty, and a National Top 5% and Top Tier Member with Royal LePage" },
    { year: "Present", title: "Your Trusted Partner", description: "Helping clients achieve their real estate dreams" },
];

const VALUES = [
    {
        icon: CheckCircle,
        title: "Confidence",
        description: "Backed by education, experience, and a proven track record in the Toronto real estate market.",
    },
    {
        icon: Star,
        title: "Luxury",
        description: "Providing premium service and access to exclusive properties that match your sophisticated lifestyle.",
    },
    {
        icon: Heart,
        title: "Comfort",
        description: "Making your real estate journey stress-free with personalized attention and expert guidance.",
    },
];

const WHY = [
    {
        icon: GraduationCap,
        title: "Specialized Education",
        description: "Bachelor of Commerce in Real Estate Management from TMU, giving me deep market insights and analytical skills.",
    },
    {
        icon: Award,
        title: "Industry Networking",
        description: "4 years building valuable connections and relationships within the real estate industry that benefit my clients.",
    },
    {
        icon: Users,
        title: "Client-First Approach",
        description: "Your goals are my priority. I take time to understand your needs and deliver personalized solutions.",
    },
    {
        icon: TrendingUp,
        title: "Market Expertise",
        description: "In-depth knowledge of Toronto and GTA market trends, pricing strategies, and investment opportunities.",
    },
];

export default function AboutPage() {
    return (
        <>
            <Hero />
            <Stats />
            <Awards />
            <Journey />
            <Values />
            <WhyChooseMe />
            <Education />
            <Areas />
            <Referral />
            <Cta />
        </>
    );
}

function Hero() {
    const ref = useRef<HTMLElement>(null);
    const introDone = useIntroDone();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
    const left = useTransform(scrollYProgress, [0, 1], ["0vw", "-22vw"]);
    const right = useTransform(scrollYProgress, [0, 1], ["0vw", "22vw"]);
    const show = (delay: number) => ({
        initial: { opacity: 0, y: 24 },
        animate: introDone ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.9, ease: EASE_OUT, delay },
    });
    const name = (from: string) => ({
        initial: { x: from, opacity: 0 },
        animate: introDone ? { x: "0%", opacity: 1 } : {},
        transition: { duration: 1.4, ease: EASE_OUT, delay: 0.5 },
    });

    return (
        <section ref={ref} className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-8">
            <div className="pointer-events-none absolute left-1/2 top-0 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-gold/10 blur-[130px]" />

            <div className="relative mx-auto max-w-[1500px]">
                <motion.div
                    className="relative mx-auto aspect-[4/5] h-[56svh] max-w-full overflow-hidden rounded-t-full md:h-[66svh]"
                    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    animate={introDone ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
                    transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
                >
                    <motion.div style={{ y: imgY }} className="absolute inset-0">
                        <motion.div className="relative h-full w-full" initial={{ scale: 1.35 }} animate={introDone ? { scale: 1 } : {}} transition={{ duration: 2, ease: EASE_OUT }}>
                            <Image src="/daniel-clarke.jpg" alt="Daniel Clarke" fill priority sizes="(min-width:768px) 53vh, 90vw" className="object-cover object-top" />
                        </motion.div>
                    </motion.div>
                    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-midnight to-transparent" />
                </motion.div>

                <h1 aria-label="Daniel Clarke" className="relative z-10 -mt-[16vw] flex flex-col items-center font-display text-[21vw] leading-[0.85] md:absolute md:inset-x-0 md:bottom-[5%] md:mt-0 md:flex-row md:justify-between md:text-[clamp(5rem,11vw,11rem)]">
                    <motion.span aria-hidden style={{ x: left }}>
                        <motion.span className="block text-bone" {...name("-40%")}>Daniel</motion.span>
                    </motion.span>
                    <motion.span aria-hidden style={{ x: right }}>
                        <motion.span className="block pr-[0.06em] italic" {...name("40%")}><span className="text-foil">Clarke</span></motion.span>
                    </motion.span>
                </h1>
            </div>

            <div className="relative mx-auto mt-12 grid max-w-6xl items-end gap-8 md:grid-cols-[1fr_auto]">
                <motion.p className="max-w-2xl text-lg leading-relaxed text-white/65" {...show(0.9)}>
                    I&apos;m passionate about helping clients navigate the real estate market with confidence. With a specialized education, years of
                    industry experience, and a commitment to excellence, I&apos;m here to turn your real estate dreams into reality.
                </motion.p>
                <motion.div className="flex flex-wrap gap-4" {...show(1.05)}>
                    <Magnetic>
                        <Link href="/contact" className="btn-gold">
                            Get in Touch <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Magnetic>
                    <a href="#journey" className="btn-ghost">
                        My Journey
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

function Stats() {
    return (
        <section className="px-4 sm:px-6 lg:px-8">
            <Stagger className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.07] border-y border-white/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {STATS.map((s) => (
                    <StaggerItem key={s.label} className="px-6 py-10 text-center">
                        <Counter value={s.value} className="block font-display text-6xl text-foil md:text-7xl" />
                        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/45">{s.label}</p>
                    </StaggerItem>
                ))}
            </Stagger>
        </section>
    );
}

function Journey() {
    return (
        <section id="journey" className="px-4 pt-28 sm:px-6 lg:px-8">
            <SectionHeading title="My *Journey*" lede="From a teenager with an idea to your trusted partner, built one floor at a time." center />
            <ScrollStory
                className="mt-6"
                count={TIMELINE.length}
                art={(progress) => <Tower progress={progress} />}
                step={(i) => (
                    <>
                        <p className="font-display text-6xl leading-none text-gold md:text-8xl">{TIMELINE[i].year}</p>
                        <h3 className="mt-5 font-display text-3xl text-bone md:text-4xl">{TIMELINE[i].title}</h3>
                        <p className="mt-4 max-w-md text-lg leading-relaxed text-white/65">{TIMELINE[i].description}</p>
                    </>
                )}
            />
        </section>
    );
}

/** Three doors: the one you point at opens wide, the others make room. */
function Values() {
    const [open, setOpen] = useState(0);
    return (
        <section className="bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeading title="Core *Values*" lede="The principles that guide every interaction and transaction." />
                <div className="mt-16 flex flex-col gap-3 md:h-[460px] md:flex-row">
                    {VALUES.map((v, i) => {
                        const on = open === i;
                        return (
                            <motion.button
                                key={v.title}
                                type="button"
                                aria-expanded={on}
                                onMouseEnter={() => setOpen(i)}
                                onFocus={() => setOpen(i)}
                                onClick={() => setOpen(i)}
                                initial={false}
                                animate={{ flexGrow: on ? 3.2 : 1 }}
                                transition={{ type: "spring", stiffness: 140, damping: 22 }}
                                className={cn(
                                    "relative min-h-[96px] basis-0 overflow-hidden rounded-2xl text-left transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light",
                                    on ? "min-h-[270px] bg-gold text-midnight" : "bg-white/[0.04] text-bone"
                                )}
                            >
                                <v.icon className={cn("absolute right-6 top-7 h-7 w-7 transition-colors duration-500", on ? "text-midnight" : "text-gold")} />
                                <span
                                    className={cn(
                                        "absolute left-6 top-6 font-display text-4xl italic transition-all duration-500 md:left-8 md:text-5xl",
                                        on ? "md:top-[52%]" : "md:left-6 md:top-[80%] md:text-3xl"
                                    )}
                                >
                                    {v.title}
                                </span>
                                <motion.span
                                    initial={false}
                                    animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20 }}
                                    transition={{ duration: 0.4, delay: on ? 0.2 : 0 }}
                                    className="absolute bottom-7 left-6 w-[min(400px,75vw)] text-lg leading-relaxed md:left-8"
                                >
                                    {v.description}
                                </motion.span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function WhyChooseMe() {
    return (
        <section className="px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-32">
                        <SectionHeading title="Why *Choose Me*" />
                    </div>
                </div>
                <ul className="lg:col-span-8">
                    {WHY.map((w) => (
                        <li key={w.title} className="group relative py-10 md:py-12">
                            <motion.span
                                aria-hidden
                                className="absolute inset-x-0 top-0 h-px origin-left bg-gold/40"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true, margin: "-10% 0px" }}
                                transition={{ duration: 1.3, ease: EASE_OUT }}
                            />
                            <Reveal y={30} className="grid gap-4 md:grid-cols-[1fr_1.1fr] md:gap-10">
                                <h3 className="flex items-center gap-5 font-display text-3xl text-bone transition-transform duration-500 group-hover:translate-x-3">
                                    <w.icon className="h-7 w-7 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-12" />
                                    {w.title}
                                </h3>
                                <p className="text-lg leading-relaxed text-white/60">{w.description}</p>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function Education() {
    return (
        <section className="relative overflow-hidden bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <Roofline className="!top-10 opacity-[0.08]" />
            <div className="relative mx-auto max-w-6xl">
                <ScrollHighlight
                    text="My passion for real estate began at the age of *16, and from that moment, I knew this was the career I wanted to pursue. Since then, I've taken all the necessary steps to turn that *dream *into *a *reality."
                    className="font-display text-3xl leading-[1.25] text-bone md:text-5xl"
                />
                <Stagger className="mt-20 grid gap-10 text-lg leading-relaxed text-white/60 md:grid-cols-3" gap={0.15}>
                    <StaggerItem>
                        <p>
                            I&apos;m a proud graduate of <span className="text-gold">Ryerson University (currently known as TMU)</span>, where I earned my Bachelor of
                            Commerce degree with a major in Real Estate Management.
                        </p>
                    </StaggerItem>
                    <StaggerItem>
                        <p>
                            After completing my degree, I spent 4 years networking and building valuable connections within the real estate industry. This period was
                            instrumental in shaping my understanding of the market and establishing relationships that continue to benefit my clients today.
                        </p>
                    </StaggerItem>
                    <StaggerItem>
                        <p>
                            During that time, I completed the required courses to become a licensed Sales Representative in 2025, combining my education with real-world
                            networking experience to provide exceptional service to my clients.
                        </p>
                    </StaggerItem>
                </Stagger>
            </div>
        </section>
    );
}

function Areas() {
    return (
        <section className="px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeading title="Proudly serving the *Greater Toronto Area*" />
                <div className="mt-12">
                    <GtaMap />
                </div>
            </div>
        </section>
    );
}

function Referral() {
    const steps = [
        { title: "Refer Someone", text: "Know someone looking to buy, sell, lease, or invest? Send them my way!" },
        { title: "I Provide Service", text: "I'll take care of them with the same dedication and expertise you'd expect." },
        { title: "You Get Rewarded", text: "Once the transaction closes, you receive your referral fee!" },
    ];
    return (
        <section className="bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeading title="I *reward* referrals" lede="Know someone who could benefit from my services? I reward referrals!" />

                <div className="mt-16 grid gap-5 lg:grid-cols-5">
                    <Reveal className="lg:col-span-2">
                        <div className="h-full rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/20 via-gold/5 to-transparent p-10">
                            <Users className="h-8 w-8 text-gold" />
                            <h3 className="mt-10 font-display text-3xl text-bone">Earn Referral Fees</h3>
                            <p className="mt-4 leading-relaxed text-white/65">
                                When you refer a friend, family member, or colleague to me, and they successfully buy, sell, lease, or invest in a property, you&apos;ll receive a
                                generous referral fee as a thank you.
                            </p>
                            <ul className="mt-8 space-y-3 text-white/70">
                                {["Buying or selling a property", "Leasing residential or commercial space", "Real estate investment opportunities"].map((t) => (
                                    <li key={t} className="flex items-start gap-3">
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>

                    <div className="lg:col-span-3 lg:pl-10">
                        <h3 className="font-display text-2xl text-bone">How It Works</h3>
                        <ReferralSteps steps={steps} />
                        <Reveal delay={0.2}>
                            <Link href="/contact" className="btn-gold mt-8">
                                Refer Someone Today <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Reveal>
                    </div>
                </div>

                <Reveal className="mt-16 text-center">
                    <p className="text-lg text-white/55">
                        Have a friend or family member with mortgage questions or looking for a property to lease or buy? <br className="hidden md:block" />
                        I&apos;m here to help your network succeed!
                    </p>
                </Reveal>
            </div>
        </section>
    );
}

function Cta() {
    return (
        <section className="px-4 py-28 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-gold/25 bg-gradient-to-br from-gold/15 via-transparent to-transparent px-8 py-20 text-center">
                <SplitText text="Ready to Start Your *Real Estate Journey?*" className="font-display text-4xl leading-tight text-bone md:text-6xl" />
                <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
                    Whether you&apos;re buying, selling, or investing, I&apos;m here to provide expert guidance every step of the way.
                </p>
                <Link href="/contact" className="btn-gold mt-10">
                    Let&apos;s Connect <ArrowUpRight className="h-4 w-4" />
                </Link>
            </Reveal>
        </section>
    );
}

function ReferralSteps({ steps }: { steps: { title: string; text: string }[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    return (
        <ol ref={ref} className="relative mt-8 space-y-12">
            <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-white/10" />
            <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-6 left-6 top-6 w-px origin-top bg-gold" />
            {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-7">
                    <motion.span
                        className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl"
                        initial={{ backgroundColor: "#1a1710", color: "#D4AF37" }}
                        whileInView={{ backgroundColor: "#D4AF37", color: "#050505", scale: [1, 1.25, 1] }}
                        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                        transition={{ duration: 0.6 }}
                    >
                        {i + 1}
                    </motion.span>
                    <Reveal x={30} y={0}>
                        <h4 className="font-display text-2xl text-bone">{s.title}</h4>
                        <p className="mt-2 text-lg text-white/60">{s.text}</p>
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}
