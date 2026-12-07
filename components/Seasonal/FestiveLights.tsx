"use client";

import React from "react";
import { useFestiveWinterSeason } from "@/lib/seasonal";

interface BulbSpec {
  x: number;
  y: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
}

const BULB_PALETTE = [
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.55)" }, // Warm Amber
  { color: "#f87171", glow: "rgba(248, 113, 113, 0.52)" }, // Ruby Red
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.50)" }, // Emerald
  { color: "#60a5fa", glow: "rgba(96, 165, 250, 0.52)" }, // Ice Blue
];

// Quadratic Bezier midpoint sampler across 8 scalloped arches (viewBox width 1440)
const ARCHES = 8;
const VIEW_W = 1440;
const ARCH_W = VIEW_W / ARCHES;

const WIRE_PATH = Array.from({ length: ARCHES }, (_, i) => {
  const x0 = i * ARCH_W;
  const cx = x0 + ARCH_W / 2;
  const x1 = x0 + ARCH_W;
  return i === 0
    ? `M ${x0} 2 Q ${cx} 20 ${x1} 2`
    : `Q ${cx} 20 ${x1} 2`;
}).join(" ");

const BULBS: BulbSpec[] = Array.from({ length: ARCHES * 2 }, (_, idx) => {
  const archIndex = Math.floor(idx / 2);
  const t = idx % 2 === 0 ? 0.32 : 0.68;
  const x0 = archIndex * ARCH_W;
  const cx = x0 + ARCH_W / 2;
  const x1 = x0 + ARCH_W;

  // Evaluate quadratic Bezier B(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2
  const oneMinusT = 1 - t;
  const x = oneMinusT * oneMinusT * x0 + 2 * oneMinusT * t * cx + t * t * x1;
  const y = oneMinusT * oneMinusT * 2 + 2 * oneMinusT * t * 20 + t * t * 2;

  const swatch = BULB_PALETTE[idx % BULB_PALETTE.length];
  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
    color: swatch.color,
    glow: swatch.glow,
    duration: `${(2.2 + ((idx * 0.37) % 1.4)).toFixed(2)}s`,
    delay: `${((idx * 0.43) % 2.1).toFixed(2)}s`,
  };
});

export default function FestiveLights() {
  const isWinter = useFestiveWinterSeason();

  if (!isWinter) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-30 pointer-events-none select-none overflow-hidden"
    >
      <svg
        viewBox={`0 0 ${VIEW_W} 34`}
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-7 sm:h-8 block"
      >
        {/* Subtle Garland Wire */}
        <path
          d={WIRE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-neutral-400/70 dark:text-neutral-700/90"
        />

        {/* Hanging Mini Bulbs */}
        {BULBS.map((bulb, i) => (
          <g
            key={i}
            transform={`translate(${bulb.x}, ${bulb.y})`}
            className="festive-bulb"
            style={
              {
                "--twinkle-duration": bulb.duration,
                "--twinkle-delay": bulb.delay,
              } as React.CSSProperties
            }
          >
            {/* Soft Glow Halo */}
            <circle cx="0" cy="7.5" r="7.5" fill={bulb.glow} opacity="0.45" />
            {/* Bulb Socket */}
            <rect
              x="-1.6"
              y="-0.5"
              width="3.2"
              height="3.2"
              rx="0.7"
              className="fill-neutral-500 dark:fill-neutral-700"
            />
            {/* Glowing Bulb */}
            <ellipse cx="0" cy="6.6" rx="2.7" ry="3.8" fill={bulb.color} />
            {/* Inner Specular Highlight */}
            <ellipse
              cx="-0.7"
              cy="5.4"
              rx="0.8"
              ry="1.3"
              fill="#ffffff"
              opacity="0.65"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
