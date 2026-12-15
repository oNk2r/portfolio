import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolves a Discord config entry into either a valid direct URL (invite or numeric Snowflake ID)
 * or a copyable Discord username handle (avoids broken 404 `/users/<username>` links).
 */
export function resolveDiscordSocial(value?: string): {
  isDirectLink: boolean;
  href: string | null;
  handle: string | null;
} {
  if (!value) return { isDirectLink: false, href: null, handle: null };
  const trimmed = value.trim();
  const isDirectLink = /^https?:\/\/(discord\.gg\/|discord\.com\/(invite\/|users\/\d+))/.test(trimmed);
  if (isDirectLink) {
    return { isDirectLink: true, href: trimmed, handle: null };
  }
  const handle = trimmed
    .replace(/^https?:\/\/(www\.)?discord\.com\/users\//, "")
    .replace(/^@/, "");
  return { isDirectLink: false, href: null, handle: handle || null };
}
