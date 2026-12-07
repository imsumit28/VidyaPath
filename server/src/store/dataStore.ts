import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Pool } from 'pg';
import type {
  ClassId,
  UserProfile,
  UserProgressData,
  StudyNoteRecord,
  FeedbackSubmissionRecord,
} from '../types/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

export interface StoreSchema {
  users: Record<string, UserProfile>;
  progress: Record<string, UserProgressData>;
  notes: Record<string, StudyNoteRecord>; // key: `${userId}_${topicId}`
  feedbacks: FeedbackSubmissionRecord[];
  credentials: Record<string, { userId: string; salt: string; passwordHash: string }>;
  sessions: Record<string, { userId: string; expiresAt: string }>;
  tutorUsage: { day: string; total: number; clients: Record<string, number> };
}

// Initial seed data
const initialData: StoreSchema = {
  users: {
    'demo-student-1': {
      id: 'demo-student-1',
      name: 'Aarav Sharma',
      username: 'aarav.sharma',
      classLevel: '10',
      role: 'student',
      enrolledSubjects: ['mathematics', 'science', 'social_science', 'english'],
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    },
    'supervisor-demo': {
      id: 'supervisor-demo',
      name: 'Academic Supervisor (Demo)',
      username: 'supervisor',
      classLevel: '10',
      role: 'reviewer',
      enrolledSubjects: ['mathematics', 'science', 'social_science', 'english'],
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    },
  },
  progress: {
    'demo-student-1': {
      userId: 'demo-student-1',
      completedTopics: [],
      activeClass: '10',
      activeSubject: 'mathematics',
      quizScores: {},
      updatedAt: new Date().toISOString(),
    },
    'supervisor-demo': {
      userId: 'supervisor-demo',
      completedTopics: [],
      activeClass: '10',
      activeSubject: 'mathematics',
      quizScores: {},
      updatedAt: new Date().toISOString(),
    },
  },
  notes: {},
  feedbacks: [
    {
      id: 'fb-seed-1',
      name: 'Pooja Verma (TGT Science)',
      userType: 'Teacher',
      classLevel: 'Class 10',
      difficulty: 'Appropriate for NCERT Board Standards',
      suggestions: 'The sequential roadmap and clean Alakh Pandey video integration remove YouTube distraction effectively.',
      submittedAt: new Date().toISOString(),
    },
  ],
  credentials: {},
  sessions: {},
  tutorUsage: { day: new Date().toISOString().slice(0, 10), total: 0, clients: {} },
};

class DataStore {
  private data: StoreSchema;
  private pool: Pool | null = null;
  private storageMode: 'json' | 'postgres' = 'json';
  private writeQueue: Promise<void> = Promise.resolve();

  constructor() {
    this.data = this.load();
  }

  getStorageBackend(): 'json' | 'postgres' {
    return this.storageMode;
  }

