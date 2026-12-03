import { beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createPostsRepository } from '../src/posts/posts.repository.js';

function createFakePosts() {
  let nextId = 1;
  const items = [];
  return {
    async findAll() {
      return [...items];
    },
    async create({ name, description }) {
      const post = { id: nextId++, name, description, createdAt: '2026-01-01T00:00:00.000Z' };
      items.push(post);
      return post;
    },
    async remove(id) {
      const index = items.findIndex((p) => p.id === id);
      return index === -1 ? null : items.splice(index, 1)[0];
    },
  };
}

describe('API de posts', () => {
  let app;
  beforeEach(() => {
    app = createApp({ db: { query: async () => ({ rows: [] }) }, posts: createFakePosts() });
  });

  test('GET /api/posts devuelve una lista vacía al inicio', async () => {
    const res = await request(app).get('/api/posts');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, []);
  });

  test('POST /api/posts crea y devuelve el post creado', async () => {
    const res = await request(app).post('/api/posts').send({ name: '  Post 1 ', description: 'Hola' });
    assert.equal(res.status, 201);
    assert.equal(res.body.id, 1);
    assert.equal(res.body.name, 'Post 1');
    assert.equal(res.body.description, 'Hola');

    const list = await request(app).get('/api/posts');
    assert.equal(list.body.length, 1);
  });

  test('POST /api/posts rechaza datos faltantes', async () => {
    const res = await request(app).post('/api/posts').send({ name: '   ' });
    assert.equal(res.status, 400);
    assert.equal(res.body.errors.length, 2);
  });

  test('POST /api/posts rechaza un nombre demasiado largo', async () => {
    const res = await request(app).post('/api/posts').send({ name: 'a'.repeat(256), description: 'x' });
    assert.equal(res.status, 400);
  });

  test('POST /api/posts responde 400 con JSON mal formado', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Content-Type', 'application/json')
      .send('{"name":');
    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { errors: ['JSON inválido'] });
  });

  test('DELETE /api/posts/:id elimina y devuelve el post eliminado', async () => {
    await request(app).post('/api/posts').send({ name: 'Post 1', description: 'Hola' });
    const res = await request(app).delete('/api/posts/1');
    assert.equal(res.status, 200);
    assert.equal(res.body.name, 'Post 1');

    const list = await request(app).get('/api/posts');
    assert.deepEqual(list.body, []);
  });

  test('DELETE /api/posts/:id responde 404 si no existe', async () => {
    const res = await request(app).delete('/api/posts/99');
    assert.equal(res.status, 404);
  });

  test('DELETE /api/posts/:id responde 400 con un id inválido', async () => {
    for (const id of ['abc', '0', '-1', '1.5']) {
      const res = await request(app).delete(`/api/posts/${id}`);
      assert.equal(res.status, 400, `id ${id}`);
    }
  });

  test('responde 500 en JSON si falla la base de datos', async () => {
    const failing = createApp({
      db: {},
      posts: { findAll: async () => { throw new Error('caída'); } },
    });
    const original = console.error;
    console.error = () => {};
    const res = await request(failing).get('/api/posts');
    console.error = original;
    assert.equal(res.status, 500);
    assert.deepEqual(res.body, { errors: ['Error interno del servidor'] });
  });
});

describe('repositorio de posts', () => {
  test('convierte las columnas snake_case a camelCase', async () => {
    const db = {
      query: async () => ({
        rows: [{ id: 1, name: 'P', description: 'D', created_at: '2026-01-01' }],
      }),
    };
    const posts = await createPostsRepository(db).findAll();
    assert.deepEqual(posts, [{ id: 1, name: 'P', description: 'D', createdAt: '2026-01-01' }]);
  });

  test('remove devuelve null si no borró nada', async () => {
    const db = { query: async () => ({ rows: [] }) };
    assert.equal(await createPostsRepository(db).remove(5), null);
  });
});
