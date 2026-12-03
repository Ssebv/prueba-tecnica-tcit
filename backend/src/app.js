import express from 'express';
import cors from 'cors';
import { createPostsRepository } from './posts/posts.repository.js';
import { createPostsRouter } from './posts/posts.routes.js';

export function createApp({ db, posts = createPostsRepository(db) }) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', async (req, res) => {
    let database = 'ok';
    try {
      await db.query('SELECT 1');
    } catch {
      database = 'unavailable';
    }
    res.json({ message: 'Hola mundo', database });
  });

  app.use('/api/posts', createPostsRouter(posts));

  app.use((req, res) => {
    res.status(404).json({ errors: ['Ruta no encontrada'] });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ errors: ['JSON inválido'] });
    }
    console.error(err);
    res.status(500).json({ errors: ['Error interno del servidor'] });
  });

  return app;
}
