import { EvaluationResult } from '../types';

export function calculateStreakDays(portfolio: EvaluationResult[]): {
  currentStreak: number;
  lastActiveDate: string | null;
  isTodayCompleted: boolean;
} {
  if (!portfolio || portfolio.length === 0) {
    return { currentStreak: 0, lastActiveDate: null, isTodayCompleted: false };
  }

  // Extract unique dates in YYYY-MM-DD local format
  const dateSet = new Set<string>();
  portfolio.forEach((item) => {
    if (item.issuedAt) {
      const d = new Date(item.issuedAt);
      if (!isNaN(d.getTime())) {
        const dateStr = d.toLocaleDateString('sv-SE'); // YYYY-MM-DD
        dateSet.add(dateStr);
      }
    }
  });

  const sortedDates = Array.from(dateSet).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  const now = new Date();
  const todayStr = now.toLocaleDateString('sv-SE');

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const yesterdayStr = yesterday.toLocaleDateString('sv-SE');

  const isTodayCompleted = dateSet.has(todayStr);

  let currentStreak = 0;
  let checkDate = new Date();

  // If today is completed, check from today; if yesterday completed, check from yesterday; otherwise streak is 0
  if (isTodayCompleted) {
    checkDate = new Date();
  } else if (dateSet.has(yesterdayStr)) {
    checkDate = yesterday;
  } else {
    return {
      currentStreak: 0,
      lastActiveDate: sortedDates[0] || null,
      isTodayCompleted: false,
    };
  }

  while (true) {
    const dateFormatted = checkDate.toLocaleDateString('sv-SE');
    if (dateSet.has(dateFormatted)) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return {
    currentStreak,
    lastActiveDate: sortedDates[0] || null,
    isTodayCompleted,
  };
}
