/**
 * FitTrack Student – app.js
 * Full app logic: Auth, Dashboard, Workout, Diet, Steps, Progress, Rewards
 * Works in Demo Mode (localStorage) OR Firebase Mode
 */

// =====================================================================
// DATA: DIET PLAN (4 meals / day, 1400 kcal target)
// =====================================================================
const DIET_PLAN = {
  breakfast: {
    name: "BREAKFAST",
    emoji: "🌅",
    time: "08:00",
    notifyAt: "07:58",
    kcal: 350,
    items: [
      "2 boiled eggs",
      "1 slice multigrain toast",
      "1 cup green tea (no sugar)",
      "1 banana OR 1 apple",
    ]
  },
  morning_snack: {
    name: "MID-MORNING",
    emoji: "🍎",
    time: "11:00",
    notifyAt: "10:58",
    kcal: 150,
    items: [
      "Handful of roasted chana / almonds (20g)",
      "1 glass water + lemon",
    ]
  },
  lunch: {
    name: "LUNCH",
    emoji: "☀️",
    time: "13:00",
    notifyAt: "12:58",
    kcal: 500,
    items: [
      "1 cup brown rice OR 2 chapatis",
      "1 cup dal / rajma / chhole",
      "1 cup sabzi (less oil)",
      "1 bowl cucumber-tomato salad",
      "1 glass buttermilk (no sugar)",
    ]
  },
  evening_snack: {
    name: "EVENING SNACK",
    emoji: "🌆",
    time: "17:30",
    notifyAt: "17:28",
    kcal: 150,
    items: [
      "1 cup green tea",
      "4-5 walnuts OR 1 fruit",
    ]
  },
  dinner: {
    name: "DINNER",
    emoji: "🌙",
    time: "20:00",
    notifyAt: "19:58",
    kcal: 400,
    items: [
      "2 chapatis (whole wheat)",
      "1 cup dal / paneer / tofu",
      "Mixed veggies salad",
      "No rice at dinner",
    ]
  }
};

