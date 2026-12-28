"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Counter, EASE_OUT, Reveal, SplitText } from "@/components/motion";
import { useIntroDone } from "@/lib/intro";

const CARDS = [
    { href: "tel:905-409-4565", icon: Phone, title: "Phone", value: "905-409-4565", note: "Available 24/7 - 365 days a year" },
    {
        href: "mailto:Danielclarke.realestate@gmail.com",
        icon: Mail,
        title: "Email",
        value: "Danielclarke.realestate@gmail.com",
        note: "Quick Response Time",
    },
    {
        href: "https://www.google.com/maps/search/?api=1&query=495+Wellington+Street+West+%23100,+Toronto+ON,+M5V+1E9",
        icon: MapPin,
        title: "Office",
        value: "495 Wellington St W #100",
        note: "Toronto, ON M5V 1E9",
        external: true,
    },
];

const SOCIALS = [
    { icon: Instagram, label: "Instagram", count: "12,200+", href: "https://www.instagram.com/danielclarke.realestate/?hl=en" },
    {
        icon: Facebook,
        label: "Facebook",
        count: "1,000+",
        href: "https://www.facebook.com/hotmail.commm?mibextid=wwXIfr&rdid=gcGBLViYfKGbYqUJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1D8nGw8sUD%2F%3Fmibextid%3DwwXIfr#",
    },
    { icon: Linkedin, label: "LinkedIn", count: "500+", href: "http://linkedin.com/in/daniel-lamar-clarke" },
];

