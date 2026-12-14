import { Router, type Request, type Response } from 'express';
import { config } from '../config';
import { appRouter } from './app';
import { healthRouter } from './health';
import { landingRouter } from './landing';

export const apiRouter = Router();

/** GET /api — índice de la API, útil para descubrir endpoints. */
apiRouter.get('/', (_req: Request, res: Response) => {
  res.json({
    service: config.serviceName,
    version: config.version,
    environment: config.env,
    endpoints: ['GET /api/health', 'GET /api/landing', 'GET /api/app'],
  });
});

apiRouter.use('/', healthRouter);
apiRouter.use('/landing', landingRouter);
apiRouter.use('/app', appRouter);