// =====================================================================
// DATA: WORKOUT PLAN (4 weeks × 7 days)
// =====================================================================
const WORKOUT_PLAN = {
  week1: {
    Mon: { title: "Full Body Strength", type: "STRENGTH", exercises: [
      {name:"Bodyweight Squats", sets:"3×15"},
      {name:"Push-ups", sets:"3×10"},
      {name:"Plank Hold", sets:"3×30s"},
      {name:"Jumping Jacks", sets:"3×30"},
      {name:"Mountain Climbers", sets:"3×20"},
    ]},
    Tue: { title: "Cardio + Core", type: "CARDIO", exercises: [
      {name:"Brisk Walk / Jog", sets:"30 min"},
      {name:"High Knees", sets:"3×30"},
      {name:"Bicycle Crunches", sets:"3×20"},
      {name:"Leg Raises", sets:"3×15"},
    ]},
    Wed: { title: "Active Recovery", type: "RECOVERY", exercises: [
      {name:"Easy Walk", sets:"20-30 min"},
      {name:"Full Body Stretch", sets:"10 min"},
      {name:"Deep Breathing", sets:"5 min"},
    ]},
    Thu: { title: "Lower Body Focus", type: "STRENGTH", exercises: [
      {name:"Lunges", sets:"3×12 each leg"},
      {name:"Glute Bridges", sets:"3×15"},
      {name:"Wall Sit", sets:"3×45s"},
      {name:"Calf Raises", sets:"3×20"},
    ]},
    Fri: { title: "Upper Body + Core", type: "STRENGTH", exercises: [
      {name:"Push-ups (wide grip)", sets:"3×12"},
      {name:"Diamond Push-ups", sets:"3×8"},
      {name:"Plank to Push-up", sets:"3×10"},
      {name:"Superman Hold", sets:"3×15"},
    ]},
    Sat: { title: "HIIT Blast", type: "HIIT", exercises: [
      {name:"Burpees", sets:"3×10"},
      {name:"Jump Squats", sets:"3×15"},
      {name:"Sprint Intervals", sets:"6×30s"},
      {name:"Rest 30s between each", sets:"—"},
    ]},
    Sun: { title: "Rest Day", type: "REST", exercises: [
      {name:"Gentle Walk", sets:"15-20 min"},
      {name:"Yoga / Stretching", sets:"15 min"},
    ]},
  },
  week2: {
    Mon: { title: "Strength Progression", type: "STRENGTH", exercises: [
      {name:"Squats + Pulse", sets:"4×15"},
      {name:"Push-ups", sets:"4×12"},
      {name:"Plank", sets:"4×40s"},
      {name:"Tricep Dips (chair)", sets:"3×12"},
    ]},
    Tue: { title: "Cardio Endurance", type: "CARDIO", exercises: [
      {name:"Jogging / Brisk Walk", sets:"40 min"},
      {name:"Jump Rope / Spot Jogging", sets:"3×2min"},
    ]},
    Wed: { title: "Active Recovery", type: "RECOVERY", exercises: [
      {name:"Walk", sets:"25 min"},
      {name:"Stretching Routine", sets:"15 min"},
    ]},
    Thu: { title: "Lower Body Power", type: "STRENGTH", exercises: [
      {name:"Sumo Squats", sets:"4×15"},
      {name:"Step-ups", sets:"3×12 each"},
      {name:"Donkey Kicks", sets:"3×15 each"},
      {name:"Glute Bridge + Hold", sets:"3×15"},
    ]},
    Fri: { title: "Upper Body Strength", type: "STRENGTH", exercises: [
      {name:"Pike Push-ups", sets:"3×10"},
      {name:"Wide Push-ups", sets:"3×12"},
      {name:"Plank Shoulder Taps", sets:"3×20"},
      {name:"Side Plank", sets:"3×30s each"},
    ]},
    Sat: { title: "HIIT Circuit", type: "HIIT", exercises: [
      {name:"Burpees", sets:"4×10"},
      {name:"Jump Squats", sets:"4×12"},
      {name:"High Knees", sets:"4×30s"},
      {name:"Mountain Climbers", sets:"4×20"},
    ]},
    Sun: { title: "Rest & Recover", type: "REST", exercises: [
      {name:"Light Walk", sets:"20 min"},
      {name:"Full Body Stretch", sets:"20 min"},
    ]},
  },
  week3: {
    Mon: { title: "Advanced Full Body", type: "STRENGTH", exercises: [
      {name:"Squat Jumps", sets:"4×15"},
      {name:"Decline Push-ups", sets:"4×10"},
      {name:"Long Plank", sets:"4×50s"},
      {name:"Burpees", sets:"3×10"},
    ]},
    Tue: { title: "Run + Core Burn", type: "CARDIO", exercises: [
      {name:"Jogging", sets:"45 min"},
      {name:"V-Ups", sets:"3×15"},
      {name:"Russian Twists", sets:"3×20"},
    ]},
    Wed: { title: "Active Recovery", type: "RECOVERY", exercises: [
      {name:"Walk", sets:"30 min"},
      {name:"Yoga Flow", sets:"20 min"},
    ]},
    Thu: { title: "Leg Day Intensity", type: "STRENGTH", exercises: [
      {name:"Squat Pulses", sets:"4×20"},
      {name:"Bulgarian Split Squat", sets:"3×10 each"},
      {name:"Jump Lunges", sets:"3×10 each"},
      {name:"Wall Sit", sets:"4×60s"},
    ]},
    Fri: { title: "Upper Body Burn", type: "STRENGTH", exercises: [
      {name:"Archer Push-ups", sets:"3×8 each"},
      {name:"Plank Rows (water bottle)", sets:"3×12"},
      {name:"Tricep Dips", sets:"4×12"},
      {name:"Superman + Squeeze", sets:"3×15"},
    ]},
    Sat: { title: "Full HIIT Challenge", type: "HIIT", exercises: [
      {name:"5 Rounds: 30s ON 15s OFF", sets:"Circuit"},
      {name:"Burpees → Squats → Push-ups", sets:"→ Plank → Rest"},
    ]},
    Sun: { title: "Rest Day", type: "REST", exercises: [
      {name:"Optional Walk", sets:"20 min"},
      {name:"Foam Roll / Stretch", sets:"15 min"},
    ]},
  },
  week4: {
    Mon: { title: "Peak Strength", type: "STRENGTH", exercises: [
      {name:"Explosive Squats", sets:"5×12"},
      {name:"Push-up Variations", sets:"5×10"},
      {name:"Core Plank Circuit", sets:"4×60s"},
    ]},
    Tue: { title: "Long Cardio", type: "CARDIO", exercises: [
      {name:"Jog / Run", sets:"50 min"},
      {name:"Sprint Finisher", sets:"5×60m sprint"},
    ]},
    Wed: { title: "Active Recovery", type: "RECOVERY", exercises: [
      {name:"Walk", sets:"30 min"},
      {name:"Deep Stretch", sets:"20 min"},
    ]},
    Thu: { title: "Leg Finisher", type: "STRENGTH", exercises: [
      {name:"100 Squats Challenge", sets:"In sets of 20"},
      {name:"Lunge Walk", sets:"4×12 each"},
      {name:"Calf Raise Burnout", sets:"3×30"},
    ]},
    Fri: { title: "Upper Body Peak", type: "STRENGTH", exercises: [
      {name:"Max Push-ups", sets:"5 sets to failure"},
      {name:"Plank Circuit", sets:"4×60s"},
      {name:"Dips Burnout", sets:"3 sets"},
    ]},
    Sat: { title: "HIIT Grand Finale", type: "HIIT", exercises: [
      {name:"6 Rounds Tabata: 20s ON 10s OFF", sets:"—"},
      {name:"All exercises: Burpees, Squats, Push-ups, Climbers", sets:"—"},
    ]},
    Sun: { title: "Recovery & Celebrate!", type: "REST", exercises: [
      {name:"Walk", sets:"30 min"},
      {name:"Celebrate your progress!", sets:"🎉"},
    ]},
  }
};

// =====================================================================
// REMINDERS SCHEDULE
// =====================================================================
const REMINDERS = [
  { time: "07:58", label: "Breakfast in 2 minutes", icon: "🌅", notifBody: "Get ready for breakfast!" },
  { time: "10:58", label: "Mid-morning snack time", icon: "🍎", notifBody: "Have your healthy snack!" },
  { time: "12:58", label: "Lunch in 2 minutes",     icon: "☀️", notifBody: "Time to refuel with lunch!" },
  { time: "17:28", label: "Evening walk in 2 min",  icon: "🚶", notifBody: "Start your evening walk!" },
  { time: "17:58", label: "Workout in 2 minutes",   icon: "🏋️", notifBody: "Gear up for your workout!" },
  { time: "19:58", label: "Dinner in 2 minutes",    icon: "🌙", notifBody: "Time for a healthy dinner!" },
];

// =====================================================================
// GLOBAL STATE
// =====================================================================
let currentUser = null;  // { uid, name, weight, goalWeight, startWeight }
let appData = {          // Loaded from storage
  steps: { morning: 0, evening: 0 },
  meals: {},             // { breakfast: true, lunch: false, ... }
  workoutDone: false,
  waterCups: 0,
  weightLog: [],         // [{ date, weight }]
  stepHistory: [],       // [{ date, total }]
  points: 0,
  rewards: { workout: 0, steps: 0, diet: 0, fullDay: 0 },
  weeklyWorkout: {},     // { "2024-01-01": true, ... }
  selectedWeek: 1,
};
let weightChart = null;
let notifTimers = [];
let selectedWeekView = 1;

