// src/components/tasks/TaskItem.jsx
// Displays a single task card with inline edit / delete / complete.
import { useState, useCallback } from 'react'
import { useTasks }         from '../../context/TaskContext'
import TaskForm             from './TaskForm'
import { scoreTask, getUrgencyLabel } from '../../utils/decisionEngine'
import { formatDate, levelLabel, levelColor } from '../../utils/formatters'

export default function TaskItem({ task }) {
  const { toggleComplete, removeTask } = useTasks()
  const [editing,    setEditing]    = useState(false)
  const [confirming, setConfirming] = useState(false)

  const urgency = getUrgencyLabel(task.deadline)
  const score   = scoreTask(task).toFixed(1)

  // Toggle completed status
  const handleToggle = useCallback(
    () => toggleComplete(task.id, task.completed),
    [task.id, task.completed, toggleComplete]
  )

  // Two-step delete: first click shows "Sure?", second click deletes
  const handleDelete = useCallback(async () => {
    if (confirming) {
      await removeTask(task.id)
    } else {
      setConfirming(true)
      setTimeout(() => setConfirming(false), 3000) // auto-cancel after 3 s
    }
  }, [confirming, task.id, removeTask])

  // Show inline edit form when editing
  if (editing) {
    return <TaskForm task={task} onSave={() => setEditing(false)} />
  }

  return (
    <div
      className={`card p-4 transition-all duration-200 ${
        task.completed
          ? 'opacity-55 bg-ink-50'
          : 'hover:shadow-md hover:border-ink-200'
      }`}
    >
      <div className="flex items-start gap-3">

        {/* ── Checkbox ─────────────────────────────────────── */}
        <button
          onClick={handleToggle}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center
                      shrink-0 transition-all duration-200 ${
            task.completed
              ? 'bg-sage-500 border-sage-500 text-white'
              : 'border-ink-300 hover:border-sage-400 hover:bg-sage-50'
          }`}
        >
          {task.completed && (
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* ── Content ──────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {/* Title + score */}
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3
              className={`font-display font-semibold text-sm leading-snug ${
                task.completed ? 'line-through text-ink-400' : 'text-ink-900'
              }`}
            >
              {task.title}
            </h3>
            <span className="badge bg-ink-100 text-ink-500 font-mono shrink-0">
              ⚡ {score}
            </span>
          </div>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-ink-500 mt-0.5 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {task.deadline && (
              <span className={`badge ${urgency.bg} ${urgency.color}`}>
                📅 {formatDate(task.deadline)}
              </span>
            )}
            <span className={`badge bg-ink-50 ${levelColor(task.importance)}`}>
              ★ {levelLabel(task.importance, 'importance')}
            </span>
            <span className={`badge bg-ink-50 ${levelColor(task.difficulty)}`}>
              ⚙ {levelLabel(task.difficulty, 'difficulty')}
            </span>
          </div>
        </div>

        {/* ── Action buttons (only for incomplete tasks) ────── */}
        {!task.completed && (
          <div className="flex items-center gap-0.5 shrink-0">
            {/* Edit */}
            <button
              onClick={() => setEditing(true)}
              aria-label="Edit task"
              className="p-1.5 text-ink-400 hover:text-ink-700 hover:bg-ink-100
                         rounded-md transition-colors duration-150"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5
                     m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>

            {/* Delete (two-step) */}
            <button
              onClick={handleDelete}
              aria-label={confirming ? 'Confirm delete' : 'Delete task'}
              className={`rounded-md transition-all duration-150 text-xs font-semibold ${
                confirming
                  ? 'bg-rose-100 text-rose-600 px-2 py-1'
                  : 'p-1.5 text-ink-400 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              {confirming ? 'Sure?' : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862
                       a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4
                       a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
