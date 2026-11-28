import type {ServerResponse} from 'node:http';
import {buildResumeTxt, readJsonBody, sendJson, type VercelRequestLike} from './_shared.js';

export default async function handler(req: VercelRequestLike, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, {ok: false, error: 'Method not allowed'});
    return;
  }

  const body = await readJsonBody(req);
  const {filename, content} = buildResumeTxt(body);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.end(content);
}
