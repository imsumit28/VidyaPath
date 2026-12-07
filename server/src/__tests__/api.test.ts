import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import type { IncomingMessage, ServerResponse } from 'node:http';

process.env.NODE_ENV = 'test';

import { createApp } from '../app.ts';

interface DispatchResult {
  status: number;
  body: unknown;
  headers: Record<string, string | string[]>;
}

async function dispatch(
  app: ReturnType<typeof createApp>,
  method: string,
  url: string,
  payload?: unknown,
  cookie?: string,
): Promise<DispatchResult> {
  return new Promise((resolve, reject) => {
    const reqStream = new PassThrough();
    const req = reqStream as unknown as IncomingMessage & {
      method: string;
      url: string;
      headers: Record<string, string>;
      socket: { remoteAddress: string };
    };
    req.method = method;
    req.url = url;
    req.headers = {
      'content-type': 'application/json',
      ...(cookie ? { cookie } : {}),
    };
    req.socket = Object.assign(new PassThrough(), { remoteAddress: '127.0.0.1' });
    if (payload !== undefined) {
      const rawBody = JSON.stringify(payload);
      req.headers['content-length'] = String(Buffer.byteLength(rawBody));
      reqStream.end(rawBody);
    } else {
      reqStream.end();
    }

    const chunks: Buffer[] = [];
    const headers: Record<string, string | string[]> = {};
    const res = new EventEmitter() as unknown as ServerResponse & {
      statusCode: number;
      setHeader: (name: string, val: string | string[]) => unknown;
      getHeader: (name: string) => string | string[] | undefined;
      getHeaders: () => Record<string, string | string[]>;
      removeHeader: (name: string) => void;
      writeHead: (code: number, hdrs?: Record<string, string>) => unknown;
      write: (chunk: unknown) => boolean;
      end: (chunk?: unknown) => unknown;
    };

    res.statusCode = 200;
    res.setHeader = (name, val) => {
      headers[name.toLowerCase()] = val;
      return res;
    };
    res.getHeader = (name) => headers[name.toLowerCase()];
    res.getHeaders = () => ({ ...headers });
    res.removeHeader = (name) => {
      delete headers[name.toLowerCase()];
    };
    res.writeHead = (code, hdrs) => {
      res.statusCode = code;
      if (hdrs) {
        for (const [k, v] of Object.entries(hdrs)) headers[k.toLowerCase()] = v;
      }
      return res;
    };
    res.write = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      return true;
    };
    res.end = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      const raw = Buffer.concat(chunks).toString('utf8');
      let parsed: unknown = raw;
      try {
        parsed = raw ? JSON.parse(raw) : null;
      } catch {
        // non-JSON body
      }
      resolve({ status: res.statusCode, body: parsed, headers });
      return res;
    };

    try {
      (app as unknown as (r: unknown, s: unknown, n: (err?: unknown) => void) => void)(
        req,
        res,
        (err) => {
          if (err) reject(err);
        },
      );
    } catch (err) {
      reject(err);
    }
  });
}

test('GET /api/health returns healthy status', async () => {
  const app = createApp();
  const res = await dispatch(app, 'GET', '/api/health');
  assert.equal(res.status, 200);
  const body = res.body as { success: boolean; status: string };
  assert.equal(body.success, true);
  assert.equal(body.status, 'healthy');
});

test('GET /api/curriculum/classes and /search return expected classes', async () => {
  const app = createApp();
  const res = await dispatch(app, 'GET', '/api/curriculum/classes');
  assert.equal(res.status, 200);
  const body = res.body as { success: boolean; data: Array<{ id: string }> };
  assert.equal(body.data.length, 5);

  const searchRes = await dispatch(app, 'GET', '/api/curriculum/search?q=trigonometry');
  assert.equal(searchRes.status, 200);
  const searchBody = searchRes.body as { success: boolean; data: unknown[] };
  assert.ok(searchBody.data.length >= 1);
});

