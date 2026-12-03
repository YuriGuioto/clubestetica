"use client";

import { useSyncExternalStore } from "react";
import { getNextScheduleDays, type ScheduleDayOption } from "@/lib/schedule";

const EMPTY_DAYS: ScheduleDayOption[] = [];

let cachedDateKey = "";
let cachedDays: ScheduleDayOption[] = EMPTY_DAYS;

function subscribeNoop() {
  return () => {};
}

function getClientScheduleDaysSnapshot(): ScheduleDayOption[] {
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  if (key !== cachedDateKey) {
    cachedDateKey = key;
    cachedDays = getNextScheduleDays(14, now);
  }
  return cachedDays;
}

function getServerScheduleDaysSnapshot(): ScheduleDayOption[] {
  return EMPTY_DAYS;
}

/**
 * Retorna os próximos 14 dias no cliente sem chamar `new Date()` durante o prerender do Next.js 16.
 */
export function useScheduleDays(): ScheduleDayOption[] {
  return useSyncExternalStore(
    subscribeNoop,
    getClientScheduleDaysSnapshot,
    getServerScheduleDaysSnapshot
  );
}
