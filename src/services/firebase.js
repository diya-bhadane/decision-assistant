// src/services/firebase.js
// ─────────────────────────────────────────────────────────────
// Firebase app initialization + exports for Auth & Firestore.
// Replace the firebaseConfig object with YOUR project's config
// from the Firebase Console → Project Settings → Your apps.
// ─────────────────────────────────────────────────────────────

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// ⚠️  REPLACE WITH YOUR OWN CONFIG (see FIREBASE_SETUP.md)
const firebaseConfig = {
  apiKey: "AIzaSyAzSf8jrP7vPY6mUNolLYgxmlV5RDOCacA",
  authDomain: "decision-assistant-779b7.firebaseapp.com",
  projectId: "decision-assistant-779b7",
  storageBucket: "decision-assistant-779b7.firebasestorage.app",
  messagingSenderId: "74160883767",
  appId: "1:74160883767:web:8445ee55344144c981d7b2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Export Auth and Firestore instances
export const auth = getAuth(app)
export const db = getFirestore(app)

export default app
