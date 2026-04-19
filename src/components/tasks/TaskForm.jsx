// src/components/tasks/TaskForm.jsx
// Controlled form for creating or editing a task.
// When `task` prop is provided → edit mode; otherwise → create mode.
import { useState, useEffect } from 'react'
import { useTasks }            from '../../context/TaskContext'
import { formatDateForInput }  from '../../utils/formatters'

const DEFAULTS = {
  title:       '',
  description: '',
  deadline:    '',
  importance:  3,
  difficulty:  3,
}

export default function TaskForm({ task = null, onSave }) {
  const { addTask, editTask } = useTasks()
  const isEdit = Boolean(task)

  const [form,    setForm]    = useState(DEFAULTS)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  // Populate fields when editing an existing task
  useEffect(() => {
    if (task) {
      setForm({
        title:       task.title       ?? '',
        description: task.description ?? '',
        deadline:    formatDateForInput(task.deadline),
        importance:  task.importance  ?? 3,
        difficulty:  task.difficulty  ?? 3,
      })
    }
  }, [task])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSlider = (name) => (e) =>
    setForm((prev) => ({ ...prev, [name]: Number(e.target.value) }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.title.trim()) return setError('Please enter a task title.')

    setLoading(true)
    try {
      const payload = {
        title:       form.title.trim(),
        description: form.description.trim(),
        deadline:    form.deadline || null,
        importance:  Number(form.importance),
        difficulty:  Number(form.difficulty),
      }

      if (isEdit) {
        await editTask(task.id, payload)
      } else {
        await addTask(payload)
        setForm(DEFAULTS) // reset after create
      }
      onSave?.()
    } catch {
      setError('Could not save task. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink-800 mb-5">
        {isEdit ? '✏️ Edit task' : '✨ New task'}
      </h3>

      {error && (
        <div className="text-rose-600 text-sm bg-rose-50 border border-rose-200 rounded-lg
                        px-3 py-2 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Title */}
        <div>
          <label className="label">Title *</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. Finish React assignment"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="label">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="input-field resize-none"
            rows={2}
            placeholder="Optional details or notes…"
          />
        </div>

        {/* Deadline */}
        <div>
          <label className="label">Deadline</label>
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        {/* Importance + Difficulty sliders */}
        <div className="grid sm:grid-cols-2 gap-5">
          <RangeField
            label="Importance"
            name="importance"
            value={form.importance}
            onChange={handleSlider('importance')}
            lowLabel="Low"
            highLabel="Critical"
            colorClass="accent-sage-600"
            valueColor="text-sage-600"
          />
          <RangeField
            label="Difficulty"
            name="difficulty"
            value={form.difficulty}
            onChange={handleSlider('difficulty')}
            lowLabel="Easy"
            highLabel="Expert"
            colorClass="accent-rose-500"
            valueColor="text-rose-500"
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving…' : isEdit ? 'Save changes' : 'Add task'}
          </button>
          {onSave && (
            <button type="button" onClick={onSave} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

/* ── Range slider field ─────────────────────────────────────── */
function RangeField({ label, name, value, onChange, lowLabel, highLabel, colorClass, valueColor }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="label mb-0">{label}</label>
        <span className={`font-mono text-xs font-bold ${valueColor}`}>{value} / 5</span>
      </div>
      <input
        type="range"
        name={name}
        min="1"
        max="5"
        value={value}
        onChange={onChange}
        className={`w-full h-1.5 rounded-full cursor-pointer bg-ink-200 ${colorClass}`}
      />
      <div className="flex justify-between text-ink-400 text-xs mt-1">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  )
}
