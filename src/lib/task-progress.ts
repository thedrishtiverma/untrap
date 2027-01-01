/**
 * Progress totals after a task really changed state.
 * The total is the count of tasks now marked done, never a running counter,
 * and the streak can never exceed that total or drop below zero.
 */
export function nextTaskProgress(previousStreak: number, completedTaskCount: number, nowCompleted: boolean) {
  const tasksCompleted = Math.max(0, completedTaskCount);
  const streak = Math.max(0, previousStreak + (nowCompleted ? 1 : -1));
  return { tasksCompleted, currentStreak: Math.min(streak, tasksCompleted) };
}
