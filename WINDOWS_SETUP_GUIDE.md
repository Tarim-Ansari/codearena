# CodeArena - Fresh Windows Laptop Setup Guide

This guide is designed for a **freshly unboxed or newly formatted Windows laptop** that only has Windows and an internet connection.

Follow these 4 simple steps to get CodeArena up and running in under 5 minutes.

---

## Step 1: Install Node.js (Only Requirement)

CodeArena only requires **Node.js** (LTS version). No Docker, no Python, and no external database servers are needed.

### Option A: Using PowerShell (Fastest - 1 Command)
1. Press the Windows Key, type **PowerShell**, and press **Enter**.
2. Run this command:
   ```powershell
   winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
   ```
3. Once the installation completes, **close PowerShell and reopen it** so Windows recognizes the new `node` and `npm` commands.

### Option B: Using Web Browser
1. Open Microsoft Edge or Chrome and visit: **https://nodejs.org**
2. Click the big green button labeled **"Download Node.js (LTS)"**.
3. Open the downloaded `.msi` installer file.
4. Click **Next** -> accept terms -> keep all default settings -> click **Install** -> click **Finish**.
5. Restart your terminal/command prompt.

### Verify Installation:
In PowerShell or Command Prompt, run:
```powershell
node -v
npm -v
```
*(You should see versions like `v20.x` or `v22.x` and `npm 10.x`)*

---

## Step 2: Unzip CodeArena

1. Copy or download `CodeArena-Demo.zip` to a folder of your choice (e.g. `C:\Projects` or your `Desktop`).
2. **Right-click** `CodeArena-Demo.zip` and choose **Extract All...** -> click **Extract**.
3. You will now see the extracted `codearena` folder.

---

## Step 3: Run the Automatic Setup (Do Once)

This step installs frontend and backend packages and initializes the local SQLite database.

### Method 1: Using Mouse (Zero Typing)
- Open the extracted `codearena` folder.
- **Double-click `setup.bat`**.
- A black terminal window will open and automatically:
  1. Install frontend packages.
  2. Install backend packages.
  3. Create the SQLite database and seed 5 DSA challenges.
- When it says `"Setup Complete!"`, press any key to close the window.

### Method 2: Using Terminal (PowerShell / Command Prompt)
Navigate into the folder and run:
```powershell
cd codearena
npm run setup
```

---

## Step 4: Launch CodeArena

### Method 1: Using Mouse
- **Double-click `run.bat`**.

### Method 2: Using Terminal
```powershell
npm start
```

Both the **Express Backend** (`http://localhost:5000`) and the **Vite Frontend** (`http://localhost:5173`) will launch concurrently in a single window.

---

## Step 5: Open in Your Browser

Open your browser and navigate to:
👉 **http://localhost:5173**

You can now:
- Pick any DSA coding challenge (e.g. *Two Sum*, *Valid Palindrome*, *Merge Intervals*).
- Write code in Monaco Editor and click **Run Tests** or **Submit Solution**.
- Watch XP, level up, and streak animations trigger.
- Check live stats on **Leaderboard** and **Admin Metrics**.

---

## How to Stop the Application
To stop both servers anytime:
- Click into the terminal window running `run.bat` (or `npm start`) and press **Ctrl + C**.

