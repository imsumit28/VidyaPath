import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { store } from './store/dataStore.js';

// Load the server-local environment file explicitly so startup does not depend
// on the directory from which npm was invoked. Keep non-empty deployment env
// variables authoritative, but fall back when a parent process exports blanks.
const serverEnv = dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
if (!process.env.DEEPSEEK_API_KEY?.trim() && serverEnv.parsed?.DEEPSEEK_API_KEY?.trim()) {
  process.env.DEEPSEEK_API_KEY = serverEnv.parsed.DEEPSEEK_API_KEY;
}
if (!process.env.DATABASE_URL?.trim() && serverEnv.parsed?.DATABASE_URL?.trim()) {
  process.env.DATABASE_URL = serverEnv.parsed.DATABASE_URL;
}

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;

async function startServer() {
  try {
    await store.initDatabase();
  } catch (err) {
    console.warn('[DataStore] Failed to connect to Neon PostgreSQL; falling back to local store.json:', err);
  }

  const app = createApp();
  const server = app.listen(PORT, () => {
    console.log(`
  ======================================================
  🎓  VidyaPath Unified Backend Server
  ======================================================
  • Port:        ${PORT}
  • URL:         http://localhost:${PORT}
  • Health Check: http://localhost:${PORT}/api/health
  • Environment: ${process.env.NODE_ENV || 'development'}
  • Database:    ${store.getStorageBackend() === 'postgres' ? 'Neon PostgreSQL (connected)' : 'Local JSON store.json'}
  • DeepSeek tutor: ${process.env.DEEPSEEK_API_KEY?.trim() ? 'configured' : 'not configured'}
  ======================================================
  `);
  });

  // Graceful shutdown
  const handleShutdown = (signal: string) => {
    console.log(`\n[Server] Received ${signal}. Closing HTTP server gracefully...`);
    server.close(async () => {
      await store.closeDatabase();
      console.log('[Server] HTTP server and database pool closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => handleShutdown('SIGTERM'));
  process.on('SIGINT', () => handleShutdown('SIGINT'));
}

void startServer();
