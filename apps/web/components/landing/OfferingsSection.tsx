import type { OfferingsSection as OfferingsSectionContent } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';

export interface OfferingsSectionProps {
  readonly offerings: OfferingsSectionContent;
}

/** Sección «Qué ofrecemos»: los tres componentes del ecosistema. */
export function OfferingsSection({ offerings }: OfferingsSectionProps) {
  return (
    <section
      id="que-ofrecemos"
      aria-labelledby="titulo-que-ofrecemos"
      className="flex flex-col gap-gutter-lg"
    >
      <header className="flex max-w-3xl flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {offerings.eyebrow}
        </span>
        <h2 id="titulo-que-ofrecemos" className="font-headline text-headline-lg text-accent">
          {offerings.title}
        </h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          {offerings.description}
        </p>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {offerings.items.map((offering) => (
          <article
            key={offering.id}
            className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-card p-gutter-lg text-on-surface-card"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <Icon name={offering.icon} className="text-2xl text-accent" />
                <span className="rounded-sm bg-surface-muted px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-muted">
                  {offering.tag}
                </span>
              </div>
              <h3 className="font-title text-title-md text-accent">{offering.title}</h3>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {offering.description}
              </p>
            </div>
            <div className="border-t border-outline-variant pt-gutter-sm">
              <span className="font-label text-label-sm text-primary">{offering.footerNote}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
