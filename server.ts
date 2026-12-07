import crypto from 'node:crypto';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createServer as createViteServer} from 'vite';
import {DEFAULT_CMS_CONFIG} from './src/data/bilingualData.ts';
import type {SiteCmsConfig} from './src/types/research.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, 'data');
const SURVEY_FILE = path.resolve(DATA_DIR, 'survey-responses.json');
const ASSIGNMENTS_FILE = path.resolve(DATA_DIR, 'team-assignments.json');
const CMS_FILE = path.resolve(DATA_DIR, 'cms-content.json');
const ADMIN_AUTH_FILE = path.resolve(DATA_DIR, 'admin-auth.json');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface SurveyRecord {
  id: string;
  submittedAt: string;
  role: string;
  dailyHours: string;
  services: string[];
  aiFrequency: string;
  awareness: string;
}

interface TeamAssignmentItem {
  taskId: string;
  title: string;
  scope: string;
  assignedTo: string[];
  status: string;
  notes: string;
  updatedAt: string | null;
}

interface AdminAuthRecord {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

const ALLOWED_ROLES = ['طالب ثانوي', 'طالب جامعي', 'معلم / باحث', 'موظف / مهني'] as const;
const ALLOWED_HOURS = ['أقل من ساعتين', 'من 2 إلى 4 ساعات', 'من 4 إلى 7 ساعات', 'أكثر من 7 ساعات'] as const;
const ALLOWED_SERVICES = [
  'بث الفيديو والترفيه',
  'التخزين السحابي والملفات',
  'أدوات الذكاء الاصطناعي',
  'منصات التواصل الاجتماعي',
  'التعليم والاجتماعات عن بُعد',
  'الألعاب السحابية والمتصلة',
] as const;
const ALLOWED_AI_FREQ = ['لا أستخدمها حاليًا', '1–3 مرات أسبوعيًا', 'يوميًا بشكل خفيف', 'يوميًا بشكل مكثف'] as const;
const ALLOWED_AWARENESS = [
  'نعم، أدرك حجم استهلاك مراكز البيانات للطاقة',
  'لدي معرفة عامة دون تفاصيل دقيقة',
  'لم أكن أربط استخدامي الشخصي بطاقة الخوادم',
] as const;

const OFFICIAL_STUDENTS = [
  'عبدالله راسم الحديدي المرسي',
  'إياد شادي أحمد عبد الدايم',
  'زياد عمرو منير أحمد',
  'ياسر محمد جمعه محمود',
  'مصطفى أسامة نبيل فريد الدكروري',
] as const;

const ALLOWED_TASK_STATUSES = ['قيد المراجعة', 'قيد التنفيذ', 'مكتمل', 'غير مسند بعد'] as const;

const DEFAULT_ASSIGNMENTS: TeamAssignmentItem[] = [
  {
    taskId: 'axis-1',
    title: 'الفصل الأول: تطور الحواسيب والمعالجات',
    scope: 'الصمامات المفرغة، الترانزستورات، الدوائر المتكاملة، المعالجات الدقيقة، وتطور كفاءة الطاقة مع Timeline تاريخي مصور',
    assignedTo: ['عبدالله راسم الحديدي المرسي'],
    status: 'مكتمل',
    notes: 'توزيع معتمد للفصل الأول',
    updatedAt: null,
  },
  {
    taskId: 'axis-2',
    title: 'الفصل الثاني: قانون مور والتحديات الفيزيائية',
    scope: 'تيارات التسرب Leakage Currents، تبديد الحرارة Heat Dissipation، تأثيرها على الطاقة، ورسم بياني لقانون مور',
    assignedTo: ['إياد شادي أحمد عبد الدايم'],
    status: 'مكتمل',
    notes: 'توزيع معتمد للفصل الثاني',
    updatedAt: null,
  },
  {
    taskId: 'axis-3',
    title: 'الفصل الثالث: الخدمات الرقمية واستهلاك الطاقة والاستطلاع',
    scope: 'الحوسبة السحابية والذكاء الاصطناعي والهواتف الذكية (2010–2025) مع الاستطلاع الميداني والرسوم البيانية',
    assignedTo: ['زياد عمرو منير أحمد'],
    status: 'مكتمل',
    notes: 'توزيع معتمد للفصل الثالث',
    updatedAt: null,
  },
  {
    taskId: 'axis-4',
    title: 'الفصل الرابع: مقارنة خوادم 2010 بالخوادم الحديثة',
    scope: 'مقارنة الأداء والذاكرة والطاقة والأداء لكل واط ومعيار SPECpower_ssj2008 وجدول مقارنة كمي ونوعي',
    assignedTo: ['ياسر محمد جمعه محمود'],
    status: 'مكتمل',
    notes: 'توزيع معتمد للفصل الرابع',
    updatedAt: null,
  },
  {
    taskId: 'axis-5',
    title: 'الفصل الخامس: المعالجات المتخصصة GPU وTPU',
    scope: 'مقارنة CPU وGPU وTPU وأثرها على كفاءة الطاقة والحدود والعوائق والتقرير البحثي الموجز',
    assignedTo: ['مصطفى أسامة نبيل فريد الدكروري'],
    status: 'مكتمل',
    notes: 'توزيع معتمد للفصل الخامس',
    updatedAt: null,
  },
  {
    taskId: 'refs-design',
    title: 'توثيق المراجع والمراجعة التحريرية',
    scope: 'التحقق من الروابط العلمية، اتساق الأرقام، وجودة العرض التحريري',
    assignedTo: ['عبدالله راسم الحديدي المرسي', 'ياسر محمد جمعه محمود'],
    status: 'مكتمل',
    notes: 'مراجعة جماعية للمراجع والتنسيق',
    updatedAt: null,
  },
];

function safeResolve(filePath: string): string {
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  await ensureDataDir();
  const safePath = safeResolve(filePath);
  try {
    const raw = await fs.readFile(safePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDataDir();
  const safePath = safeResolve(filePath);
  const tmpPath = safeResolve(`${filePath}.tmp`);
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmpPath, safePath);
}

function isSafeImageOrLinkUrl(value: string): boolean {
  if (!value) return true;
  if (
    value.startsWith('/images/') ||
    value.startsWith('images/') ||
    value.startsWith('/src/assets/')
  ) {
    return true;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function constantTimeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signAdminToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      iat: Date.now(),
      exp: Date.now() + 1000 * 60 * 60 * 12,
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(authHeader: string | undefined): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!constantTimeMatch(sig, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      sub?: string;
      exp?: number;
    };
    if (!decoded.sub || !decoded.exp || Date.now() > decoded.exp) return null;
    return decoded.sub;
  } catch {
    return null;
  }
}

function summarizeSurvey(records: SurveyRecord[]) {
  const totalParticipants = records.length;
  const dates = records
    .map((r) => new Date(r.submittedAt).getTime())
    .filter((t) => Number.isFinite(t))
    .sort((a, b) => a - b);

  const countBy = (items: readonly string[], getter: (r: SurveyRecord) => string) =>
    items.map((label) => ({
      label,
      count: records.filter((r) => getter(r) === label).length,
    }));

  const serviceCounts = ALLOWED_SERVICES.map((label) => ({
    label,
    count: records.filter((r) => r.services.includes(label)).length,
  }));

  return {
    totalParticipants,
    firstSubmissionAt: dates.length > 0 ? new Date(dates[0]).toISOString() : null,
    lastSubmissionAt: dates.length > 0 ? new Date(dates[dates.length - 1]).toISOString() : null,
    byRole: countBy(ALLOWED_ROLES, (r) => r.role),
    byDailyHours: countBy(ALLOWED_HOURS, (r) => r.dailyHours),
    byService: serviceCounts,
    byAiFrequency: countBy(ALLOWED_AI_FREQ, (r) => r.aiFrequency),
    byAwareness: countBy(ALLOWED_AWARENESS, (r) => r.awareness),
  };
}

function validateCmsConfig(candidate: unknown): candidate is SiteCmsConfig {
  if (!candidate || typeof candidate !== 'object') return false;
  const c = candidate as Record<string, unknown>;
  if (typeof c.brandName !== 'string' || !c.brandName.trim() || c.brandName.length > 100) return false;
  if (typeof c.heroImageUrl !== 'string' || !isSafeImageOrLinkUrl(c.heroImageUrl)) return false;
  if (!Array.isArray(c.students) || !Array.isArray(c.chapters) || !Array.isArray(c.customSections) || !Array.isArray(c.references)) {
    return false;
  }
  for (const ch of c.chapters as Array<Record<string, unknown>>) {
    if (typeof ch.imageUrl !== 'string' || !isSafeImageOrLinkUrl(ch.imageUrl)) return false;
  }
  for (const sec of c.customSections as Array<Record<string, unknown>>) {
    if (sec.imageUrl && (typeof sec.imageUrl !== 'string' || !isSafeImageOrLinkUrl(sec.imageUrl))) return false;
  }
  for (const ref of c.references as Array<Record<string, unknown>>) {
    if (typeof ref.url !== 'string' || !isSafeImageOrLinkUrl(ref.url)) return false;
  }
  return true;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '512kb'}));

  // Survey routes
  app.get('/api/survey', async (_req, res) => {
    try {
      const records = await readJsonFile<SurveyRecord[]>(SURVEY_FILE, []);
      res.json(summarizeSurvey(records));
    } catch {
      res.status(500).json({error: 'Unable to read survey data on server.'});
    }
  });

  app.post('/api/survey', async (req, res) => {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object') {
        res.status(400).json({error: 'Invalid submission payload.'});
        return;
      }

      const {role, dailyHours, services, aiFrequency, awareness} = body as Record<string, unknown>;

      if (typeof role !== 'string' || !(ALLOWED_ROLES as readonly string[]).includes(role)) {
        res.status(400).json({error: 'Invalid role selection.'});
        return;
      }
      if (typeof dailyHours !== 'string' || !(ALLOWED_HOURS as readonly string[]).includes(dailyHours)) {
        res.status(400).json({error: 'Invalid daily hours selection.'});
        return;
      }
      if (
        !Array.isArray(services) ||
        services.length === 0 ||
        services.length > ALLOWED_SERVICES.length ||
        !services.every((s) => typeof s === 'string' && (ALLOWED_SERVICES as readonly string[]).includes(s))
      ) {
        res.status(400).json({error: 'Select at least one valid digital service.'});
        return;
      }
      if (typeof aiFrequency !== 'string' || !(ALLOWED_AI_FREQ as readonly string[]).includes(aiFrequency)) {
        res.status(400).json({error: 'Invalid AI frequency selection.'});
        return;
      }
      if (typeof awareness !== 'string' || !(ALLOWED_AWARENESS as readonly string[]).includes(awareness)) {
        res.status(400).json({error: 'Invalid awareness selection.'});
        return;
      }

      const uniqueServices = Array.from(new Set(services as string[]));
      const records = await readJsonFile<SurveyRecord[]>(SURVEY_FILE, []);
      const newRecord: SurveyRecord = {
        id: `resp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        submittedAt: new Date().toISOString(),
        role,
        dailyHours,
        services: uniqueServices,
        aiFrequency,
        awareness,
      };
      records.push(newRecord);
      await writeJsonFile(SURVEY_FILE, records);

      res.status(201).json({
        message: 'Response recorded successfully.',
        summary: summarizeSurvey(records),
      });
    } catch {
      res.status(500).json({error: 'Server error saving survey response.'});
    }
  });

  app.delete('/api/survey', async (req, res) => {
    const adminUser = verifyAdminToken(req.headers.authorization);
    if (!adminUser) {
      res.status(401).json({error: 'Admin authentication required.'});
      return;
    }
    try {
      await writeJsonFile<SurveyRecord[]>(SURVEY_FILE, []);
      res.json({summary: summarizeSurvey([])});
    } catch {
      res.status(500).json({error: 'Unable to reset survey responses.'});
    }
  });

  // Team assignments routes
  app.get('/api/team-assignments', async (_req, res) => {
    try {
      const existing = await readJsonFile<TeamAssignmentItem[]>(ASSIGNMENTS_FILE, []);
      res.json({assignments: existing.length > 0 ? existing : DEFAULT_ASSIGNMENTS});
    } catch {
      res.status(500).json({error: 'Unable to load team assignments.'});
    }
  });

  app.put('/api/team-assignments', async (req, res) => {
    const adminUser = verifyAdminToken(req.headers.authorization);
    if (!adminUser) {
      res.status(401).json({error: 'Admin authentication required.'});
      return;
    }
    try {
      const body = req.body as Record<string, unknown> | null;
      if (!body || typeof body !== 'object') {
        res.status(400).json({error: 'Invalid assignment payload.'});
        return;
      }

      const {taskId, assignedTo, status, notes} = body;
      if (typeof taskId !== 'string' || !DEFAULT_ASSIGNMENTS.some((t) => t.taskId === taskId)) {
        res.status(400).json({error: 'Invalid task identifier.'});
        return;
      }
      if (
        !Array.isArray(assignedTo) ||
        assignedTo.length > OFFICIAL_STUDENTS.length ||
        !assignedTo.every((name) => typeof name === 'string' && name.trim().length > 0 && name.length <= 120)
      ) {
        res.status(400).json({error: 'Invalid assignees list.'});
        return;
      }
      if (typeof status !== 'string' || !(ALLOWED_TASK_STATUSES as readonly string[]).includes(status)) {
        res.status(400).json({error: 'Invalid task status.'});
        return;
      }
      if (typeof notes !== 'string' || notes.length > 300) {
        res.status(400).json({error: 'Notes cannot exceed 300 characters.'});
        return;
      }

      const current = await readJsonFile<TeamAssignmentItem[]>(ASSIGNMENTS_FILE, []);
      const base = current.length > 0 ? current : structuredClone(DEFAULT_ASSIGNMENTS);
      const updated = base.map((item) =>
        item.taskId === taskId
          ? {
              ...item,
              assignedTo: Array.from(new Set(assignedTo as string[])),
              status,
              notes: notes.trim(),
              updatedAt: new Date().toISOString(),
            }
          : item,
      );

      await writeJsonFile(ASSIGNMENTS_FILE, updated);
      res.json({assignments: updated});
    } catch {
      res.status(500).json({error: 'Unable to save team assignments.'});
    }
  });

  // Admin Auth Routes (process.env override OR one-time first-run claim stored with scrypt)
  app.get('/api/admin/status', async (req, res) => {
    const envPasswordSet = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
    const savedAuth = await readJsonFile<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
    const authenticatedUser = verifyAdminToken(req.headers.authorization);
    res.json({
      needsSetup: !envPasswordSet && !savedAuth,
      envControlled: envPasswordSet,
      authenticated: Boolean(authenticatedUser),
      username: authenticatedUser,
    });
  });

  app.post('/api/admin/setup', async (req, res) => {
    try {
      const envPasswordSet = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
      const existing = await readJsonFile<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
      if (envPasswordSet || existing) {
        res.status(409).json({error: 'Admin credentials are already configured.'});
        return;
      }

      const body = req.body as Record<string, unknown> | null;
      const username = typeof body?.username === 'string' ? body.username.trim() : '';
      const password = typeof body?.password === 'string' ? body.password : '';

      if (username.length < 3 || username.length > 40 || password.length < 4 || password.length > 100) {
        res.status(400).json({error: 'Username (min 3 chars) and password (min 4 chars) are required.'});
        return;
      }

      const salt = crypto.randomBytes(16).toString('hex');
      const record: AdminAuthRecord = {
        username,
        salt,
        passwordHash: hashPassword(password, salt),
        createdAt: new Date().toISOString(),
      };
      await writeJsonFile(ADMIN_AUTH_FILE, record);

      const token = signAdminToken(username);
      res.status(201).json({token, username});
    } catch {
      res.status(500).json({error: 'Failed to initialize admin credentials.'});
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | null;
      const username = typeof body?.username === 'string' ? body.username.trim() : '';
      const password = typeof body?.password === 'string' ? body.password : '';

      const envPassword = process.env.ADMIN_PASSWORD?.trim();
      const envUsername = process.env.ADMIN_USERNAME?.trim() || 'admin';

      if (envPassword) {
        if (!constantTimeMatch(username, envUsername) || !constantTimeMatch(password, envPassword)) {
          res.status(401).json({error: 'Invalid username or password.'});
          return;
        }
        const token = signAdminToken(username);
        res.json({token, username});
        return;
      }

      const savedAuth = await readJsonFile<AdminAuthRecord | null>(ADMIN_AUTH_FILE, null);
      if (!savedAuth) {
        res.status(409).json({error: 'Admin setup is required first.'});
        return;
      }

      const candidateHash = hashPassword(password, savedAuth.salt);
      if (!constantTimeMatch(username, savedAuth.username) || !constantTimeMatch(candidateHash, savedAuth.passwordHash)) {
        res.status(401).json({error: 'Invalid username or password.'});
        return;
      }

      const token = signAdminToken(savedAuth.username);
      res.json({token, username: savedAuth.username});
    } catch {
      res.status(500).json({error: 'Authentication failed.'});
    }
  });

  // CMS Routes
  app.get('/api/cms', async (_req, res) => {
    try {
      const saved = await readJsonFile<SiteCmsConfig | null>(CMS_FILE, null);
      res.json({cms: saved ?? DEFAULT_CMS_CONFIG});
    } catch {
      res.status(500).json({error: 'Unable to load CMS configuration.'});
    }
  });

  app.put('/api/cms', async (req, res) => {
    const adminUser = verifyAdminToken(req.headers.authorization);
    if (!adminUser) {
      res.status(401).json({error: 'Admin authentication required.'});
      return;
    }
    try {
      const body = req.body as {cms?: unknown} | null;
      if (!body || !validateCmsConfig(body.cms)) {
        res.status(400).json({error: 'Invalid CMS data or unsafe URL provided.'});
        return;
      }
      const nextCms: SiteCmsConfig = {
        ...body.cms,
        updatedAt: new Date().toISOString(),
      };
      await writeJsonFile(CMS_FILE, nextCms);
      res.json({cms: nextCms});
    } catch {
      res.status(500).json({error: 'Unable to save CMS configuration.'});
    }
  });

  app.post('/api/cms/reset', async (req, res) => {
    const adminUser = verifyAdminToken(req.headers.authorization);
    if (!adminUser) {
      res.status(401).json({error: 'Admin authentication required.'});
      return;
    }
    try {
      const fresh: SiteCmsConfig = {
        ...structuredClone(DEFAULT_CMS_CONFIG),
        updatedAt: new Date().toISOString(),
      };
      await writeJsonFile(CMS_FILE, fresh);
      res.json({cms: fresh});
    } catch {
      res.status(500).json({error: 'Unable to reset CMS configuration.'});
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`COMPUTING & BEYOND server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
