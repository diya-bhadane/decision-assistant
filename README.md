# ⚡ DecideNow — Student Decision Assistant

## 📌 Problem Statement

Students often struggle with **deciding what to work on next** when they have multiple tasks with different deadlines, difficulty levels, and importance.

This leads to:

* Poor prioritization
* Missed deadlines
* Inefficient study/work sessions

**DecideNow solves this by acting as an intelligent decision assistant that recommends the most optimal task to focus on.**

---

## 🎯 Solution

DecideNow analyzes user tasks based on:

* 📅 Deadlines
* ⭐ Importance
* ⚙️ Difficulty

Using a custom scoring system, it:

* Recommends the **best task to work on**
* Provides **insights** about workload
* Helps users make **data-driven decisions**

---

## 👤 Target Users

* Students managing assignments/projects
* Developers managing tasks
* Anyone struggling with prioritization

---

## 🚀 Features

### 🔐 Authentication

* User Signup/Login using Firebase Authentication
* Secure user sessions
* Protected routes

### 📋 Task Management (CRUD)

* Add tasks
* Edit tasks
* Delete tasks
* Mark tasks as completed

### 🧠 Smart Decision Engine

* Calculates priority score based on:

  * urgency (deadline)
  * importance
  * difficulty
* Recommends the best task dynamically

### 📊 Dashboard

* Task statistics:

  * Total tasks
  * Completed
  * Pending
  * Overdue
* Smart insights for better productivity

### ⚡ Real-time Updates

* Firestore real-time sync
* Instant UI updates

### 🎨 UI/UX

* Clean and responsive design
* Mobile + Desktop friendly
* Smooth interactions

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router

### Backend (BaaS)

* Firebase Authentication
* Firestore Database

---

## 🧱 Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route-based pages (Login, Dashboard)
├── context/        # Global state (Auth, Tasks)
├── hooks/          # Custom hooks (decision logic)
├── services/       # Firebase API calls
├── utils/          # Helper functions
```

---

## 🧠 How the Decision Engine Works

Each task is assigned a **priority score** based on:

* Deadline proximity (urgent tasks get higher score)
* Importance level
* Difficulty level

The task with the **highest score is recommended**.

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/your-username/decide-now.git
cd decide-now
```

### 2. Install dependencies

```
npm install
```

### 3. Setup Firebase

* Create a Firebase project
* Enable Authentication (Email/Password)
* Enable Firestore Database

Create a `.env` file:

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

### 4. Run the project

```
npm run dev
```

---

## 🔐 Firestore Structure

```
users
 └── userId
      └── tasks
           └── taskId
```

---

## 📦 Deployment

You can deploy using:

* Vercel
* Netlify

---

## 🎥 Demo

(Add your demo video link here)

---

## ⚖️ Evaluation Highlights

* ✅ Real-world problem solving
* ✅ Strong React fundamentals
* ✅ Backend integration (Firebase)
* ✅ Clean architecture
* ✅ Smart decision logic

---

## 🚀 Future Improvements

* AI-based smarter recommendations
* Calendar integration
* Notifications/reminders
* Collaboration features

---

## 🙌 Author

**Diya Bhadane**

---

## 💡 Final Note

This project is built as a **production-level application** focusing on solving a real problem, not just showcasing UI.

---
