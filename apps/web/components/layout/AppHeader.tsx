import Image from 'next/image';
import Link from 'next/link';
import type { Brand, IconName, SessionUser } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';

export interface AppHeaderProps {
  readonly brand: Brand;
  readonly user: SessionUser;
}

/**
 * Cabecera de la interfaz autenticada.
 *
 * Aquí sí hay sesión: saludo, afiliación, acciones y acceso para salir.
 * Solo debería renderizarse tras el login.
 */
export function AppHeader({ brand, user }: AppHeaderProps) {
  return (
    <header className="bg-primary text-on-primary">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-md px-gutter-lg py-gutter-md md:flex-row md:items-center md:justify-between md:px-gutter-xl">
        <Link
          href="/inicio"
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

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs md:items-end">
            <span className="font-label text-label-lg text-on-primary-bright">
              {user.greeting}
            </span>
            <span className="w-fit rounded-sm bg-on-primary/15 px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary">
              {user.affiliation}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <HeaderActionButton label="Calendario académico" icon="calendar_today" />
            <HeaderActionButton label="Notificaciones" icon="notifications" />

            <Link
              href="/"
              className="inline-flex items-center gap-gutter-xs rounded-md px-gutter-xs py-gutter-xs font-label text-label-sm text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-primary/10 hover:text-on-primary-bright focus-visible:outline-offset-4"
            >
              <Icon name="logout" className="text-base" />
              Salir
            </Link>

            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-on-primary font-label text-label-lg text-on-secondary"
              role="img"
              aria-label={`Sesión de ${user.greeting}`}
            >
              {user.initial}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeaderActionButton({ label, icon }: { readonly label: string; readonly icon: IconName }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded-md p-gutter-xs text-on-primary transition-colors duration-state-change ease-state-change hover:bg-on-primary/10 hover:text-on-primary-bright focus-visible:outline-offset-4"
    >
      <Icon name={icon} className="text-xl" />
    </button>
  );
}
