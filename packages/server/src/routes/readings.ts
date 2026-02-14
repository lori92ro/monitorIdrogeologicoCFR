import { Router } from 'express';
import { getLatestReadings } from '../services/readingService.js';

const router = Router();

router.get('/latest', async (req, res, next) => {
  try {
    const { type } = req.query as Record<string, string | undefined>;
    const readings = await getLatestReadings(type);
    res.json({
      readings,
      total: readings.length,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