// =====================================================================
// HELPERS
// =====================================================================
function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getDayName(offset = 0) {
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return days[d.getDay()];
}

function getWeekNumber() {
  // Returns 1-4 based on days since app start (or use static)
  const stored = storageGet("fittrack_startDate");
  if (!stored) {
    storageSet("fittrack_startDate", getTodayKey());
    return 1;
  }
  const start = new Date(stored);
  const now = new Date();
  const diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  return Math.min(4, Math.floor(diffDays / 7) + 1);
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2,"0")} ${ampm}`;
}

function showToast(msg, type = "info", duration = 3000) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = `toast show ${type}`;
  setTimeout(() => t.className = "toast", duration);
}

function openModal(title, body) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").textContent = body;
  document.getElementById("modalOverlay").classList.add("open");
}
window.closeModal = () => document.getElementById("modalOverlay").classList.remove("open");

// =====================================================================
// LOCAL STORAGE HELPERS (Demo Mode + Firebase fallback cache)
// =====================================================================
function storageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, val) {
  try { localStorage.setItem(key, val); } catch {}
}
function storageGetJSON(key, def = null) {
  const v = storageGet(key);
  if (!v) return def;
  try { return JSON.parse(v); } catch { return def; }
}
function storageSetJSON(key, val) {
  storageSet(key, JSON.stringify(val));
}

function getUserKey(subKey) {
  if (!currentUser) return subKey;
  return `fittrack_${currentUser.uid}_${subKey}`;
}

function loadAppData() {
  const today = getTodayKey();
  // Load or init today's data
  const saved = storageGetJSON(getUserKey(today), {});
  appData.steps = saved.steps || { morning: 0, evening: 0 };
  appData.meals = saved.meals || {};
  appData.workoutDone = saved.workoutDone || false;
  appData.waterCups = saved.waterCups || 0;

  // Persistent data
  appData.weightLog = storageGetJSON(getUserKey("weightLog"), []);
  appData.points = storageGetJSON(getUserKey("points"), 0);
  appData.rewards = storageGetJSON(getUserKey("rewards"), { workout: 0, steps: 0, diet: 0, fullDay: 0 });
  appData.weeklyWorkout = storageGetJSON(getUserKey("weeklyWorkout"), {});

  // Step history (last 7 days)
  appData.stepHistory = storageGetJSON(getUserKey("stepHistory"), []);
}

function saveAppData() {
  const today = getTodayKey();
  storageSetJSON(getUserKey(today), {
    steps: appData.steps,
    meals: appData.meals,
    workoutDone: appData.workoutDone,
    waterCups: appData.waterCups,
  });
  storageSetJSON(getUserKey("weightLog"), appData.weightLog);
  storageSetJSON(getUserKey("points"), appData.points);
  storageSetJSON(getUserKey("rewards"), appData.rewards);
  storageSetJSON(getUserKey("weeklyWorkout"), appData.weeklyWorkout);
  storageSetJSON(getUserKey("stepHistory"), appData.stepHistory);
}

// =====================================================================
// AUTH
// =====================================================================
window.toggleAuth = function() {
  document.getElementById("loginForm").classList.toggle("hidden");
  document.getElementById("signupForm").classList.toggle("hidden");
};

// Demo mode login
window.demoLogin = function() {
  currentUser = {
    uid: "demo",
    name: "Demo Student",
    weight: 90,
    goalWeight: 75,
    startWeight: 90,
    email: "demo@fittrack.app"
  };
  storageSetJSON("fittrack_user_demo", currentUser);
  onLogin();
};

window.loginUser = async function() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass  = document.getElementById("loginPassword").value;
  if (!email || !pass) { showToast("Enter email and password", "error"); return; }

  if (!window._firebase?.firebaseReady) {
    showToast("Firebase not configured. Use Demo Mode.", "error"); return;
  }
  try {
    const { auth, signInWithEmailAndPassword, db, doc, getDoc } = window._firebase;
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    currentUser = snap.exists() ? snap.data() : { uid: cred.user.uid, name: "Student", weight: 90, goalWeight: 75, startWeight: 90 };
    currentUser.uid = cred.user.uid;
    storageSetJSON("fittrack_user_" + cred.user.uid, currentUser);
    onLogin();
  } catch (e) {
    showToast("Login failed: " + (e.message || e), "error");
  }
};

window.googleLogin = async function() {
  if (!window._firebase?.firebaseReady) {
    showToast("Firebase not configured. Use Demo Mode.", "error");
    return;
  }
  try {
    const { auth, db, doc, getDoc, GoogleAuthProvider, signInWithPopup } = window._firebase;
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    const user = cred.user;
    let userData = storageGetJSON("fittrack_user_" + user.uid, null);
    if (!userData) {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        userData = snap.data();
      } else {
        userData = { uid: user.uid, name: user.displayName || "Student", weight: 90, goalWeight: 75, startWeight: 90, email: user.email };
        await setDoc(doc(db, "users", user.uid), userData);
      }
      storageSetJSON("fittrack_user_" + user.uid, userData);
    }
    currentUser = userData;
    onLogin();
  } catch (e) {
    showToast("Google login failed: " + (e.message || e), "error");
  }
};

window.signupUser = async function() {
  const name   = document.getElementById("signupName").value.trim();
  const email  = document.getElementById("signupEmail").value.trim();
  const pass   = document.getElementById("signupPassword").value;
  const weight = parseFloat(document.getElementById("signupWeight").value) || 90;
  const goal   = parseFloat(document.getElementById("signupGoal").value) || 75;

  if (!name || !email || !pass) { showToast("Fill all fields", "error"); return; }
  if (pass.length < 6) { showToast("Password must be 6+ characters", "error"); return; }

  if (!window._firebase?.firebaseReady) {
    // Demo signup
    currentUser = { uid: "demo_" + Date.now(), name, weight, goalWeight: goal, startWeight: weight, email };
    storageSetJSON("fittrack_user_" + currentUser.uid, currentUser);
    storageSet("fittrack_lastUser", currentUser.uid);
    onLogin();
    return;
  }
  try {
    const { auth, createUserWithEmailAndPassword, db, doc, setDoc } = window._firebase;
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    currentUser = { uid: cred.user.uid, name, weight, goalWeight: goal, startWeight: weight, email };
    await setDoc(doc(db, "users", cred.user.uid), currentUser);
    storageSetJSON("fittrack_user_" + cred.user.uid, currentUser);
    onLogin();
  } catch (e) {
    showToast("Signup failed: " + (e.message || e), "error");
  }
};

window.logoutUser = function() {
  if (window._firebase?.firebaseReady && window._firebase?.auth) {
    window._firebase.signOut(window._firebase.auth).catch(() => {});
  }
  currentUser = null;
  document.getElementById("appScreen").classList.remove("active");
  document.getElementById("authScreen").classList.add("active");
  showToast("Logged out", "info");
};

// Firebase auth state listener (module scope)
window._onFirebaseLogin = function(user) {
  const saved = storageGetJSON("fittrack_user_" + user.uid, null);
  if (saved) { currentUser = saved; onLogin(); }
  // else user will login via form and data will be fetched
};
window._onFirebaseLogout = function() {
  // Only logout if app is showing
  if (document.getElementById("appScreen").classList.contains("active")) {
    window.logoutUser();
  }
};

// ---- Auto-login on reload (Demo/cached users) ----
window.addEventListener("DOMContentLoaded", () => {
  const lastUid = storageGet("fittrack_lastUser");
  if (lastUid) {
    const saved = storageGetJSON("fittrack_user_" + lastUid, null);
    if (saved) {
      currentUser = saved;
      onLogin();
      return;
    }
  }
  // Try demo user
  const demo = storageGetJSON("fittrack_user_demo", null);
  if (demo) { currentUser = demo; onLogin(); }
});

function onLogin() {
  storageSet("fittrack_lastUser", currentUser.uid);
  loadAppData();
  document.getElementById("authScreen").classList.remove("active");
  document.getElementById("appScreen").classList.add("active");
  initApp();
}

// =====================================================================
// APP INIT
// =====================================================================
function initApp() {
  requestNotifPermission();
  renderDashboard();
  renderWorkout();
  renderDiet();
  renderSteps();
  renderProgress();
  scheduleReminders();
  initStepSensor();

  // Auto-refresh every minute (for time-based UI)
  setInterval(() => {
    updateRemindersList();
    updateStepDisplay();
  }, 60000);
}

// =====================================================================
// TAB NAVIGATION
// =====================================================================
window.switchTab = function(tabName) {
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabName)?.classList.add("active");
  document.querySelector(`[data-tab="${tabName}"]`)?.classList.add("active");

  // Re-render active tab
  if (tabName === "dashboard") renderDashboard();
  if (tabName === "workout")   renderWorkout();
  if (tabName === "diet")      renderDiet();
  if (tabName === "steps")     renderSteps();
  if (tabName === "progress")  renderProgress();
};

// =====================================================================
// DASHBOARD
// =====================================================================
function renderDashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good Morning!" : hour < 17 ? "Good Afternoon!" : "Good Evening!";
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  setEl("greetingText", greeting);
  setEl("heroName", currentUser.name.split(" ")[0].toUpperCase());
  setEl("heroDate", `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`);

  // Weight ring
  const current = getCurrentWeight();
  const start = currentUser.startWeight || 90;
  const goal  = currentUser.goalWeight  || 75;
  const lost  = Math.max(0, start - current);
  const total = Math.max(0.1, start - goal);
  const pct   = Math.min(1, lost / total);
  const circ  = 213.6;
  setEl("currentWeightDisplay", current.toFixed(1));
  const ring = document.getElementById("weightRingProgress");
  if (ring) ring.style.strokeDashoffset = circ - (circ * pct);

  // Stats
  const totalSteps = appData.steps.morning + appData.steps.evening;
  const stepPct = Math.min(100, (totalSteps / 15000) * 100);
  setEl("dashSteps", totalSteps.toLocaleString());
  const bar = document.getElementById("dashStepBar");
  if (bar) bar.style.width = stepPct + "%";

  setEl("dashStreak", calcStreak());
  setEl("dashLost", lost.toFixed(1));
  setEl("currentWeekBadge", `Week ${getWeekNumber()}`);

  // Meal pills
  const pills = document.getElementById("dashMealPills");
  if (pills) {
    const doneCount = Object.values(appData.meals).filter(Boolean).length;
    const total = Object.keys(DIET_PLAN).length;
    pills.innerHTML = Object.entries(DIET_PLAN).map(([key, m]) =>
      `<div class="meal-pill ${appData.meals[key] ? 'done' : ''}">${m.emoji} ${m.name.split(" ")[0]}</div>`
    ).join("");
    setEl("dashDietPct", Math.round((doneCount/total)*100) + "%");
  }

  // Workout preview
  const dayName = getDayName();
  const wk = `week${getWeekNumber()}`;
  const todayWorkout = WORKOUT_PLAN[wk]?.[dayName] || { title: "Rest Day", type: "REST", exercises: [] };
  setEl("dashWorkoutPreview", todayWorkout.title + " · " + todayWorkout.exercises.slice(0,2).map(e=>e.name).join(", "));
  const wStatus = document.getElementById("dashWorkoutStatus");
  if (wStatus) {
    wStatus.textContent = appData.workoutDone ? "Completed ✓" : "Pending";
    wStatus.className = "status-badge " + (appData.workoutDone ? "done" : "pending");
  }

  // Badges
  updateBadges();
  updateRemindersList();
}

function updateBadges() {
  const totalSteps = appData.steps.morning + appData.steps.evening;
  const doneCount = Object.values(appData.meals).filter(Boolean).length;
  const totalMeals = Object.keys(DIET_PLAN).length;
  const dietDone = doneCount === totalMeals;
  const stepsDone = totalSteps >= 15000;
  const workoutDone = appData.workoutDone;
  const fullDay = dietDone && stepsDone && workoutDone;

  const badges = document.getElementById("dashBadges");
  if (!badges) return;
  const states = [workoutDone, stepsDone, dietDone, fullDay];
  const items = badges.querySelectorAll(".badge-item");
  items.forEach((item, i) => {
    item.classList.toggle("earned", states[i]);
    item.classList.toggle("locked", !states[i]);
  });
}

function updateRemindersList() {
  const list = document.getElementById("remindersList");
  if (!list) return;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const upcomingToday = REMINDERS.filter(r => {
    const [h, m] = r.time.split(":").map(Number);
    return h * 60 + m > nowMins;
  }).slice(0, 4);

  if (upcomingToday.length === 0) {
    list.innerHTML = `<div class="reminder-item"><span class="reminder-label">All reminders done for today! 🎉</span></div>`;
    return;
  }

  list.innerHTML = upcomingToday.map((r, i) =>
    `<div class="reminder-item ${i === 0 ? 'next' : ''}">
      <span class="reminder-time">${formatTime(r.time)}</span>
      <span class="reminder-label">${r.label}</span>
      <span class="reminder-icon">${r.icon}</span>
    </div>`
  ).join("");
}

// =====================================================================
// WORKOUT
// =====================================================================
function renderWorkout() {
  const currentWeek = getWeekNumber();
  selectWeek(selectedWeekView || currentWeek);
  setEl("workoutStreak", calcStreak());
}

window.selectWeek = function(wk) {
  selectedWeekView = wk;
  // Update buttons
  for (let i = 1; i <= 4; i++) {
    document.getElementById("wbtn" + i)?.classList.toggle("active", i === wk);
  }

  const wKey = `week${wk}`;
  const dayName = getDayName();
  const todayWorkout = WORKOUT_PLAN[wKey]?.[dayName] || WORKOUT_PLAN[wKey]?.Mon;

  setEl("twcDay", dayName + " · Week " + wk);
  setEl("twcType", todayWorkout.type);
  setEl("twcTitle", todayWorkout.title);

  const exList = document.getElementById("twcExercises");
  if (exList) {
    exList.innerHTML = todayWorkout.exercises.map(e =>
      `<div class="exercise-item">
        <span class="ex-name">${e.name}</span>
        <span class="ex-sets">${e.sets}</span>
      </div>`
    ).join("");
  }

  // Workout complete button
  const btn = document.getElementById("workoutCompleteBtn");
  const btnText = document.getElementById("workoutBtnText");
  if (btn && btnText) {
    const isToday = wk === getWeekNumber();
    if (isToday && appData.workoutDone) {
      btn.classList.add("completed");
      btnText.textContent = "✅ WORKOUT COMPLETED!";
      btn.disabled = false;
    } else {
      btn.classList.remove("completed");
      btnText.textContent = isToday ? "✅ MARK AS COMPLETED" : "Switch to current week to log";
      btn.disabled = !isToday;
    }
  }

  // Weekly overview
  const grid = document.getElementById("weeklyWorkoutGrid");
  if (!grid) return;
  const wkPlan = WORKOUT_PLAN[wKey];
  const orderedDays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  grid.innerHTML = orderedDays.map(d => {
    const w = wkPlan[d];
    const dateKey = getDateKeyForDay(d, wk);
    const isDone = appData.weeklyWorkout[dateKey];
    const isToday = d === dayName && wk === getWeekNumber();
    return `<div class="weekly-item ${isToday ? 'today' : ''} ${isDone ? 'done' : ''}">
      <span class="wi-day">${d}</span>
      <span class="wi-name">${w.title}</span>
      <span class="wi-type" style="font-size:0.7rem;color:var(--text-dim)">${w.type}</span>
      <span class="wi-status">${isDone ? '✅' : isToday ? '▶' : '○'}</span>
    </div>`;
  }).join("");
};

function getDateKeyForDay(dayName, weekNum) {
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const startDate = storageGet("fittrack_startDate") || getTodayKey();
  const start = new Date(startDate);
  const weekOffset = (weekNum - 1) * 7;
  // Find offset from Monday
  const dayOffset = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(dayName);
  const d = new Date(start);
  d.setDate(d.getDate() + weekOffset + dayOffset);
  return d.toISOString().slice(0, 10);
}

window.markWorkoutComplete = function() {
  if (appData.workoutDone) {
    showToast("Already marked as done today!", "info");
    return;
  }
  appData.workoutDone = true;
  const today = getTodayKey();
  appData.weeklyWorkout[today] = true;
  addPoints(10, "workout");
  saveAppData();
  renderWorkout();
  renderDashboard();
  showToast("💪 Workout completed! +10 points", "success");
  checkFullDayReward();
  triggerConfetti();
};

// =====================================================================
// DIET
// =====================================================================
function renderDiet() {
  const doneCount = Object.values(appData.meals).filter(Boolean).length;
  const total = Object.keys(DIET_PLAN).length;
  const pct = Math.round((doneCount / total) * 100);
  setEl("dietCompletionPill", pct + "% today");

  // Calories consumed
  let consumed = 0;
  Object.entries(DIET_PLAN).forEach(([key, meal]) => {
    if (appData.meals[key]) consumed += meal.kcal;
  });
  setEl("calConsumed", consumed);
  setEl("calRemaining", Math.max(0, 1400 - consumed));

  // Meal cards
  const container = document.getElementById("mealCards");
  if (!container) return;
  container.innerHTML = Object.entries(DIET_PLAN).map(([key, meal]) => {
    const done = appData.meals[key];
    return `<div class="meal-card ${done ? 'completed' : ''}" id="meal-${key}">
      <div class="meal-header">
        <div class="meal-title">
          <span class="meal-emoji">${meal.emoji}</span>
          <div>
            <div class="meal-name">${meal.name}</div>
            <div class="meal-time">${formatTime(meal.time)}</div>
          </div>
        </div>
        <span class="meal-kcal">${meal.kcal} kcal</span>
      </div>
      <ul class="meal-items">
        ${meal.items.map(i => `<li>${i}</li>`).join("")}
      </ul>
      <button class="btn-meal-done ${done ? 'done' : ''}" onclick="toggleMeal('${key}')">
        ${done ? "✅ MEAL COMPLETED" : "🍽️ MARK AS DONE"}
      </button>
    </div>`;
  }).join("");

  // Water
  renderWater();
}

window.toggleMeal = function(key) {
  const wasAllDone = Object.values(appData.meals).filter(Boolean).length === Object.keys(DIET_PLAN).length;
  appData.meals[key] = !appData.meals[key];
  const allDone = Object.values(appData.meals).filter(Boolean).length === Object.keys(DIET_PLAN).length;

  if (appData.meals[key]) {
    showToast(`${DIET_PLAN[key].emoji} ${DIET_PLAN[key].name} logged! +5 pts`, "success");
    addPoints(5, "diet");
    if (!wasAllDone && allDone) checkDietReward();
  }

  saveAppData();
  renderDiet();
  renderDashboard();
  checkFullDayReward();
};

function renderWater() {
  const cups = document.getElementById("waterCups");
  if (!cups) return;
  cups.innerHTML = Array.from({length: 8}, (_, i) =>
    `<div class="water-cup ${i < appData.waterCups ? 'filled' : ''}" onclick="toggleWater(${i})">
      ${i < appData.waterCups ? '💧' : '○'}
    </div>`
  ).join("");
}

window.toggleWater = function(idx) {
  appData.waterCups = idx + 1 > appData.waterCups ? idx + 1 : idx;
  saveAppData();
  renderWater();
};

function checkDietReward() {
  appData.rewards.diet++;
  addPoints(20, "diet");
  showToast("🍽️ Diet Goal Unlocked! +20 bonus pts", "success");
}

// =====================================================================
// STEPS
// =====================================================================
function renderSteps() {
  setEl("stepDateBadge", new Date().toLocaleDateString("en-IN", {weekday:"short", day:"numeric", month:"short"}));
  updateStepDisplay();
  renderStepHistory();
}

function updateStepDisplay() {
  const total = appData.steps.morning + appData.steps.evening;
  const pct = Math.min(100, (total / 15000) * 100);
  setEl("totalStepDisplay", total.toLocaleString());
  setEl("stepPctDisplay", pct.toFixed(0) + "%");

  // Main ring
  const ring = document.getElementById("stepRingFill");
  if (ring) {
    const circ = 534;
    ring.style.strokeDashoffset = circ - (circ * pct / 100);
  }

  // Morning / Evening
  const mPct = Math.min(100, (appData.steps.morning / 8000) * 100);
  const ePct = Math.min(100, (appData.steps.evening / 7000) * 100);
  const mBar = document.getElementById("morningBarFill");
  const eBar = document.getElementById("eveningBarFill");
  if (mBar) mBar.style.width = mPct + "%";
  if (eBar) eBar.style.width = ePct + "%";

  setEl("morningStepsDisplay", appData.steps.morning.toLocaleString());
  setEl("eveningStepsDisplay", appData.steps.evening.toLocaleString());

  // Pre-fill inputs
  const mi = document.getElementById("morningStepsInput");
  const ei = document.getElementById("eveningStepsInput");
  if (mi && appData.steps.morning > 0) mi.value = appData.steps.morning;
  if (ei && appData.steps.evening > 0) ei.value = appData.steps.evening;
}

window.saveSteps = function(session) {
  const input = document.getElementById(session + "StepsInput");
  if (!input) return;
  const val = parseInt(input.value) || 0;
  if (val < 0) { showToast("Steps can't be negative", "error"); return; }

  appData.steps[session] = val;
  const total = appData.steps.morning + appData.steps.evening;

  // Update step history for today
  const today = getTodayKey();
  const idx = appData.stepHistory.findIndex(s => s.date === today);
  if (idx >= 0) appData.stepHistory[idx].total = total;
  else appData.stepHistory.push({ date: today, total });
  // Keep last 14 days
  appData.stepHistory = appData.stepHistory.slice(-14);

  if (total >= 15000 && appData.rewards.steps < 1) {
    addPoints(15, "steps");
    appData.rewards.steps++;
    showToast("👟 15K Steps Goal Reached! +15 pts", "success");
    checkFullDayReward();
  }

  saveAppData();
  updateStepDisplay();
  renderStepHistory();
  renderDashboard();
  showToast(`${session === "morning" ? "🌅" : "🌆"} ${session} steps saved!`, "success");
};

function renderStepHistory() {
  const list = document.getElementById("stepHistoryList");
  if (!list) return;
  const history = [...appData.stepHistory].reverse().slice(0, 7);
  if (history.length === 0) {
    list.innerHTML = `<p style="color:var(--text-dim);font-size:0.85rem;padding:10px 0">No history yet. Start logging steps!</p>`;
    return;
  }
  list.innerHTML = history.map(h => {
    const pct = Math.min(100, (h.total / 15000) * 100);
    const d = new Date(h.date);
    const label = d.toLocaleDateString("en-IN", {weekday:"short", day:"numeric", month:"short"});
    return `<div class="step-hist-item">
      <span class="shi-date">${label}</span>
      <div class="shi-bar"><div class="shi-bar-fill" style="width:${pct}%"></div></div>
      <span class="shi-steps">${h.total.toLocaleString()}</span>
    </div>`;
  }).join("");
}

// =====================================================================
// STEP SENSOR (Pedometer API)
// =====================================================================
function initStepSensor() {
  const note = document.getElementById("sensorNoteText");
  if (!note) return;

  if (typeof Pedometer !== "undefined") {
    note.textContent = "📱 Pedometer detected! Auto-counting steps...";
    // Use Pedometer API if available (Chrome on Android)
    try {
      const p = new Pedometer();
      p.onreading = () => {
        appData.steps.morning = p.steps;
        saveAppData();
        updateStepDisplay();
      };
    } catch {}
  } else if ("DeviceMotionEvent" in window) {
    note.textContent = "📱 Motion sensor available. Use manual input for accuracy.";
  } else {
    note.textContent = "⌨️ Auto-tracking not available. Use manual input below.";
  }
}

// =====================================================================
// PROGRESS
// =====================================================================
function renderProgress() {
  const start   = currentUser.startWeight || 90;
  const goal    = currentUser.goalWeight  || 75;
  const current = getCurrentWeight();
  const lost    = Math.max(0, start - current);
  const total   = Math.max(0.1, start - goal);
  const pct     = Math.min(100, (lost / total) * 100);

  setEl("startWeightDisp", start.toFixed(1));
  setEl("currWeightDisp", current.toFixed(1));
  setEl("goalWeightDisp", goal.toFixed(1));

  const bar = document.getElementById("weightProgressBar");
  if (bar) bar.style.width = pct + "%";
  setEl("weightProgressPct", pct.toFixed(0) + "%");

  const remaining = Math.max(0, current - goal);
  setEl("weightRemaining", remaining > 0 ? `${remaining.toFixed(1)} kg to go! Keep it up!` : "🎉 Goal Reached! Amazing!");

  renderWeightChart();
  renderWeeklySummary();
  renderAllRewards();
}

function getCurrentWeight() {
  if (appData.weightLog.length > 0) {
    return appData.weightLog[appData.weightLog.length - 1].weight;
  }
  return currentUser.weight || 90;
}

window.logWeight = function() {
  const input = document.getElementById("weightLogInput");
  const val = parseFloat(input.value);
  if (!val || val < 20 || val > 300) { showToast("Enter valid weight (20-300 kg)", "error"); return; }

  const today = getTodayKey();
  const existing = appData.weightLog.findIndex(w => w.date === today);
  if (existing >= 0) appData.weightLog[existing].weight = val;
  else appData.weightLog.push({ date: today, weight: val });

  // Keep sorted
  appData.weightLog.sort((a,b) => a.date.localeCompare(b.date));

  // Update user's current weight
  currentUser.weight = val;
  storageSetJSON("fittrack_user_" + currentUser.uid, currentUser);

  saveAppData();
  input.value = "";
  renderProgress();
  renderDashboard();
  showToast(`⚖ Weight logged: ${val} kg`, "success");
};

function renderWeightChart() {
  const canvas = document.getElementById("weightChart");
  if (!canvas) return;

  if (weightChart) { weightChart.destroy(); weightChart = null; }

  const logs = appData.weightLog.slice(-10);
  if (logs.length < 1) {
    // Show placeholder
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "rgba(110,110,154,0.2)";
    ctx.font = "14px Rajdhani";
    ctx.fillText("Log your weight to see chart", 60, 100);
    return;
  }

  const labels = logs.map(l => {
    const d = new Date(l.date);
    return d.toLocaleDateString("en-IN", { day:"numeric", month:"short" });
  });
  const data = logs.map(l => l.weight);

  weightChart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Weight (kg)",
        data,
        borderColor: "#00e5ff",
        backgroundColor: "rgba(0,229,255,0.08)",
        borderWidth: 2,
        pointBackgroundColor: "#00e5ff",
        pointRadius: 4,
        tension: 0.4,
        fill: true,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#12121f",
          borderColor: "#1e1e3a",
          borderWidth: 1,
          titleColor: "#e8e8f0",
          bodyColor: "#00e5ff",
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(255,255,255,0.04)" },
          ticks: { color: "#6e6e9a", font: { size: 10 } }
        },
        y: {
          grid: { color: "rgba(255,255,255,0.04)" },
          ticks: { color: "#6e6e9a", font: { size: 10 } },
          suggestedMin: (currentUser.goalWeight || 75) - 2,
          suggestedMax: (currentUser.startWeight || 90) + 2,
        }
      }
    }
  });
}

function renderWeeklySummary() {
  const grid = document.getElementById("weeklySummaryGrid");
  if (!grid) return;

  const labels = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const wk = getWeekNumber();

  // Workout
  const workoutBars = labels.map(d => {
    const dk = getDateKeyForDay(d, wk);
    return `<div class="wsg-bar-day ${appData.weeklyWorkout[dk] ? 'filled' : ''}" style="height:${appData.weeklyWorkout[dk] ? '24px' : '8px'}"></div>`;
  }).join("");

  // Steps (from history)
  const stepBars = labels.map((d, i) => {
    const dk = getDateKeyForDay(d, wk);
    const hist = appData.stepHistory.find(h => h.date === dk);
    const pct = hist ? Math.min(100, (hist.total / 15000) * 100) : 0;
    return `<div class="wsg-bar-day ${pct >= 100 ? 'filled' : ''}" style="height:${4 + (pct/100)*20}px"></div>`;
  }).join("");

  grid.innerHTML = `
    <div class="wsg-row">
      <span class="wsg-label">🏋️ Workout Consistency</span>
      <div class="wsg-bars">${workoutBars}</div>
    </div>
    <div class="wsg-row">
      <span class="wsg-label">👟 Daily Steps (15K goal)</span>
      <div class="wsg-bars">${stepBars}</div>
    </div>
  `;
}

function renderAllRewards() {
  const container = document.getElementById("allRewards");
  if (!container) return;
  const rewards = [
    { icon: "💪", name: "Workout Warrior", desc: "Complete a workout", pts: "+10 pts/day", count: appData.rewards.workout || 0 },
    { icon: "👟", name: "Step Master",     desc: "Hit 15K steps",     pts: "+15 pts/day", count: appData.rewards.steps  || 0 },
    { icon: "🍽️", name: "Diet Follower",   desc: "Complete all meals", pts: "+20 pts/day", count: appData.rewards.diet   || 0 },
    { icon: "🔥", name: "Consistency King", desc: "Full day completed", pts: "+25 pts/day", count: appData.rewards.fullDay || 0 },
  ];
  container.innerHTML = rewards.map(r =>
    `<div class="reward-row ${r.count > 0 ? 'active' : ''}">
      <span class="reward-icon">${r.icon}</span>
      <div class="reward-info">
        <div class="reward-name">${r.name}</div>
        <div style="font-size:0.75rem;color:var(--text-dim)">${r.desc} · ${r.pts}</div>
      </div>
      <span class="reward-count">×${r.count}</span>
    </div>`
  ).join("");
}

// =====================================================================
// REWARDS & POINTS
// =====================================================================
function addPoints(amount, type) {
  appData.points += amount;
  appData.rewards[type] = (appData.rewards[type] || 0);
  setEl("pointsDisplay", appData.points);
}

function checkFullDayReward() {
  const totalSteps = appData.steps.morning + appData.steps.evening;
  const doneCount = Object.values(appData.meals).filter(Boolean).length;
  const totalMeals = Object.keys(DIET_PLAN).length;
  if (appData.workoutDone && totalSteps >= 15000 && doneCount === totalMeals) {
    const today = getTodayKey();
    const rewardKey = getUserKey("fullday_" + today);
    if (!storageGet(rewardKey)) {
      storageSet(rewardKey, "1");
      appData.rewards.fullDay = (appData.rewards.fullDay || 0) + 1;
      addPoints(25, "fullDay");
      saveAppData();
      showToast("🔥 CONSISTENCY KING! Full Day Done! +25 pts", "success");
      openModal("🔥 Consistency King!", "You completed your workout, hit 15K steps, AND followed your diet today! You earned the Consistency King badge and +25 bonus points. Keep it up!");
    }
  }
}

function calcStreak() {
  const days = Object.keys(appData.weeklyWorkout).filter(k => appData.weeklyWorkout[k]);
  if (days.length === 0) return 0;
  days.sort();
  let streak = 0;
  const today = getTodayKey();
  let checkDate = new Date(today);
  for (let i = 0; i < 30; i++) {
    const dk = checkDate.toISOString().slice(0,10);
    if (appData.weeklyWorkout[dk]) { streak++; }
    else if (dk !== today) break;
    checkDate.setDate(checkDate.getDate() - 1);
  }
  return streak;
}

// =====================================================================
// NOTIFICATIONS
// =====================================================================
function requestNotifPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().then(perm => {
      if (perm === "granted") showToast("🔔 Notifications enabled!", "success");
    });
  }
}

window.showNotifSettings = function() {
  const perm = "Notification" in window ? Notification.permission : "not supported";
  openModal(
    "🔔 Notification Settings",
    `Status: ${perm}\n\nYou'll get reminders 2 minutes before:\n• Breakfast (8:00 AM)\n• Mid-morning snack (11:00 AM)\n• Lunch (1:00 PM)\n• Evening walk (5:30 PM)\n• Workout (6:00 PM)\n• Dinner (8:00 PM)\n\nMake sure browser notifications are enabled in your device settings.`
  );
};

