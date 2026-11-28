import type {ServerResponse} from 'node:http';
import {sendJson, type VercelRequestLike} from './_shared.js';

export default function handler(_req: VercelRequestLike, res: ServerResponse): void {
  sendJson(res, 200, {status: 'ok'});
}
