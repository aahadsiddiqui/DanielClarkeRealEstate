"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

// Built in six stages, one per milestone: ground, podium, middle, top and roof, ruby, lights.
const S = 1 / 6;
const FLOORS = [
  ...Array.from({ length: 3 }, (_, i) => ({ w: 250, h: 34, from: S + (i * S * 0.7) / 3 })),
  ...Array.from({ length: 6 }, (_, i) => ({ w: 190, h: 30, from: 2 * S + (i * S * 0.75) / 6 })),
  ...Array.from({ length: 3 }, (_, i) => ({ w: 130, h: 30, from: 3 * S + (i * S * 0.4) / 3 })),
].reduce<{ w: number; h: number; from: number; y: number }[]>((acc, f) => {
  const base = acc.length ? acc[acc.length - 1].y : 560;
  return [...acc, { ...f, y: base - f.h }];
}, []);
const TOP = FLOORS[FLOORS.length - 1].y;

function Floor({ f, i, progress }: { f: (typeof FLOORS)[number]; i: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [f.from, f.from + 0.03], [0, 1]);
  const y = useTransform(progress, [f.from, f.from + 0.05], [-46, 0]);
  const lit = useTransform(progress, [5 * S + i * 0.008, 5 * S + i * 0.008 + 0.02], [0, 1]);
  const n = Math.floor((f.w - 16) / 26);
  const gap = (f.w - 16) / n;
  const x0 = 200 - f.w / 2;
  const windows = Array.from({ length: n }, (_, k) => ({ x: x0 + 8 + k * gap + (gap - 13) / 2, on: (k * 7 + i * 5) % 4 !== 0 }));
  return (
    <motion.g style={{ opacity, y }}>
      <rect x={x0} y={f.y} width={f.w} height={f.h - 2} fill="#14120d" stroke="#D4AF37" strokeOpacity={0.55} />
      {windows.map((w, k) => (
        <rect key={k} x={w.x} y={f.y + 8} width={13} height={f.h - 18} fill="#2a2417" />
      ))}
      <motion.g style={{ opacity: lit }}>
        {windows.filter((w) => w.on).map((w, k) => (
          <rect key={k} x={w.x} y={f.y + 8} width={13} height={f.h - 18} fill="#f1d98c" />
        ))}
      </motion.g>
    </motion.g>
  );
}

export default function Tower({ progress }: { progress: MotionValue<number> }) {
  const ground = useTransform(progress, [0, S * 0.5], [0.15, 1]);
  const plan = useTransform(progress, [0, S * 0.7, 3 * S, 4 * S], [0, 0.5, 0.35, 0]);
  const roof = useTransform(progress, [3.45 * S, 3.85 * S], [0, 1]);
  const ruby = useTransform(progress, [4.1 * S, 4.4 * S], [0, 1]);
  const rubyY = useTransform(progress, [4.1 * S, 4.4 * S], [-70, 0]);
  const glow = useTransform(progress, [5 * S, 5.7 * S], [0, 1]);
  const hook = useTransform(progress, [S, 4 * S], [380, 60]);
  const crane = useTransform(progress, [S * 0.4, S * 0.9, 4.5 * S, 4.9 * S], [0, 1, 1, 0]);

  return (
    <svg viewBox="0 0 400 600" className="mx-auto h-full w-full" role="img" aria-label="A tower that rises floor by floor as the timeline advances">
      <defs>
        <radialGradient id="tower-glow">
          <stop offset="0" stopColor="#D4AF37" stopOpacity="0.35" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.ellipse cx="200" cy="330" rx="198" ry="295" fill="url(#tower-glow)" style={{ opacity: glow }} />

      {/* blueprint */}
      <motion.g style={{ opacity: plan }} fill="none" stroke="#D4AF37" strokeDasharray="4 5">
        <path d={`M75 560V458H105V278H135V${TOP}L200 ${TOP - 52}L265 ${TOP}V278H295V458H325V560`} />
      </motion.g>

      {/* crane */}
      <motion.g style={{ opacity: crane }} stroke="#D4AF37" strokeOpacity={0.55} fill="none">
        <path d="M366 560V60M150 60H392M366 34L150 60M366 34L392 60M366 34V60" />
        <motion.g style={{ y: hook }}>
          <path d="M190 40h20v8h-20z" />
        </motion.g>
        <path d="M200 60V96" />
      </motion.g>

      {FLOORS.map((f, i) => (
        <Floor key={i} f={f} i={i} progress={progress} />
      ))}

      {/* roof and window, as on the logo */}
      <motion.path d={`M122 ${TOP + 4}L200 ${TOP - 52}L278 ${TOP + 4}`} fill="none" stroke="#D4AF37" strokeWidth="7" strokeLinejoin="miter" style={{ pathLength: roof, opacity: roof }} />
      <motion.g style={{ opacity: roof }} fill="#D4AF37">
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={191 + (k % 2) * 10} y={TOP - 24 + Math.floor(k / 2) * 10} width="8" height="8" />
        ))}
      </motion.g>

      {/* Ruby Award */}
      <motion.g style={{ opacity: ruby, y: rubyY }}>
        <path d={`M182 ${TOP - 84}L190 ${TOP - 94}H210L218 ${TOP - 84}L200 ${TOP - 62}Z`} fill="#b81f3d" stroke="#f1d98c" />
        <path d={`M182 ${TOP - 84}H218M190 ${TOP - 94}L195 ${TOP - 84}L200 ${TOP - 62}L205 ${TOP - 84}L210 ${TOP - 94}`} fill="none" stroke="#f1d98c" strokeOpacity={0.7} />
      </motion.g>

      <motion.path d="M20 560H380" stroke="#D4AF37" strokeWidth="2" style={{ pathLength: ground }} />
      <motion.path d="M75 560V582H325V560M120 582V594M200 582V594M280 582V594" fill="none" stroke="#D4AF37" strokeOpacity={0.6} style={{ pathLength: ground }} />
    </svg>
  );
}
