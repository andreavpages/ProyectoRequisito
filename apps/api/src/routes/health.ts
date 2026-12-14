import { Router, type Request, type Response } from 'express';
import type { HealthResponse } from '@smart-iuris/shared';
import { config } from '../config';

const startedAt = Date.now();

export const healthRouter = Router();

healthRouter.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    status: 'ok',
    service: config.serviceName,
    version: config.version,
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});
