"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

const RESOURCES = [
  { href: "/credit-score", label: "Credit Score Impact", note: "Ontario property buying" },
  { href: "/mortgage-calculator", label: "Mortgage Calculator", note: "Calculate your payments" },
  { href: "/costly-mistakes", label: "5 Costly Mistakes", note: "Avoid common pitfalls" },
];

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const introDone = useIntroDone();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !isOpen);
  });

  useEffect(() => {
    setIsOpen(false);
    setResOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const resActive = RESOURCES.some((r) => pathname.startsWith(r.href));

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
        initial={{ y: -120, opacity: 0 }}
        animate={introDone ? { y: hidden ? -120 : 0, opacity: 1 } : { y: -120, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: introDone && !scrolled ? 0.5 : 0 }}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6",
            scrolled || isOpen
              ? "border border-white/[0.08] bg-midnight/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "border border-transparent"
          )}
        >
          <Link href="/" className="group flex items-center gap-3" aria-label="Daniel Clarke Real Estate, home">
            <span className="relative h-10 w-14 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
              <Image src="/brand/logo-mark.png" alt="" fill sizes="56px" className="object-contain" priority />
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-lg tracking-wide text-bone">Daniel Clarke</span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">Real Estate</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.slice(0, 2).map((l) => (
              <NavLink key={l.href} href={l.href} active={isActive(l.href)}>
                {l.label}
              </NavLink>
            ))}

            <div className="relative" onMouseEnter={() => setResOpen(true)} onMouseLeave={() => setResOpen(false)}>
              <button
                onClick={() => setResOpen((v) => !v)}
                aria-expanded={resOpen}
                className={cn(
                  "relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  resActive ? "text-gold" : "text-white/70 hover:text-bone"
                )}
              >
                Resources
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", resOpen && "rotate-180")} />
                {resActive && <ActiveDot />}
              </button>
              <div className={cn("absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3", !resOpen && "pointer-events-none")}>
              <AnimatePresence>
                {resOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-midnight/90 p-2 shadow-2xl backdrop-blur-xl">
                      {RESOURCES.map((r) => (
                        <Link
                          key={r.href}
                          href={r.href}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.05]"
                        >
                          <span>
                            <span className={cn("block text-sm font-medium", isActive(r.href) ? "text-gold" : "text-bone")}>{r.label}</span>
                            <span className="mt-0.5 block text-xs text-white/40">{r.note}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </div>

            <NavLink href="/contact" active={isActive("/contact")}>
              Contact
            </NavLink>

            <Link href="/contact" className="btn-gold ml-3 !px-5 !py-2.5 !text-xs">
              Let&apos;s Talk
            </Link>
          </div>

          <button
            onClick={() => setIsOpen((v) => !v)}
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-bone md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-midnight/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.ul
              className="space-y-2"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            >
              {[...LINKS, ...RESOURCES].map((l) => (
                <motion.li
                  key={l.href}
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
                >
                  <Link
                    href={l.href}
                    className={cn(
                      "flex items-baseline justify-between border-b border-white/[0.06] py-4 font-display text-3xl",
                      isActive(l.href) ? "text-gold" : "text-bone"
                    )}
                  >
                    {l.label}
                    <ArrowUpRight className="h-5 w-5 text-white/30" />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              className="mt-auto space-y-1 text-sm text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
            >
              <p className="text-gold">905-409-4565</p>
              <p>Danielclarke.realestate@gmail.com</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
        active ? "text-gold" : "text-white/70 hover:text-bone"
      )}
    >
      {children}
      {active && <ActiveDot />}
    </Link>
  );
}

function ActiveDot() {
  return (
    <motion.span
      layoutId="nav-dot"
      className="absolute -bottom-0.5 left-0 right-0 mx-auto h-1 w-1 rounded-full bg-gold"
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    />
  );
}
