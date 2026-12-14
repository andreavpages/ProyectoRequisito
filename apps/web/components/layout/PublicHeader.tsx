import Image from 'next/image';
import Link from 'next/link';
import type { Brand, Cta, NavItem } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';

export interface PublicHeaderProps {
  readonly brand: Brand;
  readonly nav: readonly NavItem[];
  readonly cta: Cta;
}

/**
 * Cabecera institucional de la landing.
 *
 * No hay usuario ni sesión: marca, navegación por secciones y el acceso
 * al sistema. El botón es el único camino hacia el login.
 */
export function PublicHeader({ brand, nav, cta }: PublicHeaderProps) {
  return (
    <header className="border-b border-on-primary/15 bg-primary text-on-primary">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-md px-gutter-lg py-gutter-md md:flex-row md:items-center md:justify-between md:px-gutter-xl">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm rounded-md focus-visible:outline-offset-4"
          aria-label={`${brand.name} — ir al inicio`}
        >
          <Image
            src="/images/ponslink-logo.svg"
            alt=""
            width={52}
            height={26}
            unoptimized
            loading="eager"
            className="shrink-0"
          />
          <span className="flex flex-col">
            <span className="font-headline text-headline-md leading-tight text-on-primary-bright">
              {brand.name}
            </span>
            <span className="font-body text-label-sm text-on-primary">{brand.tagline}</span>
          </span>
        </Link>

        <nav
          aria-label="Navegación institucional"
          className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-body-md text-on-primary transition-colors duration-state-change ease-state-change hover:text-on-primary-bright focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}

          <Link
            href={cta.href}
            className="inline-flex items-center justify-center gap-gutter-xs rounded-md bg-on-primary px-gutter-md py-gutter-xs font-label text-label-lg text-on-secondary transition-colors duration-state-change ease-state-change hover:bg-surface focus-visible:outline-offset-4"
          >
            {cta.label}
            {cta.icon ? <Icon name={cta.icon} className="text-base" /> : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
