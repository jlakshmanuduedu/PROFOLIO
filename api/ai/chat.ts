import type {ServerResponse} from 'node:http';
import {
  checkRateLimit,
  generateAssistantReply,
  getClientIp,
  readJsonBody,
  sanitizeText,
  sendJson,
  type VercelRequestLike,
} from '../_shared.js';

export default async function handler(req: VercelRequestLike, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, {ok: false, error: 'Method not allowed'});
    return;
  }

  const clientIp = getClientIp(req);
  if (checkRateLimit('ai', clientIp, 25, 10 * 60 * 1000)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Rate limit reached for Lakshmanudu AI. Please wait a few minutes.',
    });
    return;
  }

  const body = await readJsonBody(req);
  const message = sanitizeText(body.message, 1000);
  const language = body.language === 'te' ? 'te' : 'en';
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (message.length < 2) {
    sendJson(res, 400, {ok: false, error: 'Please enter a question for Lakshmanudu AI.'});
    return;
  }

  const result = await generateAssistantReply({
    message,
    language,
    history,
    clientPortfolio: body.portfolioContext,
  });

  sendJson(res, result.status, result.body);
}
