# 🔥 Firebase Setup Guide

Follow these steps to connect DecideNow to your own Firebase project.

---

## Step 1 — Create a Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"**
3. Name it (e.g. `decision-assistant`)
4. Disable Google Analytics if you don't need it → **Create project**

---

## Step 2 — Enable Email/Password Auth

1. In the left sidebar → **Authentication** → **Get started**
2. Click the **Sign-in method** tab
3. Click **Email/Password** → toggle **Enable** → **Save**

---

## Step 3 — Create Firestore Database

1. In the left sidebar → **Firestore Database** → **Create database**
2. Choose **Start in test mode** (fine for development)
3. Pick your nearest region → **Enable**

---

## Step 4 — Register a Web App

1. In **Project Overview** (home screen) click the **`</>`** (Web) icon
2. Give it a nickname (e.g. `decision-assistant-web`)
3. Click **Register app**
4. Copy the `firebaseConfig` object — you'll need it next

---

## Step 5 — Add Your Config to the Project

Open `src/services/firebase.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey:            "AIza...",
  authDomain:        "your-project-id.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId:             "1:1234567890:web:abcdef123456",
}
```

---

## Step 6 — Firestore Security Rules (important for production!)

In **Firestore Database** → **Rules** tab, replace the default rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Each user can only read/write their own tasks
    match /users/{userId}/tasks/{taskId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

Click **Publish**.

---

## Step 7 — Run the App

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), sign up, and start adding tasks!

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `auth/configuration-not-found` | Double-check `authDomain` in your config |
| `Missing or insufficient permissions` | Publish the Firestore rules from Step 6 |
| Tasks don't appear | Check browser console; ensure Firestore is in **test mode** |
| Blank page | Check that all `firebaseConfig` fields are filled in |
