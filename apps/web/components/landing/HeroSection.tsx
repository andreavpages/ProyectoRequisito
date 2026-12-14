import type { LandingHero, PrincipleCard } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface HeroSectionProps {
  readonly hero: LandingHero;
  readonly principles: PrincipleCard;
}

/** Bloque de presentación de la landing (fondo azul marino). */
export function HeroSection({ hero, principles }: HeroSectionProps) {
  return (
    <section aria-label="Presentación institucional" className="bg-primary text-on-primary">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-gutter-lg py-section md:px-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-8">
          <span className="inline-flex items-center self-start rounded-sm bg-on-primary/15 px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary">
            {hero.badge}
          </span>
          <h1 className="text-balance font-headline text-headline-lg text-on-primary">
            {hero.title}
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-lg text-on-primary-bright">
            {hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-secondary transition-colors duration-state-change ease-state-change hover:bg-surface focus-visible:outline-offset-4"
            >
              {hero.primaryCta.label}
              {hero.primaryCta.icon ? (
                <Icon name={hero.primaryCta.icon} className="text-lg" />
              ) : null}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-md border border-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-primary/10 focus-visible:outline-offset-4"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md rounded-md border border-on-primary/25 bg-on-primary/10 p-gutter-lg lg:col-span-4">
          <h2 className="font-title text-title-md text-on-primary">{principles.title}</h2>
          <ul className="flex flex-col gap-gutter-sm">
            {principles.items.map((principle) => (
              <li
                key={principle.text}
                className="flex items-start gap-gutter-sm font-body text-body-md text-on-primary-bright"
              >
                <Icon name={principle.icon} className={cn('mt-0.5 shrink-0 text-lg text-on-primary')} />
                <span>{principle.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
