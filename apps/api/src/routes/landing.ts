import { Router, type Request, type Response } from 'express';
import { landingContent, type LandingResponse } from '@smart-iuris/shared';
import { buildMeta } from './meta';

/** La landing es pública y cambia poco: se puede cachear en cliente y CDN. */
const CACHE_HEADER = 'public, max-age=60, stale-while-revalidate=300';

export const landingRouter = Router();

/** GET /api/landing — contenido público de la landing institucional. */
landingRouter.get('/', (_req: Request, res: Response<LandingResponse>) => {
  res.set('Cache-Control', CACHE_HEADER);
  res.json({ data: landingContent, meta: buildMeta(landingContent) });
});
