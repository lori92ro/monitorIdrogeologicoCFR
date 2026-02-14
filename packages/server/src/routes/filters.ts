import { Router } from 'express';
import { db } from '../config/database.js';

const router = Router();

router.get('/provinces', async (_req, res, next) => {
  try {
    const rows = await db('stations')
      .distinct('provincia')
      .whereNotNull('provincia')
      .where('is_active', true)
      .orderBy('provincia');
    res.json(rows.map((r) => r.provincia));
  } catch (err) {
    next(err);
  }
});

router.get('/zones', async (_req, res, next) => {
  try {
    const rows = await db('stations')
      .distinct('sigla_zona')
      .whereNotNull('sigla_zona')
      .where('is_active', true)
      .orderBy('sigla_zona');
    res.json(rows.map((r) => r.sigla_zona));
  } catch (err) {
    next(err);
  }
});

router.get('/rivers', async (_req, res, next) => {
  try {
    const rows = await db('stations')
      .distinct('fiume')
      .whereNotNull('fiume')
      .where('fiume', '!=', '')
      .where('is_active', true)
      .orderBy('fiume');
    res.json(rows.map((r) => r.fiume));
  } catch (err) {
    next(err);
  }
});

export default router;
