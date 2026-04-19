# ⚡ DecideNow — Student Decision Assistant

> Stop wondering what to work on. DecideNow analyses your tasks by urgency, importance, and difficulty — then tells you exactly what to do next.

---

## ✨ Features

- 🔐 **Authentication** — Email/password signup & login via Firebase Auth
- 📋 **Task Management** — Full CRUD (create, read, update, delete)
- ⚡ **Decision Engine** — Scoring algorithm: `(importance × 2) + urgency − difficulty`
- 🧠 **Smart Insights** — Behavioural patterns like difficulty avoidance, overdue warnings
- 📊 **Dashboard Stats** — Total / completed / pending / overdue counts
- 🔄 **Real-time sync** — Firestore onSnapshot keeps everything live
- 📱 **Responsive** — Works on mobile and desktop

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- A Firebase project (see `FIREBASE_SETUP.md`)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Firebase
Edit `src/services/firebase.js` and paste your Firebase config.  
See `FIREBASE_SETUP.md` for the full walkthrough.

### 3. Start development server
```bash
npm run dev
# → http://localhost:5173
```

### 4. Build for production
```bash
npm run build
# Output in /dist
```

---

## 🌐 Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
# Framework: Vite  |  Output: dist
```

**Option B — GitHub + Vercel Dashboard**
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project → select repo
3. Framework preset: **Vite**
4. Click **Deploy**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Navbar.jsx          # Top nav with logout
│   │   └── LoadingSpinner.jsx  # Reusable spinner
│   ├── tasks/
│   │   ├── TaskForm.jsx        # Create / edit form
│   │   ├── TaskList.jsx        # Filtered list with tabs
│   │   └── TaskItem.jsx        # Single task card
│   └── ProtectedRoute.jsx      # Auth guard
├── context/
│   ├── AuthContext.jsx         # Firebase auth state
│   └── TaskContext.jsx         # Task CRUD + Firestore listener
├── hooks/
│   └── useDecision.js          # useMemo-powered decision logic
├── pages/
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── Dashboard.jsx
├── services/
│   ├── firebase.js             # Firebase app init
│   └── taskService.js          # All Firestore operations
├── utils/
│   ├── decisionEngine.js       # Scoring & insight algorithms
│   └── formatters.js           # Date & display helpers
├── App.jsx                     # Router + lazy loading
├── main.jsx                    # React root
└── index.css                   # Tailwind + custom styles
```

---

## 🧮 Decision Algorithm

```
score = (importance × 2) + urgency − difficulty

urgency:
  overdue      → 10
  < 24 hours   → 9
  < 48 hours   → 7
  < 72 hours   → 5
  < 1 week     → 3
  no deadline  → 1

Score range: 0 – 19  (higher = do this first)
```

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| UI | React 18, Tailwind CSS |
| Routing | React Router v6 |
| State | Context API + custom hooks |
| Backend | Firebase Auth + Firestore |
| Build | Vite |
| Fonts | Syne, DM Sans, JetBrains Mono |

---

## 📄 License

MIT — free to use, modify, and distribute.
