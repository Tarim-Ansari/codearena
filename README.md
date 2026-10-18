# CodeArena

CodeArena is a gamified smart coding kiosk designed to encourage programming practice and student engagement through competitive coding challenges.

## Project Goal

The system provides students with a physical coding-kiosk experience where they can:

- Select coding challenges
- Solve programming problems
- Submit solutions
- Receive automated evaluation
- Earn XP and achievements
- Compete on leaderboards
- Track their programming progress

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Lucide React
- Monaco Editor

### Backend
- Node.js
- Express

### Database
- SQLite (better-sqlite3)

## Backend Setup & Commands

The Express + SQLite backend foundation is located in the `server/` directory.

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default port is `5000` and database path is `./data/codearena.db`.

### 3. Run Migrations
```bash
npm run migrate
```
Applies all pending migrations from `src/db/migrations/` inside atomic transactions.

### 4. Start Backend Server
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

### 5. Health Check Endpoint
Verify backend and SQLite connectivity at:
```
GET http://localhost:5000/api/health
```
Example JSON response:
```json
{
  "status": "ok",
  "timestamp": "2026-10-17T10:02:49.586Z",
  "service": "codearena-backend",
  "database": {
    "connected": true,
    "foreignKeys": true,
    "journalMode": "wal"
  }
}
```

### 6. Seed Database
Populate the 5 catalog questions, testcases, and demo student:
```bash
npm run seed
```
*Note: Seeding is idempotent and safe to run repeatedly; it updates questions and preserves existing student data.*

### 7. Core REST API Endpoints
- `GET /api/health`: System and SQLite connectivity health.
- `GET /api/questions`: List questions (supports optional `?difficulty=EASY|MEDIUM|HARD`).
- `GET /api/questions/:id`: Detailed question specification and sample test cases (never exposes hidden test cases).
- `GET /api/students/:id`: Read-only student profile lookup (e.g. `STU-2026-042`).
- `GET /api/students/:id/stats`: Gamified profile, achievements, XP, streak, rank, accuracy, and recent submissions.
- `GET /api/leaderboard?period=DAILY|WEEKLY|ALL_TIME`: Ranked leaderboard computed from SQLite.
- `GET /api/admin/metrics`: Platform telemetry, submission volume chart, top problems, and operational status.
- `GET /api/submissions?studentId=...&questionId=...`: Real-time submission history.
- `POST /api/submissions`: Executes code in `RUN` or `SUBMIT` mode (with anti-farming XP logic and provider dispatch).

### 8. Execution Modes (Demo vs Judge0)
CodeArena features a provider-neutral code execution architecture:
- **Default (`EXECUTION_MODE=demo`)**: Safe, deterministic local simulation requiring zero Docker containers or cloud services. Evaluates solution logic and testcases with realistic runtimes and sets `isSimulated: true`.
- **Judge0 Adapter (`EXECUTION_MODE=judge0`)**: Ready for remote or containerized Judge0 execution without frontend code modifications.

### 9. Gamification & Anti-Farming Policy
- First accepted submission for a problem awards its full XP (e.g., Two Sum: +50 / +100 XP), marks `is_solved = 1`, and increments `students.total_xp`.
- Repeat submissions for already solved problems award 0 additional XP, preventing farming while logging attempts and runtime improvements.

### 10. The 5 Arcade Screen Experiences
1. **1. Kiosk / Home (`/`)**: Wooden CodeArena sign, crossed swords, "Welcome, Champion!" quest card, burning torches, glowing "TAP TO START" button, today's champion card (`CodeMaster_09`), and streak card.
2. **2. Student Dashboard (`/dashboard`)**: Full status bar (`❤️❤️❤️❤️❤️`, `Lvl. 12  XP: 2450/3000`, `💎 128`), `DevNinja` profile, streak (`🔥 12 DAYS`), solved (`⚔️ 87`), accuracy (`🎯 92%`), global rank (`👑 #24`), array adventure progress, 7-day XP chart, and achievements.
3. **3. Coding Arena (`/coding`, `/coding/:questionId`)**: Split-panel coding interface with problem description, Monaco code editor, chunky `RUN`, `SUBMIT`, and `RESET` arcade buttons, and console checklist with glowing treasure chest reward.
4. **4. Leaderboard (`/leaderboard`)**: Filter tabs (`DAILY`, `WEEKLY`, `ALL TIME`), ranked players table with active student `DevNinja` highlighted in gold/green.
5. **5. Admin Dashboard (`/admin`)**: Total users (1,248), active today (342), total problems (156), submissions (8,328), submission activity chart, top problems, and system health status.

## Running the Application (Frontend + Backend)

1. **Start Express Backend**:
   ```bash
   cd server
   npm start
   ```
   Backend listens on `http://localhost:5000`.

2. **Start Frontend (in a separate terminal)**:
   ```bash
   npm run dev
   ```
   Vite frontend runs on `http://localhost:5173` and automatically proxies `/api/*` requests to port `5000`.

3. **Run Test Suites**:
   - Backend unit & integration suite: `cd server && npm test` (37 tests passing)
   - Coding Engine harness verification: `node test-m2-engine.js` (82 checks passing)
   - Linter: `npm run lint` (0 errors, 0 warnings)
   - Production bundle build: `npm run build` (Clean Vite bundle)