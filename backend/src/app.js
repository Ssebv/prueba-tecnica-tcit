import express from 'express';
import cors from 'cors';

export function createApp({ db }) {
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

  return app;
}
