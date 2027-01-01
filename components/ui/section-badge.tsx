import React from "react";
import { cn } from "@/lib/utils";

interface SectionBadgeProps {
  children: React.ReactNode;
  className?: string;
  mono?: boolean;
}

/**
 * Corner-bracketed technical section label (`[ Label ]`).
 */
export function SectionBadge({
  children,
  className,
  mono = false,
}: SectionBadgeProps) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center px-3 py-1 bg-neutral-100/90 dark:bg-neutral-900/90 text-[13px] font-medium text-neutral-900 dark:text-neutral-100 tracking-tight select-none",
        mono && "font-mono text-[12.5px]",
        className
      )}
    >
      {/* Top-left bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-neutral-500 dark:border-neutral-400"
      />
      {/* Top-right bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-2 w-2 border-t border-r border-neutral-500 dark:border-neutral-400"
      />
      {/* Bottom-left bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l border-neutral-500 dark:border-neutral-400"
      />
      {/* Bottom-right bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b border-r border-neutral-500 dark:border-neutral-400"
      />
      {children}
    </div>
  );
}

export default SectionBadge;
