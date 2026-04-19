// src/utils/formatters.js
// ─────────────────────────────────────────────────────────────
// Date, number, and string formatting helpers.
// ─────────────────────────────────────────────────────────────

import { format, isValid, formatDistanceToNow } from 'date-fns'

/**
 * Format a Date to a readable string.
 * e.g. "Jun 15, 2025"
 */
export const formatDate = (date) => {
  if (!date || !isValid(date)) return '—'
  return format(date, 'MMM d, yyyy')
}

/**
 * Format a Date to an HTML <input type="date"> value.
 * e.g. "2025-06-15"
 */
export const formatDateForInput = (date) => {
  if (!date || !isValid(date)) return ''
  return format(date, 'yyyy-MM-dd')
}

/**
 * Return a human-readable relative time.
 * e.g. "in 3 days", "about 2 hours ago"
 */
export const formatRelative = (date) => {
  if (!date || !isValid(date)) return ''
  return formatDistanceToNow(date, { addSuffix: true })
}

/**
 * Map a 1–5 numeric importance/difficulty to a label.
 */
export const levelLabel = (value, type = 'importance') => {
  const labels = {
    importance: ['', 'Low', 'Moderate', 'Normal', 'High', 'Critical'],
    difficulty: ['', 'Easy', 'Simple', 'Medium', 'Hard', 'Expert'],
  }
  return labels[type]?.[value] ?? value
}

/**
 * Return a colour class for importance/difficulty levels.
 */
export const levelColor = (value) => {
  if (value <= 1) return 'text-ink-400'
  if (value <= 2) return 'text-sage-500'
  if (value <= 3) return 'text-amber-500'
  if (value <= 4) return 'text-orange-500'
  return 'text-rose-500'
}

/**
 * Truncate a string at `max` characters.
 */
export const truncate = (str, max = 80) => {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '…' : str
}
