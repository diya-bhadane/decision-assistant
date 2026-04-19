// src/utils/decisionEngine.js
// ─────────────────────────────────────────────────────────────
// Core scoring algorithm and behavioral insight engine.
// ─────────────────────────────────────────────────────────────

import { differenceInHours, isPast, isValid } from 'date-fns'

/**
 * Calculate urgency score (0–10) based on deadline proximity.
 * - Overdue tasks get maximum urgency (10)
 * - Due within 24 h → 9
 * - Due within 48 h → 7
 * - Due within 72 h → 5
 * - Due within 1 week → 3
 * - No deadline / far out → 1
 */
export const calcUrgency = (deadline) => {
  if (!deadline || !isValid(deadline)) return 1

  if (isPast(deadline)) return 10

  const hoursLeft = differenceInHours(deadline, new Date())

  if (hoursLeft <= 24) return 9
  if (hoursLeft <= 48) return 7
  if (hoursLeft <= 72) return 5
  if (hoursLeft <= 168) return 3  // 1 week
  return 1
}

/**
 * Score a single task.
 * Formula: score = (importance × 2) + urgency - difficulty
 *
 * Range: (1×2)+1-5 = 0  →  (5×2)+10-1 = 19
 */
export const scoreTask = (task) => {
  const urgency = calcUrgency(task.deadline)
  return (task.importance * 2) + urgency - task.difficulty
}

/**
 * Sort pending tasks by score descending and return the top one.
 * Returns null if no pending tasks exist.
 */
export const getRecommendedTask = (tasks) => {
  const pending = tasks.filter((t) => !t.completed)
  if (pending.length === 0) return null

  return pending.reduce((best, task) =>
    scoreTask(task) > scoreTask(best) ? task : best
  )
}

/**
 * Generate smart behavioral insights from task history.
 * Returns an array of insight strings.
 */
export const generateInsights = (tasks) => {
  if (tasks.length === 0) return []

  const insights = []
  const completed = tasks.filter((t) => t.completed)
  const pending = tasks.filter((t) => !t.completed)

  // ── Completion rate ──────────────────────────────────────
  const completionRate = tasks.length > 0 ? completed.length / tasks.length : 0
  if (completionRate >= 0.7) {
    insights.push({ icon: '🏆', text: "You're on a roll! Over 70% of tasks completed." })
  } else if (completionRate <= 0.3 && tasks.length >= 3) {
    insights.push({ icon: '⚡', text: 'Low completion rate. Try finishing small tasks first.' })
  }

  // ── Difficulty avoidance ─────────────────────────────────
  if (completed.length >= 2) {
    const avgCompletedDiff =
      completed.reduce((sum, t) => sum + t.difficulty, 0) / completed.length

    const avgPendingDiff =
      pending.length > 0
        ? pending.reduce((sum, t) => sum + t.difficulty, 0) / pending.length
        : 0

    if (avgPendingDiff > avgCompletedDiff + 1) {
      insights.push({ icon: '🧠', text: 'You tend to avoid difficult tasks. Try tackling one hard task today.' })
    }
  }

  // ── Overdue tasks warning ────────────────────────────────
  const overdueTasks = pending.filter(
    (t) => t.deadline && isValid(t.deadline) && isPast(t.deadline)
  )
  if (overdueTasks.length > 0) {
    insights.push({
      icon: '⚠️',
      text: `You have ${overdueTasks.length} overdue task${overdueTasks.length > 1 ? 's' : ''}. Address them now!`,
    })
  }

  // ── Importance of pending tasks ──────────────────────────
  if (pending.length >= 2) {
    const highImportancePending = pending.filter((t) => t.importance >= 4)
    if (highImportancePending.length >= 2) {
      insights.push({
        icon: '🎯',
        text: `${highImportancePending.length} high-importance tasks are still pending. Focus matters.`,
      })
    }
  }

  // ── Short tasks bias ─────────────────────────────────────
  if (completed.length >= 3) {
    const avgCompletedImportance =
      completed.reduce((sum, t) => sum + t.importance, 0) / completed.length
    if (avgCompletedImportance < 2.5) {
      insights.push({
        icon: '📌',
        text: 'You complete low-importance tasks more often. Try prioritizing what matters most.',
      })
    }
  }

  // ── All caught up ────────────────────────────────────────
  if (pending.length === 0 && tasks.length > 0) {
    insights.push({ icon: '✅', text: 'All tasks done! Great work. Add new goals to keep the momentum.' })
  }

  // ── No insights yet ──────────────────────────────────────
  if (insights.length === 0 && tasks.length < 3) {
    insights.push({ icon: '💡', text: 'Add more tasks to unlock personalized insights about your habits.' })
  }

  return insights
}

/**
 * Get urgency label + colour class for display.
 */
export const getUrgencyLabel = (deadline) => {
  if (!deadline || !isValid(deadline)) {
    return { label: 'No deadline', color: 'text-ink-400', bg: 'bg-ink-100' }
  }
  if (isPast(deadline)) {
    return { label: 'Overdue', color: 'text-rose-600', bg: 'bg-rose-50' }
  }
  const hours = differenceInHours(deadline, new Date())
  if (hours <= 24) return { label: 'Due soon', color: 'text-rose-500', bg: 'bg-rose-50' }
  if (hours <= 72) return { label: 'This week', color: 'text-amber-600', bg: 'bg-amber-50' }
  return { label: 'Upcoming', color: 'text-sage-600', bg: 'bg-sage-50' }
}
