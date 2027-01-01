"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

interface LandscapeBannerProps {
  src?: string;
  fallbackSrc?: string;
  alt?: string;
  className?: string;
}

export default function LandscapeBanner({
  src = "/banner.mp4",
  fallbackSrc = "/banner-fallback.jpg",
  alt = "Featured video banner",
  className = "",
}: LandscapeBannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const reduceMotion = useReducedMotion();

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    const video = videoRef.current;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        void video.play().catch(() => {});
      }
    }
  };

  return (
    <div className={`w-full max-w-2xl mx-auto mt-5 sm:mt-6 select-none ${className}`}>
      <div className="p-1.5 border border-dashed border-neutral-300 dark:border-neutral-800">
        <div className="relative w-full h-[155px] sm:h-[205px] md:h-[235px] rounded-[2px] overflow-hidden bg-neutral-900/90">
        {hasError || reduceMotion ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fallbackSrc}
            alt={alt}
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        ) : (
          <video
            ref={videoRef}
            src={src}
            poster={fallbackSrc}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            aria-label={alt}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        )}

        {/* Mute / Unmute Control */}
        {!hasError && !reduceMotion && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute banner video" : "Mute banner video"}
            aria-pressed={!isMuted}
            title={isMuted ? "Unmute" : "Mute"}
            className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] bg-black/65 hover:bg-black/85 text-white/90 hover:text-white border border-dashed border-white/25 backdrop-blur-md transition-all duration-150 cursor-pointer active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            {isMuted ? (
              <>
                <VolumeX className="size-3.5 shrink-0" />
                <span className="text-[11px] font-mono leading-none">Unmute</span>
              </>
            ) : (
              <>
                <Volume2 className="size-3.5 shrink-0 text-emerald-400" />
                <span className="text-[11px] font-mono leading-none">Mute</span>
              </>
            )}
          </button>
        )}
        </div>
      </div>
    </div>
  );
}

