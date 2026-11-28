import type {ServerResponse} from 'node:http';
import {
  ALLOWED_CONTACT_CATEGORIES,
  checkRateLimit,
  getClientIp,
  isAllowedWebhookUrl,
  isValidEmail,
  readJsonBody,
  sanitizeText,
  sendJson,
  type VercelRequestLike,
} from './_shared.js';

export default async function handler(req: VercelRequestLike, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, {ok: false, error: 'Method not allowed'});
    return;
  }

  const clientIp = getClientIp(req);
  if (checkRateLimit('contact', clientIp, 10, 15 * 60 * 1000)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many requests. Please wait a few minutes before sending another message.',
    });
    return;
  }

  const body = await readJsonBody(req);
  const honeypot = sanitizeText(body.website, 100);
  if (honeypot.length > 0) {
    sendJson(res, 400, {ok: false, error: 'Invalid submission detected.'});
    return;
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 254);
  const rawCategory = sanitizeText(body.category, 60);
  const category = ALLOWED_CONTACT_CATEGORIES.has(rawCategory)
    ? rawCategory
    : 'Other opportunities';
  const subject = sanitizeText(body.subject, 160);
  const message = sanitizeText(body.message, 3000);

  if (name.length < 2 || !isValidEmail(email) || subject.length < 2 || message.length < 10) {
    sendJson(res, 400, {ok: false, error: 'Please complete all required contact fields.'});
    return;
  }

  const inquiry = {
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    category,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl && isAllowedWebhookUrl(webhookUrl)) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(inquiry),
    }).catch(() => {
      // Non-blocking webhook forward
    });
  }

  sendJson(res, 200, {
    ok: true,
    id: inquiry.id,
    receivedAt: inquiry.receivedAt,
    message: 'Thank you for reaching out. Your inquiry has been received.',
  });
}
