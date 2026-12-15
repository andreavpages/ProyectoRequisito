import type { HubSection } from '@smart-iuris/shared';

export interface HubHeroProps {
  readonly hub: HubSection;
}

/** Encabezado del portal: sin usuario ni sesión, solo el propósito del flujo. */
export function HubHero({ hub }: HubHeroProps) {
  return (
    <section aria-label="Portal SmartIuris" className="flex flex-col gap-gutter-xs">
      <span className="font-label text-label-sm uppercase text-on-surface-variant">
        {hub.eyebrow}
      </span>
      <h1 className="text-balance font-headline text-headline-lg text-primary">{hub.title}</h1>
      <p className="max-w-3xl text-pretty font-body text-body-lg text-on-surface">
        {hub.description}
      </p>
    </section>
  );
}
