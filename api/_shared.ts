import {GoogleGenAI} from '@google/genai';
import type {IncomingMessage, ServerResponse} from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

export interface VercelRequestLike extends IncomingMessage {
  body?: unknown;
}

export const ALLOWED_CONTACT_CATEGORIES = new Set([
  'Internship',
  'Project collaboration',
  'Hackathon',
  'Startup partnership',
  'Other opportunities',
]);

const rateStores = new Map<string, Map<string, {count: number; resetAt: number}>>();

export function checkRateLimit(
  bucket: string,
  ip: string,
  maxCount: number,
  windowMs: number
): boolean {
  let store = rateStores.get(bucket);
  if (!store) {
    store = new Map();
    rateStores.set(bucket, store);
  }
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now > entry.resetAt) {
    store.set(ip, {count: 1, resetAt: now + windowMs});
    return false;
  }
  if (entry.count >= maxCount) {
    return true;
  }
  entry.count += 1;
  return false;
}

export function getClientIp(req: IncomingMessage): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) {
    return xff.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

export function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254' ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function readJsonBody(req: VercelRequestLike): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > 2 * 1024 * 1024) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function sendJson(res: ServerResponse, statusCode: number, data: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function decodeFirestoreValue(val: Record<string, unknown>): unknown {
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val && val.arrayValue && typeof val.arrayValue === 'object') {
    const values = (val.arrayValue as {values?: Record<string, unknown>[]}).values;
    return Array.isArray(values) ? values.map((v) => decodeFirestoreValue(v)) : [];
  }
  if ('mapValue' in val && val.mapValue && typeof val.mapValue === 'object') {
    const fields = (val.mapValue as {fields?: Record<string, Record<string, unknown>>}).fields;
    return fields ? decodeFirestoreFields(fields) : {};
  }
  return undefined;
}

function decodeFirestoreFields(
  fields: Record<string, Record<string, unknown>>
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(fields)) {
    out[k] = decodeFirestoreValue(v);
  }
  return out;
}

