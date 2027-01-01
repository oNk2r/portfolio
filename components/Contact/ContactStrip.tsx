"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import siteConfig from "@/config/site";
import SectionBadge from "@/components/ui/section-badge";

export default function ContactStrip() {
  return (
    <section
      id="contact"
      className="w-full max-w-2xl mx-auto py-7 font-sans scroll-mt-8"
    >
      <div className="mb-4">
        <SectionBadge>Get in Touch</SectionBadge>
      </div>

      <div className="border border-dashed border-neutral-300 dark:border-neutral-800 bg-neutral-100/40 dark:bg-neutral-900/40 px-4 sm:px-6 py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <h3 className="text-[15px] sm:text-[15.5px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Want to build something together?
              </h3>
            </div>
            <p className="text-[12.5px] sm:text-[13px] text-neutral-600 dark:text-neutral-400 leading-relaxed pl-4">
              {siteConfig.status.subtext}
            </p>
          </div>

          <Link
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[2px] text-xs font-medium bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 hover:opacity-90 transition-opacity shrink-0 self-start sm:self-center ml-4 sm:ml-0"
          >
            <Mail className="size-3.5 shrink-0" />
            <span>Email me</span>
            <ArrowUpRight className="size-3 shrink-0 opacity-70" />
          </Link>
        </div>
      </div>
    </section>
  );
}
