"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/app-provider";

/**
 * Small clock shown only in the header.
 * Time is read from the visitor's device clock/timezone.
 * The calendar (Persian/Hijri/Gregorian) follows the language or the user's settings.
 */
export function LiveClock() {
  const { settings, calendarLocale } = useApp();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) {
    return <div className="h-7 w-36 animate-pulse rounded-lg bg-[rgb(128_160_190/0.2)]" />;
  }

  const time = new Intl.DateTimeFormat(calendarLocale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);

  const date = new Intl.DateTimeFormat(calendarLocale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(now);

  return (
    <div className="flex items-center gap-2 whitespace-nowrap rounded-lg border line px-2.5 py-1 text-[0.72rem]" aria-label="clock">
      <span className="font-semibold tabular-nums accent-text">{time}</span>
      <span className="text-muted">{date}</span>
    </div>
  );
}

