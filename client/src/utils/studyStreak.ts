import type { StudyStreak } from '../types';

export const EMPTY_STUDY_STREAK: StudyStreak = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  activeDates: [],
};

export function getLocalDateKey(dateOrMs: Date | number = new Date()): string {
  const d = typeof dateOrMs === 'number' ? new Date(dateOrMs) : dateOrMs;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + deltaDays);
  return getLocalDateKey(dt);
}

/**
 * Records study activity for `dateKey` (defaults to today) without double-counting same-day actions.
 */
export function applyStudyActivity(
  streak: StudyStreak,
  dateKey: string = getLocalDateKey(),
): StudyStreak {
  const activeSet = new Set(streak.activeDates || []);
  if (streak.lastActiveDate === dateKey && activeSet.has(dateKey)) {
    return streak;
  }

  const yesterdayKey = shiftDateKey(dateKey, -1);
  let nextCurrent = streak.currentStreak || 0;

  if (streak.lastActiveDate === dateKey) {
    nextCurrent = Math.max(1, nextCurrent);
  } else if (streak.lastActiveDate === yesterdayKey) {
    nextCurrent = nextCurrent + 1;
  } else {
    nextCurrent = 1;
  }

  activeSet.add(dateKey);
  const sortedDates = [...activeSet].sort().slice(-60);
  const nextLongest = Math.max(streak.longestStreak || 0, nextCurrent);

  return {
    currentStreak: nextCurrent,
    longestStreak: nextLongest,
    lastActiveDate: dateKey >= (streak.lastActiveDate || '') ? dateKey : streak.lastActiveDate,
    activeDates: sortedDates,
  };
}

export interface EffectiveStreakView {
  currentStreak: number;
  longestStreak: number;
  isActiveToday: boolean;
  last7Days: Array<{ dateKey: string; label: string; active: boolean; isToday: boolean }>;
}

/**
 * Computes live streak state for display (resets active currentStreak to 0 if >1 day missed,
 * while preserving longestStreak).
 */
export function getEffectiveStreak(
  streak: StudyStreak,
  todayKey: string = getLocalDateKey(),
): EffectiveStreakView {
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const activeSet = new Set(streak.activeDates || []);
  const isActiveToday = streak.lastActiveDate === todayKey || activeSet.has(todayKey);
  const stillAlive =
    streak.lastActiveDate === todayKey || streak.lastActiveDate === yesterdayKey;

  const last7Days: EffectiveStreakView['last7Days'] = [];
  for (let offset = -6; offset <= 0; offset++) {
    const key = shiftDateKey(todayKey, offset);
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    const label = dt.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1);
    last7Days.push({
      dateKey: key,
      label,
      active: activeSet.has(key),
      isToday: offset === 0,
    });
  }

  return {
    currentStreak: stillAlive ? streak.currentStreak || (isActiveToday ? 1 : 0) : 0,
    longestStreak: streak.longestStreak || 0,
    isActiveToday,
    last7Days,
  };
}
