import type { Hero } from '@smart-iuris/shared';

export interface WelcomeHeroProps {
  readonly hero: Hero;
}

export function WelcomeHero({ hero }: WelcomeHeroProps) {
  return (
    <section
      aria-label="Bienvenida"
      className="mx-auto flex max-w-4xl flex-col gap-gutter-xs text-center"
    >
      <h1 className="text-balance font-headline text-headline-lg text-primary">{hero.title}</h1>
      <p className="text-balance font-title text-title-md text-on-surface">{hero.subtitle}</p>
      <p className="text-pretty font-body text-body-md text-on-surface-variant">
        {hero.description}
      </p>
    </section>
  );
}
