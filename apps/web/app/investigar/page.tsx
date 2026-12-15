import type { Metadata } from 'next';
import { AppShell } from '@/components/layout/AppShell';
import { ActionLink } from '@/components/ui/ActionLink';
import { Icon } from '@/components/ui/Icon';
import { getAppContent } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Investigar',
  robots: { index: false, follow: false },
};

/** Paso 1 del flujo: qué es IAJURISS y cómo entrar. */
export default async function InvestigarPage() {
  const content = await getAppContent();
  const page = content.investigate;

  return (
    <AppShell
      brand={content.brand}
      nav={content.nav}
      privacyNote={content.privacyNote}
      currentHref="/investigar"
      footer={content.footer}
    >
      <header className="flex max-w-3xl flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {page.eyebrow}
        </span>
        <h1 className="font-headline text-headline-lg text-accent">{page.title}</h1>
        <p className="text-pretty font-body text-body-lg text-on-surface">{page.description}</p>
      </header>

      <section
        aria-labelledby="investigar-como"
        className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-card p-gutter-lg"
      >
        <h2 id="investigar-como" className="font-title text-title-md text-primary">
          Cómo aprovecharlo
        </h2>

        <ul className="flex flex-col gap-gutter-sm">
          {page.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
            >
              <Icon name="fact_check" className="mt-0.5 shrink-0 text-base text-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
          <ActionLink
            label={page.cta.label}
            href={page.cta.href}
            icon={page.cta.icon}
            external={page.cta.external}
            variant="primary"
          />
        </div>

        <p className="font-body text-label-sm text-on-surface-variant">{page.note}</p>
      </section>
    </AppShell>
  );
}
