# CodeArena - System Requirements & Dependencies

This document details the environment prerequisites, runtime dependencies, and system setup needed to run CodeArena on any machine.

---

## 1. Environment & Runtime Prerequisites

| Component | Minimum Version | Recommended | Notes |
| :--- | :--- | :--- | :--- |
| **Operating System** | Windows 10/11, macOS 11+, or Linux (Ubuntu 20.04+) | Any modern 64-bit OS | Fully cross-platform |
| **Node.js** | `v18.0.0` or higher | `v20.x` or `v22.x` (LTS) | Free download from [nodejs.org](https://nodejs.org) |
| **npm** | `v9.0.0` or higher | `v10.x` | Automatically included with Node.js |
| **Web Browser** | Any modern browser | Google Chrome, Edge, Firefox, or Safari | Supports Monaco Editor & CSS Grid |
| **Database Server** | **None** | SQLite (`better-sqlite3`) | Embedded file database; no external SQL server required |
| **Docker** | **Not Required** for Demo | Only needed if switching to Judge0 container | Built-in deterministic demo executor runs out of the box |

---

## 2. Port Requirements

Ensure the following local TCP ports are free before starting:

- **Port `5000`**: Express REST API backend (`http://localhost:5000`)
- **Port `5173`**: Vite React development server (`http://localhost:5173`)

*(Vite is configured to automatically proxy all `/api/*` network requests to `http://localhost:5000`)*

---

## 3. Dependency Manifests

### Frontend Dependencies (`package.json`)
- `react` (`^19.2.8`): UI component rendering
- `react-dom` (`^19.2.8`): DOM bindings
- `react-router-dom` (`^7.18.2`): Client-side routing between all 5 arcade screens
- `@monaco-editor/react` (`^4.7.0`): VS Code browser coding editor
- `lucide-react` (`^1.31.0`): Icon set
- `tailwindcss` / `@tailwindcss/vite` (`^4.3.3`): Utility CSS support
- `vite` (`^8.2.0`): Frontend bundler and dev server

### Backend Dependencies (`server/package.json`)
- `express` (`^4.21.2`): HTTP REST API server
- `better-sqlite3` (`^13.0.3`): High-performance, synchronous SQLite driver in WAL mode
- `dotenv` (`^16.4.7`): Environment configuration loader

---

## 4. Quick Verification Commands

On the target machine, after running setup, you can verify installation health with:

```bash
# 1. Run backend unit & integration tests (37 tests)
cd server && npm test

# 2. Run coding engine verification suite (82 checks)
cd .. && node test-m2-engine.js

# 3. Verify code style & types
npm run lint

# 4. Verify production bundle build
npm run build
```

