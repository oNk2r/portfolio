"use client";

import { useState } from "react";
import Link from "next/link";
import siteConfig from "@/config/site";
import { Mail, ArrowUpRight, Send, Check, Copy } from "lucide-react";
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import { SiDiscord } from "react-icons/si";
import ChessBadge from "@/components/Chess/ChessBadge";
import { resolveDiscordSocial } from "@/lib/utils";

const About = () => {
  const [discordCopied, setDiscordCopied] = useState(false);
  const discordInfo = resolveDiscordSocial(siteConfig.socials.discord);

  const handleCopyDiscord = () => {
    if (!discordInfo.handle) return;
    navigator.clipboard.writeText(discordInfo.handle);
    setDiscordCopied(true);
    setTimeout(() => setDiscordCopied(false), 2000);
  };

  return (
    <section className="w-full max-w-2xl mx-auto mt-5 text-neutral-600 dark:text-neutral-400 font-sans">
      {/* Site Headline */}
      <p className="text-[15px] sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
        {siteConfig.headline}
      </p>

      {/* Interactive Connect Badges */}
      <div className="mt-4 pt-3.5 flex items-center gap-2 flex-wrap text-xs sm:text-[12.5px] border-t border-dashed border-neutral-300 dark:border-neutral-800">
        <span className="text-neutral-400 dark:text-neutral-500 font-mono text-[11px] uppercase tracking-wider select-none mr-0.5">
          Connect:
        </span>

        <Link
          href={siteConfig.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
        >
          <FaGithub className="size-3.5 text-neutral-700 dark:text-neutral-300" />
          <span>GitHub</span>
          <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>

        <Link
          href={siteConfig.socials.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
        >
          <FaXTwitter className="size-3.5 text-neutral-700 dark:text-neutral-300" />
          <span>X</span>
          <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>

        {siteConfig.socials.linkedin && (
          <Link
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
          >
            <FaLinkedin className="size-3.5 text-neutral-700 dark:text-neutral-300" />
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        )}

        {siteConfig.socials.discord &&
          (discordInfo.isDirectLink && discordInfo.href ? (
            <Link
              href={discordInfo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
            >
              <SiDiscord className="size-3.5 text-[#5865F2]" />
              <span>Discord</span>
              <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleCopyDiscord}
              title={`Copy Discord username: ${discordInfo.handle}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group cursor-pointer"
            >
              <SiDiscord className="size-3.5 text-[#5865F2]" />
              <span>{discordCopied ? `Copied ${discordInfo.handle}` : "Discord"}</span>
              {discordCopied ? (
                <Check className="size-3 text-emerald-500" />
              ) : (
                <Copy className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 transition-colors" />
              )}
            </button>
          ))}

        {siteConfig.socials.telegram && (
          <Link
            href={siteConfig.socials.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
          >
            <Send className="size-3.5 text-sky-500" />
            <span>Telegram</span>
            <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        )}

        {siteConfig.socials.chess && <ChessBadge />}

        {siteConfig.email && (
          <Link
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-neutral-100/70 dark:bg-neutral-900/60 border border-dashed border-neutral-300 dark:border-neutral-800 hover:border-neutral-500 dark:hover:border-neutral-600 hover:bg-neutral-200/70 dark:hover:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 font-medium transition group"
          >
            <Mail className="size-3.5 text-neutral-700 dark:text-neutral-300" />
            <span>Email</span>
            <ArrowUpRight className="size-3 text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </section>
  );
};

export default About;
