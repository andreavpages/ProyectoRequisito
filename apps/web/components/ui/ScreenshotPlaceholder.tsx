export interface ScreenshotPlaceholderProps {
  readonly caption: string;
}

/**
 * Marcador para las capturas que todavía no existen.
 *
 * TODO: cuando esté la captura real, reemplazar este bloque por
 * <Image src="..." alt={caption} width={...} height={...} />.
 */
export function ScreenshotPlaceholder({ caption }: ScreenshotPlaceholderProps) {
  return (
    <figure className="flex flex-col gap-gutter-xs">
      <div className="flex aspect-video w-full items-center justify-center rounded-md border border-dashed border-outline-variant bg-surface-muted/40">
        <span className="rounded-sm bg-surface-card px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-variant">
          Captura pendiente
        </span>
      </div>
      <figcaption className="font-body text-label-sm text-on-surface-variant">
        {caption}
      </figcaption>
    </figure>
  );
}
