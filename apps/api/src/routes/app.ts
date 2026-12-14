import { Router, type Request, type Response } from 'express';
import { appContent, type AppContentResponse } from '@smart-iuris/shared';
import { buildMeta } from './meta';

export const appRouter = Router();

/**
 * GET /api/app — contenido de la interfaz posterior al login.
 *
 * Provisional: hoy devuelve datos de demostración porque todavía no existe
 * autenticación. Cuando la haya, este endpoint deberá exigir sesión válida y
 * construir el usuario a partir de ella (por eso se cachea como `private`).
 */
appRouter.get('/', (_req: Request, res: Response<AppContentResponse>) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ data: appContent, meta: buildMeta(appContent) });
});
