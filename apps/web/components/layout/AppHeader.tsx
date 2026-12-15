import Image from 'next/image';
import Link from 'next/link';
import type { Brand } from '@smart-iuris/shared';

export interface AppHeaderProps {
  readonly brand: Brand;
}

/**
 * Cabecera del portal.
 *
 * Sin usuario ni sesión: marca y enlace al inicio. La navegación
 * por pasos vive en `PrimaryNav`.
 */
export function AppHeader({ brand }: AppHeaderProps) {
  return (
    <header className="bg-primary text-on-primary">
      <div className="mx-auto flex max-w-7xl items-center px-gutter-lg py-gutter-md md:px-gutter-xl">
        <Link
          href="/inicio"
          className="flex items-center gap-gutter-sm rounded-md focus-visible:outline-offset-4"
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
      </div>
    </header>
  );
}
