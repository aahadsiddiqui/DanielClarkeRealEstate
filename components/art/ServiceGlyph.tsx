"use client";

import { motion } from "framer-motion";

export type Service = "Buying" | "Selling" | "Leasing" | "Investing";

const line = (delay = 0) => ({
  variants: { rest: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 1.3, delay, ease: [0.65, 0, 0.35, 1] as const } } },
});

/** Line drawings that draw in on view and act out the service on hover. */
export default function ServiceGlyph({ kind, className }: { kind: Service; className?: string }) {
  return (
    <motion.svg viewBox="0 0 240 160" className={className} fill="none" stroke="#D4AF37" strokeWidth="2.5" aria-hidden initial="rest" whileInView="show" viewport={{ once: true, margin: "0px -10% 0px -10%" }}>
      {kind === "Buying" && (
        <>
          <motion.path d="M20 80L120 14L220 80" strokeWidth="6" {...line()} />
          <motion.path d="M44 72V148H196V72" {...line(0.3)} />
          <motion.path d="M100 148V92H140V148" {...line(0.6)} />
          <rect x="101" y="93" width="38" height="54" stroke="none" className="origin-left fill-[#f1d98c] opacity-0 transition-opacity duration-500 [transform-box:fill-box] group-hover:opacity-100" />
          <path d="M100 92H140V148H100Z" className="origin-left fill-[#14120d] transition-transform duration-700 [transform-box:fill-box] group-hover:[transform:scaleX(0.28)_skewY(8deg)]" />
        </>
      )}
      {kind === "Selling" && (
        <>
          <motion.path d="M60 152V14H190" strokeWidth="6" {...line()} />
          <g className="origin-top transition-transform duration-700 [transform-box:fill-box] group-hover:[transform:rotate(-7deg)]">
            <motion.path d="M92 14V42M172 14V42" {...line(0.4)} />
            <motion.path d="M78 42H186V108H78Z" {...line(0.5)} />
            <text x="132" y="84" textAnchor="middle" stroke="none" fontSize="26" className="fill-gold font-display transition-opacity duration-300 group-hover:opacity-0">SALE</text>
            <text x="132" y="84" textAnchor="middle" stroke="none" fontSize="26" className="fill-gold-light font-display italic opacity-0 transition-opacity delay-200 duration-300 group-hover:opacity-100">SOLD</text>
          </g>
          <motion.path d="M30 152H210" {...line(0.7)} />
        </>
      )}
      {kind === "Leasing" && (
        <g className="origin-center transition-transform duration-700 [transform-box:fill-box] group-hover:[transform:rotate(-90deg)_scale(.8)]">
          <motion.circle cx="66" cy="80" r="40" {...line()} />
          <motion.path d="M46 84L66 66L86 84M54 78V98H78V78" {...line(0.4)} />
          <motion.path d="M106 74H218V86H200V106H188V86H174V100H162V86H106" {...line(0.5)} />
        </g>
      )}
      {kind === "Investing" && (
        <>
          <motion.path d="M20 148H220" {...line()} />
          {[36, 58, 84, 118].map((h, i) => (
            <motion.g key={h} className="origin-bottom [transform-box:fill-box]" variants={{ rest: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] } } }}>
              <rect x={36 + i * 46} y={148 - h} width="30" height={h} className="origin-bottom fill-transparent transition-all duration-500 [transform-box:fill-box] group-hover:fill-gold/40" style={{ transitionDelay: `${i * 80}ms` }} />
              <path d={`M${32 + i * 46} ${148 - h}L${51 + i * 46} ${134 - h}L${70 + i * 46} ${148 - h}`} />
            </motion.g>
          ))}
        </>
      )}
    </motion.svg>
  );
}
