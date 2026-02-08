# 🚀 QUICK START GUIDE

## Simple 3-Step Setup

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Go to https://nodejs.org/
2. Download the LTS version (recommended)
3. Install it (click Next, Next, Finish)
4. Restart your computer

### Step 2: Install Project
1. Extract the `cosmic-watch-final` folder to your Desktop
2. Open Command Prompt (Windows) or Terminal (Mac/Linux)
3. Navigate to the folder:
   ```bash
   cd Desktop/cosmic-watch-final
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
   (This will take 2-3 minutes)

### Step 3: Run the App
```bash
npm run dev
```

Your browser will automatically open with the app! 🎉

---

## Troubleshooting

### ❌ "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/ and restart terminal

### ❌ "Port 3000 is already in use"
**Solution:** Run this instead:
```bash
npm run dev -- --port 3001
```

### ❌ "Cannot find module"
**Solution:** Delete `node_modules` folder and run:
```bash
npm install
```

---

## What You'll See

When you run `npm run dev`:
1. Terminal will show: "Local: http://localhost:3000"
2. Browser opens automatically
3. You'll see the Cosmic Watch dashboard with:
   - Animated starfield background
   - 4 statistics cards
   - 10 asteroid cards with risk levels
   - Search bar and filter button

---

## How to Use the App

### Try These:
1. **Search**: Type "2024" in the search bar
2. **Filter**: Click "Hazardous Only" button
3. **Login**: Click "Login" → Enter any email/password → Click "Sign In"
4. **Watch**: Click the star ⭐ icon on any asteroid
5. **Details**: Click on any asteroid card to see full info

---

## To Stop the App
Press `Ctrl + C` in the terminal

---

## To Restart
Just run `npm run dev` again!

---

## Need More Help?
Read the full `README.md` file in the project folder.

**You're all set! Enjoy exploring Near-Earth Objects! 🌌**
