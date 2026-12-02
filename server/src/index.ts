import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

// Load the server-local environment file explicitly so startup does not depend
// on the directory from which npm was invoked. Keep non-empty deployment env
// variables authoritative, but fall back when a parent process exports blanks.
const serverEnv = dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
if (!process.env.DEEPSEEK_API_KEY?.trim() && serverEnv.parsed?.DEEPSEEK_API_KEY?.trim()) {
  process.env.DEEPSEEK_API_KEY = serverEnv.parsed.DEEPSEEK_API_KEY;
}

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;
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
  • DeepSeek tutor: ${process.env.DEEPSEEK_API_KEY?.trim() ? 'configured' : 'not configured'}
  ======================================================
  `);
});

// Graceful shutdown
const handleShutdown = (signal: string) => {
  console.log(`\n[Server] Received ${signal}. Closing HTTP server gracefully...`);
  server.close(() => {
    console.log('[Server] HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));
