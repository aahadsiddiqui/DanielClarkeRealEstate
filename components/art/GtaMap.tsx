"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

// Plotted from real coordinates (equirectangular, scaled at 43.7 degrees north).
const project = (lat: number, lon: number) => [Math.round((lon + 79.95) * 833), Math.round((43.99 - lat) * 1152)] as const;

const AREAS: { name: string; lat: number; lon: number; label?: "above" | "left" | "below" }[] = [
  { name: "Toronto", lat: 43.665, lon: -79.392 },
  { name: "Mississauga", lat: 43.589, lon: -79.644, label: "left" },
  { name: "Brampton", lat: 43.732, lon: -79.762 },
  { name: "Vaughan", lat: 43.82, lon: -79.508 },
  { name: "Markham", lat: 43.857, lon: -79.337 },
  { name: "Richmond Hill", lat: 43.883, lon: -79.44, label: "above" },
  { name: "Oakville", lat: 43.467, lon: -79.688, label: "left" },
  { name: "Burlington", lat: 43.326, lon: -79.799 },
  { name: "Pickering", lat: 43.838, lon: -79.087, label: "left" },
  { name: "Ajax", lat: 43.851, lon: -79.02, label: "above" },
  { name: "Whitby", lat: 43.897, lon: -78.943, label: "below" },
  { name: "Oshawa", lat: 43.897, lon: -78.866, label: "above" },
  { name: "King City", lat: 43.929, lon: -79.528 },
  { name: "Kleinburg", lat: 43.838, lon: -79.627, label: "left" },
];

const SHORE = (
  [
    [43.2, -79.7], [43.29, -79.8], [43.33, -79.78], [43.44, -79.665], [43.55, -79.58], [43.605, -79.49], [43.635, -79.4],
    [43.66, -79.3], [43.7, -79.235], [43.765, -79.15], [43.81, -79.08], [43.815, -79.0], [43.85, -78.93], [43.865, -78.83], [43.89, -78.7],
  ] as const
).map(([a, b]) => project(a, b));

const shoreline = SHORE.map(([x, y], i) => {
  if (i === 0) return `M${x} ${y}`;
  if (i === SHORE.length - 1) return `L${x} ${y}`;
  const [nx, ny] = SHORE[i + 1];
  return `Q${x} ${y} ${(x + nx) / 2} ${(y + ny) / 2}`;
}).join("");

const HOME = project(AREAS[0].lat, AREAS[0].lon);

export default function GtaMap() {
  const [active, setActive] = useState("Toronto");

  return (
    <div>
      <motion.svg
        viewBox="0 0 1000 800"
        className="mx-auto w-full max-w-5xl overflow-hidden"
        role="img"
        aria-label={`Map of the Greater Toronto Area showing ${AREAS.map((a) => a.name).join(", ")}`}
        initial="rest"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <defs>
          <linearGradient id="lake" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#D4AF37" stopOpacity="0.13" />
            <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={`${shoreline}V800H200Z`} fill="url(#lake)" variants={{ rest: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.5, delay: 1 } } }} />
        <motion.path d={shoreline} fill="none" stroke="#D4AF37" strokeWidth="2.5" variants={{ rest: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 2.2, ease: [0.65, 0, 0.35, 1] } } }} />
        <text x="690" y="520" className="fill-gold/50 font-display italic" fontSize="34" textAnchor="middle">
          Lake Ontario
        </text>

        {AREAS.map((a, i) => {
          const [x, y] = project(a.lat, a.lon);
          const on = active === a.name;
          return (
            <g key={a.name} onMouseEnter={() => setActive(a.name)} onClick={() => setActive(a.name)} className="cursor-pointer">
              {i > 0 && (
                <motion.path
                  d={`M${HOME[0]} ${HOME[1]}Q${(HOME[0] + x) / 2} ${Math.min(HOME[1], y) - 30} ${x} ${y}`}
                  fill="none"
                  stroke="#D4AF37"
                  variants={{ rest: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.1, delay: 1.2 + i * 0.07, ease: EASE_OUT } } }}
                  style={{ strokeOpacity: on ? 1 : 0.22, strokeWidth: on ? 2.5 : 1.2, transition: "stroke-opacity .4s, stroke-width .4s" }}
                />
              )}
              <circle cx={x} cy={y} r="26" fill="transparent" />
              <motion.circle
                cx={x}
                cy={y}
                variants={{ rest: { r: 0 }, show: { r: i === 0 ? 11 : 7, transition: { type: "spring", stiffness: 260, damping: 14, delay: 1.3 + i * 0.07 } } }}
                fill={on || i === 0 ? "#f1d98c" : "#D4AF37"}
              />
              {on && <motion.circle key={active} cx={x} cy={y} fill="none" stroke="#f1d98c" initial={{ r: 8, opacity: 1 }} animate={{ r: 34, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity }} />}
              <text
                x={a.label === "left" ? x - 16 : a.label ? x : x + 16}
                y={a.label === "above" ? y - 18 : a.label === "below" ? y + 30 : y + 6}
                textAnchor={a.label === "left" ? "end" : a.label ? "middle" : "start"}
                className={cn("hidden transition-colors duration-300 md:block", on ? "fill-gold-light" : "fill-white/60")}
                fontSize={i === 0 ? 24 : 17}
                stroke="#050505"
                strokeWidth="6"
                paintOrder="stroke"
              >
                {a.name}
              </text>
            </g>
          );
        })}
      </motion.svg>

      <ul className="mt-6 flex flex-wrap gap-2 md:hidden">
        {AREAS.map((a) => (
          <li key={a.name}>
            <button
              onClick={() => setActive(a.name)}
              aria-pressed={active === a.name}
              className={cn("relative rounded-full px-4 py-2.5 text-sm transition-colors", active === a.name ? "text-midnight" : "text-white/70")}
            >
              {active === a.name && <motion.span layoutId="area-pill" className="absolute inset-0 rounded-full bg-gold" />}
              <span className="relative">{a.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
