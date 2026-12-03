import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';

test('GET /api/health responde hola mundo con la BD disponible', async () => {
  const app = createApp({ db: { query: async () => ({ rows: [] }) } });
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { message: 'Hola mundo', database: 'ok' });
});

test('GET /api/health informa si la BD no responde', async () => {
  const app = createApp({ db: { query: async () => { throw new Error('sin conexión'); } } });
  const res = await request(app).get('/api/health');
  assert.equal(res.body.database, 'unavailable');
});
