"use client";

import React from "react";
import { useFestiveWinterSeason } from "@/lib/seasonal";

interface BulbSwatch {
  id: string;
  fill: string;
  core: string;
  glow: string;
  rim: string;
}

interface BulbSpec {
  x: number;
  y: number;
  tilt: number;
  swatch: BulbSwatch;
  duration: string;
  delay: string;
}

const BULB_PALETTE: BulbSwatch[] = [
  {
    id: "amber",
    fill: "#f59e0b",
    core: "#fef3c7",
    glow: "rgba(245, 158, 11, 0.85)",
    rim: "rgba(146, 64, 14, 0.45)",
  },
  {
    id: "crimson",
    fill: "#ef4444",
    core: "#fee2e2",
    glow: "rgba(239, 68, 68, 0.82)",
    rim: "rgba(153, 27, 27, 0.45)",
  },
  {
    id: "emerald",
    fill: "#10b981",
    core: "#d1fae5",
    glow: "rgba(16, 185, 129, 0.82)",
    rim: "rgba(6, 95, 70, 0.45)",
  },
  {
    id: "azure",
    fill: "#3b82f6",
    core: "#dbeafe",
    glow: "rgba(59, 130, 246, 0.85)",
    rim: "rgba(30, 64, 175, 0.45)",
  },
  {
    id: "rose",
    fill: "#ec4899",
    core: "#fce7f3",
    glow: "rgba(236, 72, 153, 0.80)",
    rim: "rgba(157, 23, 77, 0.45)",
  },
];

// 10 scalloped arches across a 1200px viewBox so bulbs appear larger & crisp on all screens
const ARCHES = 10;
const VIEW_W = 1200;
const ARCH_W = VIEW_W / ARCHES;
const SAG_Y = 22;

const WIRE_PATH = Array.from({ length: ARCHES }, (_, i) => {
  const x0 = i * ARCH_W;
  const cx = x0 + ARCH_W / 2;
  const x1 = x0 + ARCH_W;
  return i === 0
    ? `M ${x0} 2 Q ${cx} ${SAG_Y} ${x1} 2`
    : `Q ${cx} ${SAG_Y} ${x1} 2`;
}).join(" ");

const BULBS: BulbSpec[] = Array.from({ length: ARCHES * 2 }, (_, idx) => {
  const archIndex = Math.floor(idx / 2);
  const t = idx % 2 === 0 ? 0.3 : 0.7;
  const x0 = archIndex * ARCH_W;
  const cx = x0 + ARCH_W / 2;
  const x1 = x0 + ARCH_W;

  // Evaluate quadratic Bezier B(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2
  const oneMinusT = 1 - t;
  const x = oneMinusT * oneMinusT * x0 + 2 * oneMinusT * t * cx + t * t * x1;
  const y = oneMinusT * oneMinusT * 2 + 2 * oneMinusT * t * SAG_Y + t * t * 2;

  // Slight natural outward tilt along the curve
  const tilt = t < 0.5 ? 7 : -7;

  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
    tilt,
    swatch: BULB_PALETTE[idx % BULB_PALETTE.length],
    duration: `${(2.0 + ((idx * 0.37) % 1.3)).toFixed(2)}s`,
    delay: `${((idx * 0.41) % 2.0).toFixed(2)}s`,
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
        viewBox={`0 0 ${VIEW_W} 40`}
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-9 sm:h-10 block"
      >
        <defs>
          {BULB_PALETTE.map((swatch) => (
            <radialGradient
              key={swatch.id}
              id={`bulb-halo-${swatch.id}`}
              cx="50%"
              cy="50%"
              r="50%"
            >
              <stop offset="0%" stopColor={swatch.glow} stopOpacity="0.85" />
              <stop offset="50%" stopColor={swatch.glow} stopOpacity="0.32" />
              <stop offset="100%" stopColor={swatch.glow} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* Crisp Garland Wire (high contrast in both light & dark themes) */}
        <path
          d={WIRE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-neutral-600/80 dark:text-neutral-600"
        />

        {/* Hanging Sculpted Bulbs */}
        {BULBS.map((bulb, i) => (
          <g
            key={i}
            transform={`translate(${bulb.x}, ${bulb.y}) rotate(${bulb.tilt})`}
            className="festive-bulb"
            style={
              {
                "--twinkle-duration": bulb.duration,
                "--twinkle-delay": bulb.delay,
              } as React.CSSProperties
            }
          >
            {/* Smooth Radial Glow Halo */}
            <circle
              cx="0"
              cy="10"
              r="14"
              fill={`url(#bulb-halo-${bulb.swatch.id})`}
            />

            {/* Socket & Collar */}
            <rect
              x="-2.4"
              y="-0.8"
              width="4.8"
              height="4.4"
              rx="1"
              className="fill-neutral-700 dark:fill-neutral-700"
            />
            <rect
              x="-3"
              y="3"
              width="6"
              height="1.6"
              rx="0.7"
              className="fill-neutral-500 dark:fill-neutral-500"
            />

            {/* Main Saturated Glass Bulb + Rim for Light-Theme Contrast */}
            <ellipse
              cx="0"
              cy="9.8"
              rx="4.2"
              ry="6"
              fill={bulb.swatch.fill}
              stroke={bulb.swatch.rim}
              strokeWidth="0.9"
            />

            {/* Bright Filament Core */}
            <ellipse
              cx="0"
              cy="9.5"
              rx="1.9"
              ry="3.1"
              fill={bulb.swatch.core}
              opacity="0.85"
            />

            {/* Crisp Specular Glint */}
            <ellipse
              cx="-1.3"
              cy="7.8"
              rx="1.1"
              ry="1.8"
              fill="#ffffff"
              opacity="0.8"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