  /**
   * Connects to Neon PostgreSQL when DATABASE_URL is configured (skipped in test mode),
   * ensures required tables exist, and hydrates the in-memory store.
   * Falls back to server/data/store.json when DATABASE_URL is unset.
   */
  async initDatabase(connectionString = process.env.DATABASE_URL?.trim()): Promise<'json' | 'postgres'> {
    if (!connectionString || process.env.NODE_ENV === 'test') {
      this.storageMode = 'json';
      return this.storageMode;
    }

    const pool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 15_000,
    });

    await pool.query('SELECT 1');
    await this.ensurePostgresSchema(pool);
    this.pool = pool;
    this.storageMode = 'postgres';
    await this.hydrateFromPostgres(pool);
    return this.storageMode;
  }

  private async ensurePostgresSchema(pool: Pool): Promise<void> {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS vp_users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        username TEXT NOT NULL UNIQUE,
        class_level TEXT NOT NULL,
        role TEXT NOT NULL,
        enrolled_subjects JSONB NOT NULL DEFAULT '[]'::jsonb,
        created_at TEXT NOT NULL,
        last_login_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_credentials (
        username TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        salt TEXT NOT NULL,
        password_hash TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_sessions (
        token_hash TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        expires_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_progress (
        user_id TEXT PRIMARY KEY,
        payload JSONB NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_notes (
        note_key TEXT PRIMARY KEY,
        id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        content TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_feedbacks (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        user_type TEXT NOT NULL,
        class_level TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        suggestions TEXT NOT NULL,
        submitted_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vp_meta (
        meta_key TEXT PRIMARY KEY,
        value JSONB NOT NULL
      );
    `);
  }

  private async hydrateFromPostgres(pool: Pool): Promise<void> {
    const [usersRes, credsRes, sessionsRes, progressRes, notesRes, feedbackRes, metaRes] = await Promise.all([
      pool.query('SELECT id, name, username, class_level, role, enrolled_subjects, created_at, last_login_at FROM vp_users'),
      pool.query('SELECT username, user_id, salt, password_hash FROM vp_credentials'),
      pool.query('SELECT token_hash, user_id, expires_at FROM vp_sessions'),
      pool.query('SELECT user_id, payload FROM vp_progress'),
      pool.query('SELECT note_key, id, user_id, topic_id, content, updated_at FROM vp_notes'),
      pool.query('SELECT id, name, user_type, class_level, difficulty, suggestions, submitted_at FROM vp_feedbacks ORDER BY submitted_at DESC'),
      pool.query("SELECT meta_key, value FROM vp_meta WHERE meta_key = 'tutorUsage'"),
    ]);

    if (usersRes.rowCount === 0 && feedbackRes.rowCount === 0) {
      this.data = JSON.parse(JSON.stringify(initialData)) as StoreSchema;
      for (const user of Object.values(this.data.users)) {
        await this.upsertUserPg(pool, user);
      }
      for (const prog of Object.values(this.data.progress)) {
        await this.upsertProgressPg(pool, prog);
      }
      for (const fb of this.data.feedbacks) {
        await this.insertFeedbackPg(pool, fb);
      }
      await this.upsertTutorUsagePg(pool, this.data.tutorUsage);
      return;
    }

    const hydrated: StoreSchema = {
      users: {},
      progress: {},
      notes: {},
      feedbacks: [],
      credentials: {},
      sessions: {},
      tutorUsage: { day: new Date().toISOString().slice(0, 10), total: 0, clients: {} },
    };

    for (const row of usersRes.rows) {
      hydrated.users[row.id] = {
        id: String(row.id),
        name: String(row.name),
        username: String(row.username),
        classLevel: String(row.class_level) as ClassId,
        role: row.role as UserProfile['role'],
        enrolledSubjects: Array.isArray(row.enrolled_subjects) ? row.enrolled_subjects : [],
        createdAt: String(row.created_at),
        lastLoginAt: String(row.last_login_at),
      };
    }

    for (const row of credsRes.rows) {
      hydrated.credentials[String(row.username)] = {
        userId: String(row.user_id),
        salt: String(row.salt),
        passwordHash: String(row.password_hash),
      };
    }

    const nowMs = Date.now();
    const expiredHashes: string[] = [];
    for (const row of sessionsRes.rows) {
      const expiresAt = String(row.expires_at);
      if (Date.parse(expiresAt) <= nowMs) {
        expiredHashes.push(String(row.token_hash));
      } else {
        hydrated.sessions[String(row.token_hash)] = {
          userId: String(row.user_id),
          expiresAt,
        };
      }
    }
    if (expiredHashes.length > 0) {
      await pool.query('DELETE FROM vp_sessions WHERE token_hash = ANY($1::text[])', [expiredHashes]);
    }

    for (const row of progressRes.rows) {
      hydrated.progress[String(row.user_id)] = row.payload as UserProgressData;
    }

    for (const row of notesRes.rows) {
      hydrated.notes[String(row.note_key)] = {
        id: String(row.id),
        userId: String(row.user_id),
        topicId: String(row.topic_id),
        content: String(row.content),
        updatedAt: String(row.updated_at),
      };
    }

    hydrated.feedbacks = feedbackRes.rows.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      userType: row.user_type as FeedbackSubmissionRecord['userType'],
      classLevel: String(row.class_level),
      difficulty: String(row.difficulty),
      suggestions: String(row.suggestions),
      submittedAt: String(row.submitted_at),
    }));

    if (metaRes.rows[0]?.value) {
      hydrated.tutorUsage = metaRes.rows[0].value as StoreSchema['tutorUsage'];
    }

    this.data = hydrated;
  }

  private queuePgWrite(task: (pool: Pool) => Promise<void>): void {
    const activePool = this.pool;
    if (!activePool || this.storageMode !== 'postgres') return;
    this.writeQueue = this.writeQueue
      .then(() => task(activePool))
      .catch((err) => {
        console.warn('[DataStore] Failed to persist write to Postgres:', err);
      });
  }

  async flushPendingWrites(): Promise<void> {
    await this.writeQueue;
  }

  async closeDatabase(): Promise<void> {
    await this.flushPendingWrites();
    if (this.pool) {
      await this.pool.end();
      this.pool = null;
    }
  }

  private async upsertUserPg(pool: Pool, user: UserProfile): Promise<void> {
    await pool.query(
      `INSERT INTO vp_users (id, name, username, class_level, role, enrolled_subjects, created_at, last_login_at)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         username = EXCLUDED.username,
         class_level = EXCLUDED.class_level,
         role = EXCLUDED.role,
         enrolled_subjects = EXCLUDED.enrolled_subjects,
         last_login_at = EXCLUDED.last_login_at`,
      [
        user.id,
        user.name,
        user.username,
        user.classLevel,
        user.role,
        JSON.stringify(user.enrolledSubjects || []),
        user.createdAt,
        user.lastLoginAt,
      ],
    );
  }

  private async upsertProgressPg(pool: Pool, progress: UserProgressData): Promise<void> {
    await pool.query(
      `INSERT INTO vp_progress (user_id, payload, updated_at)
       VALUES ($1, $2::jsonb, $3)
       ON CONFLICT (user_id) DO UPDATE SET
         payload = EXCLUDED.payload,
         updated_at = EXCLUDED.updated_at`,
      [progress.userId, JSON.stringify(progress), progress.updatedAt],
    );
  }

  private async insertFeedbackPg(pool: Pool, record: FeedbackSubmissionRecord): Promise<void> {
    await pool.query(
      `INSERT INTO vp_feedbacks (id, name, user_type, class_level, difficulty, suggestions, submitted_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO NOTHING`,
      [
        record.id,
        record.name,
        record.userType,
        record.classLevel,
        record.difficulty,
        record.suggestions,
        record.submittedAt,
      ],
    );
  }

  private async upsertTutorUsagePg(pool: Pool, usage: StoreSchema['tutorUsage']): Promise<void> {
    await pool.query(
      `INSERT INTO vp_meta (meta_key, value)
       VALUES ('tutorUsage', $1::jsonb)
       ON CONFLICT (meta_key) DO UPDATE SET value = EXCLUDED.value`,
      [JSON.stringify(usage)],
    );
  }

  private load(): StoreSchema {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(STORE_FILE)) {
        const raw = fs.readFileSync(STORE_FILE, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<StoreSchema>;
        return {
          ...initialData,
          ...parsed,
          credentials: parsed.credentials || {},
          sessions: parsed.sessions || {},
          tutorUsage: parsed.tutorUsage || { day: new Date().toISOString().slice(0, 10), total: 0, clients: {} },
        };
      }
    } catch (err) {
      console.warn('[DataStore] Failed to load store from disk, using in-memory seed.', err);
    }
    return JSON.parse(JSON.stringify(initialData));
  }

  private persist() {
    if (this.storageMode === 'postgres') return;
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(STORE_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[DataStore] Failed to persist data to disk:', err);
    }
  }

  // User operations
  getUser(id: string): UserProfile | undefined {
    return this.data.users[id];
  }

  getUserByUsername(username: string): UserProfile | undefined {
    return Object.values(this.data.users).find((u) => u.username.toLowerCase() === username.toLowerCase());
  }

  getCredential(username: string) {
    return this.data.credentials[username.toLowerCase()];
  }

  saveCredential(username: string, credential: StoreSchema['credentials'][string]) {
    const key = username.toLowerCase();
    this.data.credentials[key] = credential;
    this.persist();
    this.queuePgWrite(async (pool) => {
      await pool.query(
        `INSERT INTO vp_credentials (username, user_id, salt, password_hash)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (username) DO UPDATE SET
           user_id = EXCLUDED.user_id,
           salt = EXCLUDED.salt,
           password_hash = EXCLUDED.password_hash`,
        [key, credential.userId, credential.salt, credential.passwordHash],
      );
    });
  }

  saveSession(tokenHash: string, session: StoreSchema['sessions'][string]) {
    this.data.sessions[tokenHash] = session;
    this.persist();
    this.queuePgWrite(async (pool) => {
      await pool.query(
        `INSERT INTO vp_sessions (token_hash, user_id, expires_at)
         VALUES ($1, $2, $3)
         ON CONFLICT (token_hash) DO UPDATE SET
           user_id = EXCLUDED.user_id,
           expires_at = EXCLUDED.expires_at`,
        [tokenHash, session.userId, session.expiresAt],
      );
    });
  }

  getSession(tokenHash: string) {
    const session = this.data.sessions[tokenHash];
    if (session && Date.parse(session.expiresAt) <= Date.now()) {
      delete this.data.sessions[tokenHash];
      this.persist();
      this.queuePgWrite(async (pool) => {
        await pool.query('DELETE FROM vp_sessions WHERE token_hash = $1', [tokenHash]);
      });
      return undefined;
    }
    return session;
  }

  deleteSession(tokenHash: string) {
    delete this.data.sessions[tokenHash];
    this.persist();
    this.queuePgWrite(async (pool) => {
      await pool.query('DELETE FROM vp_sessions WHERE token_hash = $1', [tokenHash]);
    });
  }

  reserveTutorUsage(clientHash: string, clientDailyLimit: number, globalDailyLimit: number): { allowed: boolean; reason?: string; remaining: number } {
    const today = new Date().toISOString().slice(0, 10);
    if (this.data.tutorUsage.day !== today) this.data.tutorUsage = { day: today, total: 0, clients: {} };
    const clientCount = this.data.tutorUsage.clients[clientHash] || 0;
    if (this.data.tutorUsage.total >= globalDailyLimit) {
      return { allowed: false, reason: 'The study tutor has reached today’s total usage limit. Please try again tomorrow.', remaining: 0 };
    }
    if (clientCount >= clientDailyLimit) {
      return { allowed: false, reason: 'You have reached your daily tutor limit. Please try again tomorrow.', remaining: 0 };
    }
    this.data.tutorUsage.total += 1;
    this.data.tutorUsage.clients[clientHash] = clientCount + 1;
    const usageSnapshot: StoreSchema['tutorUsage'] = {
      day: this.data.tutorUsage.day,
      total: this.data.tutorUsage.total,
      clients: { ...this.data.tutorUsage.clients },
    };
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertTutorUsagePg(pool, usageSnapshot);
    });
    return { allowed: true, remaining: clientDailyLimit - clientCount - 1 };
  }

  createUser(user: UserProfile): UserProfile {
    this.data.users[user.id] = user;
    let createdProgress: UserProgressData | undefined;
    if (!this.data.progress[user.id]) {
      createdProgress = {
        userId: user.id,
        completedTopics: [],
        activeClass: user.classLevel,
        quizScores: {},
        updatedAt: new Date().toISOString(),
      };
      this.data.progress[user.id] = createdProgress;
    }
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertUserPg(pool, user);
      if (createdProgress) await this.upsertProgressPg(pool, createdProgress);
    });
    return user;
  }

  updateUser(id: string, updates: Partial<UserProfile>): UserProfile | undefined {
    const existing = this.data.users[id];
    if (!existing) return undefined;
    const updated = { ...existing, ...updates };
    this.data.users[id] = updated;
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertUserPg(pool, updated);
    });
    return updated;
  }

  // Progress operations
  getProgress(userId: string): UserProgressData {
    if (!this.data.progress[userId]) {
      const user = this.data.users[userId];
      const created: UserProgressData = {
        userId,
        completedTopics: [],
        activeClass: user?.classLevel || '10',
        quizScores: {},
        updatedAt: new Date().toISOString(),
      };
      this.data.progress[userId] = created;
      this.persist();
      this.queuePgWrite(async (pool) => {
        await this.upsertProgressPg(pool, created);
      });
    }
    return this.data.progress[userId];
  }

  saveProgress(progress: UserProgressData): UserProgressData {
    const updated: UserProgressData = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    this.data.progress[progress.userId] = updated;
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertProgressPg(pool, updated);
    });
    return updated;
  }

  toggleTopicCompletion(userId: string, topicId: string): { completed: boolean; completedTopics: string[] } {
    const p = this.getProgress(userId);
    const index = p.completedTopics.indexOf(topicId);
    let completed = false;

    if (index > -1) {
      p.completedTopics.splice(index, 1);
      completed = false;
    } else {
      p.completedTopics.push(topicId);
      completed = true;
    }
    p.updatedAt = new Date().toISOString();
    const snapshot = { ...p, completedTopics: [...p.completedTopics] };
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertProgressPg(pool, snapshot);
    });
    return { completed, completedTopics: p.completedTopics };
  }

  saveQuizScore(
    userId: string,
    chapterId: string,
    score: number,
    total: number
  ): { score: number; total: number; percentage: number } {
    const p = this.getProgress(userId);
    const percentage = Math.round((score / total) * 100);
    p.quizScores[chapterId] = {
      score,
      total,
      percentage,
      date: new Date().toISOString(),
    };
    p.updatedAt = new Date().toISOString();
    const snapshot = { ...p, quizScores: { ...p.quizScores } };
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.upsertProgressPg(pool, snapshot);
    });
    return { score, total, percentage };
  }

  // Notes operations
  getNote(userId: string, topicId: string): StudyNoteRecord | undefined {
    return this.data.notes[`${userId}_${topicId}`];
  }

  saveNote(userId: string, topicId: string, content: string): StudyNoteRecord {
    const key = `${userId}_${topicId}`;
    const record: StudyNoteRecord = {
      id: this.data.notes[key]?.id || `note_${Date.now()}`,
      userId,
      topicId,
      content,
      updatedAt: new Date().toISOString(),
    };
    this.data.notes[key] = record;
    this.persist();
    this.queuePgWrite(async (pool) => {
      await pool.query(
        `INSERT INTO vp_notes (note_key, id, user_id, topic_id, content, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (note_key) DO UPDATE SET
           content = EXCLUDED.content,
           updated_at = EXCLUDED.updated_at`,
        [key, record.id, record.userId, record.topicId, record.content, record.updatedAt],
      );
    });
    return record;
  }

  deleteNote(userId: string, topicId: string): boolean {
    const key = `${userId}_${topicId}`;
    if (this.data.notes[key]) {
      delete this.data.notes[key];
      this.persist();
      this.queuePgWrite(async (pool) => {
        await pool.query('DELETE FROM vp_notes WHERE note_key = $1', [key]);
      });
      return true;
    }
    return false;
  }

  // Feedback operations
  addFeedback(feedback: Omit<FeedbackSubmissionRecord, 'id' | 'submittedAt'>): FeedbackSubmissionRecord {
    const record: FeedbackSubmissionRecord = {
      id: `fb_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      ...feedback,
      submittedAt: new Date().toISOString(),
    };
    this.data.feedbacks.unshift(record);
    this.persist();
    this.queuePgWrite(async (pool) => {
      await this.insertFeedbackPg(pool, record);
    });
    return record;
  }

  getFeedbacks(): FeedbackSubmissionRecord[] {
    return this.data.feedbacks;
  }

  // Fresh Postgres-aware operations so multi-device logins and multiple instances
  // always read/write authoritative Neon rows rather than stale memory caches.
  async getUserFresh(id: string): Promise<UserProfile | undefined> {
    if (this.storageMode === 'postgres' && this.pool) {
      await this.flushPendingWrites();
      const res = await this.pool.query(
        'SELECT id, name, username, class_level, role, enrolled_subjects, created_at, last_login_at FROM vp_users WHERE id = $1',
        [id],
      );
      const row = res.rows[0];
      if (row) {
        const user: UserProfile = {
          id: String(row.id),
          name: String(row.name),
          username: String(row.username),
          classLevel: String(row.class_level) as ClassId,
          role: row.role as UserProfile['role'],
          enrolledSubjects: Array.isArray(row.enrolled_subjects) ? row.enrolled_subjects : [],
          createdAt: String(row.created_at),
          lastLoginAt: String(row.last_login_at),
        };
        this.data.users[user.id] = user;
        return user;
      }
      return undefined;
    }
    return this.getUser(id);
  }

  async getCredentialFresh(username: string) {
    const key = username.toLowerCase();
    if (this.storageMode === 'postgres' && this.pool) {
      await this.flushPendingWrites();
      const res = await this.pool.query(
        'SELECT username, user_id, salt, password_hash FROM vp_credentials WHERE username = $1',
        [key],
      );
      const row = res.rows[0];
      if (row) {
        const cred = {
          userId: String(row.user_id),
          salt: String(row.salt),
          passwordHash: String(row.password_hash),
        };
        this.data.credentials[key] = cred;
        return cred;
      }
      return undefined;
    }
    return this.getCredential(key);
  }

  async getSessionFresh(tokenHash: string) {
    if (this.storageMode === 'postgres' && this.pool) {
      await this.flushPendingWrites();
      const res = await this.pool.query(
        'SELECT token_hash, user_id, expires_at FROM vp_sessions WHERE token_hash = $1',
        [tokenHash],
      );
      const row = res.rows[0];
      if (!row) return undefined;
      const expiresAt = String(row.expires_at);
      if (Date.parse(expiresAt) <= Date.now()) {
        delete this.data.sessions[tokenHash];
        await this.pool.query('DELETE FROM vp_sessions WHERE token_hash = $1', [tokenHash]);
        return undefined;
      }
      const session = { userId: String(row.user_id), expiresAt };
      this.data.sessions[tokenHash] = session;
      return session;
    }
    return this.getSession(tokenHash);
  }

  async getProgressFresh(userId: string): Promise<UserProgressData> {
    if (this.storageMode === 'postgres' && this.pool) {
      await this.flushPendingWrites();
      const res = await this.pool.query('SELECT payload FROM vp_progress WHERE user_id = $1', [userId]);
      if (res.rows[0]?.payload) {
        const remote = res.rows[0].payload as UserProgressData;
        this.data.progress[userId] = remote;
        return remote;
      }
      const user = await this.getUserFresh(userId);
      const created: UserProgressData = {
        userId,
        completedTopics: [],
        activeClass: user?.classLevel || '10',
        quizScores: {},
        updatedAt: new Date().toISOString(),
      };
      this.data.progress[userId] = created;
      await this.upsertProgressPg(this.pool, created);
      return created;
    }
    return this.getProgress(userId);
  }

  async saveProgressFresh(progress: UserProgressData): Promise<UserProgressData> {
    const saved = this.saveProgress(progress);
    if (this.storageMode === 'postgres') {
      await this.flushPendingWrites();
    }
    return saved;
  }

  async toggleTopicCompletionFresh(userId: string, topicId: string): Promise<{ completed: boolean; completedTopics: string[] }> {
    if (this.storageMode === 'postgres') {
      await this.getProgressFresh(userId);
    }
    const result = this.toggleTopicCompletion(userId, topicId);
    if (this.storageMode === 'postgres') {
      await this.flushPendingWrites();
    }
    return result;
  }

  async getNoteFresh(userId: string, topicId: string): Promise<StudyNoteRecord | undefined> {
    const key = `${userId}_${topicId}`;
    if (this.storageMode === 'postgres' && this.pool) {
      await this.flushPendingWrites();
      const res = await this.pool.query(
        'SELECT id, user_id, topic_id, content, updated_at FROM vp_notes WHERE note_key = $1',
        [key],
      );
      const row = res.rows[0];
      if (!row) return undefined;
      const record: StudyNoteRecord = {
        id: String(row.id),
        userId: String(row.user_id),
        topicId: String(row.topic_id),
        content: String(row.content),
        updatedAt: String(row.updated_at),
      };
      this.data.notes[key] = record;
      return record;
    }
    return this.getNote(userId, topicId);
  }

  async saveNoteFresh(userId: string, topicId: string, content: string): Promise<StudyNoteRecord> {
    if (this.storageMode === 'postgres') {
      await this.getNoteFresh(userId, topicId);
    }
    const saved = this.saveNote(userId, topicId, content);
    if (this.storageMode === 'postgres') {
      await this.flushPendingWrites();
    }
    return saved;
  }

  async deleteNoteFresh(userId: string, topicId: string): Promise<boolean> {
    if (this.storageMode === 'postgres') {
      await this.getNoteFresh(userId, topicId);
    }
    const deleted = this.deleteNote(userId, topicId);
    if (this.storageMode === 'postgres') {
      await this.flushPendingWrites();
    }
    return deleted;
  }
}

export const store = new DataStore();
