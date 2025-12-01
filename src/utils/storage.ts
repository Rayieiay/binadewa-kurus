export interface DayData {
  success: boolean;
  note?: string;
}

const STORAGE_KEY_PREFIX = 'sugar-free-journey';

export function getMonthData(
  user: 'user1' | 'user2',
  date: Date
): Record<string, DayData> {
  const key = `${STORAGE_KEY_PREFIX}-${user}-${date.getFullYear()}-${date.getMonth()}`;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : {};
}

export function saveDayData(
  user: 'user1' | 'user2',
  date: Date,
  dayData: DayData
): void {
  const monthKey = `${STORAGE_KEY_PREFIX}-${user}-${date.getFullYear()}-${date.getMonth()}`;
  const monthData = getMonthData(user, date);
  const dayKey = date.toISOString().split('T')[0];

  monthData[dayKey] = dayData;
  localStorage.setItem(monthKey, JSON.stringify(monthData));
}

export function calculateStreak(user: 'user1' | 'user2'): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let currentDate = new Date(today);

  while (true) {
    const monthData = getMonthData(user, currentDate);
    const dayKey = currentDate.toISOString().split('T')[0];
    const dayData = monthData[dayKey];

    if (!dayData || !dayData.success) {
      break;
    }

    streak++;
    currentDate.setDate(currentDate.getDate() - 1);

    if (streak > 365) break;
  }

  return streak;
}

export interface CombinedStats {
  user1Success: number;
  user2Success: number;
  bothSuccess: number;
  totalDays: number;
  successRate: number;
}

export function getMonthCombinedStats(date: Date): CombinedStats {
  const user1Data = getMonthData('user1', date);
  const user2Data = getMonthData('user2', date);

  let user1Success = 0;
  let user2Success = 0;
  let bothSuccess = 0;
  const allDays = new Set<string>();

  Object.entries(user1Data).forEach(([day, data]) => {
    allDays.add(day);
    if (data.success) user1Success++;
  });

  Object.entries(user2Data).forEach(([day, data]) => {
    allDays.add(day);
    if (data.success) user2Success++;
    if (user1Data[day]?.success && data.success) bothSuccess++;
  });

  const totalDays = allDays.size;
  const successRate = totalDays > 0 ? Math.round((bothSuccess / totalDays) * 100) : 0;

  return { user1Success, user2Success, bothSuccess, totalDays, successRate };
}

export interface WeeklyStats extends CombinedStats {
  weekStart: Date;
  weekEnd: Date;
}

export function getWeeklyCombinedStats(date: Date): WeeklyStats {
  const dayOfWeek = date.getDay();
  const weekStart = new Date(date);
  weekStart.setDate(date.getDate() - dayOfWeek);
  weekStart.setHours(0, 0, 0, 0);

  const user1Data = getMonthData('user1', weekStart);
  const user2Data = getMonthData('user2', weekStart);

  let user1Success = 0;
  let user2Success = 0;
  let bothSuccess = 0;
  let daysInWeek = 0;

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(weekStart);
    currentDate.setDate(weekStart.getDate() + i);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (currentDate > today) break;

    const dayKey = currentDate.toISOString().split('T')[0];
    daysInWeek++;

    const u1Data = user1Data[dayKey];
    const u2Data = user2Data[dayKey];

    if (u1Data?.success) user1Success++;
    if (u2Data?.success) user2Success++;
    if (u1Data?.success && u2Data?.success) bothSuccess++;
  }

  const successRate = daysInWeek > 0 ? Math.round((bothSuccess / daysInWeek) * 100) : 0;

  return {
    user1Success,
    user2Success,
    bothSuccess,
    totalDays: daysInWeek,
    successRate,
    weekStart,
    weekEnd: new Date(weekStart),
  };
}
