"use client";

import React from "react";
import { useReducedMotion } from "motion/react";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSocketdotio,
  SiMongodb,
  SiPostgresql,
  SiSqlite,
  SiDocker,
  SiPostman,
  SiLangchain,
  SiGooglegemini,
  SiGithub,
} from "react-icons/si";
import { Globe, Radio, Bot, DatabaseZap } from "lucide-react";
import SectionBadge from "@/components/ui/section-badge";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

const ROW_ONE_SKILLS: SkillItem[] = [
  { name: "React", icon: <SiReact className="text-[#61DAFB]" size={16} /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-[#5FA04E]" size={16} /> },
  {
    name: "Express",
    icon: <SiExpress className="text-neutral-900 dark:text-white" size={16} />,
  },
  { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" size={16} /> },
  { name: "REST APIs", icon: <Globe className="text-[#38BDF8]" size={16} /> },
  {
    name: "Socket.io",
    icon: (
      <SiSocketdotio
        className="text-neutral-800 dark:text-neutral-200"
        size={16}
      />
    ),
  },
  {
    name: "Server-Sent Events",
    icon: <Radio className="text-[#F59E0B]" size={16} />,
  },
  {
    name: "Gemini",
    icon: <SiGooglegemini className="text-[#8E75FF]" size={16} />,
  },
  {
    name: "LLM integration",
    icon: <Bot className="text-[#10B981]" size={16} />,
  },
];

const ROW_TWO_SKILLS: SkillItem[] = [
  { name: "RAG", icon: <DatabaseZap className="text-[#06B6D4]" size={16} /> },
  {
    name: "LangChain",
    icon: (
      <SiLangchain
        className="text-neutral-800 dark:text-neutral-200"
        size={16}
      />
    ),
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-[#47A248]" size={16} />,
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql className="text-[#4169E1]" size={16} />,
  },
  {
    name: "SQLite",
    icon: (
      <SiSqlite className="text-[#3B82F6] dark:text-[#60A5FA]" size={16} />
    ),
  },
  {
    name: "GitHub API",
    icon: <SiGithub className="text-neutral-900 dark:text-white" size={16} />,
  },
  { name: "Docker", icon: <SiDocker className="text-[#2496ED]" size={16} /> },
  {
    name: "Postman",
    icon: <SiPostman className="text-[#FF6C37]" size={16} />,
  },
];

const SkillBadge = ({ skill }: { skill: SkillItem }) => (
  <div className="inline-flex items-center gap-2 shrink-0 px-3.5 text-[13.5px] font-medium text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-colors select-none cursor-default">
    <span className="shrink-0 flex items-center justify-center">
      {skill.icon}
    </span>
    <span className="whitespace-nowrap">{skill.name}</span>
  </div>
);

const Stack = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="w-full max-w-2xl mx-auto py-7 font-sans scroll-mt-8"
    >
      <div className="mb-4">
        <SectionBadge>My Skills</SectionBadge>
      </div>

      {reduceMotion ? (
        <div className="border border-dashed border-neutral-300 dark:border-neutral-800 px-4 py-5 flex flex-wrap gap-y-4 gap-x-2">
          {[...ROW_ONE_SKILLS, ...ROW_TWO_SKILLS].map((skill) => (
            <SkillBadge key={skill.name} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="marquee-container relative overflow-hidden py-3 space-y-5 marquee-mask">
          {/* Row 1 — scrolling left */}
          <div className="overflow-hidden">
            <div
              className="marquee-track-left"
              style={{ "--marquee-duration": "30s" } as React.CSSProperties}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3 pr-3 shrink-0"
                >
                  {ROW_ONE_SKILLS.map((skill) => (
                    <SkillBadge key={`${dup}-${skill.name}`} skill={skill} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 — scrolling right */}
          <div className="overflow-hidden">
            <div
              className="marquee-track-right"
              style={{ "--marquee-duration": "34s" } as React.CSSProperties}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3 pr-3 shrink-0"
                >
                  {ROW_TWO_SKILLS.map((skill) => (
                    <SkillBadge key={`${dup}-${skill.name}`} skill={skill} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Stack;
