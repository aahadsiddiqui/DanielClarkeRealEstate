"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import {
  Reveal,
  SplitText,
  ScrollHighlight,
  Stagger,
  StaggerItem,
  Counter,
  SpotlightCard,
  SectionHeading,
} from "@/components/motion";
import { VelocityMarquee } from "@/components/fx";
import FilmHero from "@/components/FilmHero";
import Awards from "@/components/Awards";
import ServiceGlyph, { type Service } from "@/components/art/ServiceGlyph";
import FlawedHouse from "@/components/art/FlawedHouse";

const SERVICES: { title: Service; desc: string }[] = [
  { title: "Buying", desc: "Finding your dream home with expert guidance." },
  { title: "Selling", desc: "Strategic marketing to get top dollar for your property." },
  { title: "Leasing", desc: "Connecting tenants and landlords seamlessly." },
  { title: "Investing", desc: "Building wealth through smart real estate opportunities." },
];

const REACH = [
  { value: "12,200+", label: "Instagram followers" },
  { value: "1,000+", label: "Facebook followers" },
  { value: "500+", label: "LinkedIn followers" },
  { value: "200,000+", label: "Views per month, on average" },
];

const RESOURCES = [
  { href: "/mortgage-calculator", art: "payment" as const, title: "Mortgage Calculator", desc: "Calculate your payments" },
  { href: "/credit-score", art: "credit" as const, title: "Credit Score Impact", desc: "Ontario property buying" },
  { href: "/costly-mistakes", art: "mistakes" as const, title: "5 Costly Mistakes", desc: "Avoid common pitfalls" },
];

export default function Home() {
  return (
    <>
      <FilmHero />

      <div className="border-y border-white/[0.06] bg-ink py-8 font-display text-5xl md:text-7xl">
        <VelocityMarquee items={["Buy", "Sell", "Lease", "Invest", "Toronto", "Mississauga", "Vaughan", "Markham", "Oakville", "King City"]} />
      </div>

      <Awards />
      <About />
      <Services />
      <Reach />
      <Statement />
      <Coffee />
      <Resources />
      <ContactForm />
    </>
  );
}

