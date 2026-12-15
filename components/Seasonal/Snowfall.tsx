"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { useFestiveWinterSeason } from "@/lib/seasonal";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
  twinkleSpeed: number;
  isCrystal: boolean;
  rotation: number;
  rotSpeed: number;
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  strokeColor: string,
  fillColor: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(0.9, r * 0.24);
  ctx.lineCap = "round";

  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle) * r;
    const dy = Math.sin(angle) * r;
    ctx.beginPath();
    ctx.moveTo(-dx, -dy);
    ctx.lineTo(dx, dy);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.8, r * 0.28), 0, Math.PI * 2);
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.restore();
}

export default function Snowfall() {
  const isWinter = useFestiveWinterSeason();
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    if (!isWinter || reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const flakeCount = Math.min(82, Math.max(44, Math.floor(width / 16)));
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, idx) => {
      const depth = Math.random(); // 0 = far, 1 = close
      const isCrystal = idx % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isCrystal ? 2.6 + depth * 2.2 : 1.5 + depth * 2.5,
        speedY: 0.45 + depth * 0.95,
        driftAmp: 0.3 + depth * 0.65,
        driftFreq: 0.009 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + depth * 0.45,
        twinkleSpeed: 0.02 + Math.random() * 0.025,
        isCrystal,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.015,
      };
    });

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current !== "light";

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += Math.sin(tick * flake.driftFreq + flake.phase) * flake.driftAmp;
        flake.rotation += flake.rotSpeed;

        if (flake.y - flake.radius * 2 > height) {
          flake.y = -flake.radius * 3;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        const twinkle = 0.82 + 0.18 * Math.sin(tick * flake.twinkleSpeed + flake.phase);
        const alpha = Math.min(1, flake.alpha * twinkle);

        if (flake.isCrystal) {
          const stroke = isDark
            ? `rgba(224, 242, 254, ${(alpha * 0.92).toFixed(2)})`
            : `rgba(2, 132, 199, ${(alpha * 0.78).toFixed(2)})`;
          const core = isDark
            ? `rgba(255, 255, 255, ${alpha.toFixed(2)})`
            : `rgba(56, 189, 248, ${(alpha * 0.9).toFixed(2)})`;
          drawCrystal(ctx, flake.x, flake.y, flake.radius, flake.rotation, stroke, core);
          continue;
        }

        // Soft glowing snow particle with crisp visibility in both dark & light themes
        if (isDark) {
          const grad = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 1.9
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(2)})`);
          grad.addColorStop(0.55, `rgba(224, 242, 254, ${(alpha * 0.72).toFixed(2)})`);
          grad.addColorStop(1, "rgba(224, 242, 254, 0)");

          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius * 1.9, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          // Icy sky-blue core + subtle crisp slate/azure rim so flakes read clearly on white
          const grad = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 1.5
          );
          grad.addColorStop(0, `rgba(240, 249, 255, ${Math.min(1, alpha + 0.1).toFixed(2)})`);
          grad.addColorStop(0.5, `rgba(56, 189, 248, ${(alpha * 0.75).toFixed(2)})`);
          grad.addColorStop(1, `rgba(14, 116, 144, ${(alpha * 0.18).toFixed(2)})`);

          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius * 1.25, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.lineWidth = 0.75;
          ctx.strokeStyle = `rgba(3, 105, 161, ${(alpha * 0.42).toFixed(2)})`;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isWinter, reduceMotion]);

  if (!isWinter || reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none select-none"
    />
  );
}
