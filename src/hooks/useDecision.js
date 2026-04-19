// src/hooks/useDecision.js
// ─────────────────────────────────────────────────────────────
// Memoized hook that computes the recommended task and
// behavioral insights whenever the task list changes.
// ─────────────────────────────────────────────────────────────

import { useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import {
  getRecommendedTask,
  generateInsights,
  scoreTask,
} from '../utils/decisionEngine'

export const useDecision = () => {
  const { tasks } = useTasks()

  // Memoize to avoid re-computing on every render
  const recommendedTask = useMemo(
    () => getRecommendedTask(tasks),
    [tasks]
  )

  const insights = useMemo(
    () => generateInsights(tasks),
    [tasks]
  )

  // Pending tasks sorted by score for the prioritized list view
  const rankedPendingTasks = useMemo(() => {
    return tasks
      .filter((t) => !t.completed)
      .map((t) => ({ ...t, score: scoreTask(t) }))
      .sort((a, b) => b.score - a.score)
  }, [tasks])

  // Basic stats
  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const pending = total - completed
    const overdue = tasks.filter(
      (t) => !t.completed && t.deadline && t.deadline < new Date()
    ).length
    return { total, completed, pending, overdue }
  }, [tasks])

  return { recommendedTask, insights, rankedPendingTasks, stats }
}
