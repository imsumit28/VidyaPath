import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CLIENT_DIST_DIR = path.resolve(__dirname, '../../../client/dist');

export const createApp = () => {
  const app = express();
  app.set('trust proxy', 1);

  // Basic CORS configuration for local client and preview origins
  app.use(
    cors({
      origin: true,
      credentials: true,
    })
  );

  // Parse JSON and urlencoded request bodies
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true, limit: '5mb' }));

  // Request logger in non-test mode
  if (process.env.NODE_ENV !== 'test') {
    app.use((req, _res, next) => {
      const timestamp = new Date().toLocaleTimeString();
      console.log(`[${timestamp}] ${req.method} ${req.url}`);
      next();
    });
  }

  // Mount API router
  app.use('/api', apiRouter);

  // Catch-all 404 for unhandled API endpoints
  app.use('/api', (req, res) => {
    res.status(404).json({
      success: false,
      error: `API route not found: ${req.method} ${req.originalUrl}`,
    });
  });

  // Serve built client bundle in production when available
  const clientIndexHtml = path.join(CLIENT_DIST_DIR, 'index.html');
  if (fs.existsSync(clientIndexHtml)) {
    app.use(express.static(CLIENT_DIST_DIR));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(clientIndexHtml);
    });
  }

  // Centralized error handler
  app.use(errorHandler);

  return app;
};