test('POST /api/progress/sync requires session and persists quiz scores and study plan', async () => {
  const app = createApp();
  const unauthRes = await dispatch(app, 'POST', '/api/progress/sync', { userId: 'anon' });
  assert.equal(unauthRes.status, 401);

  const uniqueUser = `teststudent_${Date.now()}`;
  const regRes = await dispatch(app, 'POST', '/api/auth/register', {
    username: uniqueUser,
    password: 'StrongTestPassword123',
    name: 'Test Student',
    classLevel: '10',
  });
  assert.equal(regRes.status, 201);
  const regBody = regRes.body as { success: boolean; data: { id: string } };
  const rawSetCookie = regRes.headers['set-cookie'];
  const cookieHeader = Array.isArray(rawSetCookie)
    ? rawSetCookie.map((c) => c.split(';')[0]).join('; ')
    : String(rawSetCookie || '').split(';')[0];
  assert.ok(cookieHeader.includes('vidyapath_session='));

  const payload = {
    userId: regBody.data.id,
    completedTopics: ['top-10-math-1-1'],
    activeClass: '10',
    quizScores: {
      'paper-quiz-10-mathematics-pyq-2024': {
        score: 7,
        total: 8,
        percentage: 88,
        date: new Date().toISOString(),
      },
    },
    studyPlan: {
      examDate: '2026-12-20',
      dailyMinutes: 90,
      weakSubjects: ['mathematics'],
      weakTopicsNote: 'Trigonometry',
    },
    recentlyViewed: [],
    updatedAt: new Date().toISOString(),
  };

  const syncRes = await dispatch(app, 'POST', '/api/progress/sync', payload, cookieHeader);
  assert.equal(syncRes.status, 200);

  const getRes = await dispatch(app, 'GET', `/api/progress/${regBody.data.id}`, undefined, cookieHeader);
  assert.equal(getRes.status, 200);
  const getBody = getRes.body as {
    success: boolean;
    data: {
      completedTopics: string[];
      quizScores: Record<string, { percentage: number }>;
      studyPlan?: { weakSubjects?: string[] };
    };
  };
  assert.deepEqual(getBody.data.completedTopics, ['top-10-math-1-1']);
  assert.equal(getBody.data.quizScores['paper-quiz-10-mathematics-pyq-2024'].percentage, 88);
  assert.deepEqual(getBody.data.studyPlan?.weakSubjects, ['mathematics']);
});

test('progress, learningMode, checkedObjectives, and topic notes persist across separate device logins', async () => {
  const app = createApp();
  const username = `crossdev_${Date.now()}`;
  const password = 'StrongCrossDevicePassword123';

  // Device A: Register & sync progress + personal note
  const regRes = await dispatch(app, 'POST', '/api/auth/register', {
    username,
    password,
    name: 'Device Switch Student',
    classLevel: '10',
  });
  assert.equal(regRes.status, 201);
  const regBody = regRes.body as { data: { id: string } };
  const userId = regBody.data.id;
  const deviceACookie = (Array.isArray(regRes.headers['set-cookie'])
    ? regRes.headers['set-cookie'][0]
    : String(regRes.headers['set-cookie'] || '')
  ).split(';')[0];

  const syncRes = await dispatch(
    app,
    'POST',
    '/api/progress/sync',
    {
      userId,
      completedTopics: ['top-10-math-1-1', 'top-10-sci-1-1'],
      activeClass: '10',
      quizScores: {
        'quiz-10-math-real-numbers': {
          score: 9,
          total: 10,
          percentage: 90,
          date: new Date().toISOString(),
        },
      },
      learningMode: 'text',
      checkedObjectives: { 'top-10-math-1-1': { 0: true, 1: true } },
      updatedAt: new Date().toISOString(),
    },
    deviceACookie,
  );
  assert.equal(syncRes.status, 200);

  const saveNoteRes = await dispatch(
    app,
    'POST',
    `/api/notes/${userId}/top-10-math-1-1`,
    { content: 'Remember Euclid lemma for prime divisibility' },
    deviceACookie,
  );
  assert.equal(saveNoteRes.status, 200);

  // Device B: Fresh login with no prior cookies or local cache
  const loginRes = await dispatch(app, 'POST', '/api/auth/login', { username, password });
  assert.equal(loginRes.status, 200);
  const deviceBCookie = (Array.isArray(loginRes.headers['set-cookie'])
    ? loginRes.headers['set-cookie'][0]
    : String(loginRes.headers['set-cookie'] || '')
  ).split(';')[0];

  const getProgB = await dispatch(app, 'GET', `/api/progress/${userId}`, undefined, deviceBCookie);
  assert.equal(getProgB.status, 200);
  const progB = (getProgB.body as {
    data: {
      completedTopics: string[];
      learningMode?: string;
      checkedObjectives?: Record<string, Record<number, boolean>>;
      quizScores: Record<string, { percentage: number }>;
    };
  }).data;
  assert.deepEqual(progB.completedTopics, ['top-10-math-1-1', 'top-10-sci-1-1']);
  assert.equal(progB.learningMode, 'text');
  assert.equal(progB.checkedObjectives?.['top-10-math-1-1']?.[1], true);
  assert.equal(progB.quizScores['quiz-10-math-real-numbers'].percentage, 90);

  const getNoteB = await dispatch(
    app,
    'GET',
    `/api/notes/${userId}/top-10-math-1-1`,
    undefined,
    deviceBCookie,
  );
  assert.equal(getNoteB.status, 200);
  const noteB = (getNoteB.body as { data: { content: string } }).data;
  assert.equal(noteB.content, 'Remember Euclid lemma for prime divisibility');
});

test('unhandled /api route returns 404 JSON error', async () => {
  const app = createApp();
  const res = await dispatch(app, 'GET', '/api/does-not-exist');
  assert.equal(res.status, 404);
  const body = res.body as { success: boolean };
  assert.equal(body.success, false);
});
