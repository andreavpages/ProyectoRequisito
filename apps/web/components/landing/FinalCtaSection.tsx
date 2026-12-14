import Link from 'next/link';
import type { FinalCtaSection as FinalCtaSectionContent } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';

export interface FinalCtaSectionProps {
  readonly finalCta: FinalCtaSectionContent;
}

/** Bloque de privacidad + llamada a la acción final (lleva al login). */
export function FinalCtaSection({ finalCta }: FinalCtaSectionProps) {
  return (
    <section
      id="privacidad"
      aria-labelledby="titulo-cta-final"
      className="flex flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-muted p-gutter-lg md:p-gutter-xl lg:flex-row lg:items-center"
    >
      <div className="flex max-w-2xl flex-col gap-gutter-xs">
        <div className="flex items-center gap-gutter-xs">
          <Icon name={finalCta.icon} className="text-xl text-primary" />
          <span className="font-label text-label-sm uppercase text-primary">
            {finalCta.eyebrow}
          </span>
        </div>
        <h2 id="titulo-cta-final" className="font-headline text-headline-md text-accent">
          {finalCta.title}
        </h2>
        <p className="text-pretty font-body text-body-md text-on-surface">
          {finalCta.description}
        </p>
      </div>

      <div id={finalCta.anchorId} className="flex shrink-0 flex-wrap items-center gap-gutter-sm">
        <Link
          href={finalCta.cta.href}
          className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-offset-4"
        >
          {finalCta.cta.label}
          {finalCta.cta.icon ? <Icon name={finalCta.cta.icon} className="text-lg" /> : null}
        </Link>
      </div>
    </section>
  );
}
