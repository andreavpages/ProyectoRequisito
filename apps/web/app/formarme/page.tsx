import type { Metadata } from 'next';
import { AppShell } from '@/components/layout/AppShell';
import { ActionLink } from '@/components/ui/ActionLink';
import { getAppContent } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Formarme',
  robots: { index: false, follow: false },
};

/** Paso 3 del flujo: los cinco módulos y el proyecto final del curso. */
export default async function FormarmePage() {
  const content = await getAppContent();
  const page = content.formation;

  return (
    <AppShell
      brand={content.brand}
      nav={content.nav}
      privacyNote={content.privacyNote}
      currentHref="/formarme"
      footer={content.footer}
    >
      <header className="flex max-w-3xl flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {page.eyebrow}
        </span>
        <h1 className="font-headline text-headline-lg text-accent">{page.title}</h1>
        <p className="text-pretty font-body text-body-lg text-on-surface">{page.description}</p>
      </header>

      <section aria-labelledby="formarme-modulos" className="flex flex-col gap-gutter-md">
        <h2 id="formarme-modulos" className="font-title text-title-md text-primary">
          Módulos del curso
        </h2>

        <ol className="grid list-none grid-cols-1 gap-gutter-md md:grid-cols-2">
          {page.modules.map((module) => (
            <li
              key={module.order}
              className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-card p-gutter-md"
            >
              <span className="font-label text-label-sm uppercase tracking-wide text-accent">
                Módulo {module.order}
              </span>
              <h3 className="font-headline text-headline-md text-primary">{module.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {module.description}
              </p>
            </li>
          ))}

          <li className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-muted p-gutter-md md:col-span-2">
            <span className="font-label text-label-sm uppercase tracking-wide text-primary">
              Cierre del curso
            </span>
            <h3 className="font-headline text-headline-md text-accent">{page.projectTitle}</h3>
            <p className="font-body text-body-md text-on-surface">{page.projectDescription}</p>
          </li>
        </ol>
      </section>

      <div className="flex flex-wrap items-center gap-gutter-md">
        <ActionLink
          label={page.cta.label}
          href={page.cta.href}
          icon={page.cta.icon}
          external={page.cta.external}
          variant="primary"
        />
        <p className="font-body text-label-sm text-on-surface-variant">{page.note}</p>
      </div>
    </AppShell>
  );
}
