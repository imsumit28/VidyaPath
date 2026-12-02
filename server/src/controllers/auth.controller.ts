import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { Request, Response } from 'express';
import { store } from '../store/dataStore.js';
import type { ApiResponse, UserProfile } from '../types/index.js';

const SESSION_COOKIE = 'vidyapath_session';
const SESSION_DAYS = 30;

function sessionToken(req: Request) {
  const raw = req.headers.cookie || '';
  const value = raw.split(';').map((item) => item.trim()).find((item) => item.startsWith(`${SESSION_COOKIE}=`));
  return value ? decodeURIComponent(value.slice(SESSION_COOKIE.length + 1)) : '';
}

function sessionHash(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

function setSessionCookie(res: Response, token: string) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}${secure}`);
}

function publicUser(user: UserProfile): UserProfile {
  return user;
}

function issueSession(user: UserProfile, res: Response) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86400_000).toISOString();
  store.saveSession(sessionHash(token), { userId: user.id, expiresAt });
  setSessionCookie(res, token);
}

export const register = (req: Request, res: Response<ApiResponse<UserProfile>>) => {
  const { username, password, name, classLevel } = req.body || {};
  const cleanUsername = typeof username === 'string' ? username.trim().toLowerCase() : '';
  const cleanName = typeof name === 'string' ? name.trim().slice(0, 80) : '';
  const validClasses = ['8', '9', '10', '11', '12'];

  if (!/^[a-z0-9._-]{3,30}$/.test(cleanUsername)) {
    return res.status(400).json({ success: false, error: 'Username must be 3–30 characters using letters, numbers, dot, dash, or underscore.' });
  }
  if (typeof password !== 'string' || password.length < 10 || password.length > 128) {
    return res.status(400).json({ success: false, error: 'Choose a password with at least 10 characters.' });
  }
  if (!cleanName || !validClasses.includes(String(classLevel))) {
    return res.status(400).json({ success: false, error: 'Name and a valid class are required.' });
  }
  if (store.getCredential(cleanUsername) || store.getUserByUsername(cleanUsername)) {
    return res.status(409).json({ success: false, error: 'That username is already in use.' });
  }

  const now = new Date().toISOString();
  const user: UserProfile = {
    id: `usr_${randomBytes(16).toString('hex')}`,
    name: cleanName,
    username: cleanUsername,
    classLevel: String(classLevel) as UserProfile['classLevel'],
    role: 'student',
    enrolledSubjects: [],
    createdAt: now,
    lastLoginAt: now,
  };
  const salt = randomBytes(16).toString('hex');
  const passwordHash = scryptSync(password, salt, 64).toString('hex');
  store.createUser(user);
  store.saveCredential(cleanUsername, { userId: user.id, salt, passwordHash });
  issueSession(user, res);
  return res.status(201).json({ success: true, message: 'Account created.', data: publicUser(user) });
};

export const login = (req: Request, res: Response<ApiResponse<UserProfile>>) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!username || !password) return res.status(400).json({ success: false, error: 'Username and password are required.' });

  const credential = store.getCredential(username);
  const user = credential ? store.getUser(credential.userId) : undefined;
  if (!credential || !user || password.length > 128) {
    return res.status(401).json({ success: false, error: 'Username or password is incorrect.' });
  }
  const supplied = scryptSync(password, credential.salt, 64);
  const expected = Buffer.from(credential.passwordHash, 'hex');
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return res.status(401).json({ success: false, error: 'Username or password is incorrect.' });
  }

  const updatedUser = store.updateUser(user.id, { lastLoginAt: new Date().toISOString() }) || user;
  issueSession(updatedUser, res);
  return res.json({ success: true, message: 'Login successful.', data: publicUser(updatedUser) });
};

export const getMe = (req: Request, res: Response<ApiResponse<UserProfile>>) => {
  const token = sessionToken(req);
  const session = token ? store.getSession(sessionHash(token)) : undefined;
  const user = session ? store.getUser(session.userId) : undefined;
  if (!user) return res.status(401).json({ success: false, error: 'Sign in to continue.' });
  return res.json({ success: true, data: publicUser(user) });
};

export const logout = (req: Request, res: Response<ApiResponse<null>>) => {
  const token = sessionToken(req);
  if (token) store.deleteSession(sessionHash(token));
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`);
  return res.json({ success: true, message: 'Logged out successfully.', data: null });
};
