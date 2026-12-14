import Image from 'next/image';
import type { Pillar } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface PillarCardProps {
  readonly pillar: Pillar;
}

export function PillarCard({ pillar }: PillarCardProps) {
  const isPrimaryCta = pillar.cta.variant === 'primary';

  return (
    <article
      id={pillar.id}
      className="flex h-full scroll-mt-24 flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-card p-gutter-lg text-on-surface-card"
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-center gap-gutter-sm">
          <Icon name={pillar.icon} className="text-xl text-accent" />
          <h2 className="font-headline text-headline-md text-on-surface">
            <span aria-hidden="true" className="text-accent">
              {pillar.order}.
            </span>{' '}
            {pillar.title}
          </h2>
        </header>

        <div className="grid grid-cols-1 items-center overflow-hidden rounded-md border border-outline-variant bg-surface sm:grid-cols-12">
          <div className="relative h-44 bg-surface-muted sm:col-span-5">
            <Image
              src={pillar.image.src}
              alt={pillar.image.alt}
              fill
              sizes="(min-width: 1024px) 220px, (min-width: 640px) 40vw, 100vw"
              className="object-cover"
              unoptimized={pillar.image.unoptimized}
            />
          </div>
          <div className="flex flex-col gap-gutter-xs p-gutter-md sm:col-span-7">
            <span className="font-label text-label-lg uppercase leading-snug tracking-wide text-primary">
              {pillar.eyebrow}
            </span>
            <span className="font-body text-body-md text-on-surface-variant">
              {pillar.summary}
            </span>
          </div>
        </div>

        <ul className="flex flex-col gap-gutter-xs pl-gutter-xs">
          {pillar.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="flex flex-col items-center gap-gutter-sm">
        <a
          href={pillar.cta.href}
          className={cn(
            'inline-flex w-full items-center justify-center gap-gutter-sm rounded-md px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-offset-2',
            isPrimaryCta
              ? 'bg-primary text-on-primary hover:bg-primary/90'
              : 'bg-accent text-on-accent hover:bg-accent/90',
          )}
        >
          {pillar.cta.label}
          {pillar.cta.icon ? <Icon name={pillar.cta.icon} className="text-lg" /> : null}
        </a>
        <span className="rounded-full border border-outline-variant bg-surface px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface-variant">
          {pillar.status}
        </span>
      </footer>
    </article>
  );
}
