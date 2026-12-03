import { createApp } from './app.js';
import { pool } from './db.js';

const port = Number(process.env.PORT ?? 3001);

createApp({ db: pool }).listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