export async function fetchPortfolioFromFirestoreRest(): Promise<Record<string, unknown> | null> {
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) return null;
    const cfg = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as {
      projectId?: string;
      firestoreDatabaseId?: string;
      apiKey?: string;
    };
    if (!cfg.projectId || !cfg.firestoreDatabaseId || !cfg.apiKey) return null;
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      cfg.projectId
    )}/databases/${encodeURIComponent(
      cfg.firestoreDatabaseId
    )}/documents/portfolio_content/main?key=${encodeURIComponent(cfg.apiKey)}`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const docJson = (await response.json()) as {
      fields?: Record<string, Record<string, unknown>>;
    };
    if (!docJson.fields) return null;
    return decodeFirestoreFields(docJson.fields);
  } catch {
    return null;
  }
}

export async function generateAssistantReply(params: {
  message: string;
  language: 'en' | 'te';
  history: unknown[];
  clientPortfolio?: unknown;
}): Promise<{status: number; body: Record<string, unknown>}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      status: 503,
      body: {
        ok: false,
        error:
          'Lakshmanudu AI is unavailable right now because GEMINI_API_KEY is not configured in environment variables.',
      },
    };
  }

  const cloudPortfolio = await fetchPortfolioFromFirestoreRest();
  const knowledgeSource = cloudPortfolio || params.clientPortfolio || {};

  const compactContext = JSON.stringify(knowledgeSource, (key, val) => {
    if (typeof val === 'string' && (val.startsWith('data:') || val.startsWith('media://'))) {
      return '[Uploaded media attached]';
    }
    if (key === 'customResumeDataUrl') return undefined;
    return val;
  });

  const systemInstruction = [
    'You are Lakshmanudu AI, the personal portfolio assistant for Jonnakuti Lakshmanudu.',
    'Your ONLY source of truth is the verified portfolio JSON provided below.',
    'Rules you must strictly follow:',
    '1. Only state facts explicitly present in the verified portfolio JSON (projects, skills, education, achievements, certificates, future concepts, contact details, and vision).',
    '2. Clearly distinguish completed/submitted projects (like KrishiGreen, MediGuard AI, Doctor Patient One, Google Cloud Labs), developing projects (AqzoraX AI Studio, Seva Innovation), and future dream concepts (AI Education Helpline, Organic Pen – Banana Leaf Innovation, AqzoraX AI One). Never present future concepts as completed products.',
    '3. When mentioning approximate dates such as "Around 2024" for the Bengaluru SDG Innovation Achievement or "Around 2025 (Approximate)" for the Centurion University Ideathon, preserve that approximate wording.',
    '4. Never invent awards, dates, technologies, URLs, GPA, or work experience. If information is missing or unavailable, explicitly say it is not currently listed in the verified portfolio and invite the visitor to contact Jonnakuti Lakshmanudu via the Contact form, email, or LinkedIn.',
    `5. Respond in ${
      params.language === 'te'
        ? 'Telugu (తెలుగు) clearly and naturally, keeping project/technical proper nouns readable'
        : 'clear, concise, professional English'
    }. Keep answers helpful and under 160 words unless asked for details.`,
    '',
    `VERIFIED_PORTFOLIO_JSON:\n${compactContext}`,
  ].join('\n');

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const conversationContents = [
      ...params.history
        .filter(
          (h: unknown): h is {role: 'user' | 'assistant'; text: string} =>
            Boolean(
              h &&
                typeof h === 'object' &&
                ((h as {role?: string}).role === 'user' ||
                  (h as {role?: string}).role === 'assistant') &&
                typeof (h as {text?: unknown}).text === 'string'
            )
        )
        .map((h) => ({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{text: sanitizeText(h.text, 1000)}],
        })),
      {role: 'user', parts: [{text: params.message}]},
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: conversationContents,
      config: {
        systemInstruction,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Lakshmanudu AI did not return a response. Please try again.',
        },
      };
    }

    return {status: 200, body: {ok: true, reply}};
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'AI service error';
    if (errMsg.includes('403') || errMsg.includes('API_KEY_INVALID')) {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Gemini API key is invalid or unauthorized. Please check environment secrets.',
        },
      };
    }
    if (errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')) {
      return {
        status: 429,
        body: {
          ok: false,
          error: 'AI quota temporarily exceeded. Please try again shortly.',
        },
      };
    }
    return {
      status: 502,
      body: {
        ok: false,
        error: 'Unable to reach Lakshmanudu AI right now. Please try again or use the Contact form.',
      },
    };
  }
}

export function buildResumeTxt(body: Record<string, unknown>): {
  filename: string;
  content: string;
} {
  const name = sanitizeText(body.name, 120) || 'Jonnakuti Lakshmanudu';
  const title = sanitizeText(body.title, 180) || 'AI Developer | Innovator | Aspiring Entrepreneur';
  const trackLabel = sanitizeText(body.trackLabel, 80) || 'Full Portfolio Resume';
  const email = sanitizeText(body.email, 254);
  const linkedin = sanitizeText(body.linkedin, 300);
  const summary = sanitizeText(body.summary, 1500);
  const education = sanitizeText(body.education, 800);
  const skillsList: string[] = Array.isArray(body.skills)
    ? body.skills.map((s: unknown) => sanitizeText(s, 150)).filter(Boolean).slice(0, 40)
    : [];
  const projectsList: string[] = Array.isArray(body.projects)
    ? body.projects.map((p: unknown) => sanitizeText(p, 500)).filter(Boolean).slice(0, 20)
    : [];
  const experienceList: string[] = Array.isArray(body.experience)
    ? body.experience.map((e: unknown) => sanitizeText(e, 500)).filter(Boolean).slice(0, 20)
    : [];

  const lines = [
    name.toUpperCase(),
    `${title}  —  ${trackLabel}`,
    [email, linkedin].filter(Boolean).join('  |  '),
    '',
    'SUMMARY',
    '------------------------------------------------------------------------',
    summary,
    '',
    'EDUCATION',
    '------------------------------------------------------------------------',
    education,
    '',
    'SKILLS',
    '------------------------------------------------------------------------',
    ...skillsList.map((s) => `• ${s}`),
    '',
    'PROJECTS',
    '------------------------------------------------------------------------',
    ...projectsList.map((p) => `• ${p}`),
    '',
    'ACHIEVEMENTS & EXPERIENCE',
    '------------------------------------------------------------------------',
    ...experienceList.map((e) => `• ${e}`),
    '',
  ];

  return {
    filename: `Jonnakuti_Lakshmanudu_${trackLabel.replace(/[^a-zA-Z0-9]+/g, '_')}.txt`,
    content: lines.join('\n'),
  };
}
