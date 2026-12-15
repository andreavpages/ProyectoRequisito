import type { ResponseMeta } from '@smart-iuris/shared';

interface ContentLike {
  readonly hub?: { readonly cards: readonly unknown[] };
  readonly offerings?: { readonly items: readonly unknown[] };
  readonly updatedAt: string;
}

/** Metadatos comunes a todas las respuestas de contenido. */
export function buildMeta(content: ContentLike): ResponseMeta {
  const totalItems = content.hub?.cards.length ?? content.offerings?.items.length ?? 0;

  return {
    generatedAt: new Date().toISOString(),
    totalItems,
    contentVersion: content.updatedAt,
  };
}