function About() {
  return (
    <section id="about" className="relative px-4 py-28 sm:px-6 md:py-40 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="About" title="Here's a little *about myself*" />

        <ScrollHighlight
          text="My passion for real estate began at the age of *16, and from that moment, I knew this was the career I wanted to pursue. Since then, I've taken all the necessary steps to turn that *dream *into *a *reality."
          className="mt-16 max-w-5xl font-display text-3xl leading-[1.25] text-bone md:text-5xl"
        />

        <Stagger className="mt-20 grid gap-10 border-t border-white/[0.07] pt-12 md:grid-cols-3" gap={0.15}>
          <StaggerItem>
            <p className="font-display text-5xl text-gold">01</p>
            <p className="mt-4 leading-relaxed text-white/60">
              I&apos;m a proud graduate of <span className="text-bone">Ryerson University (currently known as TMU)</span>, where I
              earned my Bachelor of Commerce degree with a major in Real Estate Management.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="font-display text-5xl text-gold">02</p>
            <p className="mt-4 leading-relaxed text-white/60">
              After completing my degree, I spent 4 years working part-time at Royal LePage Signature on the administrative side,
              where I gained hands-on experience with the day-to-day task of a sales representative. Also the operations,
              paperwork and processes behind both residential and commercial transactions.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="font-display text-5xl text-gold">03</p>
            <p className="mt-4 leading-relaxed text-white/60">
              During that time, I also completed the required courses to become a licensed Sales representative and began
              building my network and relationships within the industry.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold transition-all hover:gap-3">
              Read my journey <ArrowUpRight className="h-4 w-4" />
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

function Services() {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [distance, setDistance] = useState(0);
  const distanceRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useSpring(
    useTransform(scrollYProgress, (v) => -v * distanceRef.current),
    { stiffness: 120, damping: 30 }
  );
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      distanceRef.current = d;
      setDistance(d);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      {/* Desktop: pinned, scroll moves the cards sideways */}
      <section ref={section} className="relative hidden bg-ink lg:block" style={{ height: `calc(100vh + ${distance}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={track} style={{ x }} className="flex w-max items-stretch gap-6 pl-[8vw] pr-[8vw]">
            <div className="flex w-[34vw] shrink-0 flex-col justify-center pr-10">
              <SectionHeading eyebrow="What I do" title="My *Services*" />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-sm text-white/50">Residential and commercial, first move or fifth. Four ways I can help.</p>
                <p className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/35">
                  Keep scrolling <span className="h-px w-10 bg-gold/60" />
                </p>
              </Reveal>
            </div>
            {SERVICES.map((s) => (
              <ServiceCard key={s.title} service={s} className="w-[min(30vw,440px)] shrink-0" />
            ))}
          </motion.div>
          <div className="mx-[8vw] mt-12 h-px bg-white/10">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gold" />
          </div>
        </div>
      </section>

      {/* Mobile and tablet: stacked grid */}
      <section className="relative bg-ink px-4 py-28 sm:px-6 lg:hidden">
        <SectionHeading eyebrow="What I do" title="My *Services*" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2" gap={0.12}>
          {SERVICES.map((s) => (
            <StaggerItem key={s.title}>
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}

function ServiceCard({ service: s, className }: { service: (typeof SERVICES)[number]; className?: string }) {
  return (
    <SpotlightCard className={`flex h-full min-h-[460px] flex-col p-10 ${className ?? ""}`}>
      <ServiceGlyph kind={s.title} className="h-40 w-full max-w-[260px]" />
      <h3 className="mt-auto pt-12 font-display text-5xl text-bone">{s.title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-white/50">{s.desc}</p>
      <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold opacity-60 transition-all group-hover:gap-3 group-hover:opacity-100">
        Talk to me <ArrowUpRight className="h-4 w-4" />
      </Link>
    </SpotlightCard>
  );
}

function Reach() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">Marketing outreach</span>
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
          {REACH.map((r) => (
            <StaggerItem key={r.label} className="min-w-0 bg-midnight p-6 md:p-10">
              <Counter value={r.value} className="block whitespace-nowrap font-display text-[clamp(1.9rem,4.2vw,3.75rem)] leading-none text-foil" />
              <p className="mt-3 text-sm text-white/50">{r.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="relative overflow-hidden px-4 py-28 sm:px-6 md:py-40 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <ScrollHighlight
          text="I look forward to helping you all with your real estate needs. Whether you or someone you know is looking to *Buy, *Sell, *Lease, *or *Invest, I'd be more than happy to help."
          className="font-display text-3xl leading-[1.3] text-bone md:text-5xl"
        />
        <Reveal delay={0.1}>
          <p className="mt-12 text-xl text-white/60">If you&apos;re thinking about making a move, let&apos;s connect!</p>
          <p className="mt-3 font-display text-2xl italic text-gold">Let&apos;s make your real estate dreams a reality!</p>
        </Reveal>
      </div>
    </section>
  );
}

function Coffee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 10]);
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-4 py-28 sm:px-6 md:py-36 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="eyebrow">Let&apos;s Chat</span>
          </Reveal>
          <SplitText text="Coffee on me! *Let's discuss your future.*" className="mt-6 font-display text-5xl leading-[1.02] text-bone md:text-7xl" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/60">
              I&apos;d love to learn more about your needs and requirements to help you find the property that you&apos;re looking
              for. Let&apos;s grab a coffee and make a plan.
            </p>
            <a href="mailto:Danielclarke.realestate@gmail.com" className="btn-gold mt-10">
              Let&apos;s Connect <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="absolute inset-[12%] rounded-full bg-gold/20 blur-[90px]" />
          {/* steam */}
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute top-[4%] h-28 w-6 rounded-full bg-gradient-to-t from-white/20 to-transparent blur-md"
              style={{ left: `${40 + i * 9}%` }}
              animate={{ y: [20, -40], opacity: [0, 0.6, 0], scaleX: [1, 1.6, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}
            />
          ))}
          <motion.div style={{ rotate, y }} className="relative h-full w-full">
            <Image src="/coffee.png?v=2" alt="Coffee cup with the Daniel Clarke Real Estate logo" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section className="px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Resources" title="Tools for a *smarter move*" />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {RESOURCES.map((r) => (
            <StaggerItem key={r.href}>
              <Link href={r.href} className="block h-full">
                <SpotlightCard className="h-full p-8">
                  <div className="flex items-start justify-between">
                    <ResourceArt kind={r.art} />
                    <ArrowUpRight className="h-5 w-5 text-white/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold" />
                  </div>
                  <h3 className="mt-10 font-display text-3xl text-bone">{r.title}</h3>
                  <p className="mt-2 text-white/50">{r.desc}</p>
                </SpotlightCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Small working preview of each tool; it moves when the card is hovered. */
function ResourceArt({ kind }: { kind: (typeof RESOURCES)[number]["art"] }) {
  if (kind === "mistakes") return <MistakesArt />;
  if (kind === "credit")
    return (
      <svg viewBox="0 0 180 100" className="h-32 w-auto" aria-hidden>
        {["#c9604f", "#d9a441", "#a9c36f", "#6fbf8a"].map((c, i) => (
          <motion.path
            key={c}
            d="M14 90A76 76 0 0 1 166 90"
            pathLength={100}
            fill="none"
            stroke={c}
            strokeWidth="12"
            strokeDasharray="23 77"
            initial={{ strokeDashoffset: 0, opacity: 0 }}
            whileInView={{ strokeDashoffset: -i * 25.6, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
        <path d="M86 90L90 30L94 90Z" fill="#ede6d3" className="origin-bottom -rotate-[50deg] transition-transform duration-1000 [transform-box:fill-box] group-hover:rotate-[62deg]" />
      </svg>
    );
  return (
    <svg viewBox="0 0 180 130" className="h-32 w-auto" aria-hidden>
      <defs>
        <clipPath id="resource-house">
          <path d="M90 16L154 62V126H26V62Z" />
        </clipPath>
      </defs>
      <path d="M26 62V126H154V62" fill="none" stroke="#D4AF37" strokeWidth="2" />
      <g clipPath="url(#resource-house)">
        <rect x="0" y="16" width="180" height="110" fill="#D4AF37" className="translate-y-[78%] transition-transform duration-1000 [transform-box:fill-box] group-hover:translate-y-[25%]" />
      </g>
      <path d="M8 74L90 14L172 74" fill="none" stroke="#D4AF37" strokeWidth="6" />
    </svg>
  );
}

function MistakesArt() {
  const [active, setActive] = useState(0);
  return (
    <motion.div className="h-32" onHoverStart={() => setActive(4)} onHoverEnd={() => setActive(0)}>
      <FlawedHouse active={active} className="h-full w-auto" />
    </motion.div>
  );
}
