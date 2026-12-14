import Image from 'next/image';
import type { AboutSection as AboutSectionContent } from '@smart-iuris/shared';

export interface AboutSectionProps {
  readonly about: AboutSectionContent;
}

/** Sección «Quiénes somos»: texto institucional + imagen con pie. */
export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="quienes-somos"
      aria-labelledby="titulo-quienes-somos"
      className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12"
    >
      <div className="flex flex-col gap-gutter-md lg:col-span-7">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {about.eyebrow}
        </span>
        <h2
          id="titulo-quienes-somos"
          className="text-balance font-headline text-headline-lg text-accent"
        >
          {about.title}
        </h2>
        {about.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === 0
                ? 'text-pretty font-body text-body-lg text-on-surface'
                : 'text-pretty font-body text-body-md text-on-surface-variant'
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-card lg:col-span-5">
        <div className="relative h-64 bg-surface-muted">
          <Image
            src={about.image.src}
            alt={about.image.alt}
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover"
            unoptimized={about.image.unoptimized}
          />
        </div>
        <div className="border-t border-outline-variant p-gutter-md">
          <p className="font-body text-body-md text-on-surface-variant">{about.image.caption}</p>
        </div>
      </div>
    </section>
  );
}
