import type { ResponseMeta } from '@smart-iuris/shared';

interface ContentLike {
  readonly pillars?: readonly unknown[];
  readonly offerings?: { readonly items: readonly unknown[] };
  readonly updatedAt: string;
}

/** Metadatos comunes a todas las respuestas de contenido. */
export function buildMeta(content: ContentLike): ResponseMeta {
  const totalItems = content.pillars?.length ?? content.offerings?.items.length ?? 0;

  return {
    generatedAt: new Date().toISOString(),
    totalItems,
    contentVersion: content.updatedAt,
  };
}
