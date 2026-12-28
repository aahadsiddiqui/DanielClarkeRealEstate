"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const H = 340;
const PAD = { top: 24, right: 20, bottom: 36, left: 56 };
const POINTS = 61; // constant, so the curve can morph between shapes

const full = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const compact = (n: number) => (n === 0 ? "$0" : n >= 1e6 ? `$${+(n / 1e6).toFixed(2)}M` : `$${+(n / 1e3).toFixed(1)}K`);
function niceStep(max: number) {
  const raw = max / 4 || 1;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  return [1, 2, 2.5, 5, 10].map((k) => k * p).find((s) => s >= raw)!;
}

/** Remaining balance by year, with a crosshair and a table alternative. */
export default function BalanceChart({ balances, years }: { balances: number[]; years: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(1000);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (!wrap.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  const loan = balances[0];
  const step = niceStep(loan);
  const top = Math.max(step, Math.ceil(loan / step) * step);
  const x = (yr: number) => PAD.left + (yr / years) * (W - PAD.left - PAD.right);
  const y = (v: number) => PAD.top + (1 - v / top) * (H - PAD.top - PAD.bottom);
  const lerp = (yr: number) => {
    const i = Math.min(years - 1, Math.floor(yr));
    return balances[i] + (balances[i + 1] - balances[i]) * (yr - i);
  };
  const line = Array.from({ length: POINTS }, (_, i) => {
    const yr = (i / (POINTS - 1)) * years;
    return `${i ? "L" : "M"}${x(yr).toFixed(1)} ${y(lerp(yr)).toFixed(1)}`;
  }).join("");
  const area = `${line}L${x(years).toFixed(1)} ${y(0).toFixed(1)}L${x(0).toFixed(1)} ${y(0).toFixed(1)}Z`;

  const half = loan > 0 ? balances.findIndex((b) => b <= loan / 2) : -1;
  const every = Math.max(1, Math.ceil(years / (W < 600 ? 4 : 10)));
  const spring = { type: "spring" as const, stiffness: 110, damping: 22 };
  const h = hover === null ? null : Math.min(hover, years);

  return (
    <figure>
      <figcaption>
        <h3 className="font-display text-3xl text-bone">What you still owe, year by year</h3>
        {half > 0 && (
          <p className="mt-2 text-white/60">
            Half of the loan is paid off by year {half} of {years}.
          </p>
        )}
      </figcaption>
      <div
        ref={wrap}
        className="relative mt-8 touch-pan-y rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        tabIndex={0}
        role="slider"
        aria-label="Remaining balance by year"
        aria-valuemin={0}
        aria-valuemax={years}
        aria-valuenow={h ?? 0}
        aria-valuetext={`Year ${h ?? 0}: ${full(balances[h ?? 0])} remaining`}
        onPointerMove={(e) => {
          const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
          setHover(Math.max(0, Math.min(years, Math.round(((px - PAD.left) / (W - PAD.left - PAD.right)) * years))));
        }}
        onPointerLeave={() => setHover(null)}
        onBlur={() => setHover(null)}
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          setHover((v) => Math.max(0, Math.min(years, (v ?? 0) + (v === null ? 0 : d))));
        }}
      >
        <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden className="block">
          {Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step).map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#ffffff" strokeOpacity={0.08} />
              <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" fontSize="12" className="fill-white/55 tabular-nums">{compact(t)}</text>
            </g>
          ))}
          {Array.from({ length: years + 1 }, (_, i) => i).filter((i) => i % every === 0).map((i) => (
            <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" className="fill-white/55 tabular-nums">{i === 0 ? "Now" : `Yr ${i}`}</text>
          ))}
          <motion.path d={area} initial={false} animate={{ d: area }} transition={spring} fill="#D4AF37" fillOpacity={0.1} />
          <motion.path d={line} initial={false} animate={{ d: line }} transition={spring} fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {half > 0 && h === null && <motion.circle initial={false} animate={{ cx: x(half), cy: y(balances[half]) }} transition={spring} r="5" fill="#D4AF37" stroke="#0c0b09" strokeWidth="2" />}
          {h !== null && (
            <>
              <line x1={x(h)} x2={x(h)} y1={PAD.top} y2={H - PAD.bottom} stroke="#ede6d3" strokeOpacity={0.4} />
              <circle cx={x(h)} cy={y(balances[h])} r="6" fill="#D4AF37" stroke="#0c0b09" strokeWidth="2" />
            </>
          )}
        </svg>
        {h !== null && (
          <div className="pointer-events-none absolute top-3 rounded-xl bg-[#1d1910] px-4 py-3 shadow-xl" style={x(h) > W / 2 ? { right: W - x(h) + 14 } : { left: x(h) + 14 }}>
            <p className="text-lg font-semibold tabular-nums text-bone">{full(balances[h])}</p>
            <p className="text-sm text-white/60">{h === 0 ? "owed today" : `owed after year ${h}`}</p>
          </div>
        )}
      </div>
      <details className="mt-4 text-white/65">
        <summary className="w-fit cursor-pointer py-2 text-gold">View as a table</summary>
        <div className="mt-3 max-h-80 overflow-y-auto">
          <table className="w-full max-w-md text-left tabular-nums">
            <thead><tr className="text-white/50"><th className="py-2 font-medium">Year</th><th className="py-2 text-right font-medium">Balance</th></tr></thead>
            <tbody>
              {balances.map((b, i) => (
                <tr key={i} className="border-t border-white/10"><td className="py-2">{i}</td><td className="py-2 text-right">{full(b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
