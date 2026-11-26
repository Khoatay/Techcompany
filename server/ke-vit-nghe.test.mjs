import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readdir } from 'node:fs/promises';
import { createApp, createLimiter, IDEAS, purge, validate } from './ke-vit-nghe.mjs';

const sample = {
  industry: 'Du lịch, lữ hành', task: 'Gõ lại lịch tour cho khách mỗi tuần', frequency: 'Hằng tuần',
  hours: '2–5 giờ', currentTool: 'Excel và Zalo',
};

async function start(opts = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'kvn-'));
  const sent = [];
  const app = createApp({
    env: { DATA_DIR: dir, TELEGRAM_BOT_TOKEN: 'test', TELEGRAM_CHAT_ID: '1', ALLOWED_ORIGIN: 'https://goldenducklab.tech' },
    fetch: async (url, init) => { sent.push(JSON.parse(init.body)); return { ok: true }; },
    ...opts,
  });
  const server = createServer(app.handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/api/ke-vit-nghe`;
  const post = (body, headers = {}) => fetch(url, {
    method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://goldenducklab.tech', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { app, sent, post, close: () => server.close() };
}

test('validate requires core fields and email only when trial', () => {
  assert.equal(validate({ ...sample, task: '' }).error, 'missing');
  assert.equal(validate({ ...sample, trial: 'yes' }).field, 'email');
  const { entry } = validate({ ...sample, email: 'a@b.co' });
  assert.equal(entry.email, undefined);
  assert.equal(validate({ ...sample, trial: 'yes', email: 'a@b.co' }).entry.email, 'a@b.co');
  assert.equal(validate({ ...sample, website: 'spam' }).spam, true);
  assert.equal(validate({ ...sample, task: 'x'.repeat(5000) }).entry.task.length, 1500);
});

test('stores entry and notifies Telegram', async () => {
  const s = await start();
  const res = await s.post({ ...sample, trial: 'yes', email: 'a@b.co', extra: 'ignored' });
  assert.equal(res.status, 200);
  const line = JSON.parse((await readFile(s.app.file, 'utf8')).trim());
  assert.equal(line.task, sample.task);
  assert.equal(line.extra, undefined);
  assert.ok(line.at);
  assert.match(s.sent[0].text, /Muốn thử: có/);
  assert.doesNotMatch(s.sent[0].text, /a@b\.co|Gõ lại/);
  s.close();
});

test('rejects wrong origin, bad json, missing fields and spam silently', async () => {
  const s = await start();
  assert.equal((await s.post(sample, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await s.post('{bad')).status, 400);
  assert.equal((await s.post({ ...sample, industry: '' })).status, 400);
  assert.equal((await s.post({ ...sample, website: 'x' })).status, 200);
  assert.equal((await s.post({ ...sample, task: { toString: 1 } })).status, 400);
  assert.equal((await s.post([1])).status, 400);
  await assert.rejects(readFile(s.app.file, 'utf8'));
  assert.equal(s.sent.length, 0);
  s.close();
});

test('still stores when Telegram fails', async () => {
  const s = await start({ fetch: async () => { throw new Error('down'); } });
  assert.equal((await s.post(sample)).status, 200);
  assert.ok((await readFile(s.app.file, 'utf8')).includes(sample.task));
  s.close();
});

test('purge reports errors other than missing file', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'kvn-'));
  assert.equal(await purge(join(dir, 'none.jsonl'), 90), 0);
  await assert.rejects(purge(dir, 90));
});

test('idea slug is kept only when safe', () => {
  assert.equal(validate({ ...sample, idea: 'duck-sheet' }).entry.idea, 'duck-sheet');
  assert.equal(validate({ ...sample, idea: '<b>x</b>' }).entry.idea, undefined);
  assert.equal(validate({ ...sample, idea: 'ghi-chu-rieng' }).entry.idea, undefined);
});

test('rate limit per IP', () => {
  const allow = createLimiter(2, 1000);
  assert.ok(allow('a', 0));
  assert.ok(allow('a', 1));
  assert.equal(allow('a', 2), false);
  assert.ok(allow('b', 2));
  assert.ok(allow('a', 1500));
});

test('purge removes entries older than retention', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'kvn-'));
  const file = join(dir, 'x.jsonl');
  const now = Date.parse('2026-11-26T00:00:00Z');
  await writeFile(file, [
    JSON.stringify({ at: '2026-08-01T00:00:00Z', task: 'old' }),
    JSON.stringify({ at: '2026-11-20T00:00:00Z', task: 'new' }),
  ].join('\n') + '\n');
  assert.equal(await purge(file, 90, now), 1);
  const text = await readFile(file, 'utf8');
  assert.ok(text.includes('new') && !text.includes('old'));
});

test('server idea list matches site ideas', async () => {
  const files = (await readdir(new URL('../src/data/ideas/vi/', import.meta.url))).map((f) => f.replace(/\.json$/, ''));
  assert.deepEqual([...IDEAS].sort(), files.sort());
});
