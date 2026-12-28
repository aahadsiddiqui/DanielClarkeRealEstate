"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin, ArrowUp, ArrowUpRight } from "lucide-react";
import { Reveal, SplitText, Counter } from "@/components/motion";

const SOCIALS = [
  { icon: Instagram, count: "12,200+", label: "Instagram", href: "https://www.instagram.com/danielclarke.realestate/?hl=en" },
  {
    icon: Facebook,
    count: "1,000+",
    label: "Facebook",
    href: "https://www.facebook.com/hotmail.commm?mibextid=wwXIfr&rdid=gcGBLViYfKGbYqUJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1D8nGw8sUD%2F%3Fmibextid%3DwwXIfr#",
  },
  { icon: Linkedin, count: "500+", label: "LinkedIn", href: "http://linkedin.com/in/daniel-lamar-clarke" },
];

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=495+Wellington+Street+West+%23100,+Toronto+ON,+M5V+1E9";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/[0.06] bg-ink">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80vw] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        {/* Big sign-off */}
        <div className="flex flex-col gap-10 border-b border-white/[0.06] pb-16 lg:flex-row lg:items-end lg:justify-between">
          <SplitText
            text="Let's make your real estate *dreams a reality.*"
            className="max-w-3xl font-display text-5xl leading-[1.02] text-bone md:text-7xl"
          />
          <Reveal delay={0.3}>
            <Link href="/contact" className="btn-gold">
              Let&apos;s Connect <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity + contact */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-20 w-32">
              <Image src="/brand/logo-full.png" alt="Daniel Clarke Real Estate" fill sizes="128px" className="object-contain object-left" />
            </div>
            <p className="mt-6 font-display text-2xl text-bone">Daniel Clarke</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Sales Representative</p>
            <ul className="mt-8 space-y-4 text-white/60">
              <li>
                <a href="tel:905-409-4565" className="group flex items-center gap-3 transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" /> 905-409-4565
                </a>
              </li>
              <li>
                <a href="mailto:Danielclarke.realestate@gmail.com" className="group flex items-center gap-3 break-all transition-colors hover:text-gold">
                  <Mail className="h-4 w-4 shrink-0 text-gold" /> Danielclarke.realestate@gmail.com
                </a>
              </li>
              <li>
                <a href={MAPS} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 transition-colors hover:text-gold">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" /> 495 Wellington St W #100, Toronto ON, M5V 1E9
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Links */}
          <Reveal delay={0.1} className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">Explore</p>
              <ul className="mt-5 space-y-3 text-white/70">
                {[
                  ["/", "Home"],
                  ["/about", "About"],
                  ["/contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">Resources</p>
              <ul className="mt-5 space-y-3 text-white/70">
                {[
                  ["/credit-score", "Credit Score"],
                  ["/mortgage-calculator", "Calculator"],
                  ["/costly-mistakes", "Costly Mistakes"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Social reach */}
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/35">Follow along</p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/[0.07] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                  aria-label={`${s.label}: ${s.count} followers`}
                >
                  <s.icon className="h-5 w-5 text-white/50 transition-colors group-hover:text-gold" />
                  <Counter value={s.count} className="mt-4 block font-display text-xl text-bone" />
                  <span className="text-[11px] uppercase tracking-widest text-white/35">Followers</span>
                </a>
              ))}
            </div>
            <div className="mt-3 rounded-2xl border border-gold/20 bg-gold/[0.06] p-4">
              <p className="text-[11px] uppercase tracking-widest text-gold/80">Marketing Outreach</p>
              <p className="mt-1 font-display text-2xl text-bone">
                <Counter value="200,000+" /> Views
              </p>
              <p className="text-xs text-white/40">Average per month</p>
            </div>
          </Reveal>
        </div>

        {/* Affiliations */}
        <Reveal className="flex flex-wrap items-center justify-center gap-10 border-t border-white/[0.06] pt-12 md:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              ["/realty-boutique-logo.png", "The Realty Boutique", "h-16 w-24"],
              ["/rlp-signature-logo.png", "Royal LePage Signature", "h-10 w-32"],
              ["/reco-logo.png", "REALTOR and MLS", "h-12 w-32"],
            ].map(([src, alt, size]) => (
              <div key={src} className={`relative ${size} opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0`}>
                <Image src={src} alt={alt} fill sizes="128px" className="object-contain" />
              </div>
            ))}
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-gold"
          >
            Back to top
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all group-hover:-translate-y-1 group-hover:border-gold/50">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </Reveal>

        <p className="mt-12 text-center text-xs text-white/30">
          &copy; {new Date().getFullYear()} Daniel Clarke · Royal LePage Signature Realty, Brokerage · The Realty Boutique Team
        </p>
      </div>
    </footer>
  );
}
