"use client";

import { motion } from "framer-motion";

const RED = "#dd6b59";
const EASE = [0.16, 1, 0.3, 1] as const;

/** A sound house that picks up one flaw per mistake. Pass active={-1} for the intact house. */
export default function FlawedHouse({ active, className }: { active: number; className?: string }) {
  const on = (i: number) => active >= i;
  const tone = (i: number) => ({ opacity: on(i) ? (active === i ? 1 : 0.4) : 0 });
  const draw = (i: number, delay = 0) => ({
    initial: false as const,
    animate: { pathLength: on(i) ? 1 : 0, ...tone(i) },
    transition: { duration: 0.9, ease: EASE, delay: on(i) ? delay : 0 },
  });

  return (
    <svg viewBox="0 0 480 440" className={className} role="img" aria-label={active < 0 ? "A sound house" : `A house showing ${active + 1} of 5 flaws`}>
      <path d="M20 390H460" stroke="#D4AF37" strokeOpacity={0.5} strokeWidth="1.5" />

      <motion.g
        initial={false}
        animate={{ rotate: on(4) ? -3.5 : on(2) ? 1.2 : 0, y: on(2) ? 9 : 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 9 }}
        style={{ transformOrigin: "240px 390px" }}
      >
        {/* house */}
        <g fill="#0d0c0a" stroke="#D4AF37" strokeWidth="2">
          <rect x="95" y="190" width="290" height="188" />
          <rect x="85" y="376" width="310" height="14" />
          <path d="M335 134V70H362V155" />
          <rect x="125" y="230" width="62" height="58" />
          <path d="M156 230V288M125 259H187" />
          <rect x="293" y="230" width="62" height="58" />
          <path d="M324 230V288M293 259H355" />
          <rect x="210" y="262" width="60" height="114" />
        </g>
        <path d="M62 200L240 62L418 200" fill="none" stroke="#D4AF37" strokeWidth="9" />
        <circle cx="260" cy="322" r="3" fill="#D4AF37" />
        <motion.g initial={false} animate={{ opacity: on(4) ? 0 : 1 }} fill="#D4AF37">
          <rect x="224" y="128" width="14" height="14" />
          <rect x="242" y="128" width="14" height="14" />
          <rect x="224" y="146" width="14" height="14" />
          <rect x="242" y="146" width="14" height="14" />
        </motion.g>

        {/* 1: hidden damage an inspection would find */}
        <g fill="none" stroke={RED} strokeWidth="3" strokeLinejoin="bevel">
          <motion.path d="M118 390L128 362L116 340L136 318L126 300" {...draw(0)} />
          <motion.path d="M128 362L148 350L158 330" {...draw(0, 0.35)} />
          <motion.path d="M372 376L360 352L370 334L354 312" {...draw(0, 0.2)} />
        </g>
        <motion.g
          initial={false}
          animate={active === 0 ? { opacity: 1, x: [0, 46, 14], y: [0, -22, 4] } : { opacity: 0 }}
          transition={{ opacity: { duration: 0.4 }, default: { duration: 5, repeat: active === 0 ? Infinity : 0, repeatType: "reverse", ease: "easeInOut" } }}
          fill="none"
          stroke="#ede6d3"
          strokeWidth="4"
        >
          <circle cx="122" cy="340" r="34" fill="#ede6d3" fillOpacity="0.07" />
          <path d="M97 364L68 392" strokeWidth="8" strokeLinecap="round" />
        </motion.g>

        {/* 2: no pre-approval, so the door stays locked */}
        <motion.g initial={false} animate={{ ...tone(1), y: on(1) ? 0 : -30 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
          <path d="M226 318V304a14 14 0 0 1 28 0V318" fill="none" stroke={RED} strokeWidth="5" />
          <rect x="218" y="316" width="44" height="34" rx="4" fill={RED} />
          <path d="M240 328V338" stroke="#0d0c0a" strokeWidth="4" strokeLinecap="round" />
        </motion.g>

        {/* 4: red flag nobody pointed out */}
        <motion.g initial={false} animate={{ ...tone(3), scaleY: on(3) ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} style={{ transformOrigin: "240px 62px" }}>
          <path d="M240 60V6" stroke="#ede6d3" strokeWidth="3" />
          <motion.path
            fill={RED}
            initial={{ d: "M240 6Q258 0 274 8T306 8V32Q290 40 274 32T240 32Z" }}
            animate={{ d: ["M240 6Q258 0 274 8T306 8V32Q290 40 274 32T240 32Z", "M240 6Q258 14 274 6T306 10V34Q290 26 274 34T240 32Z"] }}
            transition={{ duration: 1.1, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />
        </motion.g>

        {/* 5: the clock running down */}
        <motion.g initial={false} animate={tone(4)} transition={{ duration: 0.4 }}>
          <circle cx="240" cy="146" r="30" fill="#0d0c0a" stroke={RED} strokeWidth="3" />
          <motion.path d="M240 146V124" stroke={RED} strokeWidth="3" strokeLinecap="round" style={{ originX: "50%", originY: "100%" }} animate={{ rotate: 360 }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} />
          <motion.path d="M240 146V131" stroke="#ede6d3" strokeWidth="3" strokeLinecap="round" style={{ originX: "50%", originY: "100%" }} animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }} />
        </motion.g>
      </motion.g>

      {/* 3: resale value sliding */}
      <motion.path d="M24 214L70 232L98 222L150 268L196 262L262 322L318 312L440 372" fill="none" stroke={RED} strokeWidth="4" {...draw(2)} />
      <motion.path d="M418 372L442 373L432 351" fill="none" stroke={RED} strokeWidth="4" {...draw(2, 0.7)} />
    </svg>
  );
}
