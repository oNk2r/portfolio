"use client";

import { useEffect, useState } from "react";
import siteConfig from "@/config/site";

interface FooterProps {
  cn?: string;
}

const Footer = ({ cn = "" }: FooterProps) => {
  const [liveTime, setLiveTime] = useState("");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const tz = siteConfig.timezone || "Asia/Kolkata";
    const label = siteConfig.timezoneLabel || "IST";

    const update = () => {
      try {
        const formatted = new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: tz,
        });
        setLiveTime(`${formatted} ${label}`);
      } catch {
        const fallback = new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setLiveTime(`${fallback} ${label}`);
      }
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className={`max-w-2xl w-full mx-auto pt-4 pb-10 flex flex-col gap-4 select-none ${cn}`}
    >
      {/* Subtle keyboard shortcut hints */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] leading-none rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-900/80 bg-clip-padding text-neutral-600 dark:text-neutral-300">
            <span>⌘</span>
            <span>K</span>
          </kbd>
          <span>Search</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <kbd className="px-1.5 py-0.5 text-[10px] leading-none rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-900/80 bg-clip-padding text-neutral-600 dark:text-neutral-300">
            Ctrl+D
          </kbd>
          <span>Theme</span>
        </span>
      </div>

      <p className="text-center font-sans text-[13.5px] font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight pt-1">
        Built with tokens &amp; bugs
      </p>

      <div className="flex items-center justify-between gap-4 border-t border-dashed border-neutral-300 dark:border-neutral-800 pt-4 font-mono text-[11.5px] text-neutral-500 dark:text-neutral-400">
        <span>{currentYear}. All rights reserved</span>
        <span className="tabular-nums min-h-[16px]">{liveTime}</span>
      </div>
    </footer>
  );
};

export default Footer;
