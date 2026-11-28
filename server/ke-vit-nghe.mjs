// Ke Vit nghe: receives the problem form, stores it privately, notifies Telegram.
// Zero dependencies. Config via environment variables (never commit real values):
//   PORT (default 8790), DATA_DIR (default ./data), TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID,
//   ALLOWED_ORIGIN (default https://goldenducklab.tech), RETENTION_DAYS (default 90)
import { createServer } from 'node:http';
import { appendFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FIELDS = {
  industry: 100, industryOther: 100, size: 50, task: 1500, frequency: 50, hours: 50,
  currentTool: 200, pain: 1500, wish: 1500, budget: 80, trial: 5, email: 200, idea: 40,
};
// Keep in sync with src/data/ideas/vi/*.json (file names).
export const IDEAS = new Set(['duck-sheet', 'duck-report', 'tinh-lot-forex', 'ho-so-visa', 'be-hoc', 'lich-su-viet-nam']);
const REQUIRED = ['industry', 'task', 'frequency', 'hours', 'currentTool'];
const MAX_BODY = 16 * 1024;
const DAY = 24 * 60 * 60 * 1000;

const clean = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);

export function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'bad_request' };
  for (const name of [...Object.keys(FIELDS), 'website']) {
    if (input[name] != null && typeof input[name] !== 'string') return { error: 'bad_request' };
  }
  if (clean(input.website, 200)) return { spam: true };
  const entry = {};
  for (const [name, max] of Object.entries(FIELDS)) {
    const value = clean(input[name], max);
    if (value) entry[name] = value;
  }
  for (const name of REQUIRED) if (!entry[name]) return { error: 'missing', field: name };
  if (entry.idea && !IDEAS.has(entry.idea)) delete entry.idea;
  entry.trial = entry.trial === 'yes' ? 'yes' : 'no';
  if (entry.trial !== 'yes') delete entry.email;
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) return { error: 'missing', field: 'email' };
  if (entry.trial === 'yes' && !entry.email) return { error: 'missing', field: 'email' };
  return { entry };
}

// Telegram only gets a short notice: free text and email stay in the 90-day store.
export function telegramText(entry) {
  return [
    '🦆 Kể Vịt nghe: có câu trả lời mới',
    entry.idea && `Ý tưởng: ${entry.idea}`,
    `Nghề: ${entry.industry}`,
    `Tần suất: ${entry.frequency} · Mất: ${entry.hours}`,
    `Muốn thử: ${entry.trial === 'yes' ? 'có' : 'không'}`,
    'Xem đầy đủ trên VPS.',
  ].filter(Boolean).join('\n');
}

export function createLimiter(max = 5, windowMs = 60 * 60 * 1000) {
  const hits = new Map();
  return (key, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) { hits.set(key, recent); return false; }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    return true;
  };
}

export async function purge(file, days, now = Date.now()) {
  let text;
  try { text = await readFile(file, 'utf8'); } catch (err) {
    if (err?.code === 'ENOENT') return 0;
    throw err;
  }
  const lines = text.split('\n').filter(Boolean);
  const keep = lines.filter((line) => {
    try { return now - Date.parse(JSON.parse(line).at) < days * DAY; } catch { return false; }
  });
  if (keep.length === lines.length) return 0;
  const tmp = `${file}.tmp`;
  await writeFile(tmp, keep.map((l) => `${l}\n`).join(''), { mode: 0o600 });
  await rename(tmp, file);
  return lines.length - keep.length;
}

async function notify(token, chatId, text, fetchImpl = fetch) {
  if (!token || !chatId) return false;
  try {
    const res = await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch { return false; }
}

export function createApp(opts = {}) {
  const env = opts.env ?? process.env;
  const dataDir = env.DATA_DIR || './data';
  const file = join(dataDir, 'ke-vit-nghe.jsonl');
  const origin = env.ALLOWED_ORIGIN || 'https://goldenducklab.tech';
  const allow = opts.limiter ?? createLimiter();
  const fetchImpl = opts.fetch ?? fetch;
  let queue = Promise.resolve();

  const send = (res, status, body) => {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    res.end(JSON.stringify(body));
  };

  const handler = (req, res) => handle(req, res).catch(() => {
    if (!res.headersSent) send(res, 500, { error: 'server' });
    else res.end();
  });

  const handle = async (req, res) => {
    const path = (req.url ?? '').split('?')[0];
    if (req.method === 'GET' && path === '/api/health') return send(res, 200, { ok: true });
    if (path !== '/api/ke-vit-nghe') return send(res, 404, { error: 'not_found' });
    if (req.method !== 'POST') return send(res, 405, { error: 'method' });
    if (req.headers.origin && req.headers.origin !== origin) return send(res, 403, { error: 'origin' });
    if (!String(req.headers['content-type'] ?? '').startsWith('application/json')) return send(res, 415, { error: 'type' });

    const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || req.socket.remoteAddress || '?';
    if (!allow(ip)) return send(res, 429, { error: 'rate' });

    let size = 0;
    const chunks = [];
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > MAX_BODY) return send(res, 413, { error: 'size' });
        chunks.push(chunk);
      }
    } catch { return send(res, 400, { error: 'bad_request' }); }

    let input;
    try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return send(res, 400, { error: 'bad_request' }); }
    const result = validate(input);
    if (result.spam) return send(res, 200, { ok: true });
    if (result.error) return send(res, 400, result);

    const record = { at: new Date().toISOString(), ...result.entry };
    try {
      queue = queue.then(async () => {
        await mkdir(dataDir, { recursive: true, mode: 0o700 });
        await appendFile(file, `${JSON.stringify(record)}\n`, { mode: 0o600 });
      });
      await queue;
    } catch {
      queue = Promise.resolve();
      return send(res, 500, { error: 'store' });
    }
    await notify(env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID, telegramText(record), fetchImpl);
    return send(res, 200, { ok: true });
  };

  const cleanup = () => (queue = queue
    .then(() => purge(file, Number(env.RETENTION_DAYS) || 90))
    .catch((err) => { console.error(`purge failed: ${err?.code ?? 'error'}`); return 0; }));
  return { handler, cleanup, file };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const app = createApp();
  app.cleanup();
  setInterval(app.cleanup, 60 * 60 * 1000).unref();
  const port = Number(process.env.PORT) || 8790;
  createServer(app.handler).listen(port, '127.0.0.1', () => console.log(`ke-vit-nghe listening on 127.0.0.1:${port}`));
}
