import type { ReactNode } from 'react';
import type { Brand, FooterContent, NavItem } from '@smart-iuris/shared';
import { AppHeader } from './AppHeader';
import { PrimaryNav } from './PrimaryNav';
import { SiteFooter } from './SiteFooter';

export interface AppShellProps {
  readonly brand: Brand;
  readonly nav: readonly NavItem[];
  readonly privacyNote: string;
  readonly currentHref: string;
  readonly footer: FooterContent;
  readonly children: ReactNode;
}

/** Marco común del portal: cabecera, navegación, contenido y pie. */
export function AppShell({
  brand,
  nav,
  privacyNote,
  currentHref,
  footer,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-gutter-md focus:py-gutter-sm focus:font-label focus:text-on-primary"
      >
        Saltar al contenido
      </a>

      <AppHeader brand={brand} />
      <PrimaryNav items={nav} currentHref={currentHref} privacyNote={privacyNote} />

      <main
        id="contenido"
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-gutter-lg py-gutter-xl md:px-gutter-xl"
      >
        {children}
      </main>

      <SiteFooter footer={footer} />
    </div>
  );
}