function scheduleReminders() {
  // Clear old timers
  notifTimers.forEach(clearTimeout);
  notifTimers = [];

  REMINDERS.forEach(r => {
    const now = new Date();
    const [h, m] = r.time.split(":").map(Number);
    const target = new Date(now);
    target.setHours(h, m, 0, 0);

    if (target > now) {
      const delay = target - now;
      const timer = setTimeout(() => {
        sendNotification(r.label, r.notifBody, r.icon);
        playReminder();
      }, delay);
      notifTimers.push(timer);
    }
  });
}

function sendNotification(title, body, icon = "⚡") {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("FitTrack: " + title, {
      body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: "fittrack-reminder",
    });
  }
  showToast(icon + " " + title, "info", 5000);
}

function playReminder() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {}
}

// =====================================================================
// CONFETTI (Celebration FX)
// =====================================================================
function triggerConfetti() {
  const colors = ["#00e5ff","#00ff88","#ff6b35","#b44dff","#ffcc00"];
  const container = document.body;
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement("div");
    dot.style.cssText = `
      position:fixed;
      z-index:9999;
      width:8px; height:8px;
      border-radius:50%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      left:${Math.random()*100}vw;
      top:-10px;
      pointer-events:none;
      animation:confettiFall ${1+Math.random()*2}s linear ${Math.random()*0.5}s forwards;
    `;
    container.appendChild(dot);
    setTimeout(() => dot.remove(), 3000);
  }
}

// Add confetti animation
const confettiStyle = document.createElement("style");
confettiStyle.textContent = `
  @keyframes confettiFall {
    to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(confettiStyle);

// =====================================================================
// UTILITY
// =====================================================================
function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// Init points display on load
window.addEventListener("DOMContentLoaded", () => {
  // Will be updated after login
});

// Update points display when app loads
function syncPointsDisplay() {
  setEl("pointsDisplay", appData.points || 0);
}

// Override onLogin to also sync points
const _origOnLogin = window._onFirebaseLogin;
const origOnLogin = typeof onLogin === "function" ? onLogin : () => {};
