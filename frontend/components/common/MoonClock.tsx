"use client";

import { motion } from "framer-motion";

const TICKS = Array.from({ length: 12 }, (_, i) => i * 30);
/** 3:33 on a clock face. */
const HOUR_ANGLE = 106.5;
const MINUTE_ANGLE = 198;

/** The moon as a clock that always stops at 3:33. */
export function MoonClock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden focusable="false">
      <defs>
        <radialGradient id="moon-face" cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor="#f3f8ff" />
          <stop offset=".55" stopColor="#c5d8f0" />
          <stop offset="1" stopColor="#7d9bc4" />
        </radialGradient>
        <radialGradient id="moon-halo">
          <stop offset=".72" stopColor="#a9c8f2" stopOpacity=".42" />
          <stop offset="1" stopColor="#a9c8f2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(110 110)">
        <circle r="110" fill="url(#moon-halo)" />
        <circle r="84" fill="url(#moon-face)" />
        <g fill="#8aa6cc" opacity=".34">
          <circle cx="-34" cy="-30" r="17" />
          <circle cx="30" cy="-44" r="9" />
          <circle cx="-50" cy="18" r="8" />
          <circle cx="38" cy="40" r="20" />
          <circle cx="-12" cy="52" r="10" />
          <circle cx="52" cy="-6" r="6" />
        </g>
        <g stroke="#27406a" strokeLinecap="round">
          {TICKS.map((angle) => (
            <line
              key={angle}
              y1="-76"
              y2={angle % 90 === 0 ? -66 : -71}
              strokeWidth={angle % 90 === 0 ? 2.6 : 1.4}
              transform={`rotate(${angle})`}
              opacity=".7"
            />
          ))}
        </g>
      </g>
      {/* The hands rotate around the centre of the viewBox, where Framer Motion puts the origin.
          They sweep from midnight and stop at 3:33. */}
      <motion.g
        style={{ transformBox: "view-box" }}
        initial={{ rotate: 0 }}
        animate={{ rotate: HOUR_ANGLE }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <g transform="translate(110 110)">
          <path d="M-3.4 8 L-2.2 -36 L0 -42 L2.2 -36 L3.4 8 Z" fill="#14233f" />
        </g>
      </motion.g>
      <motion.g
        style={{ transformBox: "view-box" }}
        initial={{ rotate: 0 }}
        animate={{ rotate: MINUTE_ANGLE + 1080 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <g transform="translate(110 110)">
          <path d="M-2.4 10 L-1.5 -58 L0 -64 L1.5 -58 L2.4 10 Z" fill="#14233f" />
        </g>
      </motion.g>
      <g transform="translate(110 110)">
        <circle r="4.6" fill="#14233f" />
        <circle r="1.7" fill="#f2b04a" />
      </g>
    </svg>
  );
}
