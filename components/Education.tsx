"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, ExternalLink, MapPin } from "lucide-react";
import collegeLogo from "@/public/clg1.png";
import SectionBadge from "@/components/ui/section-badge";

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  minor: string;
  period: string;
  status: "Active" | "Done";
  logo: StaticImageData;
  website: string;
}

const EDUCATION: EducationItem[] = [
  {
    institution: "Walchand Institute of Technology",
    location: "Solapur, India",
    degree: "B.Tech. in Electronics & Computer Engineering",
    minor: "Minor: Information Technology",
    period: "2023 – 2027",
    status: "Active",
    logo: collegeLogo,
    website: "https://witsolapur.org/",
  },
];

const Education = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="w-full max-w-2xl mx-auto py-7 font-sans scroll-mt-8"
    >
      <div className="mb-4">
        <SectionBadge>Education</SectionBadge>
      </div>

      <div className="border border-dashed border-neutral-300 dark:border-neutral-800 px-4 sm:px-6 py-5">
        <div className="relative">
          {/* Vertical dashed timeline rail */}
          {EDUCATION.length > 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-6 bottom-6 border-l border-dashed border-neutral-300 dark:border-neutral-700"
            />
          )}

          <div className="flex flex-col gap-6">
            {EDUCATION.map((item, idx) => {
              const isOpen = openIndex === idx;
              const isActive = item.status === "Active";

              return (
                <div key={item.institution} className="relative pl-8">
                  {/* Timeline glowing status node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-3.5 flex h-[15px] w-[15px] items-center justify-center rounded-full ${
                      isActive ? "bg-emerald-500/20" : "bg-rose-500/20"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive
                          ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]"
                          : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.65)]"
                      }`}
                    />
                  </span>

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      {/* Left: Logo & Info */}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${item.institution} website`}
                          aria-label={`${item.institution} website`}
                          className="relative w-10 h-11 shrink-0 rounded-md bg-neutral-100/80 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-1 flex items-center justify-center hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                        >
                          <Image
                            src={item.logo}
                            alt={item.institution}
                            width={40}
                            height={44}
                            className="object-contain w-full h-full select-none"
                          />
                        </a>

                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <a
                              href={item.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-[14.5px] sm:text-[15px] text-neutral-900 dark:text-neutral-100 tracking-tight hover:underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-4"
                            >
                              <span>{item.institution}</span>
                              <ExternalLink className="size-3 text-neutral-400 shrink-0" />
                            </a>

                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none border ${
                                isActive
                                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                  : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isActive ? "bg-emerald-500" : "bg-rose-500"
                                }`}
                              />
                              {item.status}
                            </span>
                          </div>

                          <p className="text-[12.5px] sm:text-[13px] text-neutral-600 dark:text-neutral-400 mt-0.5">
                            {item.degree}
                          </p>
                        </div>
                      </div>

                      {/* Right: Period + Expand toggle */}
                      <div className="flex items-center gap-2 shrink-0 pl-[54px] sm:pl-0">
                        <span className="font-mono text-[11.5px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap select-none">
                          {item.period}
                        </span>
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          aria-label={
                            isOpen
                              ? "Hide education details"
                              : "Show education details"
                          }
                          className="p-1 text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`size-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            reduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2 pl-[54px] flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-mono text-neutral-500 dark:text-neutral-400 border-t border-dashed border-neutral-200 dark:border-neutral-800/80 mt-1.5">
                            <span>{item.minor}</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="size-3 text-neutral-400" />
                              {item.location}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
