import { Router } from 'express';
import { parseId, validatePostInput } from './posts.validation.js';

export function createPostsRouter(posts) {
  const router = Router();

  router.get('/', async (req, res) => {
    res.json(await posts.findAll());
  });

  router.post('/', async (req, res) => {
    const { errors, value } = validatePostInput(req.body);
    if (errors.length) return res.status(400).json({ errors });
    res.status(201).json(await posts.create(value));
  });

  router.delete('/:id', async (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(400).json({ errors: ['Id inválido'] });
    const deleted = await posts.remove(id);
    if (!deleted) return res.status(404).json({ errors: ['Post no encontrado'] });
    res.json(deleted);
  });

  return router;
}
