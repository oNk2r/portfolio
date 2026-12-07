"use client";

import { useSyncExternalStore } from "react";

/**
 * Active during the winter/holiday window: December 1 through January 1 (inclusive).
 */
export function isFestiveWinterSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return month === 11 || (month === 0 && day === 1);
}

const emptySubscribe = () => () => {};

/**
 * Hydration-safe hook returning true from Dec 1 through Jan 1 (local time).
 */
export function useFestiveWinterSeason(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => isFestiveWinterSeason(),
    () => false
  );
}
