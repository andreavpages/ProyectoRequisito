import {
  appContent,
  landingContent,
  type AppContent,
  type LandingContent,
} from '@smart-iuris/shared';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';
const REVALIDATE_SECONDS = 60;
const REQUEST_TIMEOUT_MS = 3_000;

export type ContentSource = 'api' | 'fallback';

export interface ContentResult<T> {
  readonly content: T;
  readonly source: ContentSource;
}

interface LoadOptions<T> {
  readonly path: string;
  readonly fallback: T;
  /** `public` = cacheable como la landing; `private` = contenido con sesión. */
  readonly cache: 'public' | 'private';
  readonly isValid: (value: unknown) => value is T;
}

/**
 * Contenido de la landing pública (`/`).
 *
 * La landing nunca debe caerse por un backend lento o caído: si la petición
 * falla, se devuelve el contenido del paquete compartido y se registra el
 * incidente en los logs del servidor.
 */
export function getLandingContent(): Promise<ContentResult<LandingContent>> {
  return loadContent({
    path: '/api/landing',
    fallback: landingContent,
    cache: 'public',
    isValid: isLandingContent,
  });
}

/** Contenido de la interfaz posterior al login (`/inicio`). */
export function getAppContent(): Promise<ContentResult<AppContent>> {
  return loadContent({
    path: '/api/app',
    fallback: appContent,
    cache: 'private',
    isValid: isAppContent,
  });
}

async function loadContent<T>({
  path,
  fallback,
  cache,
  isValid,
}: LoadOptions<T>): Promise<ContentResult<T>> {
  try {
    const response = await fetch(new URL(path, API_URL), {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      ...(cache === 'public'
        ? { next: { revalidate: REVALIDATE_SECONDS, tags: ['landing'] } }
        : { cache: 'no-store' as const }),
    });

    if (!response.ok) {
      throw new Error(`la API respondió con estado ${response.status}`);
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || !('data' in payload) || !isValid(payload.data)) {
      throw new Error('la respuesta no tiene el formato esperado');
    }

    return { content: payload.data, source: 'api' };
  } catch (error) {
    console.warn(
      `[contenido] API no disponible en ${API_URL}${path} (${describeError(error)}). ` +
        'Se usa el contenido local del paquete compartido.',
    );

    return { content: fallback, source: 'fallback' };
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
  if (!isRecord(value)) {
    return false;
  }

  return (
    Array.isArray(value.pillars) &&
    value.pillars.length > 0 &&
    isRecord(value.user) &&
    'greeting' in value.user &&
    isRecord(value.hero)
  );
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
