import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {
  ALLOWED_CONTACT_CATEGORIES,
  buildResumeTxt,
  checkRateLimit,
  generateAssistantReply,
  isAllowedWebhookUrl,
  isValidEmail,
  sanitizeText,
} from './api/_shared.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '2mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok'});
  });

  app.post('/api/ai/chat', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (checkRateLimit('ai', clientIp, 25, 10 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: 'Rate limit reached for Lakshmanudu AI. Please wait a few minutes.',
      });
      return;
    }

    const message = sanitizeText(req.body?.message, 1000);
    const language = req.body?.language === 'te' ? 'te' : 'en';
    const history: unknown[] = Array.isArray(req.body?.history)
      ? (req.body.history as unknown[]).slice(-8)
      : [];

    if (message.length < 2) {
      res.status(400).json({ok: false, error: 'Please enter a question for Lakshmanudu AI.'});
      return;
    }

    const result = await generateAssistantReply({
      message,
      language,
      history,
      clientPortfolio: req.body?.portfolioContext,
    });

    res.status(result.status).json(result.body);
  });

  app.post('/api/contact', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (checkRateLimit('contact', clientIp, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before sending another message.',
      });
      return;
    }

    const honeypot = sanitizeText(req.body?.website, 100);
    if (honeypot.length > 0) {
      res.status(400).json({ok: false, error: 'Invalid submission detected.'});
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 254);
    const rawCategory = sanitizeText(req.body?.category, 60);
    const category = ALLOWED_CONTACT_CATEGORIES.has(rawCategory)
      ? rawCategory
      : 'Other opportunities';
    const subject = sanitizeText(req.body?.subject, 160);
    const message = sanitizeText(req.body?.message, 3000);

    if (name.length < 2 || !isValidEmail(email) || subject.length < 2 || message.length < 10) {
      res.status(400).json({ok: false, error: 'Please complete all required contact fields.'});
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

    res.status(200).json({
      ok: true,
      id: inquiry.id,
      receivedAt: inquiry.receivedAt,
      message: 'Thank you for reaching out. Your inquiry has been received.',
    });
  });

  app.post('/api/resume', (req, res) => {
    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const {filename, content} = buildResumeTxt(body);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(content);
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
