// src/pages/Dashboard.jsx
import { useState, useCallback } from 'react'
import Navbar from '../components/ui/Navbar'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import TaskForm from '../components/tasks/TaskForm'
import TaskList from '../components/tasks/TaskList'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../context/TaskContext'
import { useDecision } from '../hooks/useDecision'
import { scoreTask } from '../utils/decisionEngine'
import { formatDate, formatRelative } from '../utils/formatters'

export default function Dashboard() {
  const { user } = useAuth()
  const { tasksLoading } = useTasks()
  const { recommendedTask, insights, stats } = useDecision()

  const [showForm, setShowForm] = useState(false)
  const closeForm = useCallback(() => setShowForm(false), [])

  const firstName = user?.displayName?.split(' ')[0] || 'there'

  /* Loading */
  if (tasksLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-[calc(100vh-56px)] flex items-center justify-center">
          <LoadingSpinner message="Loading your tasks…" />
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* Greeting */}
        <section>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
            Hey, {firstName} 👋
          </h1>
          <p className="text-ink-500 text-sm mt-1">
            Here's your decision hub. Let’s figure out what to tackle first.
          </p>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard label="Total tasks" value={stats.total} icon="📋" />
          <StatCard label="Completed" value={stats.completed} icon="✅" accent="sage" />
          <StatCard label="Pending" value={stats.pending} icon="⏳" accent="amber" />
          <StatCard label="Overdue" value={stats.overdue} icon="🔥" accent="rose" />
        </section>

        {/* Recommendation */}
        {recommendedTask && (
          <section className="bg-gradient-to-br from-sage-600 to-sage-800 rounded-2xl p-6 text-white shadow-lg">
            <p className="text-sage-200 text-xs uppercase tracking-widest mb-1">
              AI Recommendation
            </p>

            <h2 className="text-xl sm:text-2xl font-bold">
              {recommendedTask.title}
            </h2>

            {recommendedTask.description && (
              <p className="text-sage-200 text-sm mt-2">
                {recommendedTask.description}
              </p>
            )}

            <div className="flex flex-wrap gap-4 mt-3 text-sage-100 text-sm">
              {recommendedTask.deadline && (
                <span>
                  📅 {formatDate(recommendedTask.deadline)} · {formatRelative(recommendedTask.deadline)}
                </span>
              )}
              <span>⭐ Importance {recommendedTask.importance}/5</span>
              <span>⚙️ Difficulty {recommendedTask.difficulty}/5</span>
            </div>

            {/* Score Bar */}
            <div className="mt-4">
              <p className="text-xs text-sage-200 mb-1">Priority Score</p>
              <div className="w-full bg-white/20 h-2 rounded">
                <div
                  className="bg-white h-2 rounded transition-all duration-500"
                  style={{ width: `${scoreTask(recommendedTask) * 10}%` }}
                />
              </div>
            </div>
          </section>
        )}

        {/* Empty */}
        {stats.total === 0 && (
          <section className="card p-10 text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="font-bold text-ink-800 text-xl">No tasks yet</h2>
            <p className="text-ink-500 text-sm mt-2 mb-6">
              Add your first task and let DecideNow analyse what to prioritise.
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              + Add your first task
            </button>
          </section>
        )}

        {/* Insights */}
        {insights.length > 0 && (
          <section>
            <h2 className="text-ink-500 text-xs uppercase tracking-widest mb-3">
              Smart Insights
            </h2>

            <div className="grid sm:grid-cols-2 gap-2">
              {insights.map((insight, i) => (
                <div key={i} className="card px-4 py-3 flex items-start gap-3">
                  <span className="text-xl">{insight.icon}</span>
                  <p className="text-sm text-ink-700">{insight.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tasks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-ink-500 text-xs uppercase tracking-widest">
              All Tasks
            </h2>

            <button
              onClick={() => setShowForm((v) => !v)}
              className={showForm ? 'btn-secondary' : 'btn-primary'}
            >
              {showForm ? 'Cancel' : '+ Add task'}
            </button>
          </div>

          {showForm && (
            <div className="mb-4">
              <TaskForm onSave={closeForm} />
            </div>
          )}

          <TaskList />
        </section>

      </main>
    </>
  )
}

/* Stat Card */
function StatCard({ label, value, icon, accent = 'ink' }) {
  const styles = {
    ink: 'text-ink-700',
    sage: 'text-sage-600',
    amber: 'text-amber-600',
    rose: 'text-rose-500',
  }

  return (
    <div className="stat-card">
      <span className="text-2xl">{icon}</span>
      <span className={`text-3xl font-bold ${styles[accent]}`}>
        {value}
      </span>
      <span className="text-xs text-ink-400">{label}</span>
    </div>
  )
}