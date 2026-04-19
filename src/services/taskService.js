// src/services/taskService.js
// ─────────────────────────────────────────────────────────────
// All Firestore operations for tasks.
// Each user's tasks live at: /users/{uid}/tasks/{taskId}
// ─────────────────────────────────────────────────────────────

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'

/**
 * Returns the Firestore collection reference for a user's tasks.
 */
const getTasksRef = (uid) => collection(db, 'users', uid, 'tasks')

/**
 * Subscribe to real-time task updates for a user.
 * @param {string} uid - Firebase user ID
 * @param {Function} callback - Called with the array of tasks on every update
 * @returns {Function} Unsubscribe function
 */
export const subscribeTasks = (uid, callback) => {
  const q = query(getTasksRef(uid), orderBy('createdAt', 'desc'))

  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
      // Convert Firestore Timestamps to JS Date objects for easy use
      deadline: docSnap.data().deadline?.toDate?.() ?? null,
      createdAt: docSnap.data().createdAt?.toDate?.() ?? new Date(),
    }))
    callback(tasks)
  })
}

/**
 * Create a new task in Firestore.
 * @param {string} uid
 * @param {Object} taskData - Task fields from the form
 */
export const createTask = async (uid, taskData) => {
  const tasksRef = getTasksRef(uid)
  await addDoc(tasksRef, {
    ...taskData,
    completed: false,
    createdAt: serverTimestamp(),
    // Convert JS Date to Firestore Timestamp
    deadline: taskData.deadline ? Timestamp.fromDate(new Date(taskData.deadline)) : null,
  })
}

/**
 * Update an existing task.
 * @param {string} uid
 * @param {string} taskId
 * @param {Object} updates - Partial task fields to update
 */
export const updateTask = async (uid, taskId, updates) => {
  const taskRef = doc(db, 'users', uid, 'tasks', taskId)
  const payload = { ...updates }

  // Re-wrap deadline as a Firestore Timestamp if it was changed
  if (updates.deadline !== undefined) {
    payload.deadline = updates.deadline
      ? Timestamp.fromDate(new Date(updates.deadline))
      : null
  }

  await updateDoc(taskRef, payload)
}

/**
 * Delete a task permanently.
 * @param {string} uid
 * @param {string} taskId
 */
export const deleteTask = async (uid, taskId) => {
  const taskRef = doc(db, 'users', uid, 'tasks', taskId)
  await deleteDoc(taskRef)
}

/**
 * Toggle the completed status of a task.
 * @param {string} uid
 * @param {string} taskId
 * @param {boolean} currentStatus
 */
export const toggleTaskComplete = async (uid, taskId, currentStatus) => {
  await updateTask(uid, taskId, { completed: !currentStatus })
}
