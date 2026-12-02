import { createHash } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { store } from '../store/dataStore.js';

export interface SessionRequest extends Request {
  authUserId?: string;
}

export function requireSession(req: SessionRequest, res: Response, next: NextFunction) {
  const cookie = req.headers.cookie || '';
  const value = cookie.split(';').map((item) => item.trim()).find((item) => item.startsWith('vidyapath_session='));
  const token = value ? decodeURIComponent(value.slice('vidyapath_session='.length)) : '';
  const tokenHash = token ? createHash('sha256').update(token).digest('hex') : '';
  const session = tokenHash ? store.getSession(tokenHash) : undefined;
  if (!session || !store.getUser(session.userId)) {
    return res.status(401).json({ success: false, error: 'Sign in to access saved student data.' });
  }
  if (req.params.userId && req.params.userId !== session.userId) {
    return res.status(403).json({ success: false, error: 'You cannot access another student’s data.' });
  }
  req.authUserId = session.userId;
  return next();
}
