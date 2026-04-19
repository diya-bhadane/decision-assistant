// src/components/tasks/TaskList.jsx
// Renders filtered/sorted task list with tab switcher.
import { useState, useMemo } from 'react'
import { useTasks }   from '../../context/TaskContext'
import { useDecision } from '../../hooks/useDecision'
import TaskItem       from './TaskItem'

export default function TaskList() {
  const { tasks }              = useTasks()
  const { rankedPendingTasks } = useDecision()
  const [filter, setFilter]    = useState('all') // 'all' | 'pending' | 'completed'

  // Derive counts for the tab labels
  const pendingCount   = tasks.filter((t) => !t.completed).length
  const completedCount = tasks.filter((t) =>  t.completed).length

  const displayed = useMemo(() => {
    if (filter === 'pending')   return rankedPendingTasks          // already sorted by score
    if (filter === 'completed') return tasks.filter((t) =>  t.completed)
    return tasks                                                    // all, Firestore order (createdAt desc)
  }, [filter, tasks, rankedPendingTasks])

  // Nothing to show
  if (tasks.length === 0) return null

  const tabs = [
    { key: 'all',       label: `All (${tasks.length})`       },
    { key: 'pending',   label: `Pending (${pendingCount})`   },
    { key: 'completed', label: `Done (${completedCount})`    },
  ]

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 bg-ink-100 rounded-xl p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-display font-semibold
                        transition-all duration-200 ${
              filter === tab.key
                ? 'bg-white text-ink-900 shadow-sm'
                : 'text-ink-500 hover:text-ink-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ranking note for pending view */}
      {filter === 'pending' && pendingCount > 1 && (
        <p className="text-xs text-ink-400 mb-3 font-mono">
          ↑ Sorted by priority score (importance × 2 + urgency − difficulty)
        </p>
      )}

      {/* Task cards */}
      <div className="space-y-2">
        {displayed.length === 0 ? (
          <div className="card p-8 text-center text-sm text-ink-400">
            No {filter === 'completed' ? 'completed' : 'pending'} tasks yet.
          </div>
        ) : (
          displayed.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </div>
  )
}
