import type { ReactNode } from 'react';
import { DataSourceNotice } from '@/components/ui/DataSourceNotice';
import type { ContentSource } from '@/lib/api';

export interface PageShellProps {
  readonly header: ReactNode;
  readonly nav: ReactNode;
  readonly footer: ReactNode;
  readonly source: ContentSource;
  readonly children: ReactNode;
}

/** Marco común de las páginas: cabecera, menú, contenido y pie. */
export function PageShell({ header, nav, footer, source, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {header}
      {nav}
      <main
        id="inicio"
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-gutter-xl px-gutter-lg py-gutter-xl md:px-gutter-xl"
      >
        {children}
      </main>
      {footer}
      <DataSourceNotice source={source} />
    </div>
  );
}
