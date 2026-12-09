import { useEffect, useState } from 'react';

/**
 * Holiday theme switch.
 *
 * Flip `enabled` to false to hide snow, lights, and trees immediately.
 * To reuse next season, update `start` and `end` (inclusive) and leave
 * `enabled` true. Dates are calendar days in America/Los_Angeles, checked
 * in the browser, so the theme turns itself off the day after `end`
 * with no redeploy.
 *
 * Current season: December 1, 2026 through January 1, 2027.
 *
 * Static pages outside the React app (public/404.html and
 * public/quote-received.html) load public/holiday-theme.js, which
 * uses these same dates. Update both when the season changes.
 */
export const holidayTheme = {
  enabled: true,
  start: { year: 2026, month: 12, day: 1 },
  end: { year: 2027, month: 1, day: 1 },
} as const;

const TIME_ZONE = 'America/Los_Angeles';

function pacificDayKey(now: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return value('year') * 10000 + value('month') * 100 + value('day');
}

function dayKey(year: number, month: number, day: number): number {
  return year * 10000 + month * 100 + day;
}

/** True when the theme should render for this instant. */
export function isHolidayThemeActive(now: Date = new Date()): boolean {
  if (!holidayTheme.enabled) return false;
  const today = pacificDayKey(now);
  const start = dayKey(holidayTheme.start.year, holidayTheme.start.month, holidayTheme.start.day);
  const end = dayKey(holidayTheme.end.year, holidayTheme.end.month, holidayTheme.end.day);
  return today >= start && today <= end;
}

/** Re-checks when the tab wakes, so a page left open past the end date turns the theme off. */
export function useHolidayTheme(): boolean {
  const [active, setActive] = useState(() => isHolidayThemeActive());

  useEffect(() => {
    const check = () => setActive(isHolidayThemeActive());
    check();
    document.addEventListener('visibilitychange', check);
    const id = window.setInterval(check, 60 * 60 * 1000);
    return () => {
      document.removeEventListener('visibilitychange', check);
      window.clearInterval(id);
    };
  }, []);

  return active;
}
