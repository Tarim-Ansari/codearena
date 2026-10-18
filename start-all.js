/**
 * CodeArena Dual Runner
 * Starts both Express Backend (:5000) and Vite Frontend (:5173) in a single terminal.
 * Cross-platform (Windows, macOS, Linux). Zero external dependencies.
 */

import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

console.log('========================================================');
console.log('      ⚔️  CODEARENA DUAL RUNNER (BACKEND + FRONTEND)  ⚔️');
console.log('========================================================\n');

// 1. Start Express Backend Server on port 5000
console.log('[Runner] Starting Express Backend (port 5000)...');
const backend = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PORT: '5000' },
});

backend.on('error', (err) => {
  console.error('[Runner] Failed to start backend:', err.message);
});

// 2. Start Vite Frontend Server on port 5173
console.log('[Runner] Starting Vite Frontend (port 5173)...');
const frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true,
});

frontend.on('error', (err) => {
  console.error('[Runner] Failed to start frontend:', err.message);
});

// 3. Graceful shutdown handler
function shutdown() {
  console.log('\n[Runner] Shutting down CodeArena processes...');
  try {
    if (isWindows) {
      if (backend.pid) spawn('taskkill', ['/pid', backend.pid.toString(), '/f', '/t']);
      if (frontend.pid) spawn('taskkill', ['/pid', frontend.pid.toString(), '/f', '/t']);
    } else {
      backend.kill('SIGTERM');
      frontend.kill('SIGTERM');
    }
  } catch {
    // Ignore errors on exit
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

