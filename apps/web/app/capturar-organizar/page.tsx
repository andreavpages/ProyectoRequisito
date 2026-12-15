import type { Metadata } from 'next';
import { AppShell } from '@/components/layout/AppShell';
import { ActionLink } from '@/components/ui/ActionLink';
import { EthicsNotice } from '@/components/ui/EthicsNotice';
import { ScreenshotPlaceholder } from '@/components/ui/ScreenshotPlaceholder';
import { getAppContent } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Capturar y organizar',
  robots: { index: false, follow: false },
};

/** Paso 2 del flujo: instalar el clipper y guardar en Logseq. */
export default async function CapturarOrganizarPage() {
  const content = await getAppContent();
  const page = content.capture;

  return (
    <AppShell
      brand={content.brand}
      nav={content.nav}
      privacyNote={content.privacyNote}
      currentHref="/capturar-organizar"
      footer={content.footer}
    >
      <header className="flex max-w-3xl flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {page.eyebrow}
        </span>
        <h1 className="font-headline text-headline-lg text-accent">{page.title}</h1>
        <p className="text-pretty font-body text-body-lg text-on-surface">{page.description}</p>
      </header>

      <EthicsNotice text={page.notice} />

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <ActionLink
          label={page.downloadCta.label}
          href={page.downloadCta.href}
          icon={page.downloadCta.icon}
          external={page.downloadCta.external}
          variant="secondary"
        />
        <ActionLink
          label={page.openCta.label}
          href={page.openCta.href}
          icon={page.openCta.icon}
          external={page.openCta.external}
          variant="secondary"
        />
      </div>

      <ol className="flex list-none flex-col gap-gutter-lg">
        {page.steps.map((step) => (
          <li
            key={step.order}
            className="grid grid-cols-1 gap-gutter-lg rounded-md border border-outline-variant bg-surface-card p-gutter-lg md:grid-cols-2 md:items-start"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-lg text-on-primary">
                  {step.order}
                </span>
                <h2 className="font-headline text-headline-md text-primary">{step.title}</h2>
              </div>
              <p className="font-body text-body-md text-on-surface">{step.description}</p>
            </div>

            {/* TODO: sustituir el marcador por la captura real del clipper (paso {step.order}). */}
            <ScreenshotPlaceholder caption={step.screenshotCaption} />
          </li>
        ))}
      </ol>

      <p className="font-body text-label-sm text-on-surface-variant">{page.note}</p>
    </AppShell>
  );
}
