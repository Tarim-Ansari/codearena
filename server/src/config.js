import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');

// Load environment variables from server/.env if present
dotenv.config({ path: path.join(serverRoot, '.env') });

const port = parseInt(process.env.PORT || '5000', 10);
const nodeEnv = process.env.NODE_ENV || 'development';

// Resolve database path relative to server root if not absolute
const rawDbPath = process.env.DB_PATH || './data/codearena.db';
const dbPath = path.isAbsolute(rawDbPath)
  ? rawDbPath
  : path.resolve(serverRoot, rawDbPath);

export const config = {
  port: Number.isNaN(port) ? 5000 : port,
  nodeEnv,
  serverRoot,
  dbPath,
};

