import type { NextFunction, Request, Response } from 'express';
import { isProduction } from '../config';

/** Log compacto de cada petición (solo fuera de producción). */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  if (isProduction) {
    next();
    return;
  }

  const startedAt = performance.now();

  res.on('finish', () => {
    const elapsed = (performance.now() - startedAt).toFixed(1);
    console.log(`[api] ${req.method} ${req.originalUrl} → ${res.statusCode} (${elapsed} ms)`);
  });

  next();
}
