// src/context/TaskContext.jsx
// ─────────────────────────────────────────────────────────────
// Provides the task list and CRUD actions to all components.
// Subscribes to Firestore in real-time when a user is logged in.
// ─────────────────────────────────────────────────────────────

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useAuth } from './AuthContext'
import {
  subscribeTasks,
  createTask as fsCreate,
  updateTask as fsUpdate,
  deleteTask as fsDelete,
  toggleTaskComplete as fsToggle,
} from '../services/taskService'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [tasksLoading, setTasksLoading] = useState(true)
  const [error, setError] = useState(null)

  // ── Real-time Firestore subscription ────────────────────
  useEffect(() => {
    if (!user) {
      setTasks([])
      setTasksLoading(false)
      return
    }

    setTasksLoading(true)
    const unsubscribe = subscribeTasks(user.uid, (fetchedTasks) => {
      setTasks(fetchedTasks)
      setTasksLoading(false)
    })

    return unsubscribe  // cleanup (unsubscribe) on unmount or user change
  }, [user])

  // ── CRUD wrappers ────────────────────────────────────────

  const addTask = useCallback(async (taskData) => {
    if (!user) return
    try {
      await fsCreate(user.uid, taskData)
    } catch (err) {
      setError(err.message)
    }
  }, [user])

  const editTask = useCallback(async (taskId, updates) => {
    if (!user) return
    try {
      await fsUpdate(user.uid, taskId, updates)
    } catch (err) {
      setError(err.message)
    }
  }, [user])

  const removeTask = useCallback(async (taskId) => {
    if (!user) return
    try {
      await fsDelete(user.uid, taskId)
    } catch (err) {
      setError(err.message)
    }
  }, [user])

  const toggleComplete = useCallback(async (taskId, currentStatus) => {
    if (!user) return
    try {
      await fsToggle(user.uid, taskId, currentStatus)
    } catch (err) {
      setError(err.message)
    }
  }, [user])

  const value = {
    tasks,
    tasksLoading,
    error,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

/**
 * Custom hook — use anywhere inside <TaskProvider>.
 */
export const useTasks = () => {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used inside <TaskProvider>')
  return ctx
}
