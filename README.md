# ⚡ FitTrack Student – Setup Guide

## Quick Start (Demo Mode – No Setup Needed!)
1. Open `index.html` in your browser
2. Click **"⚡ DEMO MODE (No Firebase)"**
3. App runs fully with localStorage — no account needed!

---

## Full Setup with Firebase

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Add Project" → name it `fittrack-student`
3. Disable Google Analytics (optional) → Create Project

### Step 2: Enable Authentication
1. In Firebase Console → **Authentication** → Get Started
2. Sign-in method → Enable **Email/Password**

### Step 3: Create Firestore Database
1. **Firestore Database** → Create database
2. Start in **test mode** (for development)
3. Choose your region → Done

### Step 4: Get Your Config
1. Project Settings (⚙ gear icon) → General
2. Scroll to "Your apps" → Web app (</>)
3. Register app → Copy the `firebaseConfig` object

### Step 5: Add Config to index.html
Open `index.html` and find this section (around line 190):
```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",        // ← Replace
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MSG_ID",
  appId: "YOUR_APP_ID"
};
```
Replace each value with your actual Firebase config values.

### Step 6: Deploy (Optional)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

---

## Firebase Firestore Structure

```
users/
  {uid}/
    name: "Student Name"
    weight: 90
    goalWeight: 75
    startWeight: 90
    email: "student@example.com"

steps/
  {uid}_{date}/
    morning: 8500
    evening: 7000
    date: "2024-01-15"

workouts/
  {uid}_{date}/
    completed: true
    date: "2024-01-15"
    week: 1
    day: "Mon"

dietLogs/
  {uid}_{date}/
    breakfast: true
    lunch: false
    dinner: true
    date: "2024-01-15"

rewards/
  {uid}/
    points: 150
    workout: 10
    steps: 8
    diet: 7
    fullDay: 5
```

---

## Features Overview

| Feature | Description |
|---------|-------------|
| 🔐 Auth | Firebase Email/Password login + Demo mode |
| 🏠 Dashboard | Daily overview, stats, reminders |
| 🏋️ Workout | 4-week plan, mark complete, streak tracking |
| 🍽️ Diet | 5 meals/day, calorie tracker, water log |
| 👟 Steps | Morning/evening split, 15K goal, history |
| 📊 Progress | Weight chart, weekly summary, badges |
| 🎁 Rewards | Points system, 4 badge types |
| 🔔 Notifications | Browser notifications 2 min before meals |
| 📱 PWA | Install as mobile app, offline support |

---

## Points System
- ✅ Complete workout → **+10 pts**
- 🍽️ Log each meal → **+5 pts**
- 🍽️ Complete all meals → **+20 bonus pts**
- 👟 Hit 15K steps → **+15 pts**
- 🔥 Full day (all 3) → **+25 bonus pts**

---

## Notifications Schedule
| Time | Reminder |
|------|----------|
| 7:58 AM | Breakfast in 2 minutes |
| 10:58 AM | Mid-morning snack time |
| 12:58 PM | Lunch in 2 minutes |
| 5:28 PM | Evening walk in 2 minutes |
| 5:58 PM | Workout in 2 minutes |
| 7:58 PM | Dinner in 2 minutes |

---

## Tech Stack
- **Frontend**: HTML5, CSS3 (CSS Variables), Vanilla JS (ES6+)
- **Charts**: Chart.js v4
- **Backend**: Firebase Auth + Firestore
- **Fonts**: Orbitron, Rajdhani, Space Mono (Google Fonts)
- **PWA**: Service Worker + Web App Manifest

---

## File Structure
```
fittrack/
├── index.html      ← Main app + Firebase SDK init
├── style.css       ← Dark neon theme (1000+ lines)
├── app.js          ← All app logic (1000+ lines)
├── manifest.json   ← PWA manifest
├── sw.js           ← Service Worker (offline)
├── icon-192.png    ← PWA icon (add your own)
├── icon-512.png    ← PWA icon (add your own)
└── README.md       ← This file
```
