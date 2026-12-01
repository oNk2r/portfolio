"use client";

import React, { useState } from "react";

interface LandscapeBannerProps {
  gifSrc?: string;
  fallbackSrc?: string;
  alt?: string;
  className?: string;
}

export default function LandscapeBanner({
  gifSrc = "/banner.gif",
  fallbackSrc = "/banner-fallback.jpg",
  alt = "Scenic pixel-art landscape banner",
  className = "",
}: LandscapeBannerProps) {
  const [imgSrc, setImgSrc] = useState(gifSrc);

  return (
    <div
      className={`w-full max-w-2xl mx-auto mt-5 sm:mt-6 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-full h-[135px] sm:h-[185px] md:h-[215px] rounded-[12px] sm:rounded-[14px] overflow-hidden border border-neutral-200/70 dark:border-neutral-800/80 bg-neutral-900/80 shadow-xs">
        <picture className="w-full h-full block">
          {/* Static fallback for users with reduced motion preferences */}
          <source
            srcSet={fallbackSrc}
            media="(prefers-reduced-motion: reduce)"
          />
          {/* Animated Pixel-Art Landscape Banner */}
          <img
            src={imgSrc}
            alt={alt}
            onError={() => {
              // Gracefully fall back to static image if GIF is not yet present
              if (imgSrc !== fallbackSrc) {
                setImgSrc(fallbackSrc);
              }
            }}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center pointer-events-none transition-opacity duration-300"
            style={{ imageRendering: "auto" }}
          />
        </picture>
      </div>
    </div>
  );
}

