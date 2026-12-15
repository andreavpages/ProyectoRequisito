import {
  appContent,
  landingContent,
  type AppContent,
  type LandingContent,
} from '@smart-iuris/shared';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';
const REVALIDATE_SECONDS = 60;
const REQUEST_TIMEOUT_MS = 3_000;

interface LoadOptions<T> {
  readonly path: string;
  readonly fallback: T;
  readonly isValid: (value: unknown) => value is T;
}

/**
 * Contenido de la landing pública (`/`).
 *
 * La landing nunca debe caerse por un backend lento o caído: si la petición
 * falla, se devuelve el contenido del paquete compartido y se registra el
 * incidente en los logs del servidor.
 */
export function getLandingContent(): Promise<LandingContent> {
  return loadContent({
    path: '/api/landing',
    fallback: landingContent,
    isValid: isLandingContent,
  });
}

/** Contenido del portal (`/inicio`) y de sus pestañas de paso. */
export function getAppContent(): Promise<AppContent> {
  return loadContent({
    path: '/api/app',
    fallback: appContent,
    isValid: isAppContent,
  });
}

async function loadContent<T>({
  path,
  fallback,
  isValid,
}: LoadOptions<T>): Promise<T> {
  try {
    const response = await fetch(new URL(path, API_URL), {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      throw new Error(`la API respondió con estado ${response.status}`);
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || !('data' in payload) || !isValid(payload.data)) {
      throw new Error('la respuesta no tiene el formato esperado');
    }

    return payload.data;
  } catch (error) {
    console.warn(
      `[contenido] API no disponible en ${API_URL}${path} (${describeError(error)}). ` +
        'Se usa el contenido local del paquete compartido.',
    );

    return fallback;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isLandingContent(value: unknown): value is LandingContent {
  if (!isRecord(value) || !isRecord(value.offerings)) {
    return false;
  }

  const { items } = value.offerings;

  return (
    isRecord(value.hero) &&
    isRecord(value.about) &&
    isRecord(value.finalCta) &&
    Array.isArray(items) &&
    items.length > 0
  );
}

function isAppContent(value: unknown): value is AppContent {
  if (!isRecord(value) || !isRecord(value.hub)) {
    return false;
  }

  const { cards } = value.hub;

  return (
    Array.isArray(value.nav) &&
    Array.isArray(cards) &&
    cards.length === 3 &&
    isRecord(value.investigate) &&
    isRecord(value.capture) &&
    isRecord(value.formation)
  );
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