export default function ContactPage() {
    return (
        <>
            <Hero />
            <section className="px-4 pb-10 sm:px-6 lg:px-8">
                <ul className="mx-auto max-w-7xl border-b border-white/10">
                    {CARDS.map((c) => (
                        <Channel key={c.title} card={c} />
                    ))}
                </ul>
            </section>

            <ContactForm />

            <section className="border-t border-white/[0.06] bg-ink px-4 py-28 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <SplitText text="Connect on *Social Media*" className="font-display text-4xl text-bone md:text-6xl" />
                    <ul className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-6">
                        {SOCIALS.map((s, i) => (
                            <li key={s.label}>
                                <Reveal delay={i * 0.12}>
                                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="group block">
                                        <Counter value={s.count} className="block font-display text-6xl leading-none text-bone transition-colors duration-500 group-hover:text-gold lg:text-7xl" />
                                        <span className="relative mt-6 flex items-center gap-3 pt-5 text-white/60 transition-colors group-hover:text-bone">
                                            <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
                                            <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
                                            <s.icon className="h-5 w-5 text-gold transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125" />
                                            {s.label} followers
                                            <ArrowUpRight className="ml-auto h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                                        </span>
                                    </a>
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
}

/** The front door swings open and Daniel is on the other side. */
function Hero() {
    const ref = useRef<HTMLElement>(null);
    const introDone = useIntroDone();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 70]);
    const open = introDone ? "open" : "shut";
    const swing = { duration: 1.9, delay: 0.55, ease: [0.65, 0, 0.2, 1] as const };

    return (
        <section ref={ref} className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 md:pt-36 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
                <div className="relative z-10">
                    <SplitText as="h1" onLoad delay={0.3} text="Get in *Touch*" className="font-display text-7xl leading-[0.95] text-bone md:text-8xl xl:text-9xl" />
                    <motion.p
                        className="mt-8 max-w-lg text-lg leading-relaxed text-white/65"
                        initial={{ opacity: 0, y: 20 }}
                        animate={introDone ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.8 }}
                    >
                        Ready to start your real estate journey? Whether you&apos;re buying, selling, or investing, I&apos;m here to provide you with exceptional
                        service and expert guidance.
                    </motion.p>
                </div>

                <motion.div style={{ y }} className="relative mx-auto w-[min(62vw,330px)] [perspective:1400px] lg:mr-20">
                    {/* light from inside */}
                    <motion.div
                        className="absolute -inset-[35%] rounded-full bg-gold/35 blur-[90px]"
                        initial="shut"
                        animate={open}
                        variants={{ shut: { opacity: 0 }, open: { opacity: 1 } }}
                        transition={swing}
                    />
                    <motion.div
                        aria-hidden
                        className="absolute left-[-25%] top-full h-24 w-[150%] origin-top bg-gradient-to-b from-gold/40 to-transparent [clip-path:polygon(16.7%_0,83.3%_0,100%_100%,0_100%)]"
                        initial="shut"
                        animate={open}
                        variants={{ shut: { opacity: 0, scaleX: 0 }, open: { opacity: 1, scaleX: 1 } }}
                        transition={swing}
                    />
                    <div className="relative aspect-[1/1.75] border-[10px] border-b-0 border-[#1d1910] outline outline-1 outline-gold/40">
                        <div className="absolute inset-0 overflow-hidden bg-ink">
                            <motion.div className="relative h-full w-full" initial={{ scale: 1.25 }} animate={introDone ? { scale: 1 } : {}} transition={{ ...swing, duration: 2.6 }}>
                                <Image src="/daniel-clarke.jpg" alt="Daniel Clarke" fill priority sizes="330px" className="object-cover object-[45%_top]" />
                            </motion.div>
                        </div>
                        <motion.div
                            aria-hidden
                            className="absolute inset-0 origin-left bg-gradient-to-r from-[#17140d] to-[#221d12] p-[9%] shadow-2xl outline outline-1 outline-gold/50"
                            initial="shut"
                            animate={open}
                            whileHover={{ rotateY: -88 }}
                            variants={{ shut: { rotateY: 0 }, open: { rotateY: -112 } }}
                            transition={swing}
                        >
                            <div className="flex h-full flex-col gap-[4%]">
                                <div className="flex flex-[1.2] items-center justify-center border border-gold/40">
                                    {/* the logo is on the outside only, so it goes once the back shows */}
                                    <motion.div className="flex w-full justify-center" variants={{ shut: { opacity: 1 }, open: { opacity: 0 } }} transition={{ duration: 0.2, delay: 1.45 }}>
                                        <Image src="/brand/logo-mark.png" alt="" width={110} height={80} className="h-auto w-2/5" />
                                    </motion.div>
                                </div>
                                <div className="flex-1 border border-gold/40" />
                            </div>
                            <span className="absolute right-[4%] top-1/2 h-16 w-2 rounded-full bg-gold" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

/** Row that floods with gold from whichever edge the pointer came in. */
function Channel({ card: c }: { card: (typeof CARDS)[number] }) {
    const [hover, setHover] = useState(false);
    const [edge, setEdge] = useState<"top" | "bottom">("top");
    const side = (e: React.MouseEvent) => {
        const r = e.currentTarget.getBoundingClientRect();
        setEdge(e.clientY < r.top + r.height / 2 ? "top" : "bottom");
    };
    return (
        <li className="border-t border-white/10">
            <a
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                onMouseEnter={(e) => { side(e); setHover(true); }}
                onMouseLeave={(e) => { side(e); setHover(false); }}
                onFocus={() => setHover(true)}
                onBlur={() => setHover(false)}
                className="relative block overflow-hidden focus:outline-none"
            >
                <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-gold"
                    initial={false}
                    animate={{ scaleY: hover ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    style={{ transformOrigin: edge }}
                />
                <Reveal y={30}>
                    <span
                        className={`relative grid items-center gap-x-8 gap-y-3 py-9 transition-all duration-500 md:grid-cols-[9rem_1fr_auto_auto] md:py-12 ${
                            hover ? "px-4 text-midnight md:px-8" : "px-0 text-bone"
                        }`}
                    >
                        <span className={`flex items-center gap-3 ${hover ? "" : "text-gold"}`}>
                            <c.icon className="h-5 w-5" /> {c.title}
                        </span>
                        <span className="font-display text-[clamp(1.25rem,5.4vw,2rem)] leading-tight [overflow-wrap:anywhere] md:text-[clamp(1.6rem,3vw,3rem)]">{c.value}</span>
                        <span className={hover ? "" : "text-white/55"}>{c.note}</span>
                        <ArrowUpRight className={`hidden h-8 w-8 transition-transform duration-500 md:block ${hover ? "rotate-45" : ""}`} />
                    </span>
                </Reveal>
            </a>
        </li>
    );
}
