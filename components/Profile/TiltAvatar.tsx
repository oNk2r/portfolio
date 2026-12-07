"use client";

import React, { useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useFestiveWinterSeason } from "@/lib/seasonal";

interface TiltAvatarProps {
  avatarUrl: string | StaticImageData;
  name: string;
}

const SantaHat = () => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    aria-hidden="true"
    className="w-10 h-9 sm:w-11 sm:h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
  >
    {/* Red Cap Body */}
    <path
      d="M12 36C14 19 25 8 41 11C50 12.5 54 19 56 26C49 23 44 25 41 33L12 36Z"
      fill="#dc2626"
    />
    {/* Subtle Cap Highlight */}
    <path
      d="M18 33C20 21 28 13 39 14C31 16 24 23 22 33Z"
      fill="#ef4444"
      opacity="0.7"
    />
    {/* White Pom-Pom */}
    <circle cx="56" cy="27" r="5.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
    {/* Fluffy White Brim */}
    <rect
      x="7"
      y="32"
      width="37"
      height="10.5"
      rx="5.25"
      fill="#f8fafc"
      stroke="#e2e8f0"
      strokeWidth="1"
    />
  </svg>
);

export const TiltAvatar: React.FC<TiltAvatarProps> = ({ avatarUrl, name }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isWinter = useFestiveWinterSeason();

  // Raw mouse coordinates relative to card center (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth elastic spring physics for card rotation
  const springConfig = { stiffness: 350, damping: 22 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  // 3D rotations (up to 18 degrees of tilt)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["18deg", "-18deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-18deg", "18deg"]);

  // Dynamic light sheen following mouse position
  const glareBackground = useTransform(
    [mouseXSpring, mouseYSpring],
    ([currX, currY]) => {
      const px = ((currX as number) + 0.5) * 100;
      const py = ((currY as number) + 0.5) * 100;
      return `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.1) 35%, transparent 70%)`;
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative shrink-0 [perspective:800px] cursor-pointer select-none"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{
          scale: { type: "spring", stiffness: 400, damping: 25 },
        }}
        className="relative w-16 h-16 sm:w-[74px] sm:h-[74px]"
      >
        {isWinter && (
          <div
            style={{ transform: "translateZ(12px)" }}
            className="absolute -top-4 -right-2.5 sm:-top-[18px] sm:-right-3 rotate-[18deg] pointer-events-none z-30"
          >
            <SantaHat />
          </div>
        )}

        <motion.div
          animate={{
            boxShadow: isHovered
              ? "0 14px 24px -8px rgba(0, 0, 0, 0.3), 0 8px 12px -4px rgba(0, 0, 0, 0.15)"
              : "0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)",
          }}
          transition={{
            boxShadow: { duration: 0.2 },
          }}
          className="w-full h-full p-0.5 rounded-[17px] bg-neutral-200 dark:bg-neutral-800 relative overflow-hidden transition-colors"
        >
          {/* Metallic Bezel Border Gradient */}
          <div
            style={{
              background:
                "linear-gradient(45deg,#999 5%,#fff 10%,#ccc 30%,#ddd 50%,#ccc 70%,#fff 80%,#999 95%)",
            }}
            className="absolute inset-0 rounded-[17px] pointer-events-none opacity-90"
          />

          {/* Ambient sweep highlight */}
          <div className="bg-white dark:bg-neutral-300 absolute h-full blur-lg w-2.5 profile-sweep left-3 pointer-events-none z-10" />

          {/* Dynamic Holographic Glare Overlay */}
          <motion.div
            style={{
              background: glareBackground,
              opacity: isHovered ? 1 : 0,
            }}
            className="absolute inset-0 rounded-[15px] pointer-events-none z-20 transition-opacity duration-300 mix-blend-overlay"
          />

          {/* Inner Avatar Image */}
          <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-neutral-100 dark:bg-neutral-900 z-0">
            <Image
              src={avatarUrl}
              loading="eager"
              alt={name}
              width={76}
              height={76}
              unoptimized
              className="object-cover pointer-events-none rounded-[15px] w-full h-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TiltAvatar;
