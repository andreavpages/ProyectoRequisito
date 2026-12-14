import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorBody } from '@smart-iuris/shared';
import { isProduction } from '../config';

/** Cualquier ruta no registrada responde 404 en JSON, nunca HTML. */
export function notFoundHandler(req: Request, res: Response<ApiErrorBody>): void {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
    },
  });
}

/** Manejador central de errores: un único formato de respuesta para toda la API. */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response<ApiErrorBody>,
  _next: NextFunction,
): void {
  const message = error instanceof Error ? error.message : 'Error interno desconocido';

  if (!isProduction) {
    console.error('[api] error no controlado:', error);
  }

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: isProduction ? 'Ocurrió un error inesperado.' : message,
    },
  });
}
